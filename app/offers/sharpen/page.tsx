"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/firebase/AuthProvider";
import { useRequireAccess } from "@/lib/firebase/useRequireAccess";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Offer, listOffers, updateOffer } from "@/lib/firebase/offers";
import { listInsights } from "@/lib/firebase/insights";
import { insightLines } from "@/lib/insights/ui";
import { getBusinessProfile } from "@/lib/firebase/businessProfile";
import { authFetch } from "@/lib/firebase/authFetch";
import { priceLabel } from "@/lib/onboarding/answers";
import type { OfferContext } from "@/lib/ai/prompts";
import {
  BAR_KEYS,
  BAR_LABELS,
  LEVER_KEYS,
  LEVER_META,
  type LeverKey,
  type SharpenPick,
  type SharpenPlan,
  type SharpenedOffer,
} from "@/lib/sharpen/types";
import {
  barValues,
  baseScoreOf,
  cardFor,
  customPick,
  fillLine,
  hasPlaceholder,
  pickFromOption,
  sameOfferName,
  scoreOf,
} from "@/lib/sharpen/logic";
import { OfferCardView } from "@/components/sharpen/OfferCardView";
import { ScoreRing } from "@/components/sharpen/ScoreRing";
import { SharpenCampaigns } from "@/components/sharpen/SharpenCampaigns";
import { burstConfetti } from "@/lib/confetti";
import { SharpenLoader } from "@/components/sharpen/SharpenLoader";

// The Offer Sharpener (/offers/sharpen?id=...). Grades an offer, then
// either makes every pick in one tap ("Fix it for me") or walks through
// 8 levers, 3 options each. Ends on a reveal, then a promise check:
// only promises the user ticks are saved as kept, and only kept ones
// ever reach the copy prompts (lib/ai/prompts.ts sharpenedForPrompt).
//
// Saving writes offers/{id}.sharpened (and the new name, if they picked
// one). Campaigns already built keep their own copy of the old offer;
// the saved screen offers to make new versions of them.

type Screen = "loading" | "ask" | "error" | "start" | "working" | "lever" | "reveal" | "confirm" | "saved";
type Choice = { kind: "opt"; i: number } | { kind: "custom" } | { kind: "none" };

const LETTERS = ["A", "B", "C", "D", "E"];
const GRADIENT = "bg-gradient-to-r from-clay to-pink";
// Bright page with a soft pink/purple glow rising from the bottom.
// Kept faint on purpose: a hint of color, not a wash.
const LIGHT_BG =
  "radial-gradient(60% 45% at 12% 105%, rgba(236,72,153,.08), transparent 70%)," +
  "radial-gradient(60% 45% at 88% 105%, rgba(124,58,237,.09), transparent 70%)," +
  "linear-gradient(to top, #FBF9FE 0%, #FFFFFF 50%)";
// White card with a soft, slightly violet shadow (no grey boxes).
const CARD = "bg-white/90 backdrop-blur border border-white rounded-[28px] shadow-[0_20px_60px_-28px_rgba(91,33,182,.28)]";

export default function SharpenPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <SharpenInner />
    </Suspense>
  );
}

function SharpenInner() {
  const { user } = useAuth();
  const { ready } = useRequireAccess();
  const params = useSearchParams();
  const offerId = params.get("id");

  const [offer, setOffer] = useState<Offer | null>(null);
  const [originalName, setOriginalName] = useState("");
  const [plan, setPlan] = useState<SharpenPlan | null>(null);
  const [screen, setScreen] = useState<Screen>("loading");
  const [errorText, setErrorText] = useState("");
  const [lever, setLever] = useState(0);
  const [choices, setChoices] = useState<Partial<Record<LeverKey, Choice>>>({});
  const [fills, setFills] = useState<Partial<Record<LeverKey, string>>>({});
  const [customs, setCustoms] = useState<Partial<Record<LeverKey, string>>>({});
  const [unkept, setUnkept] = useState<Partial<Record<LeverKey, boolean>>>({});
  const [more, setMore] = useState<Partial<Record<LeverKey, boolean>>>({});
  const [nameIdx, setNameIdx] = useState(-1);
  const [working, setWorking] = useState(0);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedOffer, setSavedOffer] = useState<OfferContext | null>(null);
  const loadToken = useRef(0);
  // Material gathered once, then reused when the user answers the 3 questions.
  const ctx = useRef<{ salesPage?: string; proof: string[] }>({ proof: [] });
  const [answers, setAnswers] = useState({ bestResult: "", different: "", objection: "" });
  const ringRef = useRef<HTMLDivElement>(null);
  // The start screen's bars grow in, one after another, right after it shows.
  const [barsIn, setBarsIn] = useState(false);

  // ---------- load the offer, then ask the AI for the plan ----------
  async function load() {
    if (!user) return;
    if (!offerId) {
      setErrorText("We couldn't find that offer.");
      setScreen("error");
      return;
    }
    const token = ++loadToken.current;
    setScreen("loading");
    setErrorText("");
    try {
      const list = await listOffers(user.uid);
      const found = list.find((o) => o.id === offerId);
      if (token !== loadToken.current) return;
      if (!found) {
        setErrorText("We couldn't find that offer.");
        setScreen("error");
        return;
      }
      setOffer(found);
      setOriginalName(found.name);
      // Real proof and the sales page make the options specific. Both are
      // best-effort: the plan still works without them.
      const [insights, profile] = await Promise.all([
        listInsights(user.uid).catch(() => []),
        getBusinessProfile(user.uid).catch(() => null),
      ]);
      const proof = insightLines(user.uid, insights).proof.slice(0, 15);
      // The saved sales page belongs to the offer from onboarding only.
      const p = profile as { name?: string; salesPage?: string } | null;
      const salesPage = p?.salesPage && sameOfferName(p.name ?? "", found.name) ? p.salesPage : undefined;
      ctx.current = { salesPage, proof };
      // Their best real result is usually already saved as proof.
      setAnswers((a) => (a.bestResult ? a : { ...a, bestResult: proof[0] ?? "" }));
      setScreen("ask");
    } catch {
      if (token !== loadToken.current) return;
      setErrorText("We couldn't load this offer right now. Try again in a moment.");
      setScreen("error");
    }
  }

  // ---------- ask the AI (after the 3 questions) ----------
  async function writePlan(skip = false) {
    if (!user || !offer) return;
    const token = ++loadToken.current;
    setScreen("loading");
    setErrorText("");
    const found = offer;
    const { salesPage, proof } = ctx.current;
    const a = skip ? {} : answers;
    try {
      const res = await authFetch("/api/sharpen-offer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          offer: {
            name: found.name,
            price: found.price,
            billing: found.billing || undefined,
            audience: found.audience,
            whatTheyGet: found.whatTheyGet,
          },
          salesPage,
          proof,
          answers: a,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (token !== loadToken.current) return;
      if (!res.ok || !data.ok || !data.plan) {
        setErrorText(
          res.status === 429 && data.error
            ? data.error
            : data.reason === "too_thin"
              ? "Add a name and what they get to this offer first."
              : "We couldn't read this offer right now. Try again in a moment."
        );
        setScreen("error");
        return;
      }
      setPlan(data.plan as SharpenPlan);
      setScreen("start");
    } catch {
      if (token !== loadToken.current) return;
      setErrorText("We couldn't read this offer right now. Try again in a moment.");
      setScreen("error");
    }
  }

  useEffect(() => {
    if (!ready || !user) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, user, offerId]);

  // ---------- derived ----------
  const picks = useMemo(() => {
    const out: Partial<Record<LeverKey, SharpenPick>> = {};
    if (!plan) return out;
    for (const k of LEVER_KEYS) {
      const c = choices[k];
      if (!c || c.kind === "none") continue;
      const p = c.kind === "custom" ? customPick(customs[k] ?? "") : plan.levers[k][c.i] ? pickFromOption(plan.levers[k][c.i], fills[k]) : null;
      if (p) out[k] = { ...p, kept: !unkept[k] };
    }
    return out;
  }, [plan, choices, fills, customs, unkept]);

  const baseScore = plan ? baseScoreOf(plan.base) : 0;
  const liveScore = scoreOf(baseScore, picks, true);
  const keptScore = scoreOf(baseScore, picks);
  const price = offer ? priceLabel(offer.price, offer.billing) : "";

  useEffect(() => {
    if (screen !== "start") {
      setBarsIn(false);
      return;
    }
    const t = setTimeout(() => setBarsIn(true), 60);
    return () => clearTimeout(t);
  }, [screen]);

  // ---------- reveal animation ----------
  function playReveal() {
    setShown(baseScore);
    setPhase(0);
    setScreen("reveal");
  }
  useEffect(() => {
    if (screen !== "reveal" || phase !== 0) return;
    const t = setTimeout(() => setPhase(1), 500);
    return () => clearTimeout(t);
  }, [screen, phase]);
  // Counts up fast, then slows as it lands (ease-out), like a slot settling.
  useEffect(() => {
    if (screen !== "reveal" || phase !== 1 || shown >= liveScore) return;
    const t = setTimeout(() => setShown((s) => Math.min(liveScore, s + Math.max(1, Math.ceil((liveScore - s) / 7)))), 45);
    return () => clearTimeout(t);
  }, [screen, phase, shown, liveScore]);
  // The moment it lands: the ring bounces and confetti bursts out of it.
  const landed = screen === "reveal" && phase === 1 && shown >= liveScore;
  useEffect(() => {
    if (!landed) return;
    const el = ringRef.current;
    if (!el) return;
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches && typeof el.animate === "function") {
      el.animate([{ transform: "scale(1)" }, { transform: "scale(1.07)" }, { transform: "scale(1)" }], { duration: 520, easing: "cubic-bezier(.34,1.56,.64,1)" });
    }
    burstConfetti(el);
    const t = setTimeout(() => burstConfetti(el), 180);
    return () => clearTimeout(t);
  }, [landed]);

  // ---------- "Fix it for me": the strongest option on every lever ----------
  function startAuto() {
    setChoices({});
    setFills({});
    setCustoms({});
    setUnkept({});
    setWorking(0);
    setScreen("working");
  }
  useEffect(() => {
    if (screen !== "working" || !plan) return;
    if (working >= LEVER_KEYS.length) {
      const t = setTimeout(playReveal, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      const k = LEVER_KEYS[working];
      setChoices((c) => ({ ...c, [k]: plan.levers[k].length ? { kind: "opt", i: 0 } : { kind: "none" } }));
      setWorking((w) => w + 1);
    }, 380);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, working, plan]);

  // ---------- save ----------
  async function save() {
    if (!offer || !plan || saving) return;
    setSaving(true);
    setSaveError(null);
    const clean: Partial<Record<LeverKey, SharpenPick>> = {};
    for (const k of LEVER_KEYS) {
      const p = picks[k];
      if (!p) continue;
      // Firestore refuses undefined, so only set `custom` when it's true.
      clean[k] = { title: p.title, text: p.text, deliver: p.deliver, impact: p.impact, kept: p.kept, ...(p.custom ? { custom: true } : {}) };
    }
    const sharpened: SharpenedOffer = { baseScore, score: keptScore, picks: clean, sharpenedAt: new Date().toISOString() };
    const updated: OfferContext = {
      name: nameIdx >= 0 && plan.names[nameIdx] ? plan.names[nameIdx] : offer.name,
      price: offer.price,
      billing: offer.billing || undefined,
      audience: offer.audience,
      whatTheyGet: offer.whatTheyGet,
      tone: offer.tone,
      readingLevel: offer.readingLevel || undefined,
      fromName: offer.fromName || undefined,
      sharpened,
    };
    try {
      await updateOffer(offer.id, updated);
      setSavedOffer(updated);
      setScreen("saved");
    } catch {
      setSaveError("Couldn't save that. Try again.");
    } finally {
      setSaving(false);
    }
  }

  if (!ready) return <LoadingScreen />;

  const current = LEVER_KEYS[lever];
  const meta = LEVER_META[current];

  return (
    <div
      className="min-h-screen font-body pb-10 text-slate"
      style={{ background: LIGHT_BG, backgroundAttachment: "fixed" }}
    >
      {/* floating header */}
      <div className="px-3 sm:px-6 pt-3 sm:pt-5">
        <div
          className="max-w-6xl mx-auto flex items-center justify-between gap-4 h-14 pl-5 pr-2 rounded-full border backdrop-blur-xl bg-white/85 border-white shadow-[0_8px_30px_-12px_rgba(91,33,182,.18)]"
        >
          <div className="flex items-center gap-3">
            <span className="font-display font-extrabold tracking-tight text-[17px]">Campeos</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[13px] font-semibold bg-agentWash text-clay">
              <Sparkle size={14} />
              No-Brainer
            </span>
          </div>
          <Link
            href="/offers"
            className="h-10 px-4 rounded-full text-sm font-semibold inline-flex items-center text-muted hover:bg-ivory"
          >
            Exit
          </Link>
        </div>
      </div>

      {/* ============ LOADING ============ */}
      {screen === "loading" && (
        <SharpenLoader offerName={offer?.name} />
      )}

      {/* ============ ERROR ============ */}
      {screen === "error" && (
        <div className="max-w-md mx-auto px-6 py-28 flex flex-col items-center gap-5 text-center">
          <h1 className="font-serif text-4xl leading-tight">Hmm.</h1>
          <p className="text-muted">{errorText}</p>
          <div className="flex gap-3">
            <button onClick={load} className={`h-11 px-5 rounded-xl ${GRADIENT} text-white font-semibold`}>
              Try again
            </button>
            <Link href="/offers" className="h-11 px-5 rounded-xl border border-line bg-paper font-semibold inline-flex items-center">
              Back to offers
            </Link>
          </div>
        </div>
      )}

      {/* ============ ASK ============ */}
      {screen === "ask" && offer && (
        <div className="max-w-xl mx-auto px-5 sm:px-8 py-10 sm:py-14 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="font-serif text-4xl sm:text-5xl leading-tight tracking-tight">3 quick questions.</h1>
            <p className="text-lg text-muted">
              Your real answers make the offer sharp. Skip any you don&rsquo;t know.
            </p>
          </div>
          <div className={`${CARD} p-5 sm:p-6 flex flex-col gap-5`}>
            {(
              [
                ["bestResult", "What's the best result a client got?", "e.g. Sarah sold 14 spots in 5 days from an old list"],
                ["different", "What do you do that others don't?", "e.g. We write and schedule it all for you"],
                ["objection", "Why do people say no?", "e.g. They think it won't work for their small list"],
              ] as const
            ).map(([key, label, ph]) => (
              <label key={key} className="flex flex-col gap-1.5">
                <span className="text-[15px] font-bold">{label}</span>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={answers[key]}
                  onChange={(e) => setAnswers((a) => ({ ...a, [key]: e.target.value }))}
                  placeholder={ph}
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-clay/30"
                />
              </label>
            ))}
          </div>
          <div className="flex gap-3 items-center flex-wrap">
            <button onClick={() => writePlan()} className={`inline-flex items-center gap-2.5 h-14 px-7 rounded-2xl ${GRADIENT} text-white text-lg font-bold shadow-lg shadow-clay/30`}>
              <Sparkle />
              Make it a no-brainer
            </button>
            <button onClick={() => writePlan(true)} className="h-14 px-5 rounded-2xl text-base font-semibold text-muted hover:bg-white/70">
              Skip
            </button>
          </div>
        </div>
      )}

      {/* ============ START ============ */}
      {screen === "start" && plan && offer && (
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 flex flex-wrap gap-12 items-center">
          <div className="flex-[999_1_420px] min-w-0 flex flex-col gap-6">
            <h1 className="font-serif text-5xl sm:text-6xl leading-none tracking-tight">
              Your offer
              <br />
              scores <span className={baseScore < 40 ? "text-[#EA580C]" : "text-clay"}>{baseScore}</span>.
            </h1>
            <p className="text-xl text-muted">
              {baseScore < 40
                ? "Good product. Weak offer. Let's fix that."
                : baseScore < 70
                  ? "Not bad. Let's make it a no-brainer."
                  : "Strong already. Let's make it stronger."}
            </p>
            <div className="flex gap-3 flex-wrap">
              <button onClick={startAuto} className={`inline-flex items-center gap-2.5 h-14 px-7 rounded-2xl ${GRADIENT} text-white text-lg font-bold shadow-lg shadow-clay/30`}>
                <Sparkle />
                Fix it for me
              </button>
              <button
                onClick={() => {
                  setLever(0);
                  setScreen("lever");
                }}
                className="h-14 px-7 rounded-2xl border border-white bg-white/90 text-lg font-bold shadow-[0_8px_28px_-16px_rgba(23,19,31,.25)] hover:shadow-[0_14px_36px_-16px_rgba(91,33,182,.3)]"
              >
                I&rsquo;ll pick
              </button>
            </div>
            <p className="text-sm text-muted">One tap. You check every promise first.</p>
            {offer.sharpened && (
              <p className="text-sm text-faint">Last time it scored {offer.sharpened.score}. This starts fresh.</p>
            )}
          </div>

          <div className={`flex-[1_1_380px] min-w-0 max-w-md ${CARD} p-6 flex flex-col gap-4`}>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-faint">
                {offer.name}
                {price ? ` · ${price}` : ""}
              </div>
              <div className="text-base font-semibold mt-1.5 text-muted">{offer.whatTheyGet || offer.audience}</div>
            </div>
            <div className="h-px bg-line" />
            {BAR_KEYS.map((b, i) => {
              const v = Math.max(1, Math.min(10, Math.round(plan.base[b].score)));
              return (
                <div key={b} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-baseline gap-3">
                    <span className="text-sm font-bold">
                      {BAR_LABELS[b]} <span className={`ml-1 text-xs font-extrabold ${barText(v)}`}>{v}/10</span>
                    </span>
                    <span className="text-[13px] font-semibold text-muted text-right">{plan.base[b].why}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F1ECF8] overflow-hidden">
                    <div
                      className="h-2 rounded-full transition-[width] duration-700 ease-out"
                      style={{ width: barsIn ? `${v * 10}%` : "0%", background: barColor(v), transitionDelay: `${150 + i * 120}ms` }}
                    />
                  </div>
                </div>
              );
            })}
            <p className="text-xs text-faint">How we score: the 5 things every buyer weighs before they pay.</p>
          </div>
        </div>
      )}

      {/* ============ WORKING ============ */}
      {screen === "working" && plan && (
        <div className="max-w-xl mx-auto px-6 py-14 flex flex-col items-center gap-6 text-center">
          <div className="text-sm font-bold uppercase tracking-wider text-clay">Fixing your offer</div>
          <div className="font-serif text-8xl sm:text-9xl leading-none tracking-tighter">{liveScore}</div>
          <div className={`w-full flex flex-col gap-1 p-5 ${CARD} text-left`}>
            {LEVER_KEYS.map((k, i) => {
              const done = i < working;
              const p = picks[k];
              return (
                <div key={k} className={`flex items-center gap-3.5 py-2 transition-opacity duration-300 ${i <= working ? "opacity-100" : "opacity-35"}`}>
                  <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white transition-colors ${done ? "bg-clay" : "bg-line"}`}>
                    {done && <CheckIcon size={12} />}
                  </span>
                  <span className="w-24 shrink-0 text-sm font-bold">{LEVER_META[k].name}</span>
                  <span className="flex-1 min-w-0 text-sm text-muted truncate">{done ? p?.title ?? "Skipped" : ""}</span>
                  <span className="text-[13px] font-extrabold text-emerald-700">{done && p ? `+${p.impact}` : ""}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============ LEVER ============ */}
      {screen === "lever" && plan && offer && (
        <LeverScreen
          plan={plan}
          offer={offer}
          price={price}
          leverIndex={lever}
          choices={choices}
          fills={fills}
          customs={customs}
          showAll={!!more[current]}
          picks={picks}
          liveScore={liveScore}
          baseScore={baseScore}
          onJump={(i) => setLever(i)}
          onChoose={(c) => setChoices((prev) => ({ ...prev, [current]: c }))}
          onFill={(v) => setFills((prev) => ({ ...prev, [current]: v }))}
          onCustom={(v) => setCustoms((prev) => ({ ...prev, [current]: v }))}
          onShowMore={() => setMore((prev) => ({ ...prev, [current]: true }))}
          onBack={() => (lever === 0 ? setScreen("start") : setLever(lever - 1))}
          onNext={() => (lever < LEVER_KEYS.length - 1 ? setLever(lever + 1) : playReveal())}
          onSkip={() => {
            setChoices((prev) => ({ ...prev, [current]: { kind: "none" } }));
            if (lever < LEVER_KEYS.length - 1) setLever(lever + 1);
            else playReveal();
          }}
          title={meta.title}
          sub={meta.sub}
        />
      )}

      {/* ============ REVEAL ============ */}
      {screen === "reveal" && plan && offer && (
        // One screen on a laptop: score on the left, the new offer on the
        // right, buttons always in view. Stacks (and scrolls) on a phone.
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 lg:py-0 lg:min-h-[calc(100svh-96px)] flex items-center">
          <div className="w-full grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-x-14 gap-y-8 items-center">
            {/* left top: the score. On a phone the order is score, offer, buttons. */}
            <div className="lg:col-start-1 lg:row-start-1 lg:self-end flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
              <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white/90 border border-white shadow-sm text-[13px] font-bold text-clay">
                <Sparkle size={14} />
                No-brainer made
              </span>

              <div className={`transition-opacity duration-700 ${phase ? "opacity-100" : "opacity-0"}`}>
                <h1 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-tight [text-wrap:balance]">
                  {liveScore >= 70 ? <>Now it&rsquo;s a <span className="whitespace-nowrap">no-brainer.</span></> : "Much stronger."}
                </h1>
                <p className="text-lg text-muted mt-2">Same product. Same price.</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div ref={ringRef} className="shrink-0">
                  <ScoreRing value={shown} />
                </div>
                <div className="flex flex-col items-center sm:items-start gap-3">
                  {/* pops in with a little overshoot once the score lands */}
                  <span
                    className={`px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-extrabold transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${
                      landed ? "opacity-100 scale-100" : "opacity-0 scale-50"
                    }`}
                  >
                    +{Math.max(0, liveScore - baseScore)} points
                  </span>
                  <div className={`max-w-[260px] flex flex-col gap-1 text-center sm:text-left transition-opacity duration-700 ${phase ? "opacity-100" : "opacity-0"}`}>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">Before: {baseScore}</span>
                    {/* a line draws through the old offer once the new score lands */}
                    <span className="text-sm text-faint line-clamp-2">
                      <span
                        className="[box-decoration-break:clone] [-webkit-box-decoration-break:clone] bg-no-repeat transition-[background-size] duration-700 ease-out delay-300"
                        style={{
                          backgroundImage: "linear-gradient(currentColor, currentColor)",
                          backgroundPosition: "0 55%",
                          backgroundSize: landed ? "100% 1.5px" : "0% 1.5px",
                        }}
                      >
                        {offer.whatTheyGet || offer.name}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* right: the new offer */}
            <div
              className={`lg:col-start-2 lg:row-start-1 lg:row-span-2 ${CARD} p-6 lg:p-7 ring-1 ring-clay/25 transition-all duration-700 ${
                phase ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-[.97]"
              }`}
            >
              <OfferCardView card={cardFor(offer, picks)} price={price} name={nameIdx >= 0 ? plan.names[nameIdx] : offer.name} reveal={phase === 1} />
            </div>
            {/* left bottom: the buttons */}
            <div className={`lg:col-start-1 lg:row-start-2 lg:self-start flex items-center gap-5 flex-wrap justify-center lg:justify-start transition-opacity duration-700 delay-200 ${phase ? "opacity-100" : "opacity-0"}`}>
                <button onClick={() => setScreen("confirm")} className={`inline-flex items-center gap-2.5 h-14 px-8 rounded-2xl ${GRADIENT} text-white text-lg font-bold shadow-lg shadow-clay/30`}>
                  Looks great. Next.
                  <ArrowIcon />
                </button>
                <button
                  onClick={() => {
                    setLever(0);
                    setScreen("lever");
                  }}
                  className="text-[15px] font-semibold text-muted p-2"
                >
                  Change a pick
                </button>
            </div>

          </div>
        </div>
      )}

      {/* ============ CONFIRM ============ */}
      {screen === "confirm" && plan && offer && (
        <ConfirmScreen
          plan={plan}
          offer={offer}
          picks={picks}
          choices={choices}
          fills={fills}
          keptScore={keptScore}
          nameIdx={nameIdx}
          saving={saving}
          saveError={saveError}
          onToggle={(k) => setUnkept((prev) => ({ ...prev, [k]: !prev[k] }))}
          onFill={(k, v) => setFills((prev) => ({ ...prev, [k]: v }))}
          onName={setNameIdx}
          onEdit={(k) => {
            setLever(LEVER_KEYS.indexOf(k));
            setScreen("lever");
          }}
          onSave={save}
        />
      )}

      {/* ============ SAVED ============ */}
      {screen === "saved" && savedOffer && offer && (
        <div className="max-w-2xl mx-auto px-5 sm:px-8 py-14 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center">
              <CheckIcon size={22} />
            </span>
            <h1 className="font-serif text-5xl leading-none tracking-tight">Saved. It scores {keptScore}.</h1>
            <p className="text-lg text-muted">Every new campaign you build from this offer uses it.</p>
          </div>
          <SharpenCampaigns uid={user!.uid} offerId={offer.id} oldName={originalName} offer={savedOffer} />
          <div className="flex gap-3 flex-wrap">
            <Link href="/campaigns" className={`h-12 px-6 rounded-xl ${GRADIENT} text-white font-semibold inline-flex items-center`}>
              Build a new campaign
            </Link>
            <Link href="/offers" className="h-12 px-6 rounded-xl border border-line bg-paper font-semibold inline-flex items-center">
              Back to offers
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

function LeverScreen(props: {
  plan: SharpenPlan;
  offer: Offer;
  price: string;
  leverIndex: number;
  choices: Partial<Record<LeverKey, Choice>>;
  fills: Partial<Record<LeverKey, string>>;
  customs: Partial<Record<LeverKey, string>>;
  showAll: boolean;
  picks: Partial<Record<LeverKey, SharpenPick>>;
  liveScore: number;
  baseScore: number;
  title: string;
  sub: string;
  onJump: (i: number) => void;
  onChoose: (c: Choice | undefined) => void;
  onFill: (v: string) => void;
  onCustom: (v: string) => void;
  onShowMore: () => void;
  onBack: () => void;
  onNext: () => void;
  onSkip: () => void;
}) {
  const { plan, offer, price, leverIndex, choices, fills, customs, picks, liveScore, baseScore } = props;
  const k = LEVER_KEYS[leverIndex];
  const options = plan.levers[k];
  const choice = choices[k];
  const pickedI = choice?.kind === "opt" ? choice.i : -1;
  const showAll = props.showAll || pickedI >= 3;
  const visible = showAll ? options : options.slice(0, 3);
  const pickedOpt = pickedI >= 0 ? options[pickedI] : undefined;
  const bars = barValues(plan, picks);
  const hotBar = picks[k] ? LEVER_META[k].bar : null;
  const last = leverIndex === LEVER_KEYS.length - 1;
  const delta = liveScore - baseScore;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col gap-8">
      <div className="flex gap-1.5 flex-wrap">
        {LEVER_KEYS.map((lk, i) => {
          const done = !!choices[lk];
          const cur = i === leverIndex;
          return (
            <button
              key={lk}
              onClick={() => props.onJump(i)}
              aria-current={cur ? "step" : undefined}
              className={`inline-flex items-center gap-1.5 h-9 pl-1 pr-3 rounded-full border text-[13px] font-bold ${
                cur
                  ? "bg-slate text-white border-slate shadow-lg shadow-slate/20"
                  : done
                    ? "bg-white/90 text-slate border-white shadow-sm"
                    : "bg-white/60 text-faint border-white"
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${
                  cur ? `${GRADIENT} text-white` : done ? "bg-clay text-white" : "bg-[#F4F0FB] text-faint"
                }`}
              >
                {done && !cur ? <CheckIcon size={12} /> : i + 1}
              </span>
              {LEVER_META[lk].name}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-10 items-start">
        {/* left */}
        <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-5">
          <div>
            <div className="text-sm font-bold text-clay">
              {leverIndex + 1} of {LEVER_KEYS.length}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl leading-tight tracking-tight mt-1.5">{props.title}</h1>
            <p className="text-lg text-muted mt-2">{props.sub}</p>
          </div>

          <div className="flex flex-col gap-2.5">
            {visible.map((o, i) => {
              const on = i === pickedI;
              const line = o.needs ? fillLine(o.line, o.needs, on && fills[k]?.trim() ? fills[k] : o.needs.placeholder || undefined) : o.line;
              return (
                <button
                  key={i}
                  onClick={() => props.onChoose(on ? undefined : { kind: "opt", i })}
                  aria-pressed={on}
                  className={`w-full flex items-center gap-4 text-left p-4 rounded-2xl border-2 transition-all ${
                    on
                      ? "border-clay bg-white shadow-[0_18px_40px_-18px_rgba(124,58,237,.45)]"
                      : "border-white bg-white/90 shadow-[0_8px_28px_-16px_rgba(23,19,31,.22)] hover:shadow-[0_14px_36px_-16px_rgba(91,33,182,.3)] hover:-translate-y-px"
                  }`}
                >
                  <span className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-extrabold ${on ? `${GRADIENT} text-white` : "bg-[#F4F0FB] text-clay"}`}>
                    {LETTERS[i]}
                  </span>
                  <span className="flex-1 min-w-0 flex flex-col gap-1">
                    <span className="flex items-center gap-2 flex-wrap">
                      <span className="text-[17px] font-bold leading-snug">{o.title}</span>
                      {i === 0 && <span className="px-2 py-0.5 rounded-full bg-warnBg text-warnFg text-xs font-extrabold">Best</span>}
                    </span>
                    <span className="text-[15px] text-muted leading-snug">&ldquo;{line}&rdquo;</span>
                  </span>
                  <span className={`shrink-0 px-2.5 py-1 rounded-full text-sm font-extrabold ${on ? "bg-clay text-white" : "bg-emerald-50 text-emerald-700"}`}>
                    +{o.impact}
                  </span>
                </button>
              );
            })}
            {options.length === 0 && <p className="text-muted">No ideas for this one. Write your own, or skip it.</p>}
          </div>

          {pickedOpt?.needs && (
            <div className="flex items-center gap-3 flex-wrap p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300">
              <label htmlFor="needs-input" className="text-[15px] font-bold text-amber-900">
                {pickedOpt.needs.label}
              </label>
              <input
                id="needs-input"
                value={fills[k] ?? ""}
                onChange={(e) => props.onFill(e.target.value)}
                placeholder={pickedOpt.needs.placeholder}
                className="flex-[0_1_180px] h-11 rounded-xl border border-amber-300 px-3 bg-paper"
              />
              <span className="text-[13px] text-amber-800">The real one. We never guess.</span>
            </div>
          )}

          {choice?.kind === "custom" && (
            <div className="flex flex-col gap-2">
              <label htmlFor="custom-input" className="text-[15px] font-bold">
                Say it your way
              </label>
              <input
                id="custom-input"
                autoFocus
                value={customs[k] ?? ""}
                onChange={(e) => props.onCustom(e.target.value)}
                placeholder={LEVER_META[k].hint}
                className="h-13 min-h-[52px] rounded-2xl border-2 border-clay px-4 text-base bg-paper"
              />
            </div>
          )}

          <div className="flex gap-5 flex-wrap items-center">
            {!showAll && options.length > 3 && (
              <button onClick={props.onShowMore} className="py-2 text-[15px] font-bold text-clay">
                Show {options.length - 3} more
              </button>
            )}
            <button
              onClick={() => props.onChoose(choice?.kind === "custom" ? undefined : { kind: "custom" })}
              aria-pressed={choice?.kind === "custom"}
              className="py-2 text-[15px] font-bold text-slate"
            >
              Write my own
            </button>
            <button onClick={props.onSkip} className="py-2 text-[15px] font-semibold text-faint">
              None are true. Skip.
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 pt-1">
            <button onClick={props.onBack} className="py-2.5 text-[15px] font-semibold text-muted">
              &larr; Back
            </button>
            <button onClick={props.onNext} className={`inline-flex items-center gap-2.5 h-14 px-7 rounded-2xl ${GRADIENT} text-white font-bold`}>
              {last ? "See my new offer" : "Next"}
              <ArrowIcon />
            </button>
          </div>
        </div>

        {/* right */}
        <div className="flex-[1_1_340px] min-w-0 max-w-md lg:sticky lg:top-6 flex flex-col gap-3.5">
          <div className={`p-5 ${CARD}`}>
            <div className="text-xs font-bold uppercase tracking-wider text-faint">Offer score</div>
            <div className="flex items-baseline gap-2.5 mt-1">
              <span className="font-serif text-6xl leading-none bg-gradient-to-r from-clay to-pink bg-clip-text text-transparent">{liveScore}</span>
              <span className="text-faint">/ 100</span>
              {delta > 0 && <span className="ml-auto px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-extrabold">+{delta}</span>}
            </div>
            <div className="h-2 rounded-full bg-[#F1ECF8] mt-3.5">
              <div className={`h-2 rounded-full ${GRADIENT} transition-all duration-500`} style={{ width: `${liveScore}%` }} />
            </div>
            <div className="flex flex-col gap-2 mt-4">
              {BAR_KEYS.map((b) => (
                <div key={b} className="flex items-center gap-2.5 text-[13px]">
                  <span className={`w-20 shrink-0 ${b === hotBar ? "text-slate font-bold" : "text-muted"}`}>{BAR_LABELS[b]}</span>
                  <span className="flex-1 h-2 rounded-full bg-[#F1ECF8] overflow-hidden">
                    <span className="block h-2 rounded-full transition-all duration-700 ease-out" style={{ width: `${bars[b] * 10}%`, background: barColor(bars[b]) }} />
                  </span>
                  <span className={`w-9 text-right text-xs font-extrabold ${barText(bars[b])}`}>{bars[b]}/10</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`p-5 ${CARD}`}>
            <div className="text-xs font-bold uppercase tracking-wider text-faint mb-3">What buyers see</div>
            <OfferCardView card={cardFor(offer, picks)} price={price} hot={picks[k] ? k : null} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

function ConfirmScreen(props: {
  plan: SharpenPlan;
  offer: Offer;
  picks: Partial<Record<LeverKey, SharpenPick>>;
  choices: Partial<Record<LeverKey, Choice>>;
  fills: Partial<Record<LeverKey, string>>;
  keptScore: number;
  nameIdx: number;
  saving: boolean;
  saveError: string | null;
  onToggle: (k: LeverKey) => void;
  onFill: (k: LeverKey, v: string) => void;
  onName: (i: number) => void;
  onEdit: (k: LeverKey) => void;
  onSave: () => void;
}) {
  const { plan, offer, picks, choices, fills } = props;
  const rows = LEVER_KEYS.filter((k) => picks[k]);
  const missing = rows.some((k) => picks[k]!.kept && hasPlaceholder(picks[k]!.text));
  const keptCount = rows.filter((k) => picks[k]!.kept).length;
  const canSave = keptCount > 0 && !missing && !props.saving;
  const names = [offer.name, ...plan.names.filter((n) => !sameOfferName(n, offer.name))];

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-12 flex flex-col gap-7">
      <div>
        <h1 className="font-serif text-4xl sm:text-5xl leading-tight tracking-tight">Keep your promises.</h1>
        <p className="text-lg text-muted mt-2">Tick what you&rsquo;ll really do. We leave out the rest.</p>
      </div>

      <div className={`flex flex-col ${CARD} overflow-hidden`}>
        {rows.length === 0 && <div className="p-5 text-muted">Nothing picked yet. Go back and pick a few.</div>}
        {rows.map((k) => {
          const p = picks[k]!;
          const c = choices[k];
          const opt = c?.kind === "opt" ? plan.levers[k][c.i] : undefined;
          const needsInput = !!opt?.needs && p.kept && !fills[k]?.trim();
          return (
            <div key={k} className={`flex items-center gap-3.5 px-5 py-4 border-b border-line last:border-b-0 flex-wrap ${needsInput ? "bg-amber-50/50" : ""}`}>
              <input
                id={`keep-${k}`}
                type="checkbox"
                checked={p.kept}
                onChange={() => props.onToggle(k)}
                className="w-6 h-6 accent-clay shrink-0"
              />
              <label htmlFor={`keep-${k}`} className={`flex-[1_1_260px] min-w-0 cursor-pointer ${p.kept ? "" : "opacity-40"}`}>
                <span className="block text-xs font-bold uppercase tracking-wider text-faint">{LEVER_META[k].name}</span>
                <span className="block text-base font-semibold mt-0.5">{p.text}</span>
                {p.deliver && <span className="block text-[13px] text-muted mt-0.5">You&rsquo;ll do: {p.deliver}</span>}
              </label>
              {needsInput && opt?.needs && (
                <input
                  aria-label={opt.needs.label}
                  value={fills[k] ?? ""}
                  onChange={(e) => props.onFill(k, e.target.value)}
                  placeholder={opt.needs.label}
                  className="flex-[0_1_200px] h-11 rounded-xl border-2 border-amber-300 px-3 bg-amber-50"
                />
              )}
              <button onClick={() => props.onEdit(k)} className="text-[13px] font-semibold text-clay underline underline-offset-2">
                Change
              </button>
            </div>
          );
        })}
      </div>

      {names.length > 1 && (
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="text-[15px] font-bold mr-1">Name it:</span>
          {names.map((n, i) => {
            const idx = i === 0 ? -1 : plan.names.indexOf(n);
            const on = props.nameIdx === idx;
            return (
              <button
                key={n}
                onClick={() => props.onName(idx)}
                aria-pressed={on}
                className={`h-10 px-4 rounded-full border-2 text-sm font-bold ${on ? "border-clay bg-agentWash" : "border-line bg-paper"}`}
              >
                {n}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-col items-center gap-2.5">
        <button
          onClick={props.onSave}
          disabled={!canSave}
          className={`h-14 px-8 rounded-2xl text-white text-lg font-bold ${canSave ? GRADIENT : "bg-faint"} disabled:cursor-not-allowed`}
        >
          {props.saving ? "Saving..." : missing ? "Fill the yellow boxes" : `Save it. Score ${props.keptScore}.`}
        </button>
        {props.saveError && <div className="text-sm text-dangerFg">{props.saveError}</div>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

/** How strong a 1-10 grade is: red hurts the sale, orange is weak, light
 * blue is decent, green is strong. The number is always shown too, so
 * the colour is never the only signal (red/green colour blindness). */
function barColor(v: number): string {
  return v >= 8 ? "#22C55E" : v >= 6 ? "#38BDF8" : v >= 4 ? "#F97316" : "#EF4444";
}
function barText(v: number): string {
  return v >= 8 ? "text-emerald-700" : v >= 6 ? "text-sky-700" : v >= 4 ? "text-orange-700" : "text-red-700";
}

function CheckIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Sparkle({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8z" />
      <path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
    </svg>
  );
}
