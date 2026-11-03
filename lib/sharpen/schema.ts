import { z } from "zod";
import { LEVER_KEYS, SharpenOption, SharpenPlan } from "./types";
import { demoteGeneric } from "./specificity";

// zod shapes for the sharpener: what the AI must return, and what a saved
// offer's `sharpened` field may hold when it comes back in a request.

const pickSchema = z.object({
  title: z.string().max(120),
  text: z.string().max(300),
  deliver: z.string().max(200).default(""),
  impact: z.number().min(0).max(40),
  kept: z.boolean(),
  custom: z.boolean().optional(),
});

export const sharpenedOfferSchema = z.object({
  baseScore: z.number().min(0).max(100),
  score: z.number().min(0).max(100),
  picks: z.object(Object.fromEntries(LEVER_KEYS.map((k) => [k, pickSchema.optional()])) as Record<string, z.ZodOptional<typeof pickSchema>>),
  sharpenedAt: z.string(),
});

const needsSchema = z.object({
  label: z.string().min(1).max(80),
  placeholder: z.string().max(60).default(""),
  token: z.string().max(30).default("NUMBER"),
});

const optionSchema = z.object({
  title: z.string().min(1).max(80),
  line: z.string().min(1).max(240),
  deliver: z.string().max(140).default(""),
  impact: z.number().min(0).max(30),
  needs: needsSchema.nullable().optional(),
});

const dimSchema = z.object({
  score: z.number().min(1).max(10),
  why: z.string().max(120).default(""),
});

export const planSchema = z.object({
  base: z.object({ dream: dimSchema, belief: dimSchema, speed: dimSchema, ease: dimSchema, now: dimSchema }),
  levers: z.object(Object.fromEntries(LEVER_KEYS.map((k) => [k, z.array(optionSchema).max(6).default([])])) as Record<string, z.ZodDefault<z.ZodArray<typeof optionSchema>>>),
  names: z.array(z.string().max(60)).max(5).default([]),
});

const DASHES = /\s*[—–]\s*/g;
const tidy = (s: string) => s.replace(DASHES, ", ").replace(/\s+/g, " ").trim();

/**
 * Turns the validated AI output into a SharpenPlan we can trust:
 * - no em/en dashes (house rule for marketing copy),
 * - an option whose line has "{n}" must come with `needs` (else dropped,
 *   since it would show the user a bare "{n}"),
 * - `needs` without a "{n}" in the line is removed,
 * - tokens are upper-case words, used for [TOKEN] placeholders.
 */
export function cleanPlan(raw: z.infer<typeof planSchema>): SharpenPlan {
  const levers = {} as SharpenPlan["levers"];
  for (const k of LEVER_KEYS) {
    const list = (raw.levers[k] ?? []) as z.infer<typeof optionSchema>[];
    levers[k] = list
      .map((o): SharpenOption | null => {
        const line = tidy(o.line);
        const hasSlot = line.includes("{n}");
        if (hasSlot && !o.needs) return null;
        const opt: SharpenOption = { title: tidy(o.title), line, deliver: tidy(o.deliver ?? ""), impact: o.impact };
        if (hasSlot && o.needs) {
          opt.needs = {
            label: tidy(o.needs.label),
            placeholder: tidy(o.needs.placeholder ?? ""),
            token: (o.needs.token || "NUMBER").toUpperCase().replace(/[^A-Z0-9 ]/g, "").trim() || "NUMBER",
          };
        }
        return demoteGeneric(k, opt);
      })
      .filter((o): o is SharpenOption => !!o)
      .slice(0, 5);
  }
  return {
    base: {
      dream: { score: raw.base.dream.score, why: tidy(raw.base.dream.why) },
      belief: { score: raw.base.belief.score, why: tidy(raw.base.belief.why) },
      speed: { score: raw.base.speed.score, why: tidy(raw.base.speed.why) },
      ease: { score: raw.base.ease.score, why: tidy(raw.base.ease.why) },
      now: { score: raw.base.now.score, why: tidy(raw.base.now.why) },
    },
    levers,
    names: raw.names.map(tidy).filter(Boolean).slice(0, 3),
  };
}
