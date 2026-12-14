import { NextResponse } from "next/server";
import { getStripeClient, PLANS, TRIAL_DAYS, isPlanKey, isBillingInterval, type BillingInterval } from "@/lib/stripe/client";
import { getAdminDb } from "@/lib/firebase/admin";
import { getVerifiedUser, SIGN_IN_AGAIN } from "@/lib/serverAuth";
import { saveCheckoutAttribution } from "@/lib/meta/purchases";
import { cleanMetaCookie, clientIpFrom } from "@/lib/meta/payload";

/**
 * Starts a Stripe Checkout session for one of the two plans, monthly or
 * yearly. First-time subscribers get a TRIAL_DAYS free trial: the card is
 * taken now and the first charge happens when the trial ends. Anyone who
 * has had a subscription before pays from day one, so the trial can't be
 * restarted by canceling and coming back.
 *
 * Body: { plan: "starter" | "pro", interval?: "monthly" | "yearly",
 *         ui?: "hosted" | "embedded" }.
 * "hosted" (default) sends them to Stripe's own page and returns { url }.
 * "embedded" is the paywall at /start: the card form sits on our page
 * (Stripe Elements with Checkout Sessions) and this returns
 * { clientSecret, trial }. Both are the same Checkout Session underneath,
 * so the webhook, /welcome and the Meta Purchase work the same way.
 * interval defaults to "monthly". The uid and email come from the
 * verified ID token (lib/serverAuth.ts), never the body, so nobody can
 * start a checkout as someone else.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { plan, interval: rawInterval, attribution, ui } = body as {
      plan?: string;
      interval?: string;
      ui?: string;
      attribution?: { fbp?: unknown; fbc?: unknown; consent?: unknown; sourceUrl?: unknown };
    };

    const caller = await getVerifiedUser(req);
    if (!caller) {
      return NextResponse.json({ error: SIGN_IN_AGAIN }, { status: 401 });
    }
    const uid = caller.uid;
    const email = caller.email ?? undefined;
    if (!plan || !isPlanKey(plan)) {
      return NextResponse.json({ error: "Unknown plan." }, { status: 400 });
    }
    const interval: BillingInterval =
      rawInterval && isBillingInterval(rawInterval) ? rawInterval : "monthly";

    const planConfig = PLANS[plan];
    const priceId = planConfig.priceId[interval];
    if (!priceId) {
      const envVar = interval === "yearly" ? `STRIPE_PRICE_${plan.toUpperCase()}_YEARLY` : `STRIPE_PRICE_${plan.toUpperCase()}`;
      return NextResponse.json(
        { error: `No Stripe price id configured for the ${planConfig.name} ${interval} plan. Set ${envVar} in your environment.` },
        { status: 500 }
      );
    }

    const stripe = getStripeClient();
    const db = getAdminDb();

    // Reuse the existing Stripe customer if this user already has one
    // (e.g. they canceled and are resubscribing) — avoids a duplicate
    // customer record for the same person.
    const subRef = db.collection("subscriptions").doc(uid);
    const subSnap = await subRef.get();
    const existingCustomerId = subSnap.exists ? (subSnap.data()?.stripeCustomerId as string | undefined) : undefined;
    const hadPlanBefore = subSnap.exists && Boolean(subSnap.data()?.stripeSubscriptionId);
    const withTrial = !hadPlanBefore;

    const embedded = ui === "embedded";
    const origin = req.headers.get("origin");
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: existingCustomerId,
      customer_email: existingCustomerId ? undefined : email,
      // Phone is asked on the Stripe page. It goes to Meta hashed, only with
      // the Purchase. The paywall's own form doesn't ask for it.
      ...(embedded
        ? { ui_mode: "elements" as const, return_url: `${origin}/welcome?session_id={CHECKOUT_SESSION_ID}` }
        : {
            phone_number_collection: { enabled: true },
            success_url: `${origin}/welcome?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/billing?checkout=canceled`,
          }),
      allow_promotion_codes: true,
      client_reference_id: uid,
      line_items: [{ price: priceId, quantity: 1 }],
      // Always take a card, trial or not, so the trial turns into a paid
      // plan on its own when it ends.
      payment_method_collection: "always",
      subscription_data: {
        metadata: { uid, plan, interval },
        ...(withTrial
          ? {
              trial_period_days: TRIAL_DAYS,
              trial_settings: { end_behavior: { missing_payment_method: "cancel" as const } },
            }
          : {}),
      },
      metadata: { uid, plan, interval },
    });

    // Save what the Stripe webhook can't see later (the buyer's click
    // cookies, IP, browser and ad-tracking choice) so the server copy of the
    // Purchase matches well. Best effort: never blocks checkout.
    try {
      await saveCheckoutAttribution(session.id, {
        uid,
        fbp: cleanMetaCookie(attribution?.fbp),
        fbc: cleanMetaCookie(attribution?.fbc),
        ip: clientIpFrom(req.headers.get("x-forwarded-for")),
        userAgent: req.headers.get("user-agent"),
        sourceUrl: typeof attribution?.sourceUrl === "string" ? attribution.sourceUrl.slice(0, 300) : undefined,
        consent: attribution?.consent === true,
      });
    } catch (err) {
      console.error("Couldn't save checkout attribution:", err);
    }

    if (embedded) {
      if (!session.client_secret) {
        return NextResponse.json({ error: "Stripe didn't return a client secret." }, { status: 500 });
      }
      return NextResponse.json({ clientSecret: session.client_secret, trial: withTrial });
    }

    if (!session.url) {
      return NextResponse.json({ error: "Stripe didn't return a checkout URL." }, { status: 500 });
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Checkout failed." },
      { status: 500 }
    );
  }
}
