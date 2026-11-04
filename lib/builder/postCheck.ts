import { lintCopy } from "../ai/lint";
import type { LineWhy } from "../frameworks/lineMoves";

// The "Check" panel in the post editor. Two parts:
//
// 1. The copy chief's score, saved when the post was written (see
//    generateStepCopyScored). It describes the post AS IT WAS WRITTEN, so
//    it carries a key of that copy: once the post is edited, the editor
//    says so instead of showing an old score as if it were current.
// 2. Live checks: the same free rule checks the writer runs (lib/ai/lint),
//    grouped into a few plain rows, re-run on every edit.

export type Verdict = "good" | "look" | "fill";

export interface CheckRow {
  id: string;
  name: string;
  verdict: Verdict;
  note?: string;
}

/** What the copy chief said about a post when it was written. */
export interface CopyChief {
  /** Out of 10, or -1 when the check didn't run. */
  score: number;
  problems: string[];
  /** True when the first draft failed and this is the rewrite. */
  rewritten: boolean;
  /** copyKey() of the copy this was about. */
  copyKey: string;
  /** Why the key lines work, from the writer (newer posts only). */
  lines?: LineWhy[];
  /** The copy chief's notes in plain words (newer posts only; older ones
   * only have `problems`). */
  notes?: ChiefNote[];
}

export interface ChiefNote {
  fix: string;
  quote?: string;
  why?: string;
}

/** The line notes whose words are still in the post, as it reads now. */
export function liveLines(copy: Record<string, string> | undefined | null, chief?: CopyChief | null): LineWhy[] {
  if (!copy || !chief?.lines?.length) return [];
  const text = Object.entries(copy)
    .filter(([k]) => k !== "source")
    .map(([, v]) => v.toLowerCase())
    .join("\n");
  return chief.lines.filter((l) => text.includes(l.line.toLowerCase()));
}

/** The score a post needs to pass (same as PASS_SCORE in lib/ai/quality.ts). */
export const CHIEF_PASS = 7;

const ALLOWED = /\[(LINK|FIRST NAME)\]|\[IMAGE:[^\]]*\]/g;

/** A short fingerprint of a post's words, to tell if it changed. */
export function copyKey(copy: Record<string, string> | undefined | null): string {
  if (!copy) return "";
  const text = Object.keys(copy)
    .filter((k) => k !== "source")
    .sort()
    .map((k) => `${k}=${copy[k]}`)
    .join("\u0001");
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36) + "-" + text.length.toString(36);
}

/** Every [BLANK] the user still has to fill, once each, with where it is. */
export function blanksIn(copy: Record<string, string> | undefined | null): { token: string; fieldKey: string }[] {
  if (!copy) return [];
  const out: { token: string; fieldKey: string }[] = [];
  for (const [k, v] of Object.entries(copy)) {
    if (k === "source" || typeof v !== "string") continue;
    for (const m of v.replace(ALLOWED, "").match(/\[[A-Z][^\]]*\]/g) ?? []) {
      if (!out.some((b) => b.token === m)) out.push({ token: m, fieldKey: k });
    }
  }
  return out;
}

const CHANNEL_NAME: Record<string, string> = {
  email: "an email",
  sms: "a text",
  ad: "an ad",
  social: "a social post",
  store: "the App Store",
  video: "a video",
};

/** The live checks for one post, in the order the panel shows them. */
export function checkPost(
  copy: Record<string, string> | undefined | null,
  channel: string,
  /** The offer's own words, so a banned word that IS the offer is allowed. */
  allow = "",
  /** The campaign's other posts, to catch repeated openings. */
  others: OtherPost[] = []
): CheckRow[] {
  if (!copy) return [];
  const problems = lintCopy(copy, { channel: channel as never }, allow);
  const find = (re: RegExp) => problems.find((p) => re.test(p));
  const rows: CheckRow[] = [];

  const ai = find(/sound like AI/);
  rows.push({
    id: "voice",
    name: "Sounds like a person",
    verdict: ai ? "look" : "good",
    note: ai ? ai.replace(/^Uses words that sound like AI or generic marketing: /, "Uses ").replace(/\. Say it.*$/, ". Say it the way you'd say it out loud.") : undefined,
  });

  const opener = find(/generic opener/);
  rows.push({
    id: "opening",
    name: "Strong opening line",
    verdict: opener ? "look" : "good",
    note: opener ? "It opens with a line that could start any post. Open on a real moment or a fact." : undefined,
  });

  if (channel === "ad") {
    const sold = find(/never says what you're selling/);
    rows.push({
      id: "sold",
      name: "Says what you're selling",
      verdict: sold ? "look" : "good",
      note: sold ? "Name the offer, or who it's for, in the headline or first line." : undefined,
    });
  }

  const body = copy.body ?? copy.primaryText ?? copy.caption ?? "";
  const skim = skimProblem(body);
  const bangs = find(/exclamation marks/);
  rows.push({
    id: "skim",
    name: "Easy to skim",
    verdict: skim || bangs ? "look" : "good",
    note: skim ?? (bangs ? "Lots of exclamation marks. One is plenty." : undefined),
  });

  const length = find(/characters|too long|hashtags|Keywords must/);
  rows.push({
    id: "length",
    name: `Right length for ${CHANNEL_NAME[channel] ?? "this channel"}`,
    verdict: length ? "look" : "good",
    note: length,
  });

  const dash = find(/dash used as punctuation/);
  rows.push({
    id: "dashes",
    name: "No long dashes",
    verdict: dash ? "look" : "good",
    note: dash ? "Swap the dash for a period or a comma." : undefined,
  });

  if (others.length) {
    const repeat = repeatProblem(copy, others);
    rows.push({
      id: "repeat",
      name: "Different from your other posts",
      verdict: repeat ? "look" : "good",
      note: repeat ?? undefined,
    });
  }

  const blanks = blanksIn(copy);
  rows.push({
    id: "blanks",
    name: "Blanks to fill",
    verdict: blanks.length ? "fill" : "good",
    note: blanks.length ? blanks.map((b) => b.token.replace(/^\[|\]$/g, "")).join(", ") : undefined,
  });

  return rows;
}

/** True when anything besides blanks needs a look, live or from the copy chief. */
export function needsALook(
  copy: Record<string, string> | undefined | null,
  channel: string,
  allow: string,
  chief?: CopyChief | null,
  others: OtherPost[] = []
): boolean {
  if (!copy) return false;
  if (checkPost(copy, channel, allow, others).some((r) => r.verdict === "look")) return true;
  return !!chief && chief.score >= 0 && chief.score < CHIEF_PASS && chief.copyKey === copyKey(copy);
}

/**
 * Why a body would be hard to skim, or null. Good direct-response copy is
 * short lines with space between them: a reader should get the gist from
 * the shape alone. Checks for a wall of text with no breaks, any block
 * that runs long, and run-on sentences.
 */
export function skimProblem(body: string): string | null {
  const text = body.replace(/\[IMAGE:[^\]]*\]/g, "").trim();
  if (text.length < 160) return null;
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const sentences = (t: string) => t.split(/(?<=[.!?])\s+/).filter((x) => x.trim().length > 1);
  if (blocks.length === 1 && sentences(text).length >= 3) {
    return "It's one block of text. Put a blank line between your short lines so it's easy to skim.";
  }
  const long = blocks.find((b) => b.length > 240 || sentences(b).length > 3);
  if (long) {
    return `One block runs long ("${long.slice(0, 40).trim()}..."). Split it into lines of one or two sentences.`;
  }
  const runOn = sentences(text).find((x) => x.split(/\s+/).length > 30);
  if (runOn) return `One sentence runs over 30 words ("${runOn.slice(0, 40).trim()}..."). Cut it in two.`;
  return null;
}

// ---- Repeats across the campaign ----

export interface OtherPost {
  title: string;
  copy?: Record<string, string> | null;
}

/** The first real line of a post's body: skips greetings and merge tags. */
export function openingLine(copy: Record<string, string> | undefined | null): string {
  if (!copy) return "";
  const body = copy.body ?? copy.primaryText ?? copy.caption ?? copy.script ?? "";
  return (
    body
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .find(
        (l) =>
          !/^\[?first name\]?,?$/i.test(l) &&
          !/^(hey|hi|hello|yo)\b.{0,25}[,!]?$/i.test(l) &&
          !/^\[IMAGE:/i.test(l)
      ) ?? ""
  );
}

function wordsOf(line: string): string[] {
  return line
    .toLowerCase()
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/[^a-z0-9'\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function sameOpening(a: string, b: string): boolean {
  const wa = wordsOf(a);
  const wb = wordsOf(b);
  if (wa.length < 4 || wb.length < 4) return false;
  if (wa.slice(0, 5).join(" ") === wb.slice(0, 5).join(" ")) return true;
  const sa = new Set(wa.filter((w) => w.length >= 3));
  const sb = new Set(wb.filter((w) => w.length >= 3));
  if (sa.size < 3 || sb.size < 3) return false;
  let both = 0;
  sa.forEach((w) => {
    if (sb.has(w)) both++;
  });
  return both / (sa.size + sb.size - both) >= 0.6;
}

/**
 * Why this post repeats another one in the campaign, or null. A reader
 * who gets several of these in a row notices the same opening, or the
 * same subject line, at once: that's when copy reads as a template.
 * Repeating the offer's facts (the price, the deadline) is fine and not
 * flagged.
 */
export function repeatProblem(copy: Record<string, string> | undefined | null, others: OtherPost[]): string | null {
  if (!copy) return null;
  const head = (copy.headline ?? "").trim().toLowerCase();
  const open = openingLine(copy);
  for (const o of others) {
    if (!o.copy) continue;
    if (head.length > 3 && head === (o.copy.headline ?? "").trim().toLowerCase()) {
      return `Same headline as "${o.title}". Give this one its own.`;
    }
    if (open && sameOpening(open, openingLine(o.copy))) {
      return `The opening is close to "${o.title}". Try a different first line.`;
    }
  }
  return null;
}

// ---- "Fix it": what to ask Eos for each check ----

/** The one change to ask Eos for, for a row that needs a look. */
export function fixFor(row: CheckRow): string | null {
  if (row.verdict !== "look") return null;
  switch (row.id) {
    case "voice": {
      const words = (row.note ?? "").match(/"[^"]+"/g)?.join(", ");
      return `Swap ${words ?? "the AI-sounding words"} for plain words a person would say out loud. Change nothing else.`;
    }
    case "opening":
      return "Rewrite only the opening line so it starts on a real moment or a fact about this reader. Keep the rest.";
    case "sold":
      return "Name the offer, or who it's for, in the headline or first line. Change nothing else.";
    case "skim":
      return /exclamation/.test(row.note ?? "")
        ? "Cut the exclamation marks down to one at most. Change nothing else."
        : "Break the body into short lines of one or two sentences, with a blank line between them. Keep the same words.";
    case "length":
      return `Make it shorter so it fits. ${row.note ?? ""}`.trim();
    case "dashes":
      return "Replace every long dash with a period or a comma. Change nothing else.";
    case "repeat":
      return /headline/.test(row.note ?? "")
        ? "Write a new headline with a different angle from the other posts. Change nothing else."
        : "Rewrite only the opening line with a different angle, so it doesn't sound like the other posts.";
    default:
      return null;
  }
}

// ---- Copying a post out ----

/** One field's text, ready to paste: no [IMAGE: ...] notes, tidy spacing. */
export function cleanForPaste(text: string): string {
  return text
    .split("\n")
    .filter((l) => !/^\s*\[IMAGE:[^\]]*\]\s*$/i.test(l))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** A whole post as plain text, the way you'd paste it into your email tool. */
export function postAsText(
  copy: Record<string, string> | undefined | null,
  fields: { key: string; label: string }[],
  channel: string
): string {
  if (!copy) return "";
  return fields
    .map((f) => {
      const v = cleanForPaste(copy[f.key] ?? "");
      if (!v) return "";
      if (channel === "email" && f.key === "headline") return `Subject: ${v}`;
      if (channel === "email" && f.key === "body") return v;
      if (fields.length === 1) return v;
      return `${f.label}:\n${v}`;
    })
    .filter(Boolean)
    .join("\n\n");
}
