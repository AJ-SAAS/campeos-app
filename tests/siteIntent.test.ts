import test from "node:test";
import assert from "node:assert/strict";
import { normalizeSite, siteLabel } from "../lib/siteIntent";
import { activationLink } from "../lib/emailCode";

test("normalizeSite turns what people type into a clean link", () => {
  assert.equal(normalizeSite("bloomyoga.com"), "https://bloomyoga.com");
  assert.equal(normalizeSite("  www.BloomYoga.com/offer  "), "https://www.bloomyoga.com/offer");
  assert.equal(normalizeSite("http://shop.example.co.uk/p?x=1"), "http://shop.example.co.uk/p?x=1");
  assert.equal(normalizeSite("https://bloomyoga.com/"), "https://bloomyoga.com");
});

test("normalizeSite refuses anything that isn't a plain web address", () => {
  for (const bad of ["", "   ", "hello", "javascript:alert(1)", "ftp://x.com", "two words.com", "https://user:pw@x.com", "localhost:3000", "127.0.0.1", "x".repeat(400) + ".com"]) {
    assert.equal(normalizeSite(bad), "", bad);
  }
  assert.equal(normalizeSite(null), "");
});

test("siteLabel shows the bare domain", () => {
  assert.equal(siteLabel("https://www.bloomyoga.com/offer"), "bloomyoga.com");
  assert.equal(siteLabel("not a url"), "");
});

test("the activation link carries the site for sign-ups only", () => {
  const withSite = activationLink("https://campeos.com", "a@b.com", "123456", true, "https://bloomyoga.com");
  assert.match(withSite, /#e=a%40b\.com&c=123456&n=1&s=https%3A%2F%2Fbloomyoga\.com$/);
  assert.equal(activationLink("https://campeos.com", "a@b.com", "123456", false, "https://bloomyoga.com").includes("&s="), false);
  assert.equal(activationLink("https://campeos.com", "a@b.com", "123456", true).includes("&s="), false);
});
