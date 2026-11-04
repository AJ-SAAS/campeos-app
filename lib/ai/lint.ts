import type { StepContext } from "./prompts";

// The free, instant rule checks on a piece of copy. No AI and no server
// code here, so the post editor can run the same checks in the browser
// that the writer runs before anyone sees a post (see quality.ts).

/** Words and phrases that make copy read as AI or as generic marketing. */
const BANNED: { re: RegExp; say: string }[] = [
  ["unlock", "unlock"],
  ["game[- ]?chang(er|ing)", "game-changer"],
  ["revolutionary", "revolutionary"],
  ["supercharge", "supercharge"],
  ["skyrocket", "skyrocket"],
  ["elevate", "elevate"],
  ["next level", "next level"],
  ["in today'?s (fast[- ]paced|digital|busy|world)", "in today's world"],
  ["fast[- ]paced", "fast-paced"],
  ["look no further", "look no further"],
  ["dive (in|into|deep)", "dive in"],
  ["embark", "embark"],
  ["journey", "journey"],
  ["unleash", "unleash"],
  ["harness", "harness"],
  ["seamless(ly)?", "seamless"],
  ["cutting[- ]edge", "cutting-edge"],
  ["empower(ing|ment)?", "empower"],
  ["delve", "delve"],
  ["tapestry", "tapestry"],
  ["realm", "realm"],
  ["landscape", "landscape"],
  ["imagine a world", "imagine a world"],
  ["are you tired of", "are you tired of"],
  ["don'?t miss out", "don't miss out"],
  ["spots are filling (up )?fast", "spots are filling fast"],
  ["hope this (email )?finds you", "hope this finds you"],
  ["without further ado", "without further ado"],
  ["transform your (life|business)", "transform your life"],
  ["secret sauce", "secret sauce"],
  ["buckle up", "buckle up"],
  ["the wait is over", "the wait is over"],
  ["(excited|thrilled) to (announce|share)", "excited to announce"],
  ["testament to", "a testament to"],
  ["it'?s (no secret|important to note)", "it's no secret"],
  ["whether you'?re a", "whether you're a..."],
].map(([pattern, say]) => ({ re: new RegExp(`\\b${pattern}\\b`, "i"), say }));

/** Openers that describe a category of people instead of one moment. */
const WEAK_OPENERS = /^(are you|do you ever|have you ever|imagine|as a|if you'?re like most|we all know|let'?s face it|in today)/i;

/** Words too common to prove an ad is about THIS offer. */
const GENERIC_WORDS = new Set([
  "that", "this", "with", "your", "from", "have", "will", "they", "them", "their", "what", "when", "were", "been",
  "into", "more", "most", "some", "just", "like", "make", "take", "good", "free", "work", "works", "done", "also",
  "only", "every", "about", "other", "people", "business", "owners", "owner", "online", "service", "services",
]);

const ALLOWED_TAGS = /\[(LINK|FIRST NAME)\]|\[IMAGE:[^\]]*\]/g;

export function lintCopy(
  copy: Record<string, string>,
  step: Pick<StepContext, "channel" | "play">,
  /** The offer's own words: a banned word that's part of the offer
   * (a landscaping business, a "Journey" program) is allowed. */
  allow = ""
): string[] {
  const problems: string[] = [];
  const fields = Object.entries(copy).filter(([k]) => k !== "source" && k !== "visual");
  const all = fields.map(([, v]) => v).join("\n");

  const found = BANNED.filter((b) => b.re.test(all) && !b.re.test(allow)).map((b) => `"${b.say}"`);
  if (found.length) problems.push(`Uses words that sound like AI or generic marketing: ${found.join(", ")}. Say it the way a person would.`);

  const body = copy.body ?? copy.primaryText ?? copy.caption ?? "";
  const firstReal = body
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .find((l) => !/^(hey|hi|hello|yo)\b.{0,25}[,!]?$/i.test(l) && !/^\[?first name\]?,?$/i.test(l) && !/here\.?$/i.test(l));
  if (firstReal && WEAK_OPENERS.test(firstReal) && !step.play?.beats[0]?.toLowerCase().includes("question")) {
    problems.push(`The opening line ("${firstReal.slice(0, 60)}") is a generic opener. Open on a specific moment, fact or claim instead.`);
  }

  // An ad has to say what it sells. The Oct 2026 walkthrough produced an ad
  // about "a text about promo results" for a $99 ads service that never
  // named the service or who it was for.
  if (step.channel === "ad" && allow.trim()) {
    const opening = `${copy.headline ?? ""} ${body.slice(0, 280)}`.toLowerCase();
    const words = allow
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !GENERIC_WORDS.has(w));
    if (words.length > 0 && !words.some((w) => opening.includes(w.slice(0, Math.max(4, w.length - 2))))) {
      problems.push("The ad never says what you're selling or who it's for. Name the offer or the reader's exact situation in the headline or first line.");
    }
  }

  const bangs = (body.match(/!/g) ?? []).length;
  if (bangs > 2) problems.push(`${bangs} exclamation marks. Use one at most; let the words do the work.`);

  const blanks = (all.replace(ALLOWED_TAGS, "").match(/\[[A-Z][^\]]*\]/g) ?? []).length;
  if (blanks > 5) problems.push(`${blanks} [PLACEHOLDERS]. Too many blanks for the user to fill. Keep only the facts that truly must come from them.`);

  if (step.channel === "sms" && body.length > 320) problems.push(`The text is ${body.length} characters. Keep it under 300.`);
  if (step.channel === "store") {
    const limits: [string, number][] = [["appName", 30], ["subtitle", 30], ["promo", 170], ["keywords", 100]];
    for (const [k, max] of limits) {
      const v = copy[k] ?? "";
      if (v.length > max) problems.push(`${k} is ${v.length} characters. The App Store allows ${max}. Cut it to ${max} or fewer.`);
    }
    if (/,\s/.test(copy.keywords ?? "")) problems.push("Keywords must be separated by commas with no spaces after them.");
  }
  if (step.channel === "social" && (body.match(/#\w+/g) ?? []).length > 3) problems.push("More than 3 hashtags. Keep it to 3 at most.");
  if (step.channel === "email" && (copy.headline ?? "").length > 65) problems.push("The subject line is too long. Keep it under 50 characters.");
  if (/—| – /.test(all)) problems.push("Contains a dash used as punctuation. Use a period or comma.");

  return problems;
}

export function blankCount(copy: Record<string, string>): number {
  return Object.entries(copy)
    .filter(([k]) => k !== "source")
    .map(([, v]) => v)
    .join("\n")
    .replace(ALLOWED_TAGS, "")
    .match(/\[[A-Z][^\]]*\]/g)?.length ?? 0;
}
