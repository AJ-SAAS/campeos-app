"use client";

import { useState } from "react";
import { useSubscription } from "@/lib/firebase/useSubscription";
import { authFetch } from "@/lib/firebase/authFetch";
import { track } from "@/lib/analytics";

/**
 * A red bar across the top of every page when their last payment failed
 * (Stripe status past_due). They keep their plan while Stripe retries the
 * card. This asks them to fix it before the retries run out and the plan
 * is canceled. "Update card" opens Stripe's billing portal.
 * Renders nothing for everyone else (signed out, paid, on a trial).
 */
export function PastDueBanner() {
  const { sub, loading } = useSubscription();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (loading || sub?.status !== "past_due") return null;

  async function openPortal() {
    setPending(true);
    setError(null);
    track("past_due_banner_clicked");
    try {
      const res = await authFetch("/api/stripe/portal", { method: "POST", body: "{}" });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Couldn't open billing.");
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't open billing.");
      setPending(false);
    }
  }

  return (
    <div role="alert" className="bg-[#B42318] text-white px-4 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center text-[14px]">
      <span>
        <b>Your last payment didn&apos;t go through.</b> Update your card to keep your plan.
      </span>
      <button
        onClick={openPortal}
        disabled={pending}
        className="shrink-0 inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-white text-[#B42318] text-[13px] font-bold hover:bg-[#FFF1F0] disabled:opacity-60"
      >
        {pending ? "Opening..." : "Update card"}
      </button>
      {error && <span className="w-full text-[13px] opacity-90">{error}</span>}
    </div>
  );
}
