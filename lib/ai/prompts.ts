import { StepFieldSpec } from "../templates/types";
import type { Play } from "../frameworks/plays";
import { briefForPrompt, type CampaignBrief } from "./brief";
import { withAssumedCurrency } from "../onboarding/answers";
import type { SharpenedOffer } from "../sharpen/types";
import { keptPromiseLines } from "../sharpen/logic";
import { lineMovesForPrompt } from "../frameworks/lineMoves";

/** The reading-level labels shown in Setup's selector. Plain strings, not
 * a strict grade number, so the prompt can hand the model something it
 * understands directly ("Write at roughly a 5th-grade reading level"). */
export const READING_LEVELS = ["5th grade", "7th grade", "9th grade", "Professional"] as const;
export type ReadingLevel = (typeof READING_LEVELS)[number];

export interface OfferContext {
  name: string;
  price: string;
  /**
   * How the price is paid: "once", "monthly" or "yearly". Optional, so
   * offers saved before it existed keep working. Without it a "$97" could
   * be a one-off or a subscription, and the copy would have to guess.
   */
  billing?: string;
  audience: string;
  whatTheyGet: string;
  tone: string;
  /**
   * One of READING_LEVELS, but typed as a plain string (not the union)
   * since this value round-trips through Firestore and a zod schema
   * that can't guarantee the exact literal — buildCopyRules falls back
   * to "5th grade" for anything it doesn't recognize. Optional so
   * existing OfferContext values (saved campaigns, the agent's profile
   * memory) built before this existed still compile and still work.
   */
  readingLevel?: string;
  /**
   * The signed-in user's own display name, used to sign off emails for
   * real instead of leaving a [YOUR NAME] placeholder — which, before
   * this existed, was the single biggest source of "needs input" flags
   * across a campaign (every email ends with a sign-off). Optional:
   * when missing, the prompt tells the model to sign off without a name
   * at all rather than invent a bracket placeholder for it.
   */
  fromName?: string;
  /**
   * The specific deal for THIS run of a sale campaign — distinct from the
   * offer's own price/whatTheyGet, which stay the same every time it's
   * sold. Without these, copy for a sale template had nothing to say
   * about the actual deal, so it either stayed vague ("the $99 sale") or
   * invented a discount or deadline reason that wasn't real. All
   * optional: a template that isn't a deadline-driven sale (a webinar, a
   * launch) never asks for them, and even on a sale template leaving one
   * blank just means that fact stays a placeholder rather than get
   * invented — never a guess.
   */
  dealDiscount?: string;
  dealBonus?: string;
  dealDeadlineReason?: string;
  /**
   * What the Offer Sharpener added (app/offers/sharpen): a bigger result,
   * proof, speed, a guarantee, a bonus, a real limit and a reason to buy
   * now. Only picks the user ticked as "I'll really do this" reach the
   * prompts (see sharpenedForPrompt). Optional: most offers never use it.
   */
  sharpened?: SharpenedOffer;
}

/** The sharpened offer's confirmed promises, as lines for the prompts —
 * or "" when there are none, so the prompt leaves the block out. These
 * are facts the seller confirmed, so the copy may state them plainly. */
export function sharpenedForPrompt(offer: { sharpened?: SharpenedOffer }): string {
  const lines = keptPromiseLines(offer.sharpened);
  if (!lines.length) return "";
  return `What makes this offer strong (the seller confirmed every line below is
true and will be honored, so use them as real facts, in your own words):
${lines.map((l) => `- ${l}`).join("\n")}`;
}

/** The deal, as the writing prompts should see it — or empty if nothing
 * was given, so buildStepCopyPrompt can leave it out of the offer block
 * entirely rather than print a blank "Deal:" line. */
export function dealForPrompt(offer: {
  dealDiscount?: string;
  dealBonus?: string;
  dealDeadlineReason?: string;
}): string {
  const parts: string[] = [];
  if (offer.dealDiscount?.trim()) parts.push(offer.dealDiscount.trim());
  if (offer.dealBonus?.trim()) parts.push(`plus ${offer.dealBonus.trim()}`);
  if (offer.dealDeadlineReason?.trim()) parts.push(`ends because ${offer.dealDeadlineReason.trim()}`);
  return parts.join(", ");
}

/** The price as the writing prompts should see it, with how it's paid.
 * "$97" + monthly -> "$97 (a subscription, billed every month)". */
export function priceForPrompt(offer: { price: string; billing?: string }): string {
  const price = withAssumedCurrency(offer.price ?? "");
  if (!price) return price;
  if (offer.billing === "once") return `${price} (one-time payment, they pay once)`;
  if (offer.billing === "monthly") return `${price} (a subscription, billed every month)`;
  if (offer.billing === "yearly") return `${price} (a subscription, billed every year)`;
  return price;
}

export interface StepContext {
  channel: string;
  title: string;
  purpose: string;
  angle: string;
  /** 2-4 concrete things this step needs to accomplish — see
   * lib/templates/types.ts. Optional so older callers that haven't been
   * updated to pass it still compile; buildStepCopyPrompt treats a
   * missing/empty list as "nothing extra to add". */
  goals?: string[];
  /** Which levers from the master persuasion checklist this step should
   * pull on — e.g. "Objections: price" — see StepTemplate in
   * lib/templates/types.ts. Optional for the same reason as `goals`. */
  persuasionElements?: string[];
  /** The campaign phase this step belongs to and what that phase as a
   * whole is trying to do — see CampaignPhase in lib/templates/types.ts.
   * Also optional for the same reason as `goals`. */
  phaseName?: string;
  phaseObjective?: string;
  /**
   * When this specific step is scheduled to go out, formatted for a human
   * (e.g. "Thursday, October 15 at 7:00 PM") — so copy that needs to
   * reference a real day or time doesn't fall back to a [TIME] or [DATE]
   * placeholder it didn't need to.
   */
  scheduledAt?: string;
  /** When the campaign goes live (a webinar start, a sale opening), same formatting as scheduledAt —
   * distinct from scheduledAt because most steps need to reference the
   * EVENT's time ("set your alarm for 7 PM"), not their own send time. */
  eventAt?: string;
  fields: StepFieldSpec[];
  /** Filled in on the server (app/api/generate-step), never by the
   * client: the play this step is built from, the campaign's buyer
   * brief, what this message leads with, and where it sits in the
   * sequence. All optional so older callers still work. */
  play?: Play;
  brief?: CampaignBrief;
  focus?: string;
  sequence?: { position: number; total: number; before: string[]; after: string[] };
  /** Server-only switch for the newer way of writing (pain first, plus a
   * short note on why the key lines work). See copyV2For in the API route. */
  v2?: boolean;
}

// Turns a Date into something the AI prompt can quote directly in copy
// ("set your alarm for 7:00 PM") instead of falling back to a [TIME] or
// [DATE] placeholder — see StepContext.scheduledAt/eventAt above. Shared
// so the Builder page and the agent's own campaign-building path
// (lib/ai/agentActions.ts) format it identically.
export function formatForPrompt(date: Date): string {
  return date.toLocaleString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export interface SourceMaterial {
  /** Pasted headlines/subject lines that already converted for this user. */
  winningCopy: string[];
  /** Short buyer-language themes pulled from sales calls, e.g. "tired of doing it alone". */
  callThemes: string[];
}

// The rules here mirror CLAUDE.md's "copy rules" section exactly. If you
// change the rules there, change them here too — this is where they
// actually reach the model.
const READING_LEVEL_INSTRUCTION: Record<ReadingLevel, string> = {
  "5th grade":
    "Write at roughly a 5th-grade reading level. Short sentences. Plain words. No jargon.",
  "7th grade":
    "Write at roughly a 7th-grade reading level. Mostly short sentences, a few longer ones for rhythm. Everyday words over jargon, but don't over-simplify ideas that need a little nuance.",
  "9th grade":
    "Write at roughly a 9th-grade reading level. Natural sentence variety. Some industry terms are fine if the offer itself uses them, but still explain anything genuinely unfamiliar.",
  Professional:
    "Write for a professional, informed reader. Industry terms the audience would actually use are fine and expected. Still plain and direct, never bureaucratic or padded with hedging.",
};

function buildCopyRules(readingLevel: string, fromName?: string, v2 = false): string {
  const instruction =
    READING_LEVEL_INSTRUCTION[readingLevel as ReadingLevel] ??
    READING_LEVEL_INSTRUCTION["5th grade"];
  const signOffRule = fromName
    ? `- When an email needs a sign-off name, use "${fromName}" — that's who's sending this. Don't invent a placeholder for it.`
    : `- When an email needs a sign-off, close warmly without a name line ("Talk soon," is enough) rather than inventing a [YOUR NAME] placeholder — no name was given for this campaign.`;
  return `Rules you must follow:
- Never invent facts: no testimonials, customer names, numbers, or results
  the offer details don't include. If a fact is missing, write a
  placeholder in [ALL CAPS], like [CUSTOMER NAME] or [RESULT].
- To address the reader by name in an email, use exactly the tag
  [FIRST NAME] (that exact phrase, nothing else inside the brackets) —
  it's treated as an intentional merge tag an email tool fills in later,
  not a missing fact, so use it freely wherever a first name would read
  naturally. Never invent a specific reader name.
- Whenever copy needs to point somewhere (register, watch the replay,
  check out, join the call), use exactly the tag [LINK] — that exact
  word, nothing else inside the brackets. Never write a descriptive
  variant like [WEBINAR LINK], [REGISTRATION LINK], or [CHECKOUT LINK];
  [LINK] is the one placeholder the app always fills in automatically,
  and only that exact spelling is recognized as such.
${signOffRule}
- ${instruction}
- Never use the em dash character (—) anywhere, in a headline or a body.
  Use a period, a comma, or "and" instead. This is a hard rule, not a
  style preference — treat a sentence that needs an em dash as a sentence
  you haven't finished rewriting yet.
- Formatting for any body/primary-text field: write it the way real
  direct-response ad and email copy actually looks, broken into short
  lines of 1-2 sentences each, with a blank line between most of them.
  Put a literal newline character in the JSON string value to create
  each break. NEVER return one dense block paragraph — a reader should
  be able to skim it in 2 seconds and still get the gist from the
  shape alone, the way they'd skim a text from a friend, not a wall of
  text from a company.
- Sound like a specific person who understands this specific reader's
  specific problem, not a careful chatbot describing a generic product.
  A test: if you could swap in a different business name and audience
  and the sentence would still basically work, it's too generic, go
  back and make it concrete to THIS offer and THIS audience. Avoid hype
  words like "revolutionary", "game-changing", "unlock", "supercharge",
  and avoid generic filler closers like "don't miss out" or "spots are
  filling fast" unless the offer itself actually has a hard cap you
  were told about. Prefer a specific, slightly uncomfortable detail
  over a polite generality every time.
- A play beat that calls for a caveat, disclaimer, or "who this isn't
  for" moment (no guarantee, not a silver bullet, takes real effort) is
  one short line inside the body, never the headline or hook, and never
  more than once in the same message. Never write a disclaimer broad
  enough to contradict the offer's own stated promise — if the offer
  promises to "boost sales revenue predictably," never write a line like
  "no sales result is promised"; say what actually varies instead (the
  effort it takes, how fast results show up), without negating the
  promise itself.
- If a play is given, its first beat decides how the message opens
  (some plays open on the time, the deal or a question, and that's
  right for them). Otherwise, and whenever a play opens on the reader:
  open with one concrete, lived-in moment, not a description of the
  audience as a category. "Busy moms feel chaotic in the morning" is a
  category description and is banned. "6:52 and you've found one shoe"
  is a moment. Invent a small, plausible, illustrative scene like this
  whenever the offer doesn't hand you one directly — it's a relatable
  snapshot, not a claim of fact about a real person, so it does NOT need
  a [PLACEHOLDER] the way a testimonial or number would. If the opening
  line could describe literally any member of the audience on any day,
  it hasn't done this yet; rewrite it until it's specific enough that
  the reader thinks "that's oddly exactly my morning," not "I guess
  that's sort of true." Write it as a moment they'll recognize ("You
  finish the launch post. Then the follow-up email sits blank."), never
  as a claim about what this one reader just did ("you hit save on a
  launch post"): a reader who didn't do that feels watched, not seen.
- The same goes for a step that is explicitly asking for the user's OWN
  story, memory, or "the day" something happened to them (a founder
  story video, an origin-story email), when no such detail was given.
  A bare [STORY] or [DAY] placeholder leaves the whole post blocked on
  something the user has to write from scratch. Instead, write a
  complete, specific example anecdote in parentheses that obviously
  reads as a swap-this-out example, not a claim about the real person,
  e.g. "(example: the week two launches in a row flopped and I almost
  shut it down)". This is still never a real fact — don't let the
  example wording drift into something that could be mistaken for an
  actual claim about the user if they forget to edit it. This does NOT
  apply to a verifiable commercial fact (a price, a discount, a bonus, a
  deadline, a testimonial, a customer name, a number) — those stay hard
  [PLACEHOLDER]s exactly as the rule above requires; never invented.
- A nice-to-have detail that's missing (an early-access perk, an extra
  bonus the brief doesn't mention) should usually just be left out of
  the sentence rather than leaving a gap for it — write the sentence so
  it reads complete without that detail, instead of a half-sentence with
  a [PLACEHOLDER] hole in it. Only use a placeholder when the detail is
  essential to the sentence making sense at all.
${v2 ? PAIN_FIRST_RULE : `- Say what's being sold. Within the first two lines (the headline plus the
  first line of the body) the reader must be able to tell WHAT is on offer
  and WHO it's for, using the offer's real name or plain description. A
  lived-in scene is good, but it has to be a scene about the problem THIS
  offer solves, never a generic one ("your phone buzzes", "it's 3 PM and...")
  that could open an ad for anything. Short inputs are normal: build the
  scene from the audience and what they get, and stay concrete.`}
- If winning copy or call themes are given below, use them as the raw
  material for this step's angle. Don't just repeat them word for word;
  write new copy that carries the same idea.
- Some winning copy ends with a tag in square brackets, like
  [email, Headline / subject, Webinar campaign]. The tag only says what
  kind of copy it was and where it came from. Prefer winners of the same
  kind as the field you are writing (a winning subject line for a subject
  line, a winning ad text for ad text). Study what they have in common:
  length, hook, tone, how they open. Match that style. Never put a tag in
  your copy, and never copy a winner word for word.
- Lines that start with "Testimonial:" or "Result:" are REAL proof the user
  saved. Quote a testimonial exactly as written, with the name as given, and
  never change its wording or attach it to a different person. Use a real
  result only as stated. If a step needs proof and none is given, use a
  [PLACEHOLDER], never an invented one.`;
}

export function buildStepCopyPrompt(
  offer: OfferContext,
  step: StepContext,
  source: SourceMaterial
): string {
  const winningCopyBlock = source.winningCopy.length
    ? `Copy that already worked for this user (their saved winners, newest first):\n${source.winningCopy
        .map((line) => `- ${line}`)
        .join("\n")}`
    : "No winning copy has been added yet.";

  const callThemesBlock = source.callThemes.length
    ? `Reasons buyers gave on sales calls, in their own words:\n${source.callThemes
        .map((line) => `- ${line}`)
        .join("\n")}`
    : "No sales call insights have been added yet.";

  // A text message and an email body are both "long" fields (the step's
  // fields are generic across channels, see StepFieldSpec), but they are
  // nothing alike in length — without a channel-specific instruction here
  // the model wrote full email-length paragraphs into SMS steps. An SMS
  // gets its own, much tighter description regardless of field kind.
  const fieldsBlock = step.fields
    .map((f) => {
      if (step.channel === "social" && f.key === "caption") {
        return `- "${f.key}": ${f.label} (an organic social post, not an ad: a scroll-stopping first line, short lines with line breaks, one clear call to action like "link in bio", at most 3 relevant hashtags at the end)`;
      }
      if ((step.channel === "social" || step.channel === "ad") && f.key === "visual") {
        return `- "${f.key}": ${f.label} (one line describing what to show, under 60 characters, e.g. "you at your desk holding a coffee". A suggestion only, never a claim about a real photo)`;
      }
      if (step.channel === "email" && f.key === "body") {
        return `- "${f.key}": ${f.label} (formatted as real email copy, NOT a solid block paragraph — see the formatting rule below. Where a picture would help the reader, put it on a line of its own as [IMAGE: what to show], e.g. [IMAGE: you on stage holding the workbook]. Use 0 to 2 of these, only where they help, never inside a sentence. A suggestion only, never a claim about a real photo.)`;
      }
      if (step.channel === "store") {
        if (f.key === "appName") return `- "${f.key}": ${f.label} (the app's name, at most 30 characters. Use the real app name from the offer, plus a few plain words only if there is room)`;
        if (f.key === "subtitle") return `- "${f.key}": ${f.label} (what the app does for the user, at most 30 characters, plain words, no hype)`;
        if (f.key === "promo") return `- "${f.key}": ${f.label} (at most 170 characters: the one thing worth knowing right now, can change without a new release)`;
        if (f.key === "keywords") return `- "${f.key}": ${f.label} (at most 100 characters in total, comma separated with NO spaces after commas, no repeats of words already in the name or subtitle, no competitor names)`;
        return `- "${f.key}": ${f.label} (plain App Store description: a strong first two lines because only they show before 'more', then short sections with line breaks and "-" bullets for features, then a closing line. Only features the offer says exist; never invent a feature, a rating or a press quote. The standard terms link is added for you, so do not write one)`;
      }
      if (step.channel === "video") {
        if (f.key === "titles") return `- "${f.key}": ${f.label} (exactly 3 title ideas, one per line, each a different angle, each under 70 characters, plain words, no clickbait the video can't pay off)`;
        if (f.key === "summary") return `- "${f.key}": ${f.label} (2 to 3 plain sentences: what this video is about and what the viewer gets from it)`;
        return `- "${f.key}": ${f.label} (4 to 6 short bullets, one per line, each starting with "- ", in the order they'd say them: hook, problem, the offer in one line, the deadline, call to action. Not a word-for-word script, and never invent a story or a number)`;
      }
      if (step.channel === "sms") {
        return `- "${f.key}": ${f.label} (a real text message: 1-2 short sentences, under 300 characters, no subject line feel to it)`;
      }
      if (step.channel === "email" && f.key === "headline") {
        return `- "${f.key}": ${f.label} (the email subject line: under 50 characters, sounds like it came from a person not a brand, makes them curious or names their exact situation, and the body must pay it off. No ALL CAPS words except one if it truly earns it, no emojis)`;
      }
      if (step.channel === "ad" && f.key === "headline") {
        return `- "${f.key}": ${f.label} (one line, under 40 characters, a specific promise or a pattern interrupt)`;
      }
      if (f.kind === "short") {
        return `- "${f.key}": ${f.label} (one line)`;
      }
      return `- "${f.key}": ${f.label} (formatted as real ad/email copy, NOT a solid block paragraph — see the formatting rule below)`;
    })
    .join("\n");

  const goalsBlock = step.goals?.length
    ? `This step needs to specifically accomplish:\n${step.goals.map((g) => `- ${g}`).join("\n")}`
    : "";

  const persuasionBlock = step.persuasionElements?.length
    ? `Lean specifically on these persuasion levers for this step (don't try to cram in others that aren't listed here):\n${step.persuasionElements
        .map((e) => `- ${e}`)
        .join("\n")}`
    : "";

  const readingLevel = offer.readingLevel ?? "5th grade";

  const deal = dealForPrompt(offer);
  const dealBlock = deal
    ? `Deal: ${deal}`
    : `Deal: not given. If this step needs to say what the discount/bonus is or why the deal ends when it does, use a placeholder like [DISCOUNT] or [WHY THIS ENDS NOW] — never invent a specific number, bonus, or reason that wasn't given.`;

  const phaseBlock = step.phaseName
    ? `This step is part of the "${step.phaseName}" phase of the campaign. That phase's objective: ${step.phaseObjective}`
    : "";

  const timingParts: string[] = [];
  if (step.eventAt) timingParts.push(`The campaign goes live (the webinar starts, or the sale or final push begins): ${step.eventAt}.`);
  if (step.scheduledAt) timingParts.push(`This step is scheduled to send: ${step.scheduledAt}.`);
  const timingBlock = timingParts.length
    ? `${timingParts.join(" ")} These are the ONLY two real dates in this campaign. Use them whenever the copy needs to reference a specific day or time (e.g. "set your alarm for 7 PM" or "tomorrow at 7 PM") instead of a [TIME] or [DATE] placeholder — that information isn't actually missing. Do not invent, assume, or imply any OTHER day, date, or relative-time phrase — no "now it's Monday," no "this weekend," no "yesterday's promo," no made-up prior sale that isn't one of the two dates above. If this step sends before the campaign goes live, nothing has launched yet and no results exist to report; write accordingly rather than describing a sale, launch, or result as already having happened.`
    : "";

  const playBlock = step.play
    ? `HOW THIS MESSAGE IS BUILT: the "${step.play.name}" play
Its job: ${step.play.job}
Follow these beats in order (each one is a short section, not a heading).
The beats say what each part DOES. Never copy their wording or example
phrases; write every line fresh, in this sender's voice:
${step.play.beats.map((b, i) => `${i + 1}. ${b}`).join("\n")}${
        step.play.hooks.length
          ? `\nSubject line / headline patterns that fit (adapt one, never copy the brackets literally): ${step.play.hooks.join(" | ")}`
          : ""
      }${step.play.avoid?.length ? `\nFor this play: ${step.play.avoid.join(" ")}` : ""}`
    : "";

  const focusBlock = step.focus
    ? `THIS MESSAGE'S ANGLE: ${step.focus}
Build the message around this one. Other messages in the campaign use
different pains, desires and objections, so this is what makes this one
different. If the play's first beat opens on the reader, open on this
and make it vivid; otherwise keep the play's opening and bring this in
right after.`
    : "";

  const sequenceBlock = step.sequence
    ? `WHERE THIS SITS: message ${step.sequence.position} of ${step.sequence.total} in the campaign.
${step.sequence.before.length ? `Just before it: ${step.sequence.before.join("; ")}.` : "It's the first message."}
${step.sequence.after.length ? `Right after it: ${step.sequence.after.join("; ")}.` : "It's the last message."}
Don't repeat what the messages around it do. Each message earns its own open.`
    : "";

  const briefBlock = step.brief ? briefForPrompt(step.brief) : "";

  // Order matters for cost: everything that's the same for every message
  // in this campaign (who we are, the offer, the brief, the research, the
  // rules) comes FIRST, and everything about this one message comes
  // after. OpenAI caches a repeated prompt start and bills it at a 90%
  // discount, so across a 27-message campaign most of the input is cheap.
  return `You are a world-class direct-response copywriter writing messages for one
campaign. You write like Gary Halbert talking to one person, with the
specificity of Ogilvy and the reason-why of Hopkins. Every line is about
THIS reader and THIS offer. The offer:

Offer: ${offer.name}
Price: ${priceForPrompt(offer)}
Audience: ${offer.audience}
What they get: ${offer.whatTheyGet}
${dealBlock}
Tone: ${offer.tone}

${sharpenedForPrompt(offer)}

${briefBlock}

${winningCopyBlock}

${callThemesBlock}

${buildCopyRules(readingLevel, offer.fromName, step.v2)}

=== THE MESSAGE TO WRITE NOW ===

${phaseBlock}

${timingBlock}

This step:
Channel: ${step.channel}
Title: ${step.title}
Why this step exists: ${step.purpose}

Named copywriting technique this step must actually execute: "${step.angle}"
Don't just set a mood that matches this name: write copy that DOES what
the technique describes, starting with the headline or subject line, not
just the body. If the technique is "Kill the sacred cow," the headline
itself should name the belief being overturned, and the body must flip it.
If it's "Takeaway selling," the headline should signal that this isn't
for everyone, and the body must explicitly tell some readers they
shouldn't buy, not just ask "is this right for you?" A reader who has seen
real copywriting should recognize the specific technique from the
headline alone.

${goalsBlock}

${persuasionBlock}

${playBlock}

${focusBlock}

${sequenceBlock}

Return ONLY a JSON object with these exact keys and nothing else:
${fieldsBlock}
- "source": one short phrase saying what this copy was built from, e.g.
  "your winning headline", "call theme: <theme>", or "campaign template"
  if neither applied.${step.v2 ? WHY_KEY : ""}`;
}

// Pain first (the v2 switch). Buyers move to stop a pain more than to get
// a promise, and they describe that pain in their own plain words. So a
// message that opens on the reader leads with what hurts, and the offer
// arrives as the way out, not as the first thing they see.
const PAIN_FIRST_RULE = `- Lead with the pain, not the pitch. When the play opens on the reader,
  the first line or two name what they want to STOP (the problem, the
  frustration, the thing going wrong), in the plain words a buyer would
  use out loud, not the seller's words. If buyer call themes are given
  below, use their phrasing as closely as you can. Then make it sharper
  or take the blame off them, and only then bring in the offer as the way
  out. Never open with the offer's name, the discount or "introducing".
  The reader must still know WHAT is on offer and WHO it's for by the end
  of the opening (the first three or four lines). In short formats (a
  text, an ad headline) name the pain first and the fix right after.
  Plays that open on the deal, the deadline or the time (doors open, last
  call, reminders) keep opening on that: by then the reader knows the pain.
  The pain must be about the problem THIS offer solves, never a generic
  one ("your phone buzzes", "it's 3 PM and...") that could open anything.`;

const WHY_KEY = `
- "why": an array of 1 to 3 notes on the lines doing the most work, each
  { "line": "<words copied EXACTLY from your copy above, under 15 words>",
    "move": "<one name from the list below, spelled exactly>",
    "why": "<one short sentence, plain words, at a 5th grade level, no dashes,
             saying what the line does for THIS reader>" }
  Only use these move names:
${lineMovesForPrompt()}
  Never name a study, a book, an expert or a source. Never add a line to
  your copy just to have something to note.`;

export function buildVariationPrompt(
  offer: OfferContext,
  step: StepContext,
  currentCopy: Record<string, string>,
  instruction: string
): string {
  // "source" is metadata about where this copy came from, not copy to
  // vary — leave it out of what the model sees as editable.
  const currentBlock = Object.entries(currentCopy)
    .filter(([key]) => key !== "source")
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  return `Here is the current copy for a "${step.title}" (${step.channel}) step
in a campaign for "${offer.name}":

${currentBlock}

The user asked: "${instruction}"

Change ONE thing to satisfy that request. Do not rewrite everything —
if they asked to shorten it, only shorten it; if they asked for a
different angle, only change the angle and keep the rest as close to
the original as makes sense.

${buildCopyRules(offer.readingLevel ?? "5th grade", offer.fromName)}

Return ONLY a JSON object with the same keys as the current copy above
(not "source" — leave that out), plus a "changed" key: a short lowercase
fragment completing the sentence "Done — changed ___", e.g. "the
headline's angle to focus on readiness" (not "Changed the headline's
angle...", and don't restate the word "changed" itself — the UI already
shows it).`;
}
