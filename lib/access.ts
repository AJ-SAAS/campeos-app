import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase/admin";
import type { PlanKey } from "@/lib/stripe/client";

// The admin list lives in lib/adminUids.ts so the browser-side paywall
// gate can use the same list.
import { isAdminUid } from "@/lib/adminUids";
export { isAdminUid };

/**
 * Whether this account can spend AI generation credits without limit: an
 * admin account, or a paying subscriber with an active plan. Checked
 * server-side in /api/generate-step, the one place that costs money. The
 * uid passed in must come from a verified ID token (lib/serverAuth.ts),
 * never from the request body.
 */
export async function canGenerate(uid: string): Promise<boolean> {
  if (isAdminUid(uid)) return true;
  const db = getAdminDb();
  const snap = await db.collection("subscriptions").doc(uid).get();
  if (!snap.exists) return false;
  const status = snap.data()?.status;
  // A free trial gets the full plan. So does a failed payment while Stripe
  // retries the card (past_due): a paying customer isn't locked out over one
  // declined charge. When the retries run out Stripe cancels the plan and
  // the webhook switches it off.
  return status === "active" || status === "trialing" || status === "past_due";
}

/**
 * The free taste: an account with no plan gets the first FREE_STEP_LIMIT
 * steps of a campaign written once, so they see their own launch before
 * paying. Tracked in freeTrials/{uid}, which only the Admin SDK writes
 * (no client rule allows it, so it can't be reset from the browser).
 */
export const FREE_STEP_LIMIT = 3;

/** Reserves `count` free steps. Returns false if that would go over the limit. */
export async function claimFreeSteps(uid: string, count: number): Promise<boolean> {
  if (count < 1 || count > FREE_STEP_LIMIT) return false;
  const db = getAdminDb();
  const ref = db.collection("freeTrials").doc(uid);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const used = (snap.exists ? (snap.data()?.stepsUsed as number) : 0) || 0;
    if (used + count > FREE_STEP_LIMIT) return false;
    tx.set(ref, { stepsUsed: used + count, updatedAt: new Date().toISOString() }, { merge: true });
    return true;
  });
}

/** Gives back free steps that were reserved but failed to generate. */
export async function refundFreeSteps(uid: string, count: number): Promise<void> {
  if (count < 1) return;
  const db = getAdminDb();
  await db
    .collection("freeTrials")
    .doc(uid)
    .set({ stepsUsed: FieldValue.increment(-count) }, { merge: true });
}

/**
 * Daily cap on Buyer insights reads (pasted text, screenshots, links,
 * voice notes), so the page can't be used to run up an AI bill. Paid
 * plans get far more than anyone would use by hand. Tracked in
 * insightReads/{uid}, written only here (Admin SDK).
 */
export const INSIGHT_READS_PER_DAY = { free: 15, paid: 150 };

export async function claimInsightRead(uid: string, paid: boolean): Promise<boolean> {
  const db = getAdminDb();
  const ref = db.collection("insightReads").doc(uid);
  const day = new Date().toISOString().slice(0, 10);
  const max = paid ? INSIGHT_READS_PER_DAY.paid : INSIGHT_READS_PER_DAY.free;
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const data = snap.exists ? snap.data() : undefined;
    const used = data?.day === day ? ((data?.count as number) || 0) : 0;
    if (used + 1 > max) return false;
    tx.set(ref, { day, count: used + 1 });
    return true;
  });
}

/**
 * A per-account daily counter for any route that spends AI money
 * (page scan, sales-call reading, the agent). Stops one account, real or
 * fake, from running up a bill. Tracked in dailyUsage/{uid}, written only
 * here (Admin SDK). Returns false once `max` is used up for today (UTC).
 */
export async function claimDaily(uid: string, bucket: string, max: number): Promise<boolean> {
  if (isAdminUid(uid)) return true;
  const db = getAdminDb();
  const ref = db.collection("dailyUsage").doc(uid);
  const day = new Date().toISOString().slice(0, 10);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const data = snap.exists ? snap.data() : undefined;
    const counts: Record<string, number> = data?.day === day ? { ...(data?.counts ?? {}) } : {};
    const used = counts[bucket] ?? 0;
    if (used + 1 > max) return false;
    counts[bucket] = used + 1;
    tx.set(ref, { day, counts });
    return true;
  });
}

export const DAILY_LIMIT_MESSAGE = "You've hit today's limit for this. It resets tomorrow.";

/**
 * How many new campaigns each plan allows per billing period — matches
 * the billing page's own copy ("3 campaigns a month" for Starter,
 * "Unlimited" for Pro). A plan with no entry here (Pro, or an unknown
 * future plan) has no limit at all.
 */
const CAMPAIGN_LIMITS: Partial<Record<PlanKey, number>> = {
  starter: 3,
};

/**
 * Campaigns created before this only ever count for the account that
 * made them, never toward the new limit — nobody who already had more
 * than their plan's quota when this shipped gets locked out of work
 * they'd already done; only campaigns started from here on are capped.
 */
const CAMPAIGN_LIMIT_STARTS_AT = new Date("2026-11-03T00:00:00Z");

/**
 * Whether this account can start another brand-new campaign under its
 * plan's limit. Checked server-side in /api/generate-step — the same
 * one real enforcement point canGenerate() uses — right before any copy
 * gets written for a campaign that doesn't exist yet, since that's the
 * moment createCampaign() actually runs (both app/builder/page.tsx's
 * generateCampaign() and lib/ai/agentActions.ts's executeCreateCampaign()
 * only ever create the campaign doc after a successful write here).
 *
 * The count is scoped to the account's current billing period (its
 * Stripe subscription's periodStart, synced by the webhook — see
 * lib/firebase/subscription.ts), not the campaigns that currently
 * exist, so deleting campaigns and remaking them never buys another
 * slot: a deleted campaign still counts against the period it was
 * created in. Admin accounts and plans with no configured limit always
 * pass.
 */
export async function canCreateCampaign(uid: string): Promise<{ ok: true } | { ok: false; message: string }> {
  if (isAdminUid(uid)) return { ok: true };

  const db = getAdminDb();
  const subSnap = await db.collection("subscriptions").doc(uid).get();
  const sub = subSnap.exists ? subSnap.data() : undefined;
  const plan = sub?.plan as PlanKey | null | undefined;
  const limit = plan ? CAMPAIGN_LIMITS[plan] : undefined;
  if (!limit) return { ok: true };

  const periodStartRaw = sub?.periodStart as string | null | undefined;
  const periodStart = periodStartRaw ? new Date(periodStartRaw) : null;
  const since =
    periodStart && !Number.isNaN(periodStart.getTime()) && periodStart > CAMPAIGN_LIMIT_STARTS_AT
      ? periodStart
      : CAMPAIGN_LIMIT_STARTS_AT;
  const sinceMs = since.getTime();

  // Filtered by uid alone (one equality clause — covered by Firestore's
  // automatic single-field index) and counted in memory, rather than
  // adding a createdAt range clause to the query: that combination needs
  // a composite index this project doesn't have configured anywhere, and
  // a Starter account has at most a handful of campaigns to scan.
  const snap = await db.collection("campaigns").where("uid", "==", uid).get();
  const count = snap.docs.reduce((n, d) => {
    const createdAt = d.data().createdAt as Timestamp | undefined;
    return createdAt && createdAt.toMillis() >= sinceMs ? n + 1 : n;
  }, 0);

  if (count >= limit) {
    return {
      ok: false,
      message: `You've used your ${limit} campaigns for this billing period. Upgrade to Pro for unlimited campaigns.`,
    };
  }
  return { ok: true };
}
