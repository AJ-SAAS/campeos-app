import posthog from "posthog-js";

// Product analytics (PostHog). Visitors, where they come from, and which
// steps they take: sales page, sign-up, onboarding, first campaign,
// checkout, paid.
//
// Privacy, same rules as the Meta Pixel (lib/meta/consent.ts):
// - Allowed to track (they accepted, or US without opting out): normal
//   PostHog with a first-party cookie, and signed-in people are linked to
//   their account.
// - Not allowed (they declined, Global Privacy Control, or no choice yet
//   outside the US): cookieless mode. Nothing is stored on their device and
//   they stay anonymous; visits are still counted with a privacy-safe hash
//   on PostHog's side. Needs "Enable cookieless tracking" turned on in the
//   PostHog project (Settings > Project > Web analytics).
//
// Events go through /ingest on our own domain (next.config.js rewrites),
// so ad blockers don't drop them. Nothing here ever sends what people
// write in the app.

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
let started = false;
let allowedNow = false;

/** Starts PostHog once, in the browser, if a project key is set. */
export function startAnalytics(): void {
  if (started || !KEY || typeof window === "undefined") return;
  started = true;
  posthog.init(KEY, {
    api_host: "/ingest",
    ui_host: process.env.NEXT_PUBLIC_POSTHOG_UI_HOST || "https://eu.posthog.com",
    defaults: "2025-05-24",
    cookieless_mode: "on_reject",
    person_profiles: "identified_only",
    capture_pageview: "history_change",
    capture_pageleave: true,
    // Session replays (if turned on in PostHog) never show what's typed.
    session_recording: { maskAllInputs: true },
  });
}

/** Applies the visitor's privacy choice (see the notes at the top). */
export function syncConsent(allowed: boolean): void {
  if (!started) return;
  allowedNow = allowed;
  if (allowed) posthog.opt_in_capturing();
  else posthog.opt_out_capturing();
}

/** Records one step someone took. Safe to call anywhere, any time. */
export function track(event: string, props?: Record<string, string | number | boolean | null | undefined>): void {
  if (!started) return;
  try {
    posthog.capture(event, props);
  } catch {
    /* analytics must never break the app */
  }
}

/** Links this visitor to their account, only when tracking is allowed. */
export function identifyUser(uid: string, props: Record<string, string | undefined>): void {
  if (!started || !allowedNow) return;
  try {
    posthog.identify(uid, props);
  } catch {
    /* ignore */
  }
}

/** On sign-out: forget who this was. */
export function resetUser(): void {
  if (!started) return;
  try {
    posthog.reset();
    // reset() also clears the opt-in, so put the visitor's choice back.
    syncConsent(allowedNow);
  } catch {
    /* ignore */
  }
}
