// Pure helpers for the Offer Sharpener. No Firebase, no AI, so they're
// unit tested (tests/sharpen.test.ts).

import {
  BAR_KEYS,
  BarKey,
  LEVER_KEYS,
  LEVER_META,
  LeverKey,
  SharpenedOffer,
  SharpenNeeds,
  SharpenOption,
  SharpenPick,
  SharpenPlan,
} from "./types";

/** The score never claims perfection. */
export const MAX_SCORE = 99;
/** Highest score reachable by taking the strongest pick on every lever. */
const TOP_REACHABLE = 95;

/** Five 1-10 grades -> a 0-100 starting score. */
export function baseScoreOf(base: SharpenPlan["base"]): number {
  const sum = BAR_KEYS.reduce((n, k) => n + clamp(Math.round(base[k]?.score ?? 1), 1, 10), 0);
  return clamp(sum * 2, 0, 100);
}

/**
 * Sorts each lever's options strongest first, rounds impacts, and scales
 * them so taking the best pick everywhere lands near TOP_REACHABLE, not
 * past 100. The AI decides which options are stronger; this decides how
 * many points that's worth, so the score stays sane for every offer.
 */
export function normalizePlan(plan: SharpenPlan): SharpenPlan {
  const base = baseScoreOf(plan.base);
  const levers = {} as Record<LeverKey, SharpenOption[]>;
  let bestSum = 0;
  for (const k of LEVER_KEYS) {
    const opts = (plan.levers[k] ?? [])
      .map((o) => ({ ...o, impact: Math.max(1, Math.round(o.impact)) }))
      .sort((a, b) => b.impact - a.impact);
    levers[k] = opts;
    bestSum += opts[0]?.impact ?? 0;
  }
  const room = Math.max(0, TOP_REACHABLE - base);
  if (bestSum > room && bestSum > 0) {
    const f = room / bestSum;
    for (const k of LEVER_KEYS) {
      levers[k] = levers[k].map((o) => ({ ...o, impact: Math.max(1, Math.round(o.impact * f)) }));
    }
  }
  return { ...plan, levers };
}

/** Puts the user's real value where "{n}" is, or a [TOKEN] when empty. */
export function fillLine(line: string, needs: SharpenNeeds | undefined, value: string | undefined): string {
  if (!needs) return line;
  const v = (value ?? "").trim();
  return line.split("{n}").join(v || `[${needs.token}]`);
}

/** True when a pick still has a [PLACEHOLDER] the user never filled. */
export function hasPlaceholder(text: string): boolean {
  return /\[[A-Z][A-Z0-9 ]*\]/.test(text);
}

/** Score for a set of picks. Unkept picks count only when `all` is set
 * (the live score while choosing); the saved score counts kept ones. */
export function scoreOf(baseScore: number, picks: Partial<Record<LeverKey, SharpenPick>>, all = false): number {
  let s = baseScore;
  for (const k of LEVER_KEYS) {
    const p = picks[k];
    if (p && (all || p.kept)) s += p.impact;
  }
  return Math.min(MAX_SCORE, Math.max(0, s));
}

/** Each bar's 1-10 value after the picks. */
export function barValues(plan: SharpenPlan, picks: Partial<Record<LeverKey, SharpenPick>>): Record<BarKey, number> {
  const out = {} as Record<BarKey, number>;
  for (const b of BAR_KEYS) out[b] = clamp(Math.round(plan.base[b]?.score ?? 1), 1, 10);
  for (const k of LEVER_KEYS) {
    const p = picks[k];
    if (!p) continue;
    const bar = LEVER_META[k].bar;
    // Roughly: a strong pick moves its bar a lot, a weak one a little.
    out[bar] = clamp(out[bar] + Math.max(1, Math.round(p.impact / 2)), 1, 10);
  }
  return out;
}

/** A pick from one of the AI's options. */
export function pickFromOption(o: SharpenOption, value?: string): SharpenPick {
  return { title: o.title, text: fillLine(o.line, o.needs, value), deliver: o.deliver, impact: o.impact, kept: true };
}

/** A pick from the user's own words. Worth a modest, fixed amount. */
export function customPick(text: string): SharpenPick | null {
  const t = text.trim();
  if (t.length < 4) return null;
  return { title: "Your words", text: t, deliver: "", impact: 4, kept: true, custom: true };
}

/** The lines the copy writer is allowed to use: kept picks only, and
 * never one that still has an unfilled [PLACEHOLDER]. */
export function keptPromiseLines(sharpened: SharpenedOffer | undefined | null): string[] {
  if (!sharpened?.picks) return [];
  const out: string[] = [];
  for (const k of LEVER_KEYS) {
    const p = sharpened.picks[k];
    if (!p || !p.kept || !p.text.trim() || hasPlaceholder(p.text)) continue;
    out.push(`${LEVER_META[k].promptLabel}: ${p.text.trim()}`);
  }
  return out;
}

/** The offer card as buyers would see it, built from the picks. */
export interface OfferCardModel {
  head: string;
  upgraded: boolean;
  sub: string;
  proof: string;
  bullets: string[];
  badge: string;
  chips: string[];
}

export function cardFor(
  offer: { name: string; whatTheyGet: string },
  picks: Partial<Record<LeverKey, SharpenPick>>
): OfferCardModel {
  const t = (k: LeverKey) => (picks[k]?.kept === false ? "" : picks[k]?.text ?? "");
  const bullets: string[] = [];
  if (t("effort")) bullets.push(t("effort"));
  if (offer.whatTheyGet.trim()) bullets.push(offer.whatTheyGet.trim());
  if (t("bonus")) bullets.push(t("bonus"));
  return {
    head: t("dream") || offer.name || offer.whatTheyGet,
    upgraded: !!t("dream"),
    sub: t("speed"),
    proof: t("proof"),
    bullets,
    badge: t("guarantee"),
    chips: [t("scarcity"), t("urgency")].filter(Boolean),
  };
}

/** Same offer name, ignoring case and extra spaces. Used to find older
 * campaigns (saved before they recorded which offer they came from). */
export function sameOfferName(a: string, b: string): boolean {
  const n = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
  return !!n(a) && n(a) === n(b);
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}
