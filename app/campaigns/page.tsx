"use client";

import { LoadingScreen } from "@/components/LoadingScreen";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Sidebar } from "@/components/Sidebar";
import { SubscribeBanner } from "@/components/SubscribeBanner";
import { useAuth } from "@/lib/firebase/AuthProvider";
import { useRequireAccess } from "@/lib/firebase/useRequireAccess";
import { useSubscription } from "@/lib/firebase/useSubscription";
import { Campaign, CampaignStepDoc, getCampaignWithSteps, latestCampaignByTemplate, listCampaigns } from "@/lib/firebase/campaigns";
import { CampaignSummary, summarize } from "@/lib/dashboard";
import { catalog, categoryLabels, categoryOrder } from "@/lib/templates/catalog";
import { campaignGradient } from "@/lib/templates/colors";

// The campaign template gallery — every campaign type Campeos offers, one
// card each. Clicking an available card either opens the user's most
// recent campaign already built from that template, or starts a new one
// (/builder?template=<id>). A "soon" card isn't a link yet — the copy
// for that template hasn't been written (see lib/templates/catalog.ts).
//
// /campaigns?offerId=...&offerName=... is how the builder's "New campaign
// with this offer" link arrives here (see CampaignSelector): the "already
// built" lookup narrows to campaigns built from that offer specifically
// (instead of just any campaign of that template, which could belong to a
// different offer entirely), and offerId is carried into "Start →" so the
// wizard opens with that offer already picked.
//
// Card design ported from the campaigns-mockup canvas (Variation 2): a
// gradient accent bar as the one shared element across every state (brand
// violet/pink by default, green when there's an active campaign built
// from it), an initials badge instead of a bare title, and a soft ambient
// glow behind the grid instead of tinting every card. Categories were
// regrouped at the same time — see catalog.ts's comment on why.
function initialsOf(title: string): string {
  const words = title.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean);
  return ((words[0]?.[0] ?? "") + (words[1]?.[0] ?? "")).toUpperCase();
}

// A readable status pill for a card's existing campaign — the small
// pulsing dot this replaced said only "something exists here," which
// looked the same whether that was an untouched draft or a fully
// written, ready-to-send campaign. "loading" is shown the instant a
// campaign is known to exist, before its step count has come back, so
// the card never sits with no indicator at all.
function statusPill(status: CampaignSummary["status"] | "loading") {
  const styles: Record<string, string> = {
    loading: "bg-[#F2F1F5] text-muted",
    Draft: "bg-[#FEF3C7] text-[#92400E]",
    Live: "bg-[#DCFCE7] text-[#166534]",
    Done: "bg-[#E0E7FF] text-[#3730A3]",
  };
  const labels: Record<string, string> = {
    loading: "Started",
    Draft: "Draft",
    Live: "In progress",
    Done: "Sent",
  };
  return (
    <span className={`shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider rounded-full px-2 py-0.5 ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export default function CampaignsPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <CampaignsInner />
    </Suspense>
  );
}

function CampaignsInner() {
  const { user } = useAuth();
  const { ready } = useRequireAccess();
  const { loading: subLoading, active } = useSubscription();
  const searchParams = useSearchParams();
  const offerId = searchParams.get("offerId");
  const offerName = searchParams.get("offerName");
  const [campaigns, setCampaigns] = useState<Campaign[] | null>(null);
  // Step counts for the campaigns actually shown on a card (see
  // byTemplate below), so each one's badge can say "Draft" vs "In
  // progress" vs "Sent" instead of just "something exists here."
  const [stepsByCampaign, setStepsByCampaign] = useState<Record<string, CampaignStepDoc[]>>({});
  const now = useMemo(() => new Date(), []);

  useEffect(() => {
    if (!user) {
      setCampaigns(null);
      return;
    }
    listCampaigns(user.uid).then(setCampaigns);
  }, [user]);

  // With an offer carried in, "already built" means built from THAT
  // offer — not just any campaign of that template, which could be a
  // different offer's.
  const forLookup = useMemo(
    () => (offerId && campaigns ? campaigns.filter((c) => c.offerId === offerId) : campaigns),
    [campaigns, offerId]
  );

  const byTemplate = useMemo(
    () => (forLookup ? latestCampaignByTemplate(forLookup) : {}),
    [forLookup]
  );

  useEffect(() => {
    const ids = Array.from(new Set(Object.values(byTemplate).map((c) => c.id))).filter((id) => !(id in stepsByCampaign));
    if (ids.length === 0) return;
    let live = true;
    Promise.all(ids.map((id) => getCampaignWithSteps(id).catch(() => null))).then((results) => {
      if (!live) return;
      setStepsByCampaign((prev) => {
        const next = { ...prev };
        results.forEach((r) => {
          if (r) next[r.campaign.id] = r.steps;
        });
        return next;
      });
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- stepsByCampaign is read only to skip ids already fetched, not to retrigger on every fetch
  }, [byTemplate]);

  if (!ready) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-paper text-slate font-body relative">
      {/* Ambient glow fixed to the bottom of the viewport, not the page
          background itself — stays put while the card grid scrolls past
          it, same as the mockup. */}
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 bottom-0 h-[46vh] min-h-[340px] pointer-events-none z-0"
        style={{
          background:
            "linear-gradient(to top, rgba(124,58,237,0.20) 0%, rgba(236,72,153,0.14) 38%, rgba(236,72,153,0) 100%)",
        }}
      />

      {!subLoading && !active && <SubscribeBanner />}
      <div className="flex-grow flex flex-col md:flex-row relative z-10">
        <Sidebar active="campaigns" />

        <main className="flex-grow min-w-0 px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10 flex flex-col gap-8 pb-24 md:pb-10">
          <PageHeader eyebrow={`${catalog.length} campaign types`} title="Start a campaign">
            {offerId
              ? <>Pick a campaign type for <b className="text-slate">{offerName || "this offer"}</b>. If you&apos;ve already built one from it, picking it again picks up where you left off.</>
              : <>Pick a template. If you&apos;ve already built one from it, picking it again picks up where you left off.</>}
          </PageHeader>

          {categoryOrder.map((category) => {
            const entries = catalog.filter((c) => c.category === category);
            if (entries.length === 0) return null;
            return (
              <section key={category} className="flex flex-col gap-3">
                <h2 className="text-[18px] font-semibold">
                  {categoryLabels[category]}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {entries.map((entry) => {
                    const existing = byTemplate[entry.id];
                    const available = entry.status === "available";
                    const activeCampaign = available && !!existing;
                    const summary = existing
                      ? stepsByCampaign[existing.id]
                        ? summarize(now, existing, stepsByCampaign[existing.id])
                        : null
                      : null;
                    const href = !available
                      ? undefined
                      : existing
                        ? `/builder?id=${existing.id}`
                        : offerId
                          ? `/builder?template=${entry.id}&offerId=${offerId}`
                          : `/builder?template=${entry.id}`;

                    const card = (
                      <div
                        className={`relative flex flex-col gap-3 h-full min-h-[168px] rounded-2xl border bg-paper p-5 pt-[22px] overflow-hidden transition-all ${
                          activeCampaign
                            ? "border-lime/55 hover:shadow-[0_8px_20px_-10px_rgba(19,23,26,0.18)]"
                            : available
                              ? "border-line hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-10px_rgba(19,23,26,0.18)]"
                              : "border-line opacity-55"
                        }`}
                      >
                        {/* Shared accent bar across every card — only the
                            color changes by state (brand vs. active). */}
                        <div
                          className="absolute top-0 left-0 right-0 h-[3px]"
                          style={{ background: campaignGradient(entry.id) }}
                        />

                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="campaign-icon w-[30px] h-[30px] shrink-0 rounded-[9px] flex items-center justify-center text-[11px] font-bold text-white"
                              style={{ background: campaignGradient(entry.id) }}
                            >
                              {initialsOf(entry.title)}
                            </div>
                            <h3 className="text-[17px] font-semibold leading-snug">
                              {entry.title}
                            </h3>
                          </div>
                          {!available && (
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-faint border border-line rounded-full px-2 py-0.5">
                              Soon
                            </span>
                          )}
                          {activeCampaign && statusPill(summary?.status ?? "loading")}
                        </div>
                        <p className="text-[13.5px] text-muted leading-snug flex-grow">
                          {entry.description}
                        </p>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="font-mono text-[11px] text-faint">
                            {summary && summary.total > 0 ? `${summary.written}/${summary.total} written` : entry.length}
                          </span>
                          {available && (
                            <span className="text-[12px] font-semibold text-clay">
                              {existing ? "Continue →" : "Start →"}
                            </span>
                          )}
                        </div>
                      </div>
                    );

                    return href ? (
                      <Link key={entry.id} href={href} title={entry.description}>
                        {card}
                      </Link>
                    ) : (
                      <div key={entry.id}>{card}</div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </main>
      </div>
    </div>
  );
}
