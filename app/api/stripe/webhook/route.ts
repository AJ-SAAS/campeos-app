import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripeClient, PlanKey, BillingInterval } from "@/lib/stripe/client";
import { getAdminDb } from "@/lib/firebase/admin";
import { markCustomerInMailerLite } from "@/lib/mailerlite";
import { reportPurchase, reportTrialConversion } from "@/lib/meta/purchases";

// Stripe needs the raw request body to verify the signature — Next.js
// would otherwise parse it as JSON first, which breaks verification.
export const runtime = "nodejs";

async function upsertSubscription(
  uid: string,
  fields: Partial<{
    plan: PlanKey | null;
    interval: BillingInterval | null;
    status: Stripe.Subscription.Status | null;
    stripeCustomerId: string;
    stripeSubscriptionId: string | null;
    periodStart: string | null;
    trialEnd: string | null;
    cancelAtPeriodEnd: boolean;
    periodEnd: string | null;
  }>
) {
  const db = getAdminDb();
  await db
    .collection("subscriptions")
    .doc(uid)
    .set({ uid, updatedAt: new Date().toISOString(), ...fields }, { merge: true });
}

// The start of the subscription's current billing period — Starter's
// per-period campaign limit (lib/access.ts) rolls over from this date,
// not the calendar month, so it tracks what the person actually paid
// for. Stripe API versions from 2025 on moved current_period_start off
// the subscription itself and onto each subscription item; this checks
// the item first and falls back to the old top-level field so it keeps
// working whichever shape this API version hands back.
function periodStartOf(subscription: Stripe.Subscription): string | null {
  const itemStart = subscription.items?.data?.[0]?.current_period_start;
  const legacyStart = (subscription as unknown as { current_period_start?: number }).current_period_start;
  const raw = typeof itemStart === "number" ? itemStart : legacyStart;
  return typeof raw === "number" ? new Date(raw * 1000).toISOString() : null;
}

// Trial end, "canceled but still paid up" and the period end, so the app can
// show "Trial ends Dec 21" or "Your plan ends Jan 14".
function datesOf(subscription: Stripe.Subscription) {
  const iso = (s: number | null | undefined) => (typeof s === "number" ? new Date(s * 1000).toISOString() : null);
  const itemEnd = subscription.items?.data?.[0]?.current_period_end;
  const legacyEnd = (subscription as unknown as { current_period_end?: number }).current_period_end;
  return {
    trialEnd: iso(subscription.trial_end),
    cancelAtPeriodEnd: Boolean(subscription.cancel_at_period_end || subscription.cancel_at),
    periodEnd: iso(typeof itemEnd === "number" ? itemEnd : legacyEnd),
  };
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "STRIPE_WEBHOOK_SECRET is not set." }, { status: 500 });
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  const rawBody = await req.text();
  const stripe = getStripeClient();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, secret);
  } catch (err) {
    return NextResponse.json(
      { error: `Signature verification failed: ${err instanceof Error ? err.message : "unknown error"}` },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      // Checkout finished: either the first payment, or the start of a
      // free trial (nothing charged yet). The session carries the uid we
      // set as client_reference_id / metadata in the checkout route.
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const uid = session.client_reference_id ?? session.metadata?.uid;
        const plan = session.metadata?.plan as PlanKey | undefined;
        const interval = session.metadata?.interval as BillingInterval | undefined;
        if (!uid) break; // Shouldn't happen — checkout always sets it.

        const subId = typeof session.subscription === "string" ? session.subscription : session.subscription?.id;
        // The session itself doesn't carry period dates — only the
        // subscription object does. Best-effort: a failure here still
        // lets the purchase go through, just without a period start yet
        // (the next customer.subscription.updated event fills it in).
        let periodStart: string | null = null;
        let subStatus: Stripe.Subscription.Status | null = null;
        let dates: ReturnType<typeof datesOf> | Record<string, never> = {};
        if (subId) {
          try {
            const created = await stripe.subscriptions.retrieve(subId);
            periodStart = periodStartOf(created);
            subStatus = created.status;
            dates = datesOf(created);
          } catch (err) {
            console.warn("Couldn't read the new subscription's period start", err);
          }
        }
        // "trialing" for a free trial, "active" once paid. If Stripe
        // couldn't be asked, go by what the session says was charged.
        const status = subStatus ?? (session.payment_status === "paid" ? "active" : "trialing");

        await upsertSubscription(uid, {
          plan: plan ?? null,
          interval: interval ?? null,
          status,
          stripeCustomerId: typeof session.customer === "string" ? session.customer : session.customer?.id,
          stripeSubscriptionId: subId ?? null,
          periodStart,
          ...dates,
        });

        // Tag them Customer in MailerLite and take them out of the
        // "Signed Up - Unpaid" group. Best-effort — never blocks or fails
        // the webhook itself (see lib/mailerlite.ts).
        await markCustomerInMailerLite(session.customer_details?.email ?? session.customer_email);

        // Tell Meta about the sale (the server copy of the one Purchase).
        // A free trial charged nothing, so this sends nothing for it: the
        // Purchase goes when the trial's first payment lands (invoice.paid
        // below). Safe to repeat and never throws, so it can't block access.
        await reportPurchase(session);
        break;
      }

      // Renewals, upgrades/downgrades, payment failures, cancellations —
      // all land here with the subscription's current status. The uid
      // comes from the subscription's own metadata (set in the checkout
      // route's subscription_data.metadata), not the customer, since
      // that's what's guaranteed present on every subsequent event.
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const uid = subscription.metadata?.uid;
        if (!uid) break;

        await upsertSubscription(uid, {
          status: subscription.status,
          stripeCustomerId: typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id,
          stripeSubscriptionId: subscription.id,
          periodStart: periodStartOf(subscription),
          ...datesOf(subscription),
        });
        break;
      }

      // The first charge after a free trial is the real sale, so that is
      // when Meta hears about the Purchase. Renewals of a subscription
      // that already reported one are skipped inside reportTrialConversion.
      // Needs invoice.paid turned on for this endpoint in Stripe.
      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        await reportTrialConversion(stripe, invoice);
        break;
      }

      default:
        // Other event types (invoice.*, payment_method.*, etc.) aren't
        // acted on yet — ignored rather than erroring, per Stripe's own
        // guidance to 2xx anything you don't handle.
        break;
    }
  } catch (err) {
    // A failure here means Firestore didn't get updated — return 500 so
    // Stripe retries, rather than silently losing the event.
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Webhook handling failed." },
      { status: 500 }
    );
  }

  return NextResponse.json({ received: true });
}
