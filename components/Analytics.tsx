"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "@/lib/firebase/AuthProvider";
import { canTrack } from "@/lib/meta/browser";
import { CONSENT_CHANGED_EVENT } from "@/lib/meta/consent";
import { identifyUser, resetUser, startAnalytics, syncConsent, track } from "@/lib/analytics";

// Starts PostHog, keeps it in line with the visitor's privacy choice, and
// links signed-in people to their account. Page views are captured by
// PostHog itself on every navigation. See lib/analytics.ts.
export function Analytics() {
  const { user } = useAuth();
  const lastUid = useRef<string | null>(null);

  useEffect(() => {
    startAnalytics();
    const sync = () => syncConsent(canTrack());
    sync();
    window.addEventListener(CONSENT_CHANGED_EVENT, sync);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, sync);
  }, []);

  useEffect(() => {
    if (user) {
      if (lastUid.current === user.uid) return;
      lastUid.current = user.uid;
      identifyUser(user.uid, { email: user.email ?? undefined, name: user.displayName ?? undefined });
      // A brand-new account: count the sign-up once.
      const created = Date.parse(user.metadata.creationTime ?? "");
      if (Number.isFinite(created) && Date.now() - created < 10 * 60 * 1000) {
        const key = `cp:signed-up:${user.uid}`;
        let seen = false;
        // Only touch storage for people who allowed tracking.
        if (canTrack()) {
          try {
            seen = sessionStorage.getItem(key) === "1";
            sessionStorage.setItem(key, "1");
          } catch {
            /* storage blocked: may count twice in rare cases */
          }
        }
        if (!seen) track("signed_up", { method: user.providerData[0]?.providerId ?? "email_code" });
      }
    } else if (lastUid.current) {
      lastUid.current = null;
      resetUser();
    }
  }, [user]);

  return null;
}
