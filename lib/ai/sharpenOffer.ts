import { chat, COPY_MODEL } from "./client";
import { priceForPrompt } from "./prompts";
import { planSchema, cleanPlan } from "../sharpen/schema";
import { normalizePlan } from "../sharpen/logic";
import type { SharpenPlan } from "../sharpen/types";

export interface SharpenInput {
  offer: { name: string; price: string; billing?: string; audience: string; whatTheyGet: string };
  /** Words from their sales page, if we have them. */
  salesPage?: string;
  /** Real proof they saved: testimonials, results (Buyer insights). */
  proof?: string[];
}

/**
 * The Offer Sharpener's one AI call: grades the offer on the five things
 * buyers weigh, and writes five options per lever, strongest first, all
 * specific to THIS offer. Same "never invent facts" rule as the copy: a
 * number, result or count the seller didn't give becomes "{n}", and the
 * user types the real one (lib/sharpen/types.ts SharpenNeeds).
 */
export function buildSharpenPrompt({ offer, salesPage, proof }: SharpenInput): string {
  const proofList = proof?.length ? proof.slice(0, 15).map((p) => `- ${p}`).join("\n") : "(none given)";
  return `You are a world-class offer strategist. You make plain offers feel like
a no-brainer, using the value equation: a bigger dream outcome, more belief
it will work, a faster first win, less effort for the buyer, then a real
reason to act now.

THE OFFER
Name: ${offer.name || "(not given)"}
Price: ${priceForPrompt(offer) || "(not given)"}
Who it's for: ${offer.audience || "(not given)"}
What they get: ${offer.whatTheyGet || "(not given)"}

FROM THEIR SALES PAGE (may be partial):
${salesPage?.trim() ? salesPage.trim().slice(0, 4000) : "(none given)"}

REAL PROOF THEY SAVED:
${proofList}

STEP 1. Grade the offer as written today, 1 to 10, on:
- dream: how clear and big the result is
- belief: how much proof and safety there is
- speed: how soon they get a first win
- ease: how little work it is for them
- now: how much reason to buy today
For each, a "why" of 6 words or fewer, plain words. Be honest. Most plain
offers score 2 to 5.

STEP 2. For each of these 8 levers, write 5 options for THIS offer:
- dream: the big result they want (a headline, under 10 words)
- proof: a kind of proof that makes them believe it works
- speed: their first win, and how fast
- effort: how the seller makes it easy (done for them, templates, etc.)
- guarantee: a risk reversal the seller could offer
- bonus: an extra that costs the seller little but helps a lot. Start the line with "Bonus: "
- scarcity: a real limit (spots, cohorts, bonus for the first few)
- urgency: a real reason to buy now. NEVER a date or a day of the week.
  The campaign sets the real dates.

Each option:
- "title": 2 to 5 words.
- "line": how it reads on the offer. Under 14 words. 5th grade reading
  level. Plain, human words. No em dashes. No hype words.
- "deliver": what the seller must really do to keep this promise. Under
  8 words.
- "impact": 1 to 12. How much it makes the offer more wanted. Be honest:
  vague options score low, specific strong ones score high.
- "needs": only when the line holds "{n}" (see the facts rule), else null.

THE FACTS RULE (most important)
Never invent a fact. Any result, number, count, price, name or credential
that is not written above must be "{n}" in the line, with "needs": a short
"label" asking for it (under 6 words), a "placeholder" example and a
"token" like "NUMBER" or "YOUR RESULT". Example line: "{n} sellers coached
so far". A promise the seller would make (a guarantee, a bonus, a speed)
is fine without {n}: the seller confirms each one before it is used.
Proof options must only describe a kind of proof ("Free audit before you
pay", "A real before and after"), or use {n} for the real number. If
real proof is listed above, base 1 or 2 proof options on it.

STEP 3. "names": 3 short, catchy names for the offer. Under 5 words each.
No claims or numbers that aren't given.

Return ONLY a JSON object:
{
  "base": { "dream": {"score": 0, "why": ""}, "belief": {...}, "speed": {...}, "ease": {...}, "now": {...} },
  "levers": { "dream": [ {"title": "", "line": "", "deliver": "", "impact": 0, "needs": null} ], "proof": [...], "speed": [...], "effort": [...], "guarantee": [...], "bonus": [...], "scarcity": [...], "urgency": [...] },
  "names": ["", "", ""]
}`;
}

export async function sharpenOffer(input: SharpenInput): Promise<SharpenPlan> {
  const response = await chat({
    model: COPY_MODEL,
    maxTokens: 5000,
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: buildSharpenPrompt(input) }],
  });
  const text = response.choices[0]?.message?.content;
  if (!text) throw new Error("The AI returned nothing for this offer.");
  const cleaned = text.trim().replace(/^```(json)?/i, "").replace(/```$/, "").trim();
  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error("Could not read the sharpen response as JSON.");
  }
  const result = planSchema.safeParse(parsed);
  if (!result.success) {
    throw new Error(`Sharpen response didn't match the expected shape: ${result.error.message}`);
  }
  return normalizePlan(cleanPlan(result.data));
}
