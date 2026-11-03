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

STEP 3. For each of the 8 levers, write 5 options for THIS offer.
Write about the BUYER'S LIFE, not the seller's product. The buyer wants
sales, money, time back, a problem gone. They do not want "drafts",
"briefs", "access", "features" or "reports". Never put the product or
offer name in a line. Never start a line with the audience.

- dream: the headline result, in the buyer's own words.
  Formula: [specific result] + [timeframe] (+ [without the usual pain]).
  Aim big but believable: the best outcome a normal buyer could expect,
  not the smallest. Never hedge ("even if it feels small", "might",
  "could help"). Option 1 is the boldest. Option 5 is the safest.
  Good: "Fill your next webinar in 7 days, without paying for ads."
  Use a "{n}" only for a real result number the seller must supply.
- proof: evidence that kills their biggest doubt. Describe the kind of
  proof, or use "{n}" for a real count or result only they know.
- speed: the first visible win and when it lands, in time words
  ("by tomorrow morning", "in your first hour"). Do not use "{n}" for
  time: pick a believable timeframe the seller can keep.
- effort: say what the seller DOES for them, as a positive. Not "You
  don't have to write X". Say "We write X for you." Name the real task
  that disappears from their week.
- guarantee: a plain risk reversal the buyer would actually want. Use
  one of these shapes: money back if no result in X days; money back if
  the first thing is not delivered on time; keep the work even if you
  refund. Name it when it helps. It must be something a real seller could
  honor.
- bonus: a small extra that removes a step or a fear. Start the line with
  "Bonus: ". Say what it is and what it saves them.
- scarcity: a limit that fits how this seller works. If the product is
  an app, a subscription or anything that can't honestly run out (no
  hands-on time), do NOT make up spots. Write at most 2 options, about a
  limited-time launch price or a bonus for early buyers, and give them
  low impact. Only offer a limit
  the seller could really keep (spots per month, onboarding calls per
  week). Use "{n}" for the number. Do not claim a way of working the
  seller never said (no "human check", "by hand", "personally").
- urgency: the real cost of waiting, in the buyer's terms (lost sales,
  a list going cold, a launch missed). NEVER a date or a day of the
  week. The campaign sets the real dates.

SPECIFICITY RULES (the whole point)
1. Specific means a named result for a named kind of buyer. It does not
   mean a number everywhere. Use "{n}" only for results, counts of
   clients, and limits. Never for deliverable counts, hours or days of work.
2. Banned words and phrases: get more, grow your, boost, unlock,
   supercharge, take your business to the next level, game-changing,
   transform, streamline, maximize, elevate, ready to, start now,
   prepare for, proven system, secret, hack.
3. Never invent how the seller works. Only use methods, tools, people
   or processes that appear above. If you need a mechanism and none was
   given, use the plain version of what they already do.
4. Test every line: could a competitor paste it on their page unchanged?
   If yes, rewrite it until the answer is no. Then test it again: would
   a buyer care, or is it about the seller's product? Rewrite if so.
5. Use the buyer's words from "What the seller told us" and the proof
   list. Every line must say something. If a line only fills space
   ("compare your words with your buyers' words"), cut it and write a
   concrete one.
6. The 5 options for one lever must be five different ANGLES (different
   promise or mechanism), never five rewordings.
7. Stack, don't repeat: no two levers may make the same promise.

EXAMPLES (a different business, to show the style. Never copy them.)
Weak dream: "Get more clients for your gym."
Strong dream: "Fill your empty 6am classes within 30 days, without discounts."
Weak dream: "Have 12 gym ads ready before launch." (a deliverable)
Weak guarantee: "Money back if you're not happy."
Strong guarantee: "The Full-Class Promise: if your 6am class isn't half full in 30 days, you pay nothing."
Weak bonus: "Bonus: A gym marketing plan."
Strong bonus: "Bonus: The 3-text win-back we send to members who stopped coming, so you never chase them by hand."
Weak urgency: "Start now to get ahead."
Strong urgency: "Every empty class is rent you pay for nothing."

VOICE (every line follows this)
- Write like you talk to a friend. 5th grade reading level. Short, plain
  words. One idea per line. If a word has a simpler version, use it
  ("use" not "utilize", "help" not "facilitate", "get" not "obtain").
- Be blunt and concrete, like a sharp founder, not a copywriter. Say the
  result, the time and the risk. Cut every word that doesn't add one.
- Frame it as a deal: big result, fast, low effort, low risk. Make the
  buyer feel stupid to say no, without hype or shouting.
- Say what they GET, not what you DO. Use "you" and "your".
- No em dashes. No jargon. No buzzwords. No exclamation marks.
- Read each line out loud. If it sounds like an ad, rewrite it so it
  sounds like a person.
Good: "Fill your next webinar in 7 days. No ad spend."
Bad: "Leverage our streamlined solution to maximize webinar attendance."

Each option:
- "title": 2 to 5 words.
- "line": how it reads on the offer. Under 16 words. Follow the VOICE rules.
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
