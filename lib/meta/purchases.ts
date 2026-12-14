import type Stripe from "stripe";
import { getAdminDb } from "@/lib/firebase/admin";
import { PLANS, isPlanKey } from "@/lib/stripe/client";
import { sendEventToMeta } from "./capi";
import { buildPurchaseEvent } from "./payload";

// One Firestore doc per Stripe Checkout Session: metaPurchases/{sessionId}.
// It is written when checkout starts (with the click cookies, IP and
// browser, which the Stripe webhook can't see) and updated when the
// payment lands. Its status is what makes a repeated webhook harmless.
//
//   awaiting          checkout started, not paid yet
//   sent              Purchase delivered to Meta
//   failed            Meta didn't take it (we try again on a webhook retry)
//   skipped_consent   they opted out, nothing sent
//   skipped_zero      nothing was charged (100% coupon), nothing sent
//
// A free trial stays "awaiting" at checkout (nothing charged) and is sent
// by reportTrialConversion when the first payment after the trial lands.

const COLLECTION = "metaPurchases";

export interface CheckoutAttribution {
  uid: string;
  fbp?: string;
  fbc?: string;
  ip?: string | null;
  userAgent?: string | null;
  sourceUrl?: string;
  consent: boolean;
}

export async function saveCheckoutAttribution(sessionId: string, a: CheckoutAttribution) {
  const clean = Object.fromEntries(Object.entries(a).filter(([, v]) => v !== undefined && v !== null));
  await getAdminDb()
    .collection(COLLECTION)
    .doc(sessionId)
    .set({ ...clean, status: "awaiting", createdAt: new Date().toISOString() }, { merge: true });
}

/** The subscription id on an invoice, in both the old and the 2025+ API shapes. */
function invoiceSubscriptionId(invoice: Stripe.Invoice): string | null {
  const fromParent = (invoice as unknown as { parent?: { subscription_details?: { subscription?: string | { id: string } } } })
    .parent?.subscription_details?.subscription;
  const legacy = (invoice as unknown as { subscription?: string | { id: string } }).subscription;
  const raw = fromParent ?? legacy;
  if (!raw) return null;
  return typeof raw === "string" ? raw : raw.id;
}

/**
 * Called from the Stripe webhook on invoice.paid. Sends the one Purchase
 * for a subscription that started on a free trial, when its first real
 * charge goes through. Uses the same metaPurchases/{sessionId} doc (and
 * event id) as reportPurchase, so a sale is never counted twice and
 * normal renewals send nothing. Never throws.
 */
export async function reportTrialConversion(stripe: Stripe, invoice: Stripe.Invoice): Promise<void> {
  try {
    if (invoice.billing_reason !== "subscription_cycle" || (invoice.amount_paid ?? 0) <= 0) return;
    const subId = invoiceSubscriptionId(invoice);
    if (!subId) return;

    const subscription = await stripe.subscriptions.retrieve(subId);
    if (!subscription.trial_end) return; // never had a trial: its Purchase went at checkout

    const sessions = await stripe.checkout.sessions.list({ subscription: subId, limit: 1 });
    const session = sessions.data[0];
    if (!session) return;

    const ref = getAdminDb().collection(COLLECTION).doc(session.id);
    const snap = await ref.get();
    const saved = snap.exists ? (snap.data() ?? {}) : {};
    if (saved.status !== undefined && saved.status !== "awaiting" && saved.status !== "failed") return;

    if (saved.consent === false) {
      await ref.set({ status: "skipped_consent", updatedAt: new Date().toISOString() }, { merge: true });
      return;
    }

    const planKey = subscription.metadata?.plan ?? session.metadata?.plan;
    const event = buildPurchaseEvent({
      eventId: session.id,
      amountTotal: invoice.amount_paid,
      currency: invoice.currency ?? "usd",
      email: invoice.customer_email ?? session.customer_details?.email ?? session.customer_email,
      phone: session.customer_details?.phone,
      uid: subscription.metadata?.uid ?? session.client_reference_id ?? session.metadata?.uid,
      fbp: saved.fbp,
      fbc: saved.fbc,
      ip: saved.ip,
      userAgent: saved.userAgent,
      sourceUrl: saved.sourceUrl,
      planLabel: planKey && isPlanKey(planKey) ? PLANS[planKey].name : null,
    });

    const result = await sendEventToMeta(event);
    await ref.set(
      result.ok
        ? { status: "sent", sentAt: new Date().toISOString(), error: null, fromTrial: true }
        : { status: "failed", error: result.error ?? "unknown", updatedAt: new Date().toISOString() },
      { merge: true }
    );
    if (!result.ok) console.error("Meta Purchase (trial converted) not delivered:", result.error);
  } catch (err) {
    console.error("Meta trial conversion tracking error:", err);
  }
}

/** Called from the Stripe webhook. Never throws. */
export async function reportPurchase(session: Stripe.Checkout.Session): Promise<void> {
  try {
    if (session.mode !== "subscription" || session.payment_status !== "paid") return;

    const ref = getAdminDb().collection(COLLECTION).doc(session.id);
    const snap = await ref.get();
    const saved = snap.exists ? (snap.data() ?? {}) : {};
    if (saved.status === "sent" || saved.status === "skipped_consent" || saved.status === "skipped_zero") return;

    const amount = session.amount_total ?? 0;
    if (amount <= 0) {
      await ref.set({ status: "skipped_zero", updatedAt: new Date().toISOString() }, { merge: true });
      return;
    }
    if (saved.consent === false) {
      await ref.set({ status: "skipped_consent", updatedAt: new Date().toISOString() }, { merge: true });
      return;
    }

    const planKey = session.metadata?.plan;
    const event = buildPurchaseEvent({
      eventId: session.id,
      amountTotal: amount,
      currency: session.currency ?? "usd",
      email: session.customer_details?.email ?? session.customer_email,
      phone: session.customer_details?.phone,
      uid: session.client_reference_id ?? session.metadata?.uid,
      fbp: saved.fbp,
      fbc: saved.fbc,
      ip: saved.ip,
      userAgent: saved.userAgent,
      sourceUrl: saved.sourceUrl,
      planLabel: planKey && isPlanKey(planKey) ? PLANS[planKey].name : null,
    });

    const result = await sendEventToMeta(event);
    await ref.set(
      result.ok
        ? { status: "sent", sentAt: new Date().toISOString(), error: null }
        : { status: "failed", error: result.error ?? "unknown", updatedAt: new Date().toISOString() },
      { merge: true }
    );
    if (!result.ok) console.error("Meta Purchase not delivered:", result.error);
  } catch (err) {
    console.error("Meta Purchase tracking error:", err);
  }
}
