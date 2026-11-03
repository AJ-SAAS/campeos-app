import { test } from "node:test";
import assert from "node:assert/strict";
import {
  baseScoreOf,
  barValues,
  cardFor,
  customPick,
  fillLine,
  hasPlaceholder,
  keptPromiseLines,
  normalizePlan,
  pickFromOption,
  sameOfferName,
  scoreOf,
} from "../lib/sharpen/logic";
import { cleanPlan, planSchema } from "../lib/sharpen/schema";
import { genericPhrase, hasNumber } from "../lib/sharpen/specificity";
import { LEVER_KEYS, type SharpenPlan, type SharpenedOffer } from "../lib/sharpen/types";
import { buildStepCopyPrompt, sharpenedForPrompt, type OfferContext } from "../lib/ai/prompts";
import { buildSharpenPrompt } from "../lib/ai/sharpenOffer";
import { applySavedOffer, offerFromAnswers, type WizardAnswers } from "../lib/builder/wizard";

const base = {
  dream: { score: 5, why: "Grow to what?" },
  belief: { score: 3, why: "No proof." },
  speed: { score: 2, why: "No first win date." },
  ease: { score: 4, why: "More work." },
  now: { score: 1, why: "No reason today." },
};

function plan(impacts: number[] = [12, 9, 4]): SharpenPlan {
  const levers = {} as SharpenPlan["levers"];
  for (const k of LEVER_KEYS) {
    levers[k] = impacts.map((impact, i) => ({ title: `${k} ${i}`, line: `${k} line ${i}`, deliver: "do it", impact }));
  }
  return { base, levers, names: ["A", "B", "C"] };
}

test("base score is the five grades doubled", () => {
  assert.equal(baseScoreOf(base), 30);
});

test("normalizePlan sorts strongest first and keeps the best total under 100", () => {
  const p = normalizePlan(plan([4, 12, 9]));
  for (const k of LEVER_KEYS) {
    assert.deepEqual(p.levers[k].map((o) => o.title), [`${k} 1`, `${k} 2`, `${k} 0`]);
  }
  const best = LEVER_KEYS.reduce((n, k) => n + p.levers[k][0].impact, 0);
  assert.ok(baseScoreOf(p.base) + best <= 96, `reachable ${baseScoreOf(p.base) + best}`);
  // Every option still adds at least a point.
  for (const k of LEVER_KEYS) for (const o of p.levers[k]) assert.ok(o.impact >= 1);
});

test("fillLine puts in the real value, or a [TOKEN] when it's empty", () => {
  const needs = { label: "How many?", placeholder: "40", token: "NUMBER" };
  assert.equal(fillLine("{n} sellers coached", needs, "40"), "40 sellers coached");
  assert.equal(fillLine("{n} sellers coached", needs, "  "), "[NUMBER] sellers coached");
  assert.equal(fillLine("No slot here", undefined, "x"), "No slot here");
  assert.ok(hasPlaceholder("[NUMBER] sellers"));
  assert.ok(!hasPlaceholder("40 sellers"));
});

test("live score counts every pick; saved score counts kept picks only", () => {
  const picks = {
    dream: { title: "", text: "a", deliver: "", impact: 10, kept: true },
    proof: { title: "", text: "b", deliver: "", impact: 8, kept: false },
  };
  assert.equal(scoreOf(30, picks, true), 48);
  assert.equal(scoreOf(30, picks), 40);
  assert.equal(scoreOf(95, { dream: { title: "", text: "a", deliver: "", impact: 20, kept: true } }), 99);
});

test("a pick moves its own bar, never past 10", () => {
  const v = barValues(plan(), { speed: { title: "", text: "", deliver: "", impact: 30, kept: true } });
  assert.equal(v.speed, 10);
  assert.equal(v.dream, 5);
});

test("custom picks need real words", () => {
  assert.equal(customPick("ab"), null);
  assert.equal(customPick("  Keep the templates  ")?.text, "Keep the templates");
});

test("only kept, fully filled promises reach the prompt", () => {
  const s: SharpenedOffer = {
    baseScore: 30,
    score: 60,
    sharpenedAt: "2026-11-02T00:00:00Z",
    picks: {
      dream: { title: "", text: "Hit your first $5k month", deliver: "", impact: 10, kept: true },
      proof: { title: "", text: "[NUMBER] sellers coached", deliver: "", impact: 8, kept: true },
      guarantee: { title: "", text: "Full refund in 30 days", deliver: "", impact: 8, kept: false },
      urgency: { title: "", text: "Founding price ends soon", deliver: "", impact: 3, kept: true },
    },
  };
  const lines = keptPromiseLines(s);
  assert.equal(lines.length, 2);
  assert.ok(lines[0].includes("Hit your first $5k month"));
  assert.ok(!lines.join(" ").includes("refund"));
  assert.ok(!lines.join(" ").includes("[NUMBER]"));
  // Urgency tells the writer to use the campaign's real dates.
  assert.ok(lines[1].includes("real dates"));
  assert.equal(keptPromiseLines(undefined).length, 0);
});

test("the copy prompt includes kept promises, and leaves the block out when there are none", () => {
  const offer: OfferContext = {
    name: "Etsy Coaching",
    price: "$497",
    audience: "Etsy sellers",
    whatTheyGet: "Weekly calls",
    tone: "Friendly",
    sharpened: {
      baseScore: 30,
      score: 40,
      sharpenedAt: "x",
      picks: { dream: { title: "", text: "Hit your first $5k month", deliver: "", impact: 10, kept: true } },
    },
  };
  assert.ok(sharpenedForPrompt(offer).includes("Hit your first $5k month"));
  assert.equal(sharpenedForPrompt({}), "");
  const step = { channel: "email", title: "Hi", purpose: "p", angle: "a", fields: [{ key: "subject", label: "Subject" }] };
  const prompt = buildStepCopyPrompt(offer, step as never, { winningCopy: [], callThemes: [] } as never);
  assert.ok(prompt.includes("Hit your first $5k month"));
});

test("cleanPlan drops options with a bare {n}, removes dashes, and keeps tokens tidy", () => {
  const raw = planSchema.parse({
    base,
    levers: {
      dream: [{ title: "Big — result", line: "Hit $5k — fast", deliver: "", impact: 9, needs: null }],
      proof: [
        { title: "Count", line: "{n} sellers coached", deliver: "", impact: 8, needs: { label: "How many?", placeholder: "40", token: "number!" } },
        { title: "No needs", line: "{n} happy buyers", deliver: "", impact: 7 },
        { title: "Extra needs", line: "Free audit first", deliver: "", impact: 6, needs: { label: "x", placeholder: "", token: "N" } },
      ],
    },
    names: ["Shop Fix 90"],
  });
  const p = cleanPlan(raw);
  assert.equal(p.levers.dream[0].line, "Hit $5k, fast");
  assert.equal(p.levers.proof.length, 2);
  assert.equal(p.levers.proof[0].needs?.token, "NUMBER");
  assert.equal(p.levers.proof[1].needs, undefined);
  assert.deepEqual(p.levers.speed, []);
});

test("the offer card is built from kept picks", () => {
  const picks = {
    dream: { title: "", text: "Hit your first $5k month", deliver: "", impact: 10, kept: true },
    effort: { title: "", text: "We do it for you", deliver: "", impact: 8, kept: true },
    scarcity: { title: "", text: "Only 8 spots", deliver: "", impact: 4, kept: false },
  };
  const card = cardFor({ name: "Coaching", whatTheyGet: "Weekly calls" }, picks);
  assert.equal(card.head, "Hit your first $5k month");
  assert.ok(card.upgraded);
  assert.deepEqual(card.bullets, ["We do it for you", "Weekly calls"]);
  assert.deepEqual(card.chips, []);
  assert.equal(cardFor({ name: "Coaching", whatTheyGet: "" }, {}).head, "Coaching");
});

test("pickFromOption fills the slot", () => {
  const p = pickFromOption({ title: "t", line: "Only {n} spots", deliver: "d", impact: 4, needs: { label: "l", placeholder: "8", token: "NUMBER" } }, "8");
  assert.equal(p.text, "Only 8 spots");
  assert.ok(p.kept);
});

test("old campaigns match by offer name, ignoring case and spaces", () => {
  assert.ok(sameOfferName("Etsy  Coaching ", "etsy coaching"));
  assert.ok(!sameOfferName("", ""));
  assert.ok(!sameOfferName("Etsy", "Etsy Coaching"));
});

test("the sharpen prompt never asks for dates and carries the facts rule", () => {
  const prompt = buildSharpenPrompt({ offer: { name: "X", price: "$97", audience: "a", whatTheyGet: "b" }, proof: ["Sarah got 3 sales"] });
  assert.ok(prompt.includes("NEVER a date"));
  assert.ok(prompt.includes("Never invent a fact"));
  assert.ok(prompt.includes("Sarah got 3 sales"));
});

test("a campaign built from a saved, sharpened offer keeps the sharpened picks", () => {
  const sharpened: SharpenedOffer = { baseScore: 30, score: 50, sharpenedAt: "x", picks: {} };
  const blank: WizardAnswers = {
    savedOfferId: null, name: "", currency: "$", price: "", billing: null, audience: "", whatTheyGet: "",
    fromName: "", tone: "Friendly", readingLevel: "5th grade", goLive: "", dealDiscount: "", dealBonus: "", dealDeadlineReason: "",
  };
  const a = applySavedOffer(blank, { id: "o1", name: "N", price: "$9", audience: "a", whatTheyGet: "w", tone: "Bold", sharpened });
  assert.equal(offerFromAnswers(a).sharpened, sharpened);
  // A typed-in offer never carries old picks.
  assert.equal(offerFromAnswers({ ...a, savedOfferId: null }).sharpened, undefined);
});

test("generic lines are demoted so specific ones rank first", () => {
  const raw = planSchema.parse({
    base,
    levers: {
      dream: [
        { title: "Vague", line: "Get more sales from the leads you have", deliver: "", impact: 12 },
        { title: "No number", line: "Wake up your old email list", deliver: "", impact: 11 },
        { title: "Specific", line: "Turn your old list into {n} sales in 14 days", deliver: "", impact: 9, needs: { label: "How many sales?", placeholder: "10", token: "NUMBER" } },
      ],
    },
    names: [],
  });
  const p = normalizePlan(cleanPlan(raw));
  assert.equal(p.levers.dream[0].title, "Specific");
  assert.ok(genericPhrase("Unlock your growth"));
  assert.ok(!genericPhrase("Live in 24 hours or you pay nothing"));
  assert.ok(hasNumber("Live in 24 hours"));
  assert.ok(!hasNumber("Wake up your list"));
});

test("the sharpen prompt carries the seller's three answers and the specificity rules", () => {
  const prompt = buildSharpenPrompt({
    offer: { name: "X", price: "$99", audience: "coaches", whatTheyGet: "campaigns" },
    answers: { bestResult: "Sarah sold 14 spots in 5 days", objection: "my list is too small" },
  });
  assert.ok(prompt.includes("Sarah sold 14 spots in 5 days"));
  assert.ok(prompt.includes("my list is too small"));
  assert.ok(prompt.includes("SPECIFICITY RULES"));
  assert.ok(prompt.includes("competitor paste"));
});
