import { test } from "node:test";
import assert from "node:assert/strict";
import { setupPercent, shownPercent, writingPercent, writingTarget } from "../lib/builder/writingProgress";

test("locked posts are not part of what gets written", () => {
  assert.equal(writingTarget(38, 30), 8);
  assert.equal(writingTarget(5, 9), 0);
});

test("the percent is a whole number from 0 to 100", () => {
  assert.equal(writingPercent(0, 38), 0);
  assert.equal(writingPercent(19, 38), 50);
  assert.equal(writingPercent(1, 3), 33);
  assert.equal(writingPercent(40, 38), 100);
  assert.equal(writingPercent(3, 0), 0);
});

test("writing starts at 3% and creeps up to 12% while it researches and plans", () => {
  assert.equal(setupPercent(0), 3);
  assert.equal(setupPercent(4), 7);
  assert.equal(setupPercent(50), 12);
});

test("once posts land, the real percent fills the rest and it never goes backwards", () => {
  assert.equal(shownPercent(0, 3), 3);
  assert.equal(shownPercent(100, 12), 100);
  assert.equal(shownPercent(50, 10), 55);
  // The first post landing never drops the number below where setup left it.
  let last = shownPercent(0, 12);
  for (let real = 0; real <= 100; real += 9) {
    const now = shownPercent(real, 12);
    assert.ok(now >= last);
    last = now;
  }
});
