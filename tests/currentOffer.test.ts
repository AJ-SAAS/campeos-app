import { test } from "node:test";
import assert from "node:assert/strict";
import { campaignForOfferSwitch, campaignIsForOffer } from "../lib/currentOffer";
import type { OfferContext } from "../lib/ai/prompts";

const offer = (name: string) => ({ name }) as OfferContext;

// Newest first, as listCampaigns returns them. The exact account from the
// bug report: Campeos has a Black Friday draft (newest) and SaaS Sales
// Booster Sale has a 48 Hour Flash Sale.
const all = [
  { id: "bf-campeos", templateId: "black-friday", offerId: "campeos", offer: offer("Campeos"), title: "Campeos" },
  { id: "flash-saas", templateId: "flash-sale", offerId: "saas", offer: offer("SaaS Sales Booster Sale"), title: "SaaS Sales Booster Sale" },
  { id: "legacy", templateId: "flash-sale", offer: offer("Campeos $99 Offer"), title: "Campeos $99 Offer" },
];

test("a campaign belongs to an offer by id, or by name when it predates offerId", () => {
  assert.equal(campaignIsForOffer(all[0], { id: "campeos", name: "Campeos" }), true);
  assert.equal(campaignIsForOffer(all[1], { id: "campeos", name: "Campeos" }), false);
  assert.equal(campaignIsForOffer(all[2], { id: "x", name: "  campeos $99 offer " }), true);
  // Same name, different saved offer: the id wins.
  assert.equal(campaignIsForOffer({ ...all[0], offerId: "other" }, { id: "campeos", name: "Campeos" }), false);
});

test("switching offers in the builder keeps the campaign type, never jumps to another one", () => {
  // On SaaS's 48 Hour Flash Sale, switch to Campeos: Campeos has only a
  // Black Friday, so nothing matches and a fresh 48 Hour Flash Sale gets
  // made, instead of landing on the Black Friday draft.
  assert.equal(
    campaignForOfferSwitch(all, { offer: { id: "campeos", name: "Campeos" }, templateId: "flash-sale", excludeId: "flash-saas" }),
    undefined
  );
  // A same-type campaign that does exist for the picked offer is opened.
  assert.equal(
    campaignForOfferSwitch(all, { offer: { id: "saas", name: "SaaS Sales Booster Sale" }, templateId: "flash-sale", excludeId: "bf-campeos" })?.id,
    "flash-saas"
  );
});

test("the newest same-type campaign wins when an offer has several", () => {
  const two = [
    { id: "new", templateId: "flash-sale", offerId: "campeos", offer: offer("Campeos"), title: "Campeos" },
    { id: "old", templateId: "flash-sale", offerId: "campeos", offer: offer("Campeos"), title: "Campeos" },
  ];
  assert.equal(campaignForOfferSwitch(two, { offer: { id: "campeos", name: "Campeos" }, templateId: "flash-sale" })?.id, "new");
});
