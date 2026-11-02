"use client";

import { useRef, useState } from "react";
import { OfferContext, READING_LEVELS } from "@/lib/ai/prompts";
import { BILLING_OPTIONS, WHO_EXAMPLES, billingFromPrice, joinPrice, splitPrice } from "@/lib/onboarding/answers";
import { CurrencyPicker } from "@/components/CurrencyPicker";
import { useAuth } from "@/lib/firebase/AuthProvider";
import { authFetch } from "@/lib/firebase/authFetch";
import { addInsight } from "@/lib/firebase/insights";
import { parseScannedTestimonial, testimonialInsight } from "@/lib/insights/ui";

type ScanState = "idle" | "scanning" | "failed";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// The create/edit form for an Offer — shared between the standalone
// /offers page and the new-campaign offer picker in the builder, so the
// same fields and validation live in one place instead of two.
export function OfferForm({
  initial,
  submitLabel,
  onCancel,
  onSubmit,
}: {
  initial: OfferContext;
  submitLabel: string;
  onCancel: () => void;
  onSubmit: (offer: OfferContext) => Promise<void>;
}) {
  const { user } = useAuth();
  const [offer, setOffer] = useState<OfferContext>(initial);
  // The price is a currency picked beside a plain number, same as
  // onboarding — but what's actually saved (and what `initial.price` can
  // arrive as) is one joined string ("$997"), so it's split back apart
  // here and rejoined on save.
  const initialSplit = splitPrice(initial.price);
  // For a brand-new offer there's no saved currency to read, and onboarding's
  // defaultCurrency() guesses from the browser's *language* setting — a
  // setting that often has nothing to do with what the user actually bills
  // in (an en-GB language tag defaults to GBP even for a US-based user).
  // Most offers here are USD, so start there; one click changes it.
  const [currency, setCurrency] = useState(() => initialSplit.currency ?? "$");
  const [amount, setAmount] = useState(initialSplit.amount);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // A brand-new, still-blank offer gets the "enter your website" box
  // first, same as first-time onboarding. An offer already has a name
  // only when this form opened to edit an existing one — never show the
  // scan box there, since it would overwrite fields the user already set.
  const isNewOffer = !initial.name?.trim();
  const [page, setPage] = useState("");
  const [pasted, setPasted] = useState("");
  const [scan, setScan] = useState<ScanState>("idle");
  const [scanReason, setScanReason] = useState("");
  const [scanned, setScanned] = useState(false);
  const [scanDismissed, setScanDismissed] = useState(!isNewOffer);
  const scanToken = useRef(0);

  function set<K extends keyof OfferContext>(key: K, value: OfferContext[K]) {
    setOffer((prev) => ({ ...prev, [key]: value }));
  }

  async function runScan(override?: string) {
    const input = (override ?? page).trim();
    if (!input || !user) return;
    const token = ++scanToken.current;
    setScan("scanning");
    setScanReason("");

    let data: {
      ok?: boolean;
      reason?: string;
      name?: string;
      whatTheyGet?: string;
      audience?: string;
      price?: string;
      billing?: string;
      testimonials?: string[];
    } = {};
    try {
      const [res] = await Promise.all([
        authFetch("/api/analyze-offer-page", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ input }),
        }),
        sleep(600),
      ]);
      data = await res.json();
      if (!res.ok) data = { ok: false, reason: "error" };
    } catch {
      data = { ok: false };
    }
    if (token !== scanToken.current) return;

    if (!data.ok) {
      setScanReason(data.reason ?? "");
      setScan("failed");
      return;
    }

    const name = (data.name ?? "").trim();
    const who = (data.audience ?? "").trim();
    const what = (data.whatTheyGet ?? "").trim();
    const price = (data.price ?? "").trim();

    setOffer((prev) => {
      const next = { ...prev };
      if (name && !prev.name.trim()) next.name = name;
      if (who && !prev.audience.trim()) next.audience = who;
      if (what && !prev.whatTheyGet.trim()) next.whatTheyGet = what;
      return next;
    });
    if (price && !amount.trim()) {
      const sp = splitPrice(price);
      if (sp.currency) setCurrency(sp.currency);
      const b = (["once", "monthly", "yearly"].includes(data.billing ?? "") ? data.billing : billingFromPrice(price)) as OfferContext["billing"] | null;
      if (b) set("billing", b);
      setAmount(b ? sp.amount.replace(/\s?\/\s?(mo|month|yr|year)s?$/i, "").trim() : sp.amount);
    }

    // Testimonials found on the page go into Buyer insights too, same as
    // first-time onboarding — best-effort, a failed save here shouldn't
    // block anything else.
    if (Array.isArray(data.testimonials)) {
      for (const t of data.testimonials.slice(0, 10)) {
        try {
          const p = parseScannedTestimonial(t);
          if (!p.quote) continue;
          await addInsight(testimonialInsight(user.uid, { ...p, source: "scan" }));
        } catch {}
      }
    }

    setScanned(!!(name || who || what || price));
    setScan("idle");
    setScanDismissed(true);
  }

  async function save() {
    if (!offer.name.trim()) {
      setError("Give this offer a name.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSubmit({ ...offer, price: joinPrice(currency, amount) });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save that.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-3.5 p-4 border border-line rounded-2xl">
      {isNewOffer && !scanDismissed && (
        <div className="flex flex-col gap-2 p-3.5 rounded-xl bg-paper border border-line">
          <label htmlFor="offer-page" className="text-sm font-semibold">
            Have a website or sales page?
          </label>
          <p className="text-xs text-muted">
            Paste the link, or the words from the page. We&apos;ll read it and fill in what we can below.
          </p>
          <textarea
            id="offer-page"
            value={page}
            disabled={scan === "scanning"}
            onChange={(e) => {
              setPage(e.target.value);
              if (scan === "failed") setScan("idle");
            }}
            placeholder="yoursite.com/your-offer"
            className="min-h-[72px] border border-line rounded-[10px] px-3 py-2 text-sm bg-white disabled:opacity-60"
          />

          {scan === "failed" && (
            <div className="flex flex-col gap-2 p-3 rounded-lg bg-orange-50 border border-orange-200 text-[13px] text-orange-900">
              <div>
                <b>
                  {scanReason === "unreachable"
                    ? "We couldn't open that address."
                    : scanReason === "too_short"
                      ? "That's too short to read."
                      : "We couldn't read that page."}
                </b>{" "}
                Paste the words from the page instead, or skip this and fill it in yourself.
              </div>
              <textarea
                value={pasted}
                onChange={(e) => setPasted(e.target.value)}
                placeholder="Paste the words from your page here"
                className="min-h-[90px] border border-line rounded-[10px] px-3 py-2 text-sm bg-white"
              />
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  type="button"
                  onClick={() => runScan(pasted)}
                  disabled={pasted.trim().length < 40}
                  className="min-h-9 px-3.5 rounded-full text-[13px] font-semibold bg-clay text-white disabled:opacity-50"
                >
                  Fill it in from this
                </button>
                <button
                  type="button"
                  onClick={() => setScanDismissed(true)}
                  className="text-[13px] font-semibold text-orange-900 underline"
                >
                  Skip, I&apos;ll fill it in
                </button>
              </div>
            </div>
          )}

          {scan !== "scanning" && scan !== "failed" && (
            <div className="flex items-center gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => runScan()}
                disabled={!page.trim()}
                className="min-h-9 px-3.5 rounded-full text-[13px] font-semibold bg-clay text-white disabled:opacity-50"
              >
                Fill it in for me
              </button>
              <button
                type="button"
                onClick={() => setScanDismissed(true)}
                className="text-[13px] font-semibold text-slate underline"
              >
                I&apos;ll fill it in myself
              </button>
            </div>
          )}

          {scan === "scanning" && (
            <div className="flex items-center gap-2 text-[13px] font-medium text-muted" role="status" aria-live="polite">
              <span className="inline-block h-3.5 w-3.5 rounded-full border-2 border-faint border-t-clay animate-spin" />
              Reading your page...
            </div>
          )}
        </div>
      )}

      {scanned && (
        <div className="self-start px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-semibold">
          Found on your page. Change anything below.
        </div>
      )}

      <OfferField label="Offer name" value={offer.name} onChange={(v) => set("name", v)} />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="offer-price" className="text-sm font-semibold">Price</label>
        <div className="flex gap-2 max-w-[320px]">
          <div className="w-[116px] shrink-0">
            <CurrencyPicker
              value={currency}
              onChange={setCurrency}
              className="h-11 border border-line rounded-[10px] px-3 text-sm bg-paper"
            />
          </div>
          <input
            id="offer-price"
            type="text"
            inputMode="decimal"
            value={amount}
            placeholder="997"
            onChange={(e) => setAmount(e.target.value)}
            className="h-11 flex-1 min-w-0 border border-line rounded-[10px] px-3 text-sm bg-paper"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="text-sm font-semibold">How they pay</div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="How they pay">
          {BILLING_OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={offer.billing === o.id}
              onClick={() => set("billing", offer.billing === o.id ? undefined : o.id)}
              className={`min-h-9 px-3.5 rounded-full text-[13px] font-semibold border ${
                offer.billing === o.id
                  ? "bg-clay text-white border-clay"
                  : "bg-paper text-slate border-line font-medium hover:border-faint"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <OfferField
        label="Who it's for, in one line"
        value={offer.audience}
        onChange={(v) => set("audience", v)}
        placeholder={WHO_EXAMPLES[0]}
      />
      <OfferField
        label="What they get"
        value={offer.whatTheyGet}
        onChange={(v) => set("whatTheyGet", v)}
      />
      <OfferField
        label="Sign emails as"
        value={offer.fromName ?? ""}
        onChange={(v) => set("fromName", v)}
      />

      <div className="flex flex-col gap-2">
        <div className="text-sm font-semibold">Tone</div>
        <div className="flex flex-wrap gap-2">
          {(["Friendly", "Bold", "Calm"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={offer.tone === t}
              onClick={() => set("tone", t)}
              className={`min-h-9 px-3.5 rounded-full text-[13px] font-semibold border ${
                offer.tone === t
                  ? "bg-clay text-white border-clay"
                  : "bg-paper text-slate border-line font-medium hover:border-faint"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="text-sm font-semibold">Reading level</div>
        <div className="flex flex-wrap gap-2">
          {READING_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              aria-pressed={(offer.readingLevel ?? "5th grade") === level}
              onClick={() => set("readingLevel", level)}
              className={`min-h-9 px-3.5 rounded-full text-[13px] font-semibold border ${
                (offer.readingLevel ?? "5th grade") === level
                  ? "bg-clay text-white border-clay"
                  : "bg-paper text-slate border-line font-medium hover:border-faint"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="text-xs text-dangerFg">{error}</div>}

      <div className="flex gap-2">
        <button
          onClick={save}
          disabled={saving}
          className="flex-grow min-h-10 rounded-[10px] bg-gradient-to-r from-clay to-pink text-white text-sm font-semibold disabled:opacity-50"
        >
          {saving ? "Saving..." : submitLabel}
        </button>
        <button
          onClick={onCancel}
          className="min-h-10 px-3 rounded-[10px] border border-line bg-paper text-sm font-semibold"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function OfferField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold">{label}</label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 border border-line rounded-[10px] px-3 text-sm bg-paper"
      />
    </div>
  );
}
