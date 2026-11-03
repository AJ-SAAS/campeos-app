// "Which offer am I working on right now" — the offer picked in the
// sidebar. The Campaigns gallery and the builder both scope themselves to
// it, so they have to agree on what "a campaign for this offer" means.
// Pure helpers, no Firebase, so they're unit tested (tests/currentOffer.test.ts).

import type { Campaign } from "@/lib/firebase/campaigns";
import { sameOfferName } from "@/lib/sharpen/logic";

/** Fired on window by the sidebar's offer switcher, with the picked Offer as detail. */
export const OFFER_CHANGED_EVENT = "campeos:offer-changed";

export interface CurrentOffer {
  /** The saved offer's id, when we know it. */
  id: string | null;
  name: string;
}

type CampaignLike = Pick<Campaign, "id" | "templateId" | "offerId" | "offer" | "title">;

/** Built from this offer: by offerId when the campaign has one, or by
 * name for campaigns saved before offerId existed. */
export function campaignIsForOffer(c: CampaignLike, offer: CurrentOffer): boolean {
  if (c.offerId && offer.id) return c.offerId === offer.id;
  return sameOfferName(c.offer?.name ?? c.title ?? "", offer.name);
}

/**
 * Switching offers inside the builder keeps the campaign TYPE you're on:
 * the newest campaign of the same template already built for the picked
 * offer, or undefined if there isn't one (the caller then makes a fresh,
 * unwritten one of that template). Never jumps to a different type —
 * the header's "This offer's campaigns" menu is where you change type.
 * `all` must be newest-first, as listCampaigns returns it.
 */
export function campaignForOfferSwitch<T extends CampaignLike>(
  all: T[],
  opts: { offer: CurrentOffer; templateId: string; excludeId?: string | null }
): T | undefined {
  return all.find(
    (c) => c.id !== opts.excludeId && c.templateId === opts.templateId && campaignIsForOffer(c, opts.offer)
  );
}
