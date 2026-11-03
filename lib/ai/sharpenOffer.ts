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
  /** Three quick answers from the seller. The best raw material we get. */
  answers?: SharpenAnswers;
}

/** What only the seller knows. Every field is optional. */
export interface SharpenAnswers {
  /** The best result a real client got, in their words. */
  bestResult?: string;
  /** What they do differently from everyone else. */
  different?: string;
  /** Why people say no, or hesitate. */
  objection?: string;
}

/**
 * The No-Brainer's one AI call: grades the offer on the five things
 * buyers weigh, and writes five options per lever, strongest first, all
 * specific to THIS offer. Same "never invent facts" rule as the copy: a
 * number, result or count the seller didn't give becomes "{n}", and the
 * user types the real one (lib/sharpen/types.ts SharpenNeeds).
 *
 * Quality bar: a pro marketer reading the options should think "that is
 * specific, I could not paste that onto a competitor's page". The prompt
 * forces specificity (who + number + timeframe), names the mechanism, and
 * answers the buyer's real objection. cleanPlan() then demotes any line
 * that is still generic (lib/sharpen/specificity.ts).
 */
export function buildSharpenPrompt({ offer, salesPage, proof, answers }: SharpenInput): string {
  const proofList = proof?.length ? proof.slice(0, 15).map((p) => `- ${p}`).join("\n") : "(none given)";
  const a = answers ?? {};
  const said = (v?: string) => (v?.trim() ? v.trim().slice(0, 600) : "(not given)");
  return `You are a direct-response offer strategist who has sold millions online.
Your job: make this offer so specific and so safe to say yes to that a
skeptical expert would say "that's a real offer". Not "that sounds nice".

THE OFFER
Name: ${offer.name || "(not given)"}
Price: ${priceForPrompt(offer) || "(not given)"}
Who it's for: ${offer.audience || "(not given)"}
What they get: ${offer.whatTheyGet || "(not given)"}

WHAT THE SELLER TOLD US (use their exact words and facts first)
Best result a real client got: ${said(a.bestResult)}
What they do differently: ${said(a.different)}
Why people say no or hesitate: ${said(a.objection)}

FROM THEIR SALES PAGE (may be partial):
${salesPage?.trim() ? salesPage.trim().slice(0, 4000) : "(none given)"}

REAL PROOF THEY SAVED:
${proofList}

STEP 1. Grade the offer as written today, 1 to 10, on:
- dream: how specific and big the result is (who, what number, how fast)
- belief: how much proof and safety there is
- speed: how soon they get a first win
- ease: how little work it is for them
- now: how much real reason to buy today
Each "why" is 6 words or fewer, plain words. Be harsh. A vague offer
("get more sales", "grow your business") scores 2 or 3 on dream. Most
offers score 2 to 5. Never give above 7 to an offer with no number in it.

STEP 2. Find the three things that decide this offer, before you write:
(a) the buyer's real pain in the words THEY would say, not marketing words,
(b) the mechanism: the named way this seller gets the result (a method,
    a system, a done-for-you process). If they gave none, write a short
    honest name for what they already do, using their own words,
(c) the buyer's biggest doubt (use "Why people say no" if given).
Let these shape every option below. Write them nowhere else.

STEP 3. For each of the 8 levers, write 5 options for THIS offer:
- dream: the headline result. Format: WHO + SPECIFIC RESULT + TIMEFRAME.
- proof: the kind of evidence that kills their biggest doubt.
- speed: the first visible win, and how fast it lands.
- effort: what the seller takes off the buyer's plate (name the thing).
- guarantee: a risk reversal aimed at their biggest doubt. Give it a
  short name when it helps ("The Live-Or-Free Promise"). It must cost the
  seller something real.
- bonus: an extra that removes a step or a fear. Start the line with
  "Bonus: ". Say what it is and what it saves them.
- scarcity: a real limit that comes from how the seller works (their own
  hours, spots, hands-on time). Say WHY it is limited.
- urgency: a real cost of waiting, tied to the buyer's situation.
  NEVER a date or a day of the week. The campaign sets the real dates.

SPECIFICITY RULES (the whole point)
1. Every dream, speed and proof line names a person or thing AND holds a
   number or "{n}". "Get your first campaign live in 24 hours" beats
   "Get more sales".
2. Banned words and phrases: get more, grow your, boost, unlock,
   supercharge, take your business to the next level, game-changing,
   transform, streamline, maximize, elevate, ready to, start now,
   prepare for, proven system, secret, hack.
3. Test every line: could a competitor paste it on their page unchanged?
   If yes, rewrite it until the answer is no.
4. Use the buyer's words from "What the seller told us" and the proof list.
5. The 5 options for one lever must be five different ANGLES (different
   promise, number or mechanism), never five rewordings.
6. Stack, don't repeat: no two levers may make the same promise.

EXAMPLES
Weak dream: "Get more sales from the leads you have."
Strong dream: "Turn your old email list into {n} sales in 14 days." 
Weak guarantee: "Money back if you're not happy."
Strong guarantee: "The Live-Or-Free Promise: if your first campaign isn't live in 24 hours, you pay nothing."
Weak bonus: "Bonus: A campaign plan."
Strong bonus: "Bonus: The 5-email win-back sequence we use on cold lists, so you never stare at a blank page."
Weak urgency: "Start now to get ahead."
Strong urgency: "Every week your list sits cold, it gets harder to wake up."

Each option:
- "title": 2 to 5 words.
- "line": how it reads on the offer. Under 20 words. 5th grade reading
  level. Plain, human words. No em dashes. No hype words.
- "deliver": what the seller must really do to keep this promise. Under
  8 words.
- "impact": 1 to 12. Honest: vague lines score 1 to 3, specific lines with
  a number and a named mechanism score 8 to 12.
- "needs": only when the line holds "{n}" (see the facts rule), else null.

THE FACTS RULE (most important)
Never invent a fact. Any result, number, count, price, name or credential
that is not written above must be "{n}" in the line, with "needs": a short
"label" asking for it (under 6 words), a "placeholder" example and a
"token" like "NUMBER" or "YOUR RESULT". Example line: "{n} sellers coached
so far". A promise the seller would make (a guarantee, a bonus, a speed,
a limit) is fine without {n}: the seller confirms each one before it is
used. If the seller gave a real result above, use it as is instead of {n}.
Proof options must only describe a kind of proof ("Free audit before you
pay", "A real before and after"), or use {n} for the real number. If
real proof is listed above, base 1 or 2 proof options on it.

STEP 4. "names": 3 short, catchy names for the offer. Under 5 words each.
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
