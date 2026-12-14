import { doc, getDoc } from "firebase/firestore";
import { db } from "./client";

/**
 * One doc per user, keyed by uid — written ONLY by the Stripe webhook
 * (via the Admin SDK, see lib/firebase/admin.ts and
 * app/api/stripe/webhook/route.ts), never by the client. See
 * firestore.rules: this collection is read-only from the client SDK.
 */
export interface Subscription {
  uid: string;
  plan: "starter" | "pro" | null;
  interval: "monthly" | "yearly" | null;
  status: "active" | "trialing" | "past_due" | "canceled" | "incomplete" | null;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  /** Start of the current Stripe billing period (ISO string) — when a
   * plan's per-period usage, like Starter's campaign limit, rolls over.
   * Null for an account that predates this field; treated as "no known
   * period start" wherever it's read. */
  periodStart: string | null;
  updatedAt: string; // ISO string
}

const EMPTY: Omit<Subscription, "uid"> = {
  plan: null,
  interval: null,
  status: null,
  stripeCustomerId: null,
  stripeSubscriptionId: null,
  periodStart: null,
  updatedAt: new Date(0).toISOString(),
};

/** Reads the signed-in user's subscription. No doc yet (never subscribed) reads as "no plan." */
export async function getSubscription(uid: string): Promise<Subscription> {
  const snap = await getDoc(doc(db, "subscriptions", uid));
  if (!snap.exists()) return { uid, ...EMPTY };
  return { uid, ...EMPTY, ...(snap.data() as Partial<Subscription>) };
}

/** Has a plan right now: paid, or in the free trial (which gets the full plan). */
export function isActive(sub: Subscription): boolean {
  return sub.status === "active" || sub.status === "trialing";
}

export function isTrialing(sub: Subscription): boolean {
  return sub.status === "trialing";
}

/** Only a first-time subscriber gets the free trial (same rule as the checkout route). */
export function canStartTrial(sub: Subscription | null): boolean {
  return !sub?.stripeSubscriptionId;
}
