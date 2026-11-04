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
