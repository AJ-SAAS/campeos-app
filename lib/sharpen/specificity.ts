import type { LeverKey, SharpenOption } from "./types";

// The prompt asks for specific lines, but models drift back to "get more
// sales" talk. This is the safety net: a deterministic check that demotes
// any line a pro marketer would call generic, so it never ranks first.

const GENERIC = [
  "get more", "grow your", "boost your", "unlock", "supercharge", "next level",
  "game-changing", "game changing", "transform your", "streamline", "maximize",
  "elevate", "ready to", "start now", "prepare for", "proven system", "secret", "hack",
  "take your business", "stand out", "save time and money",
];

/** Levers whose lines should hold a number (or an {n} slot for one). */
const NEEDS_NUMBER: LeverKey[] = ["dream", "speed"];

export function genericPhrase(line: string): string | null {
  const l = line.toLowerCase();
  return GENERIC.find((g) => l.includes(g)) ?? null;
}

export function hasNumber(line: string): boolean {
  return /\d|\{n\}/.test(line) || /\b(same day|today|one day|one week|overnight|hour|hours|minutes)\b/i.test(line);
}

/** Caps the impact of a generic line so the strong ones sort above it. */
export function demoteGeneric(lever: LeverKey, o: SharpenOption): SharpenOption {
  let cap = o.impact;
  if (genericPhrase(o.line)) cap = Math.min(cap, 2);
  if (NEEDS_NUMBER.includes(lever) && !hasNumber(o.line)) cap = Math.min(cap, 4);
  return cap === o.impact ? o : { ...o, impact: Math.max(1, cap) };
}
