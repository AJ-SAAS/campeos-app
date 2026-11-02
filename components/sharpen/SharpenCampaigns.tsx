"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Campaign, duplicateCampaignWithOffer, listCampaigns, rewriteCampaignWithOffer } from "@/lib/firebase/campaigns";
import type { OfferContext } from "@/lib/ai/prompts";
import { getTemplate } from "@/lib/templates";
import { sameOfferName } from "@/lib/sharpen/logic";
import { launchDateInDays, launchDateToEvent } from "@/lib/onboarding/answers";

// Shown after the Offer Sharpener saves. Campaigns keep their own copy of
// the offer, so ones built from the old version don't change by
// themselves. This lists them and offers, per campaign:
//   - New version: a copy with the new offer, written fresh. Safe.
//   - Rewrite this one: same campaign, copy written again. Replaces edits.
// Found by offerId, or for older campaigns (saved before offerId existed)
// by the offer's name before it was sharpened.
export function SharpenCampaigns({
  uid,
  offerId,
  oldName,
  offer,
}: {
  uid: string;
  offerId: string;
  oldName: string;
  offer: OfferContext;
}) {
  const router = useRouter();
  const [list, setList] = useState<Campaign[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [confirmRewrite, setConfirmRewrite] = useState<string | null>(null);
  const [dates, setDates] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    listCampaigns(uid)
      .then((all) => {
        if (!live) return;
        setList(
          all.filter((c) =>
            c.offerId ? c.offerId === offerId : sameOfferName(c.offer?.name ?? c.title ?? "", oldName)
          )
        );
      })
      .catch(() => live && setList([]));
    return () => {
      live = false;
    };
  }, [uid, offerId, oldName]);

  if (!list || list.length === 0) return null;

  async function newVersion(c: Campaign, past: boolean) {
    setError(null);
    let date: Date | undefined;
    if (past) {
      const d = launchDateToEvent(dates[c.id] ?? launchDateInDays(8));
      if (!d || d.getTime() < Date.now()) {
        setError("Pick a new go-live date that's still ahead.");
        return;
      }
      date = d;
    }
    setBusy(c.id);
    try {
      const id = await duplicateCampaignWithOffer(c.id, offer, offerId, date);
      router.push(`/builder?id=${id}&write=1`);
    } catch {
      setError("Couldn't make that. Try again.");
      setBusy(null);
    }
  }

  async function rewrite(c: Campaign) {
    setError(null);
    setBusy(c.id);
    try {
      await rewriteCampaignWithOffer(c.id, offer, offerId);
      router.push(`/builder?id=${c.id}&write=1`);
    } catch {
      setError("Couldn't update that. Try again.");
      setBusy(null);
    }
  }

  return (
    <div className="flex flex-col gap-3 p-5 rounded-3xl bg-paper border border-line">
      <div>
        <div className="text-lg font-bold">
          {list.length === 1 ? "1 campaign uses the old offer" : `${list.length} campaigns use the old offer`}
        </div>
        <div className="text-sm text-muted mt-0.5">Make a new version with your new offer. Or rewrite one.</div>
      </div>
      {list.map((c) => {
        const past = new Date(c.eventDate).getTime() < Date.now();
        let templateName = "";
        try {
          templateName = getTemplate(c.templateId).name;
        } catch {
          templateName = "";
        }
        const when = new Date(c.eventDate).toLocaleDateString(undefined, { month: "short", day: "numeric" });
        return (
          <div key={c.id} className="flex flex-col gap-3 py-3 border-t border-line">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="min-w-0">
                <div className="font-semibold truncate">{c.title || "Untitled campaign"}</div>
                <div className="text-[13px] text-muted">
                  {[templateName, past ? `went live ${when}` : `goes live ${when}`].filter(Boolean).join(" · ")}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => newVersion(c, past)}
                  disabled={!!busy}
                  className="h-10 px-4 rounded-xl bg-gradient-to-r from-clay to-pink text-white text-sm font-semibold disabled:opacity-50"
                >
                  {busy === c.id ? "Making..." : "New version"}
                </button>
                {!past && (
                  <button
                    onClick={() => setConfirmRewrite(confirmRewrite === c.id ? null : c.id)}
                    disabled={!!busy}
                    className="h-10 px-4 rounded-xl border border-line bg-paper text-sm font-semibold disabled:opacity-50"
                  >
                    Rewrite this one
                  </button>
                )}
              </div>
            </div>
            {past && (
              <div className="flex items-center gap-2.5 flex-wrap text-sm">
                <label htmlFor={`date-${c.id}`} className="font-semibold">
                  Its date has passed. New go-live:
                </label>
                <input
                  id={`date-${c.id}`}
                  type="date"
                  min={launchDateInDays(0)}
                  value={dates[c.id] ?? launchDateInDays(8)}
                  onChange={(e) => setDates((prev) => ({ ...prev, [c.id]: e.target.value }))}
                  className="h-10 rounded-xl border border-line px-3 bg-paper"
                />
              </div>
            )}
            {confirmRewrite === c.id && (
              <div className="flex items-center gap-3 flex-wrap p-3 rounded-xl bg-warnBg text-warnFg text-sm">
                <span className="font-semibold">This replaces all its copy, including your edits.</span>
                <button onClick={() => rewrite(c)} disabled={!!busy} className="font-bold underline underline-offset-2">
                  {busy === c.id ? "Rewriting..." : "Yes, rewrite it"}
                </button>
                <button onClick={() => setConfirmRewrite(null)} className="font-semibold">
                  Cancel
                </button>
              </div>
            )}
          </div>
        );
      })}
      {error && <div className="text-sm text-dangerFg">{error}</div>}
    </div>
  );
}
