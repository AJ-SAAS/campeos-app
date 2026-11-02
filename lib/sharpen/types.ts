// The Offer Sharpener: turns a plain offer into a stronger one, one
// "lever" at a time (app/offers/sharpen/page.tsx). Pure types, no
// imports, so lib/ai/prompts.ts can use them without a cycle.

export const LEVER_KEYS = ["dream", "proof", "speed", "effort", "guarantee", "bonus", "scarcity", "urgency"] as const;
export type LeverKey = (typeof LEVER_KEYS)[number];

/** The five things every buyer weighs before they pay. */
export const BAR_KEYS = ["dream", "belief", "speed", "ease", "now"] as const;
export type BarKey = (typeof BAR_KEYS)[number];

/** A fact the AI can't know (a number, a result). The option's line holds
 * "{n}" where it goes, and the user types the real value. Never guessed. */
export interface SharpenNeeds {
  label: string;
  placeholder: string;
  token: string;
}

/** One choice the AI wrote for one lever. */
export interface SharpenOption {
  title: string;
  /** How it reads on the offer. May hold "{n}" when `needs` is set. */
  line: string;
  /** What the seller has to actually do to keep this promise. */
  deliver: string;
  /** How many points it adds to the score. */
  impact: number;
  needs?: SharpenNeeds;
}

/** Everything the AI wrote for one offer: the starting grades, five-ish
 * options per lever (strongest first) and a few name ideas. */
export interface SharpenPlan {
  base: Record<BarKey, { score: number; why: string }>;
  levers: Record<LeverKey, SharpenOption[]>;
  names: string[];
}

/** One lever's final pick, saved on the offer. Only `kept` picks (the
 * user ticked "I'll really do this") ever reach the copy prompts. */
export interface SharpenPick {
  title: string;
  /** The finished line, with any "{n}" already filled in. */
  text: string;
  deliver: string;
  impact: number;
  kept: boolean;
  custom?: boolean;
}

/** Saved on the offer (offers/{id}.sharpened) and copied into every
 * campaign built from it, like the rest of the offer. */
export interface SharpenedOffer {
  baseScore: number;
  score: number;
  picks: Partial<Record<LeverKey, SharpenPick>>;
  sharpenedAt: string;
}

export const LEVER_META: Record<
  LeverKey,
  { name: string; title: string; sub: string; bar: BarKey; promptLabel: string; hint: string }
> = {
  dream: { name: "Result", title: "What do they really want?", sub: "Pick the big result.", bar: "dream", promptLabel: "The big result they get", hint: "Say the result in your words" },
  proof: { name: "Proof", title: "Why will they believe you?", sub: "Only pick what's true.", bar: "belief", promptLabel: "Proof (real, given by the seller)", hint: "A real result or fact" },
  speed: { name: "Speed", title: "How fast is their first win?", sub: "Faster wins sell more.", bar: "speed", promptLabel: "How fast they get a first win", hint: "Their first win, and when" },
  effort: { name: "Easy", title: "How do you make it easy?", sub: "Less work for them. More value.", bar: "ease", promptLabel: "What makes it easy for them", hint: "What you do for them" },
  guarantee: { name: "Guarantee", title: "How do you make yes feel safe?", sub: "You take the risk. Not them.", bar: "belief", promptLabel: "Guarantee (the seller will honor this)", hint: "Your promise if it doesn't work" },
  bonus: { name: "Bonus", title: "What extra can you add?", sub: "Small for you. Big for them.", bar: "dream", promptLabel: "Bonus included", hint: "Something extra they get" },
  scarcity: { name: "Limited", title: "What's really limited?", sub: "Real limits only.", bar: "now", promptLabel: "A real limit", hint: "What's really limited" },
  urgency: { name: "Now", title: "Why buy today?", sub: "Give a real reason to act now.", bar: "now", promptLabel: "Why to buy now (use the campaign's real dates for any deadline)", hint: "A real reason to act now" },
};

export const BAR_LABELS: Record<BarKey, string> = {
  dream: "Big result",
  belief: "Belief",
  speed: "Speed",
  ease: "Ease",
  now: "Buy now",
};
