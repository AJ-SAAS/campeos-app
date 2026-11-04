import { createHash } from "crypto";
import { cleanLineWhys, type LineWhy } from "../frameworks/lineMoves";
import { z } from "zod";
import { chat, COPY_MODEL } from "./client";
import { blankCount, critiqueCopy, lintCopy, noteAsLine, PASS_SCORE, type ChiefNote } from "./quality";
import {
  buildStepCopyPrompt,
  buildVariationPrompt,
  OfferContext,
  StepContext,
  SourceMaterial,
} from "./prompts";

// The schema is built per-step from its field spec, since fields differ
// by channel (email has subject+body, sms has just body, ads have
// headline+primaryText). "source" is always required — it's what powers
// the "Built from" tag in the UI.
function schemaForFields(fields: StepContext["fields"]) {
  const shape: Record<string, z.ZodTypeAny> = { source: z.string() };
  for (const field of fields) {
    shape[field.key] = z.string();
  }
  return z.object(shape);
}

export const STANDARD_EULA_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

/** App Store descriptions always carry the standard terms link. Added in
 * code, not asked of the model, so it is never missing or misspelled. */
export function finishCopy<T extends Record<string, string>>(step: Pick<StepContext, "channel">, copy: T): T {
  if (step.channel !== "store" || typeof copy.description !== "string") return copy;
  if (copy.description.includes(STANDARD_EULA_URL)) return copy;
  return { ...copy, description: `${copy.description.trimEnd()}\n\nTerms of Use (EULA): ${STANDARD_EULA_URL}` };
}

export interface GeneratedStepCopy {
  [fieldKey: string]: string;
}

/**
 * Generates copy for a single step. Meant to be called once per step and
 * run in parallel (Promise.all) across a whole campaign — see
 * app/api/generate-step/route.ts.
 *
 * Every draft goes through the quality gate (lib/ai/quality.ts): the
 * filler check and an editor's score. A draft that fails is rewritten
 * once with the editor's notes before anyone sees it. If the check
 * itself errors, the first draft is used, so a campaign is never blocked
 * by its own safety net.
 */
export async function generateStepCopy(
  offer: OfferContext,
  step: StepContext,
  source: SourceMaterial,
  opts: { check?: boolean } = {}
): Promise<GeneratedStepCopy & { source: string }> {
  return (await generateStepCopyScored(offer, step, source, opts)).copy;
}

/** One cache key per campaign: every message shares the same prompt start. */
export function campaignCacheKey(offer: OfferContext, step: StepContext): string {
  const seed = [offer.name, offer.audience, step.brief?.bigIdea ?? ""].join("|");
  return "cmp-" + createHash("sha256").update(seed).digest("hex").slice(0, 24);
}

/** Same as generateStepCopy, plus the editor's score of the copy it kept
 * (-1 when unchecked) and whether a rewrite won. */
export async function generateStepCopyScored(
  offer: OfferContext,
  step: StepContext,
  source: SourceMaterial,
  opts: { check?: boolean } = {}
): Promise<{
  copy: GeneratedStepCopy & { source: string };
  score: number;
  problems: string[];
  rewritten: boolean;
  /** Why the key lines work (v2 only; empty otherwise). */
  lines: LineWhy[];
  /** The copy chief's notes, in plain words. */
  notes: ChiefNote[];
}> {
  const prompt = buildStepCopyPrompt(offer, step, source);
  const schema = schemaForFields(step.fields);
  const cacheKey = campaignCacheKey(offer, step);
  let copy = await writeOnce(prompt, schema, step.title, cacheKey);
  if (opts.check === false) return { copy: finishCopy(step, copy), score: -1, problems: [], rewritten: false, lines: whyOf.get(copy) ?? [], notes: [] };

  const allow = [offer.name, offer.audience, offer.whatTheyGet].join(" ");
  let critic = { score: -1, problems: [] as string[], notes: [] as ChiefNote[] };
  let rewritten = false;
  try {
    const lint = lintCopy(copy, step, allow);
    try {
      critic = await critiqueCopy(copy, step, offer);
    } catch (err) {
      console.warn("[quality] critic skipped", err instanceof Error ? err.message : err);
    }
    const weak = critic.score >= 0 && critic.score < PASS_SCORE;
    if (lint.length > 0 || weak) {
      const notes = [...lint, ...critic.problems];
      const draft = JSON.stringify(copy, null, 2);
      const rewritePrompt = `${prompt}

YOUR FIRST DRAFT:
${draft}

A COPY CHIEF REVIEWED IT${critic.score >= 0 ? ` (score ${critic.score}/10)` : ""} AND SAID:
${notes.map((n) => `- ${n}`).join("\n") || "- Make it more specific to this reader."}

Rewrite the message to fix every note about the writing. Keep what already
works, keep every true fact from the offer, follow the play's beats, and stay
specific to this reader. Never add new [PLACEHOLDERS]. Return the same JSON keys.`;
      const rewrite = await writeOnce(rewritePrompt, schema, step.title, cacheKey);
      // Guard 1: a rewrite that adds blanks the user would have to fill is
      // worse, whatever the notes said.
      if (blankCount(rewrite) <= blankCount(copy)) {
        // Guard 2: score the rewrite too and keep the better one. A tie
        // goes to the rewrite: it fixed the notes (filler words, dashes).
        let second = { score: -1, problems: [] as string[], notes: [] as ChiefNote[] };
        try {
          second = await critiqueCopy(rewrite, step, offer);
        } catch {
          /* unscored rewrite: trust it, like before */
        }
        if (second.score < 0 || critic.score < 0 || second.score >= critic.score) {
          copy = rewrite;
          critic = second.score >= 0 ? second : critic;
          rewritten = true;
        }
      }
    }
  } catch (err) {
    console.warn("[quality] pass skipped", err instanceof Error ? err.message : err);
  }
  return { copy: finishCopy(step, copy), score: critic.score, problems: critic.problems, rewritten, lines: whyOf.get(copy) ?? [], notes: critic.notes };
}

/** Aim for this in "Make it stronger". 9 = "excellent" to the copy chief. */
const STRONG_SCORE = 9;

/** Three different directions for the first round of new drafts, so they
 * don't all come back as small variations of the same weak version. */
const DIRECTIONS = [
  "Keep the same angle, but fix every note properly.",
  "Lead harder with the reader's pain, in the plain words they'd use, then the offer as the way out.",
  "Take a fresh angle: open on the result they want, or one surprising, specific detail from the offer.",
];

/**
 * "Make it stronger": a real rewrite of a post the copy chief scored low,
 * not a one-line patch. Round 1 writes three new drafts in parallel, each
 * in a different direction; round 2 rewrites the best of them once more
 * from its own notes. The copy chief scores every draft and the best one
 * wins. Never returns something that scored lower than what the owner
 * already has, and never adds blanks for them to fill. `tries` reports
 * every draft's score (null = the draft failed or was thrown out), so the
 * owner can see what happened.
 */
export async function improveStepCopy(
  offer: OfferContext,
  step: StepContext,
  source: SourceMaterial,
  current: Record<string, string>
): Promise<{
  copy: Record<string, string>;
  before: number;
  score: number;
  notes: ChiefNote[];
  improved: boolean;
  lines: LineWhy[];
  tries: (number | null)[];
}> {
  const base = buildStepCopyPrompt(offer, step, source);
  const schema = schemaForFields(step.fields);
  const cacheKey = campaignCacheKey(offer, step);
  const { source: currentSource, ...currentFields } = current;
  const start = await critiqueCopy(currentFields, step, offer);
  let best = { copy: current, score: start.score, notes: start.notes, lines: [] as LineWhy[] };
  let improved = false;
  const tries: (number | null)[] = [];

  const promptFor = (from: Record<string, string>, score: number, notes: ChiefNote[], direction: string) => {
    const { source: _src, ...shown } = from;
    const said = notes.length ? notes.map((n) => `- ${noteAsLine(n)}`).join("\n") : "- Make it more specific and more vivid for this reader.";
    return `${base}

THE CURRENT VERSION (scored ${score}/10 by a tough copy chief):
${JSON.stringify(shown, null, 2)}

THE COPY CHIEF SAID:
${said}

Write a NEW, clearly stronger version, not a patch. ${direction}
If the subject line or the opening is weak, replace it outright. One clear
idea. The reader should know what's on offer and who it's for early.
Short, skimmable lines. Cut anything vague. It has to score 9/10 with a
tough copy chief. If a note asks for a fact you weren't given (what will be
shown, a number, a result), don't add a blank: rewrite the line so it works
without it, using only what's true. Keep every true fact from the offer and
any [FIRST NAME] or [LINK] tags. Never add new [PLACEHOLDERS] and never
invent results, quotes or numbers. Return the same JSON keys.`;
  };

  const tryDraft = async (prompt: string) => {
    try {
      const draft = await writeOnce(prompt, schema, step.title, cacheKey);
      if (blankCount(draft) > blankCount(currentFields)) {
        tries.push(null);
        return null;
      }
      const scored = await critiqueCopy(draft, step, offer);
      tries.push(scored.score);
      return { draft, scored };
    } catch (err) {
      console.warn("[improve] draft failed", err instanceof Error ? err.message : err);
      tries.push(null);
      return null;
    }
  };

  const keep = (r: Awaited<ReturnType<typeof tryDraft>>) => {
    if (r && r.scored.score > best.score) {
      best = {
        copy: { ...finishCopy(step, r.draft), source: currentSource ?? r.draft.source },
        score: r.scored.score,
        notes: r.scored.notes,
        lines: whyOf.get(r.draft) ?? [],
      };
      improved = true;
    }
  };

  // Round 1: three directions at once.
  const round1 = await Promise.all(DIRECTIONS.map((d) => tryDraft(promptFor(current, start.score, start.notes, d))));
  round1.forEach(keep);

  // Round 2: push the strongest draft further from its own notes.
  if (best.score < STRONG_SCORE) {
    const top = round1
      .filter((r): r is NonNullable<typeof r> => !!r)
      .sort((a, b) => b.scored.score - a.scored.score)[0];
    const from = improved ? best : top ? { copy: top.draft, score: top.scored.score, notes: top.scored.notes } : null;
    if (from) keep(await tryDraft(promptFor(from.copy, from.score, from.notes, "Fix every remaining note.")));
  }

  return { copy: best.copy, before: start.score, score: best.score, notes: best.notes, improved, lines: best.lines, tries };
}

// The "why" notes that come back next to a draft (v2 prompts only). Kept
// beside the copy object rather than inside it, so the copy stays plain
// field text everywhere else in the app.
const whyOf = new WeakMap<object, LineWhy[]>();

async function writeOnce(
  prompt: string,
  schema: ReturnType<typeof schemaForFields>,
  title: string,
  cacheKey?: string
): Promise<GeneratedStepCopy & { source: string }> {
  const response = await chat({
    model: COPY_MODEL,
    cacheKey,
    maxTokens: 1700,
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: prompt }],
  });

  const text = extractText(response);
  const parsed = parseJson(text);
  const result = schema.safeParse(parsed);

  if (!result.success) {
    throw new Error(
      `The AI's response for step "${title}" didn't match the expected shape: ${result.error.message}`
    );
  }

  stripEmDashes(result.data as Record<string, unknown>);
  const rawWhy = parsed && typeof parsed === "object" ? (parsed as { why?: unknown }).why : undefined;
  if (rawWhy) whyOf.set(result.data, cleanLineWhys(rawWhy, result.data as Record<string, string>));

  // The schema is built dynamically from the step's field list, so zod
  // can only infer a generic index-signature type for it here. The
  // actual shape is guaranteed by schemaForFields (source + one key per
  // field, all strings), so this cast is safe.
  return result.data as GeneratedStepCopy & { source: string };
}

/**
 * Asks the model to change one thing about an already-generated step, per
 * the user's instruction from the AskCampeosBar. Never rewrites
 * everything — see buildVariationPrompt's rules.
 */
export async function generateStepVariation(
  offer: OfferContext,
  step: StepContext,
  currentCopy: Record<string, string>,
  instruction: string
): Promise<GeneratedStepCopy & { changed: string }> {
  const prompt = buildVariationPrompt(offer, step, currentCopy, instruction);

  // "source" is metadata about where the copy came from ("your winning
  // headline", "campaign template"), not editable copy — it shouldn't be
  // part of what the model is asked to change or required to echo back.
  // Requiring it here meant every variation request failed schema
  // validation the moment the model (correctly, per the "change ONE
  // thing" rule) left it out of a reply that only touched one other field.
  const shape: Record<string, z.ZodTypeAny> = { changed: z.string() };
  for (const key of Object.keys(currentCopy)) {
    if (key === "source") continue;
    shape[key] = z.string();
  }
  const schema = z.object(shape);

  const response = await chat({
    model: COPY_MODEL,
    maxTokens: 1024,
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: prompt }],
  });

  const text = extractText(response);
  const parsed = parseJson(text);
  const result = schema.safeParse(parsed);

  if (!result.success) {
    throw new Error(
      `The AI's variation response didn't match the expected shape: ${result.error.message}`
    );
  }

  stripEmDashes(result.data as Record<string, unknown>);

  // Same reasoning as generateStepCopy above: the dynamic schema only
  // infers a generic shape, but schemaForFields guarantees the real one.
  return result.data as GeneratedStepCopy & { changed: string };
}

// Belt-and-suspenders for the "never use em dashes" rule in
// lib/ai/prompts.ts's COPY_RULES — the prompt asks for this, but a real
// generated campaign still came back with one in a headline (CLAUDE.md
// and the user's own saved preference both call this non-negotiable, so
// a prompt-only guarantee isn't good enough). Mutates every string field
// in place; "—" becomes ", " mid-sentence-ish and a period at a clause
// end reads fine either way, so a comma is the safer universal swap.
function stripEmDashes(data: Record<string, unknown>): void {
  for (const key of Object.keys(data)) {
    const value = data[key];
    if (typeof value === "string") {
      data[key] = value.replace(/\s*—\s*/g, ", ").replace(/,\s*$/, ".");
    }
  }
}

function extractText(response: {
  choices: Array<{ message: { content: string | null } }>;
}): string {
  const text = response.choices[0]?.message?.content;
  if (!text) {
    throw new Error("The AI returned no text content.");
  }
  return text;
}

function parseJson(text: string): unknown {
  // The model sometimes wraps JSON in a code fence even when asked not to.
  const cleaned = text
    .trim()
    .replace(/^```(json)?/i, "")
    .replace(/```$/, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Could not parse the AI's response as JSON: ${cleaned.slice(0, 200)}`);
  }
}
