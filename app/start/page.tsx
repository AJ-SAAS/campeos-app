"use client";

// The paywall, modeled on Postiz's: everyone lands here right after they
// create their account (and again if their plan ever ends). Pick a plan,
// add a card, pay $0 today, 7 days free. The card form is Stripe's
// Payment Element sitting on this page, on top of a normal Checkout
// Session (ui_mode "elements"), so the webhook, /welcome and the Meta
// Purchase all work exactly like the hosted checkout.
//
// Left: headline, "See the power of Campeos" video, three promises,
// the card form, the order summary, a discount code.
// Right: plan picker (monthly / yearly), the plan's features, FAQ.
// Bottom: a bar that's always there, with the trial end date and the
// "Pay $0 today" button.

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import { CheckoutElementsProvider, PaymentElement, useCheckoutElements } from "@stripe/react-stripe-js/checkout";
import { useAuth } from "@/lib/firebase/AuthProvider";
import { getBusinessProfile, hasOnboarded } from "@/lib/firebase/businessProfile";
import { hasPlanAccess, canStartTrial } from "@/lib/firebase/subscription";
import { authFetch } from "@/lib/firebase/authFetch";
import { readAttribution } from "@/lib/meta/browser";
import { track } from "@/lib/analytics";
import HeroVideo from "@/components/HeroVideo";
import { PAYWALL_PLANS, MAX_YEARLY_SAVING, PaywallInterval, PaywallPlan, money, trialEndLabel } from "@/lib/plans";
import { TRIAL_DAYS } from "@/lib/trial";
import { loadSiteIntent, siteLabel } from "@/lib/siteIntent";
import { ChannelsIncluded } from "@/components/ChannelsIncluded";

const PK = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = PK ? loadStripe(PK) : null;
const PLAN_KEY = "campeos.planIntent";
const GRAD = "linear-gradient(90deg,#3B1FD1,#9B1FD6 55%,#E0109F)";

export default function StartPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <Start />
    </Suspense>
  );
}

type Session = { clientSecret: string; trial: boolean; plan: PaywallPlan; interval: PaywallInterval };

function Start() {
  const router = useRouter();
  const { user, loading: authLoading, needsVerification, signOut } = useAuth();
  const [checked, setChecked] = useState(false);
  const [trialAllowed, setTrialAllowed] = useState(true);
  const [plan, setPlan] = useState<PaywallPlan>("starter");
  const [interval, setBilling] = useState<PaywallInterval>("monthly");
  const [session, setSession] = useState<Session | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const reqId = useRef(0);

  // Who gets this page: signed in, email confirmed, no plan right now.
  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/auth?signup");
      return;
    }
    if (needsVerification) {
      router.replace("/auth");
      return;
    }
    let cancelled = false;
    hasPlanAccess(user.uid)
      .then(async ({ ok, sub }) => {
        if (cancelled) return;
        if (ok) {
          const profile = await getBusinessProfile(user.uid).catch(() => null);
          router.replace(hasOnboarded(profile) ? "/dashboard" : "/onboarding");
          return;
        }
        setTrialAllowed(canStartTrial(sub));
        try {
          const intent = localStorage.getItem(PLAN_KEY);
          if (intent === "starter" || intent === "pro") setPlan(intent);
        } catch {
          /* ignore */
        }
        setChecked(true);
        track("paywall_viewed", { trial: canStartTrial(sub) });
      })
      .catch(() => setChecked(true));
    return () => {
      cancelled = true;
    };
  }, [authLoading, user, needsVerification, router]);

  // A fresh Checkout Session for the plan and billing they've picked.
  useEffect(() => {
    if (!checked || !stripePromise) return;
    const id = ++reqId.current;
    setLoadError(null);
    const t = setTimeout(async () => {
      try {
        const res = await authFetch("/api/stripe/checkout", {
          method: "POST",
          body: JSON.stringify({ plan, interval, ui: "embedded", attribution: readAttribution() }),
        });
        const data = await res.json();
        if (id !== reqId.current) return;
        if (!res.ok || !data.clientSecret) throw new Error(data.error ?? "The payment form didn't load.");
        setTrialAllowed(Boolean(data.trial));
        setSession({ clientSecret: data.clientSecret, trial: Boolean(data.trial), plan, interval });
      } catch (err) {
        if (id === reqId.current) setLoadError(err instanceof Error ? err.message : "The payment form didn't load.");
      }
    }, 250);
    return () => clearTimeout(t);
  }, [checked, plan, interval]);

  const props: LayoutProps = {
    plan,
    interval,
    setPlan,
    setBilling,
    trial: trialAllowed,
    onSignOut: () => signOut().then(() => router.replace("/")),
  };

  // While the plan check runs, show the paywall straight away (card form
  // still loading) instead of a loading screen.
  if (!checked) return <Layout {...props} mode={{ kind: "loading", error: null }} />;

  // No publishable key set: same page, but the button opens Stripe's own
  // checkout page instead of the card form here.
  if (!stripePromise) return <Layout {...props} mode={{ kind: "hosted" }} />;

  if (!session || session.plan !== plan || session.interval !== interval) {
    return <Layout {...props} mode={{ kind: "loading", error: loadError }} />;
  }

  return (
    <CheckoutElementsProvider
      key={session.clientSecret}
      stripe={stripePromise}
      options={{
        clientSecret: session.clientSecret,
        elementsOptions: {
          appearance: {
            theme: "stripe",
            variables: {
              colorPrimary: "#9B1FD6",
              colorText: "#17131F",
              colorTextSecondary: "#6B6577",
              borderRadius: "12px",
              fontSizeBase: "16px",
              spacingUnit: "4px",
            },
          },
        },
      }}
    >
      <WithCheckout {...props} />
    </CheckoutElementsProvider>
  );
}

function WithCheckout(props: LayoutProps) {
  const router = useRouter();
  const state = useCheckoutElements();
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);

  if (state.type === "loading") return <Layout {...props} mode={{ kind: "loading", error: null }} />;
  if (state.type === "error") return <Layout {...props} mode={{ kind: "loading", error: state.error.message }} />;
  const checkout = state.checkout;

  async function pay() {
    if (paying) return;
    setPaying(true);
    setPayError(null);
    track("paywall_pay_clicked", { plan: props.plan, interval: props.interval, trial: props.trial });
    const res = await checkout.confirm();
    if (res.type === "error") {
      setPayError(res.error.message);
      setPaying(false);
      return;
    }
    router.replace(`/welcome?session_id=${checkout.id}`);
  }

  const discount = checkout.discountAmounts?.[0] ?? null;

  return (
    <Layout
      {...props}
      mode={{
        kind: "ready",
        pay,
        paying,
        payError,
        discount: discount ? { label: discount.promotionCode ?? discount.displayName, amount: discount.amount } : null,
        dueToday: checkout.total.total.amount,
        applyCode: async (code: string) => {
          const r = await checkout.applyPromotionCode(code);
          return r.type === "error" ? r.error.message : null;
        },
        removeCode: async () => {
          await checkout.removePromotionCode();
        },
      }}
    />
  );
}

type LayoutProps = {
  plan: PaywallPlan;
  interval: PaywallInterval;
  setPlan: (p: PaywallPlan) => void;
  setBilling: (i: PaywallInterval) => void;
  trial: boolean;
  onSignOut: () => void;
};

type Mode =
  | { kind: "loading"; error: string | null }
  | { kind: "hosted" }
  | {
      kind: "ready";
      pay: () => void;
      paying: boolean;
      payError: string | null;
      discount: { label: string; amount: string } | null;
      dueToday: string;
      applyCode: (code: string) => Promise<string | null>;
      removeCode: () => Promise<void>;
    };

function Layout({ plan, interval, setPlan, setBilling, trial, onSignOut, mode }: LayoutProps & { mode: Mode }) {
  const [video, setVideo] = useState(false);
  // The website they typed on the sales page, if any: "Eos is ready to read
  // bloomyoga.com." Read after mount (it lives in this browser only).
  const [siteName, setSiteName] = useState("");
  useEffect(() => {
    const s = loadSiteIntent();
    if (s) setSiteName(siteLabel(s));
  }, []);
  const [hostedPending, setHostedPending] = useState(false);
  const [hostedError, setHostedError] = useState<string | null>(null);
  const info = PAYWALL_PLANS[plan];
  const charge = info.charge[interval];
  const endDate = useMemo(() => trialEndLabel(), []);
  const dueToday = mode.kind === "ready" ? mode.dueToday : trial ? "$0.00" : money(charge);

  async function openHosted() {
    setHostedPending(true);
    setHostedError(null);
    try {
      const res = await authFetch("/api/stripe/checkout", {
        method: "POST",
        body: JSON.stringify({ plan, interval, attribution: readAttribution() }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout didn't open.");
      window.location.href = data.url;
    } catch (err) {
      setHostedError(err instanceof Error ? err.message : "Checkout didn't open. Try again.");
      setHostedPending(false);
    }
  }

  const ctaLabel = trial ? "Pay $0 today. Start your free trial!" : `Pay ${money(charge)} today. Start your plan`;
  const busy = mode.kind === "ready" ? mode.paying : mode.kind === "hosted" ? hostedPending : true;
  const onCta = mode.kind === "ready" ? mode.pay : mode.kind === "hosted" ? openHosted : undefined;
  const ctaError = mode.kind === "ready" ? mode.payError : mode.kind === "hosted" ? hostedError : null;

  return (
    <div className="min-h-screen bg-paper text-slate font-body pb-32">
      {/* Top bar */}
      <header className="border-b border-line">
        <div className="max-w-[1320px] mx-auto h-16 px-5 sm:px-8 flex items-center justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element -- local /public asset */}
          <img src="/logo-lockup.png" alt="Campeos" style={{ height: 24, width: "auto" }} />
          <button onClick={onSignOut} className="text-sm text-muted hover:text-slate inline-flex items-center gap-2">
            Sign out
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 4h4v16h-4M10 17l5-5-5-5M15 12H3" />
            </svg>
          </button>
        </div>
      </header>

      <main className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        {/* LEFT */}
        <section className="px-5 sm:px-8 lg:pr-12 py-10 lg:border-r border-line">
          {siteName ? (
            <>
              <h1 className="text-[40px] sm:text-[52px] leading-[1.04] font-bold tracking-[-0.035em] [overflow-wrap:anywhere]">
                Eos is ready to read{" "}
                <span style={{ background: GRAD, WebkitBackgroundClip: "text", color: "transparent" }}>{siteName}.</span>
              </h1>
              <p className="mt-4 text-[18px] leading-relaxed text-muted">Start your free trial and get your whole launch tonight. $0 today.</p>
            </>
          ) : (
            <h1 className="text-[40px] sm:text-[52px] leading-[1.04] font-bold tracking-[-0.035em]">
              Your next launch,{" "}
              <span style={{ background: GRAD, WebkitBackgroundClip: "text", color: "transparent" }}>written for you.</span>
            </h1>
          )}

          <button onClick={() => setVideo(true)} className="mt-6 inline-flex items-center gap-3 text-left text-[17px] font-semibold underline underline-offset-4 hover:opacity-80">
            <span className="inline-flex items-center justify-center w-10 h-7 rounded-lg bg-[#FF0000]">
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 1.5v9l7.5-4.5z" fill="#FFFFFF" />
              </svg>
            </span>
            See the power of Campeos (click here)
          </button>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              "100% no-risk free trial",
              `Pay nothing for the first ${TRIAL_DAYS} days`,
              "Cancel anytime, from Settings",
            ].map((t, i) =>
              !trial && i < 2 ? null : (
                <div key={t} className="flex items-start gap-2.5 text-[16px] font-medium leading-snug">
                  <CheckCircle />
                  {t}
                </div>
              )
            )}
          </div>

          <h2 className="mt-10 text-[26px] font-bold tracking-[-0.02em]">Payment</h2>
          <div className="mt-4">
            {mode.kind === "ready" ? (
              <PaymentElement options={{ layout: "tabs" }} />
            ) : mode.kind === "hosted" ? (
              <p className="text-[15px] text-muted leading-relaxed">You&apos;ll add your card on Stripe&apos;s secure page when you press the button below.</p>
            ) : mode.error ? (
              <div className="px-4 py-3 rounded-xl bg-warnBg text-warnFg text-sm">{mode.error} Refresh the page to try again.</div>
            ) : (
              <div className="space-y-3 animate-pulse" aria-label="Loading the payment form">
                <div className="h-12 rounded-xl bg-ivory" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-12 rounded-xl bg-ivory" />
                  <div className="h-12 rounded-xl bg-ivory" />
                </div>
                <div className="h-12 rounded-xl bg-ivory" />
              </div>
            )}
          </div>
          <p className="mt-4 text-[14px] text-muted leading-relaxed">
            By starting, you allow Campeos to charge your card {trial ? "when your free trial ends and " : ""}each {interval === "yearly" ? "year" : "month"} after, under our{" "}
            <a href="/terms" className="underline">Terms</a>, until you cancel.
          </p>

          <h2 className="mt-10 text-[26px] font-bold tracking-[-0.02em]">Order summary</h2>
          <div className="mt-4 rounded-2xl border border-line p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-bold uppercase tracking-wide text-[15px]">{info.name}</div>
                <div className="text-muted text-[15px] mt-0.5">{interval === "yearly" ? "Yearly" : "Monthly"}</div>
              </div>
              <div className="font-semibold text-[18px]">US{money(charge)}.00</div>
            </div>
            {mode.kind === "ready" && mode.discount && (
              <div className="flex items-center justify-between gap-4 mt-3 text-[15px]">
                <span className="text-muted">
                  Discount ({mode.discount.label}){" "}
                  <button onClick={() => mode.removeCode()} className="underline ml-1">Remove</button>
                </span>
                <span className="font-semibold">-{mode.discount.amount}</span>
              </div>
            )}
            <div className="h-px bg-line my-4" />
            <div className="flex items-center justify-between gap-4">
              <div className="font-bold text-[18px]">Due today</div>
              <div className="font-bold text-[22px]">US{dueToday}</div>
            </div>
            {trial && (
              <p className="mt-2 text-[15px]">
                Then US{money(charge)}.00 on {endDate}
                {mode.kind === "ready" && mode.discount ? ", before any discount" : ""}
              </p>
            )}
            <p className="mt-3 text-[14px] font-bold leading-relaxed">
              {trial
                ? "Cancel anytime from Settings, without talking to anyone, and you'll never be charged."
                : "Cancel anytime from Settings, without talking to anyone."}
            </p>
          </div>

          {mode.kind === "ready" && !mode.discount && <DiscountCode apply={mode.applyCode} />}

          <p className="mt-6 text-[16px] font-semibold">
            Secure payments processed by <span style={{ color: "#635BFF", fontWeight: 800, letterSpacing: "-0.02em" }}>stripe</span>
          </p>
        </section>

        {/* RIGHT */}
        <section className="px-5 sm:px-8 lg:pl-12 py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[30px] font-bold tracking-[-0.02em]">Choose a plan</h2>
            <div className="inline-flex p-1 rounded-xl border border-line bg-ivory">
              {(["monthly", "yearly"] as PaywallInterval[]).map((i) => (
                <button
                  key={i}
                  onClick={() => setBilling(i)}
                  className={`h-10 px-4 rounded-lg text-[15px] font-semibold ${interval === i ? "bg-white shadow-sm text-slate" : "text-muted"}`}
                >
                  {i === "monthly" ? "Monthly" : (
                    <>
                      Yearly <span className="ml-1 text-[12px] px-2 py-0.5 rounded-md text-white" style={{ background: GRAD }}>Save up to ${MAX_YEARLY_SAVING}</span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(["starter", "pro"] as PaywallPlan[]).map((p) => {
              const c = PAYWALL_PLANS[p];
              const on = p === plan;
              const pro = p === "pro";
              // Pro is always the purple card (like the sales page and
              // /pricing); the picked plan gets a ring and a check.
              const PRO_BG = "radial-gradient(80% 55% at 100% 0%, rgba(255,79,200,.45) 0%, rgba(255,79,200,0) 60%), linear-gradient(160deg,#4C1D95 0%,#6D28D9 45%,#9333EA 75%,#A21CAF 100%)";
              return (
                <button
                  key={p}
                  onClick={() => setPlan(p)}
                  aria-pressed={on}
                  className={`relative text-left rounded-2xl p-6 transition ${pro ? "text-white" : on ? "border-2 border-transparent" : "border border-line hover:border-[#C9C3D6]"}`}
                  style={
                    pro
                      ? { background: PRO_BG, boxShadow: on ? "0 0 0 3px #FFFFFF, 0 0 0 6px #A855F7, 0 28px 56px -28px rgba(109,40,217,.8)" : "0 24px 48px -32px rgba(109,40,217,.7)" }
                      : on
                        ? { background: `linear-gradient(#fff,#fff) padding-box, ${GRAD} border-box`, boxShadow: "0 24px 48px -32px rgba(155,31,214,.6)" }
                        : undefined
                  }
                >
                  {pro && (
                    <span className="absolute top-5 right-5 text-[12px] font-semibold px-2.5 py-1 rounded-full text-white" style={{ background: "rgba(255,255,255,.18)", border: "1px solid rgba(255,255,255,.3)" }}>
                      Best value
                    </span>
                  )}
                  {on && (
                    <span aria-hidden="true" className="absolute bottom-5 right-5 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: pro ? "#FFFFFF" : GRAD }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={pro ? "#6D28D9" : "#FFFFFF"} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                    </span>
                  )}
                  <div className="text-[20px] font-semibold">{c.name}</div>
                  <div className="mt-3">
                    <span className="text-[44px] font-bold tracking-[-0.04em]">${c.perMonth[interval]}</span>
                    <span className={`text-[18px] ${pro ? "text-[#E9DDFF]" : "text-muted"}`}> / month</span>
                  </div>
                  <div className={`text-[14px] mt-1 ${pro ? "text-[#E9DDFF]" : "text-muted"}`}>{interval === "yearly" ? `Billed yearly at ${money(c.charge.yearly)}` : c.tagline}</div>
                </button>
              );
            })}
          </div>

          <ChannelsIncluded className="mt-8" />

          <h3 className="mt-10 text-[24px] font-bold tracking-[-0.02em]">Features</h3>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {plan === "pro" && (
              <li className="flex items-start gap-3 text-[16px] font-semibold sm:col-span-2">
                <Tick />
                Everything in Starter, plus:
              </li>
            )}
            {info.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-[16px]">
                <Tick />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-3">
            {faq(trial, endDate, info.name, money(charge), interval).map(([q, a]) => (
              <Faq key={q} q={q} a={a} />
            ))}
          </div>
        </section>
      </main>

      {/* Bottom bar, always on screen */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-line bg-white/95 backdrop-blur">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-end gap-3 sm:gap-6">
          <p className="text-[14px] sm:text-[15px] text-muted text-center sm:text-right">
            {trial ? (
              <>
                Your {TRIAL_DAYS}-day trial is <b className="text-slate">100% free</b>, ending <b className="text-slate">{endDate}</b>. Cancel anytime from Settings.
              </>
            ) : (
              <>
                <b className="text-slate">{info.name}</b>, {money(charge)} a {interval === "yearly" ? "year" : "month"}. Cancel anytime from Settings.
              </>
            )}
          </p>
          <div className="flex flex-col items-center sm:items-end gap-1 w-full sm:w-auto">
            <button
              onClick={onCta}
              disabled={busy || !onCta}
              className="w-full sm:w-auto h-14 px-7 rounded-xl text-white text-[16px] font-bold disabled:opacity-60 inline-flex items-center justify-center gap-2"
              style={{ background: GRAD }}
            >
              {busy && mode.kind !== "loading" ? "Starting..." : ctaLabel}
            </button>
            {ctaError && <span role="alert" className="text-[13px] text-dangerFg">{ctaError}</span>}
          </div>
        </div>
      </div>

      {video && <VideoModal onClose={() => setVideo(false)} />}
    </div>
  );
}

function faq(trial: boolean, endDate: string, planName: string, price: string, interval: PaywallInterval): [string, string][] {
  const per = interval === "yearly" ? "year" : "month";
  return [
    [
      "Am I going to be charged today?",
      trial
        ? `No. You pay $0 today. Your card is first charged ${price} on ${endDate}, and only if you keep your plan. Cancel before then from Settings and you won't pay anything. Your bank may show a small check from Stripe to confirm the card is real. It's not a charge, and it goes away on its own.`
        : `Yes. You've had a free trial before, so ${planName} starts today at ${price} a ${per}. You can cancel anytime from Settings.`,
    ],
    [
      "Can I trust Campeos?",
      "Campeos is built by Ajay Sharma and run by his UK company, Campeos Solutions LTD. Payments go through Stripe, so we never see or store your card number. Questions? Email ajay@ajaysharma.co and you'll get a real person.",
    ],
    [
      "What's the difference between Starter and Pro?",
      "Starter gives you 3 full campaigns a month and 2 saved offers. Pro is unlimited campaigns, offers, winners and sales calls, for up to 5 people, plus priority support and a personal review of your first launch. You can switch plans anytime.",
    ],
    [
      "What do I get in a campaign?",
      "Every email, text, ad and post for your launch, laid out day by day with send times. It's written from your offer, your website, your reviews and your past winners, so it sounds like you.",
    ],
    [
      "How do I cancel?",
      "Go to Settings and press Manage billing, then Cancel. No calls, no forms. If you cancel during your trial, you're never charged.",
    ],
    [
      "How can I delete my account?",
      "Go to Settings and press Delete account. It deletes your account, offers and campaigns for good. This can't be undone. If you have a plan, cancel it in Manage billing first.",
    ],
  ];
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-line">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full flex items-center justify-between gap-4 text-left px-6 py-5">
        <span className="text-[18px] font-semibold">{q}</span>
        <span className="text-[24px] leading-none text-muted" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && <p className="px-6 pb-6 -mt-1 text-[16px] text-muted leading-relaxed max-w-[640px]">{a}</p>}
    </div>
  );
}

function DiscountCode({ apply }: { apply: (code: string) => Promise<string | null> }) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!open)
    return (
      <button onClick={() => setOpen(true)} className="mt-5 inline-flex items-center gap-2 text-[16px] font-medium hover:opacity-80">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2-5.4A8.4 8.4 0 1 1 21 11.5z" />
        </svg>
        Have a discount code?
      </button>
    );
  return (
    <form
      className="mt-5 flex gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!code.trim()) return;
        setPending(true);
        setError(await apply(code.trim()));
        setPending(false);
      }}
    >
      <div className="flex-1">
        <input
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError(null);
          }}
          placeholder="Discount code"
          className="w-full h-12 px-4 rounded-xl border border-line text-[16px]"
          autoFocus
        />
        {error && <p className="mt-1 text-[13px] text-dangerFg">{error}</p>}
      </div>
      <button disabled={pending} className="h-12 px-5 rounded-xl bg-slate text-white font-semibold disabled:opacity-60">
        {pending ? "..." : "Apply"}
      </button>
    </form>
  );
}

function VideoModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(23,19,31,0.55)] backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="See the power of Campeos" onClick={(e) => e.stopPropagation()} className="w-full max-w-[960px] bg-white rounded-3xl p-5 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-5">
          <h2 className="text-[24px] sm:text-[30px] font-bold tracking-[-0.02em]">See the power of Campeos (play the video)</h2>
          <button onClick={onClose} aria-label="Close" className="shrink-0 w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-ivory">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <HeroVideo glow={false} />
      </div>
    </div>
  );
}

function CheckCircle() {
  return (
    <svg className="shrink-0 mt-0.5" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M7.5 12.5l3 3 6-6.5" />
    </svg>
  );
}

function Tick() {
  return (
    <span className="shrink-0 mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-md text-white" style={{ background: GRAD }}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12l5 5L20 7" />
      </svg>
    </span>
  );
}
