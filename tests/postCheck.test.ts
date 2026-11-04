import { test } from "node:test";
import assert from "node:assert/strict";
import { blanksIn, checkPost, copyKey, needsALook } from "../lib/builder/postCheck";

const clean = {
  headline: "Doors are open (40% off until Monday)",
  body: "[FIRST NAME],\n\nIt's 7:14 and the bag is down to the last scoop.\n\nEvery bag is 40% off until Monday.\n\nShop here: [LINK]",
  source: "campaign template",
};

test("a clean email passes every row", () => {
  const rows = checkPost(clean, "email");
  assert.ok(rows.length >= 5);
  assert.ok(rows.every((r) => r.verdict === "good"), JSON.stringify(rows));
});

test("merge tags are not blanks, real blanks are", () => {
  assert.deepEqual(blanksIn(clean), []);
  const withBlank = { ...clean, body: clean.body + "\n\n[CUSTOMER QUOTE]" };
  assert.deepEqual(blanksIn(withBlank), [{ token: "[CUSTOMER QUOTE]", fieldKey: "body" }]);
  const row = checkPost(withBlank, "email").find((r) => r.id === "blanks");
  assert.equal(row?.verdict, "fill");
  assert.equal(row?.note, "CUSTOMER QUOTE");
});

test("AI-sounding words and dashes get a look", () => {
  const rows = checkPost({ ...clean, body: "Unlock your best mornings — today." }, "email");
  assert.equal(rows.find((r) => r.id === "voice")?.verdict, "look");
  assert.equal(rows.find((r) => r.id === "dashes")?.verdict, "look");
});

test("copyKey ignores the source tag and changes with the words", () => {
  assert.equal(copyKey(clean), copyKey({ ...clean, source: "your winning headline" }));
  assert.notEqual(copyKey(clean), copyKey({ ...clean, headline: "Doors are open" }));
});

test("an old low score stops counting once the post is edited", () => {
  const chief = { score: 5, problems: ["Generic"], rewritten: true, copyKey: copyKey(clean) };
  assert.equal(needsALook(clean, "email", "", chief), true);
  assert.equal(needsALook({ ...clean, headline: "New subject" }, "email", "", chief), false);
});

test("line notes only show while their words are still in the post", async () => {
  const { liveLines } = await import("../lib/builder/postCheck");
  const { cleanLineWhys } = await import("../lib/frameworks/lineMoves");
  const lines = cleanLineWhys(
    [
      { line: "It's 7:14 and the bag is down to the last scoop.", move: "Lived-in moment", why: "A morning they know." },
      { line: "made up words", move: "Open loop", why: "Not in the post." },
      { line: "Every bag is 40% off", move: "Made-up framework", why: "Unknown move." },
    ],
    clean
  );
  assert.equal(lines.length, 1);
  const chief = { score: 9, problems: [], rewritten: false, copyKey: copyKey(clean), lines };
  assert.equal(liveLines(clean, chief).length, 1);
  assert.equal(liveLines({ ...clean, body: "All new words." }, chief).length, 0);
});

test("a wall of text is not easy to skim", async () => {
  const { skimProblem } = await import("../lib/builder/postCheck");
  const wall = "It's 7:14 and the bag is down to the last scoop. Our Black Friday sale is live. Every bag of whole beans is 40% off until Monday at midnight. Same beans. Roasted Tuesday. Shipped in 2 days. Stock up before Monday: [LINK]";
  assert.match(skimProblem(wall) ?? "", /one block/);
  const row = checkPost({ ...clean, body: wall }, "email").find((r) => r.id === "skim");
  assert.equal(row?.verdict, "look");
  assert.equal(skimProblem(clean.body), null);
  const longBlock =
    "It's 7:14 and the bag is down to the last scoop.\n\n" +
    "Our sale is live. Every bag is 40% off. It ends Monday. Same beans as always. Shipped in two days.\n\n" +
    "Stock up before Monday: [LINK]";
  assert.match(skimProblem(longBlock) ?? "", /runs long/);
});

test("repeats: same opening or headline in another post gets flagged", async () => {
  const { repeatProblem, fixFor, postAsText } = await import("../lib/builder/postCheck");
  const other = { title: "Email 1", copy: { headline: "Something new", body: "[FIRST NAME],\n\nIt's 7:14 and the bag is down to the last scoop again.\n\nMore." } };
  assert.match(repeatProblem(clean, [other]) ?? "", /Email 1/);
  assert.equal(repeatProblem(clean, [{ title: "Text", copy: { body: "Black Friday is on. 40% off till Monday." } }]), null);
  assert.match(repeatProblem(clean, [{ title: "Ad", copy: { headline: clean.headline, body: "x" } }]) ?? "", /Same headline/);
  const row = checkPost(clean, "email", "", [other]).find((r) => r.id === "repeat");
  assert.equal(row?.verdict, "look");
  assert.match(fixFor(row!) ?? "", /opening line/);
  const text = postAsText({ ...clean, body: "Hi\n\n[IMAGE: beans]\n\nBuy" }, [{ key: "headline", label: "Headline / subject" }, { key: "body", label: "Body" }], "email");
  assert.equal(text, "Subject: Doors are open (40% off until Monday)\n\nHi\n\nBuy");
});
