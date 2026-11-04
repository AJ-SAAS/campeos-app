import { z } from "zod";
import { chat, UTILITY_MODEL } from "./client";
import { priceForPrompt, type OfferContext, type StepContext } from "./prompts";
import { lintCopy, blankCount } from "./lint";

// The free rule checks live in ./lint so the browser can run them too.
export { lintCopy, blankCount };

// The quality gate between the model and the user. Generic copy is the
// one thing Campeos can't ship, so every message is checked twice before
// anyone sees it:
//
// 1. lintCopy: free, instant rules. AI-sounding words, filler openers,
//    hype, too many blanks, texts that are too long, subject lines that
//    run on.
// 2. critiqueCopy: a cheap, fast model grades it like an editor would,
//    against the brief: is it specific to this reader, does it run the
//    play, does it sound like a person, did it invent any facts.
//
// Anything that fails gets one rewrite with the editor's notes (see
// generateStepCopy). One rewrite, not a loop: it keeps the cost and the
// wait predictable.

/** One thing to fix, in words a 10-year-old gets. */
export interface ChiefNote {
  /** What to do, starting with a verb: "Say what the tool does in the subject." */
  fix: string;
  /** The weak words, copied from the post. */
  quote?: string;
  /** One short reason. */
  why?: string;
}

const noteSchema = z.object({ fix: z.string(), quote: z.string().optional(), why: z.string().optional() });
const critiqueSchema = z.object({
  score: z.number(),
  notes: z.array(z.union([noteSchema, z.string()])).max(6).optional(),
  problems: z.array(z.union([noteSchema, z.string()])).max(6).optional(),
});

/** A note as one line, for the rewrite prompt. */
export function noteAsLine(n: ChiefNote): string {
  return [n.fix, n.quote ? `("${n.quote}")` : "", n.why ?? ""].filter(Boolean).join(" ");
}

/** Everything the writer was told is true. A checker that only sees part
 * of this calls real details "invented" and the rewrite then replaces
 * them with blanks, making the copy worse (found in the Oct 2026 test). */
export function knownFacts(offer: OfferContext, step: StepContext): string[] {
  const b = step.brief;
  return [
    offer.name && `Offer name: ${offer.name}`,
    offer.price && `Price: ${priceForPrompt(offer)}`,
    offer.audience && `Who it's for: ${offer.audience}`,
    offer.whatTheyGet && `What they get (includes any guarantee stated here): ${offer.whatTheyGet}`,
    offer.fromName && `The sender signs as: ${offer.fromName}`,
    step.eventAt && `The event / key date: ${step.eventAt}`,
    step.scheduledAt && `This message sends: ${step.scheduledAt}`,
    ...(b?.offer.stack ?? []).map((x) => `Included: ${x}`),
    b?.offer.risk && `Risk reversal: ${b.offer.risk}`,
    b?.offer.urgency && `Urgency: ${b.offer.urgency}`,
    ...(b?.proof.facts ?? []).map((x) => `Proof: ${x}`),
  ].filter(Boolean) as string[];
}

/** What "good" means for each channel, so a 2-line text isn't graded like
 * a long email (short formats scored lowest in the Oct 2026 eval). */
const CHANNEL_BAR: Record<string, string> = {
  sms: "This is a text message. Judge it as a text from a person they know: one clear point, one reason to act, under 300 characters. Short is right; don't ask for story or proof.",
  ad: "This is a paid ad. Judge the first line as a scroll-stopper for THIS reader, one promise, one call to action. The headline must name their situation or the result, not the product.",
  social: "This is an organic social post. Judge the first line (it's all most people see), short lines, and one call to action. It should read like the seller posting, not a brand.",
  store: "This is an App Store listing. Judge the first two lines of the description hardest (only they show before 'more'), a subtitle that says what the app does, and keywords that real people would search. Penalize any feature, rating or quote that was not given.",
  video: "This is a plan for a short video, not a script. Judge the three title ideas (different angles, honest, under 70 characters), a clear summary, and bullets someone could film from in order. Don't ask for a word-for-word script.",
  email: "This is an email. Judge the subject line and first two lines hardest: they decide if it's read at all.",
};

export async function critiqueCopy(
  copy: Record<string, string>,
  step: StepContext,
  offer: OfferContext
): Promise<{ score: number; problems: string[]; notes: ChiefNote[] }> {
  const shown = Object.entries(copy)
    .filter(([k]) => k !== "source")
    .map(([k, v]) => `${k}:\n${v}`)
    .join("\n\n");
  const facts = knownFacts(offer, step);
  const prompt = `You are a tough direct-response copy chief reviewing one ${step.channel} message
for "${offer.name}". Message: "${step.title}"${step.play ? `, built from the "${step.play.name}" play (job: ${step.play.job})` : ""}.
${step.brief ? `Reader: ${step.brief.reader.who}\nTheir moment: ${step.brief.reader.moment}` : ""}
${step.focus ? `Its angle: ${step.focus}` : ""}

THE COPY:
${shown}

EVERYTHING BELOW IS TRUE, given by the seller. Using any of it is correct, never "invented":
${facts.map((f) => `- ${f}`).join("\n")}

${CHANNEL_BAR[step.channel] ?? ""}
Score it 1 to 10 where 7 means "a good copywriter would send this" and 9 means "excellent".
Judge the WRITING. Mark it down for:
- Generic: lines that would still work for a different business or audience.
- Not running the play: you can't tell which play or technique this is.
- Sounding like AI or a template: hype, filler, canned stock lines ("this email will make some people mad", "sorry for the long email", "I look forward to seeing your result"), "whether you're X or Y".
${step.v2 ? `- Opens on the seller's pitch (the offer's name, the discount, "introducing") instead of the reader's problem, when the play opens on the reader. Plays that open on the deal or the deadline are fine.
- Unclear offer: by the end of the opening few lines the reader still can't tell what's on offer or who it's for.` : "- Doesn't say what's being sold: within the first two lines the reader can't tell what the offer is or who it's for."}
- Weak subject line or hook: vague, or clickbait the body doesn't pay off.
- Hard to skim: dense paragraphs.
- Invented facts: ONLY a result, number, testimonial, customer name, credential or guarantee that is NOT in the true list above and NOT written as a [PLACEHOLDER].
Do NOT mark down for:
- [PLACEHOLDERS] where real proof or the seller's story is missing. They are expected. Never suggest replacing a true fact with a placeholder.
- A relatable moment written as something this audience often lives ("You finish the launch post. Then the follow-up sits blank."). That's good copy, not invented. Only mark down a claim about what this one reader specifically did or got.
- Holding back a reveal when the play is a teaser, an open loop or a "tomorrow" email: that is the job. Only mark it down if the reader can't tell WHY the next message is worth opening.
- [FIRST NAME], [LINK] or [IMAGE: ...] tags.

Return ONLY JSON:
{ "score": <1-10>,
  "notes": [ up to 4 notes, the most important first, empty if the score is 8 or above. Each:
    { "fix": "what to do, starting with a verb, in 4 to 12 plain words a 10-year-old would understand",
      "quote": "the weak words, copied exactly, under 10 words",
      "why": "one short plain sentence on why it matters to the reader. No jargon, no dashes." } ]
  In "fix" and "why", wrap the 1 to 3 most important words in **double asterisks**
  so they stand out, e.g. "Say **what the tool does** in the subject line." }`;

  const res = await chat({
    model: UTILITY_MODEL,
    maxTokens: 500,
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: prompt }],
  });
  const text = res.choices[0]?.message?.content ?? "";
  const parsed = critiqueSchema.safeParse(JSON.parse(text.trim().replace(/^```(json)?/i, "").replace(/```$/, "").trim()));
  if (!parsed.success) throw new Error("critic returned an unexpected shape");
  const raw = parsed.data.notes ?? parsed.data.problems ?? [];
  const notes: ChiefNote[] = raw
    .map((n) => (typeof n === "string" ? { fix: n } : n))
    .map((n) => ({
      fix: n.fix.replace(/\s*—\s*/g, ", ").trim(),
      ...(n.quote ? { quote: n.quote.trim() } : {}),
      ...(n.why ? { why: n.why.replace(/\s*—\s*/g, ", ").trim() } : {}),
    }))
    .filter((n) => n.fix)
    .slice(0, 4);
  return { score: parsed.data.score, notes, problems: notes.map(noteAsLine) };
}

/** Below this, a message is rewritten once before the user sees it, and
 * the better of the two versions is kept. 7 = "a good copywriter would send this". */
export const PASS_SCORE = 7;
