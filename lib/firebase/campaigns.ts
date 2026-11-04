import {
  updateDoc,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "./client";
import { OfferContext } from "../ai/prompts";
import { StepTemplate } from "../templates/types";
import { StepImage } from "../images";
import type { CampaignBrief } from "../ai/brief";
import type { CopyChief } from "../builder/postCheck";

export interface Campaign {
  id: string;
  uid: string;
  title: string;
  templateId: string;
  offer: OfferContext;
  eventDate: string; // ISO string
  createdAt?: Timestamp;
  /** Messages switched off in the builder (templateStepIds). */
  skippedSteps?: string[];
  /** Whole channels switched off in the builder ("email", "sms", "ad", "social"). */
  skippedChannels?: string[];
  /** The buyer brief every message was written from (lib/ai/brief.ts),
   * and a key of the inputs it was built from, so it's rebuilt when the
   * offer or the research changes. */
  brief?: CampaignBrief;
  briefKey?: string;
  /** The saved offer (offers/{id}) this campaign was built from, so a
   * later change to that offer (the Offer Sharpener) can offer to update
   * it. Missing on campaigns made before this existed, and on ones built
   * from an offer typed in that never got saved. */
  offerId?: string;
}

export interface CampaignStepDoc {
  templateStepId: string;
  channel: StepTemplate["channel"];
  title: string;
  purpose: string;
  angle: string;
  goals: string[];
  persuasionElements: string[];
  phaseName: string;
  phaseObjective: string;
  fields: StepTemplate["fields"];
  scheduledAt: string; // ISO string
  copy: Record<string, string> | null;
  /** Pictures added to this message, by slot ("main", or "img-1"... for
   * an email's [IMAGE] lines). See lib/images.ts. */
  images?: Record<string, StepImage>;
  /** The copy chief's verdict from when this post was written. */
  check?: CopyChief;
  /** When the owner marked this post as sent (ISO), or null. */
  sentAt?: string | null;
}

/**
 * Creates a new campaign document for the signed-in user, plus one step
 * document per scheduled step. Called from the Campaign Builder when
 * "Generate campaign copy" runs for the first time on a given session.
 */
export async function createCampaign(
  uid: string,
  title: string,
  templateId: string,
  offer: OfferContext,
  eventDate: Date,
  steps: CampaignStepDoc[],
  offerId?: string
): Promise<string> {
  const campaignRef = await addDoc(collection(db, "campaigns"), {
    uid,
    title,
    templateId,
    offer,
    eventDate: eventDate.toISOString(),
    ...(offerId ? { offerId } : {}),
    createdAt: serverTimestamp(),
  });

  await Promise.all(
    steps.map((step) =>
      setDoc(doc(db, "campaigns", campaignRef.id, "steps", step.templateStepId), step)
    )
  );

  return campaignRef.id;
}

/**
 * Updates just the generated copy for one step. Used after a variation
 * request from the AskCampeosBar, so we don't rewrite the whole campaign
 * for a one-field change.
 */
export async function saveStepCopy(
  campaignId: string,
  templateStepId: string,
  copy: Record<string, string>,
  /** The copy chief's verdict, when this copy was just written. */
  check?: CopyChief
): Promise<void> {
  await setDoc(
    doc(db, "campaigns", campaignId, "steps", templateStepId),
    check ? { copy, check } : { copy },
    { merge: true }
  );
}

/** Saves a new copy chief verdict for one post ("Check again"). */
export async function saveStepCheck(campaignId: string, templateStepId: string, check: CopyChief): Promise<void> {
  await setDoc(doc(db, "campaigns", campaignId, "steps", templateStepId), { check }, { merge: true });
}

/** Marks one post as sent (or not). */
export async function saveStepSent(campaignId: string, templateStepId: string, sent: boolean): Promise<void> {
  await setDoc(
    doc(db, "campaigns", campaignId, "steps", templateStepId),
    { sentAt: sent ? new Date().toISOString() : null },
    { merge: true }
  );
}

/** Moves one post to a new send time. */
export async function saveStepTime(campaignId: string, templateStepId: string, scheduledAt: Date): Promise<void> {
  await setDoc(
    doc(db, "campaigns", campaignId, "steps", templateStepId),
    { scheduledAt: scheduledAt.toISOString() },
    { merge: true }
  );
}

/**
 * Saves a post the user added themselves from the builder's "+ Add a
 * post" button (see lib/engine/customStep.ts) — a full step doc, written
 * the same way as the ones createCampaign writes up front. Scoped to this
 * one campaign's own "steps" subcollection, same as every other step, so
 * it only ever shows up here.
 */
export async function addCustomStep(campaignId: string, step: CampaignStepDoc): Promise<void> {
  await setDoc(doc(db, "campaigns", campaignId, "steps", step.templateStepId), step);
}

/** Removes one step doc — used to delete a user-added post. Template
 * steps are never deleted this way, only left out via saveCampaignSkips. */
export async function deleteCampaignStep(campaignId: string, templateStepId: string): Promise<void> {
  await deleteDoc(doc(db, "campaigns", campaignId, "steps", templateStepId));
}

/** Renames a user-added post (its title is editable; a template step's
 * isn't, so nothing else calls this). */
export async function saveCustomStepTitle(campaignId: string, templateStepId: string, title: string): Promise<void> {
  await updateDoc(doc(db, "campaigns", campaignId, "steps", templateStepId), { title });
}

/** Saves the campaign's own copy of the offer after it's edited in setup. */
export async function saveCampaignOffer(campaignId: string, offer: OfferContext): Promise<void> {
  const clean = Object.fromEntries(Object.entries(offer).filter(([, v]) => v !== undefined));
  await updateDoc(doc(db, "campaigns", campaignId), { offer: clean, title: offer.name || "Untitled campaign" });
}

const dropUndefined = <T extends object>(o: T): T =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as T;

/**
 * "New version" from the Offer Sharpener: a copy of this campaign (same
 * template, steps, skipped steps and channels, and any posts the user
 * added) with the new offer and NO copy, so the builder writes it all
 * fresh. The original is left exactly as it was. Pictures aren't copied:
 * they live under the original campaign's storage folder, which is
 * removed if that campaign is ever deleted.
 *
 * When `newEventDate` is given (the old date has passed), every step
 * moves by the same amount, so the timing stays the same.
 */
export async function duplicateCampaignWithOffer(
  campaignId: string,
  offer: OfferContext,
  offerId: string,
  newEventDate?: Date
): Promise<string> {
  const found = await getCampaignWithSteps(campaignId);
  if (!found) throw new Error("That campaign is gone.");
  const { campaign, steps } = found;
  const oldEvent = new Date(campaign.eventDate);
  const shift = newEventDate ? newEventDate.getTime() - oldEvent.getTime() : 0;
  const ref = await addDoc(collection(db, "campaigns"), {
    uid: campaign.uid,
    title: offer.name || campaign.title || "Untitled campaign",
    templateId: campaign.templateId,
    offer: dropUndefined(offer),
    offerId,
    eventDate: (newEventDate ?? oldEvent).toISOString(),
    skippedSteps: campaign.skippedSteps ?? [],
    skippedChannels: campaign.skippedChannels ?? [],
    createdAt: serverTimestamp(),
  });
  const batch = writeBatch(db);
  for (const s of steps) {
    const { images: _images, ...rest } = s;
    batch.set(doc(db, "campaigns", ref.id, "steps", s.templateStepId), {
      ...rest,
      scheduledAt: new Date(new Date(s.scheduledAt).getTime() + shift).toISOString(),
      copy: null,
    });
  }
  await batch.commit();
  return ref.id;
}

/**
 * "Rewrite this one" from the Offer Sharpener: puts the new offer on this
 * campaign and clears every step's copy so the builder writes it again.
 * This replaces hand edits too; the page asks before calling it.
 */
export async function rewriteCampaignWithOffer(campaignId: string, offer: OfferContext, offerId: string): Promise<void> {
  const stepsSnap = await getDocs(collection(db, "campaigns", campaignId, "steps"));
  const batch = writeBatch(db);
  batch.update(doc(db, "campaigns", campaignId), {
    offer: dropUndefined(offer),
    offerId,
    title: offer.name || "Untitled campaign",
  });
  for (const stepDoc of stepsSnap.docs) batch.update(stepDoc.ref, { copy: null });
  await batch.commit();
}

/** Saves the campaign's buyer brief and the key of what it was built from. */
export async function saveCampaignBrief(campaignId: string, brief: CampaignBrief, briefKey: string): Promise<void> {
  await updateDoc(doc(db, "campaigns", campaignId), { brief, briefKey });
}

/** Saves which messages and channels are switched off for a campaign. */
export async function saveCampaignSkips(
  campaignId: string,
  skippedSteps: string[],
  skippedChannels: string[]
): Promise<void> {
  await updateDoc(doc(db, "campaigns", campaignId), { skippedSteps, skippedChannels });
}

/** Lists campaigns owned by this user, most recently created first. */
export async function listCampaigns(uid: string): Promise<Campaign[]> {
  const q = query(collection(db, "campaigns"), where("uid", "==", uid));
  const snap = await getDocs(q);
  const campaigns = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Campaign);
  campaigns.sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0));
  return campaigns;
}

/**
 * Maps each templateId to the user's most recently created campaign
 * built from it. Used by the /campaigns gallery so clicking a template
 * card continues an existing campaign instead of always starting a new
 * one — one Firestore read for every card instead of one per card.
 */
export function latestCampaignByTemplate(campaigns: Campaign[]): Record<string, Campaign> {
  const byTemplate: Record<string, Campaign> = {};
  // campaigns is already sorted most-recent-first, so the first one seen
  // per templateId is the one to keep.
  for (const c of campaigns) {
    if (!byTemplate[c.templateId]) byTemplate[c.templateId] = c;
  }
  return byTemplate;
}

/**
 * Permanently deletes a campaign and every one of its step documents.
 * Firestore doesn't cascade-delete subcollections when you delete a
 * parent doc, so the steps have to be removed explicitly — batched into
 * one atomic write instead of one delete call per step. There's no
 * confirmation here; the caller (the campaigns list UI) is responsible
 * for confirming with the user before calling this, since it can't be
 * undone.
 */
export async function deleteCampaign(campaignId: string, uid?: string): Promise<void> {
  // Loaded only here, so pages that never delete don't carry the
  // Storage SDK.
  if (uid) await import("./stepImages").then((m) => m.deleteCampaignImages(uid, campaignId));
  const stepsSnap = await getDocs(collection(db, "campaigns", campaignId, "steps"));
  const batch = writeBatch(db);
  for (const stepDoc of stepsSnap.docs) {
    batch.delete(stepDoc.ref);
  }
  batch.delete(doc(db, "campaigns", campaignId));
  await batch.commit();
}

/** Loads one campaign and all its steps. */
export async function getCampaignWithSteps(
  campaignId: string
): Promise<{ campaign: Campaign; steps: CampaignStepDoc[] } | null> {
  const campaignSnap = await getDoc(doc(db, "campaigns", campaignId));
  if (!campaignSnap.exists()) return null;

  const stepsSnap = await getDocs(collection(db, "campaigns", campaignId, "steps"));
  const steps = stepsSnap.docs.map((d) => d.data() as CampaignStepDoc);

  return {
    campaign: { id: campaignSnap.id, ...campaignSnap.data() } as Campaign,
    steps,
  };
}
