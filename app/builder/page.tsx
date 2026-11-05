"use client";

import { SETUP_TICK_MS, setupPercent, shownPercent, writingPercent, writingTarget } from "@/lib/builder/writingProgress";
import { CampaignReady } from "@/components/builder/CampaignReady";
import { readStepStream } from "@/lib/builder/stepStream";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { PlanModal } from "@/components/PlanModal";
import { SubscribeBanner } from "@/components/SubscribeBanner";
import { CampaignWizard } from "@/components/builder/CampaignWizard";
import { SetupPanel } from "@/components/builder/SetupPanel";
import { UIStep } from "@/components/builder/Timeline";
import { Preflight } from "@/components/builder/Preflight";
import { SequenceView } from "@/components/builder/SequenceView";
import { channelInfo, LogoStack, PlatformLogo } from "@/components/builder/channels";
import { needsInput } from "@/lib/dashboard";
import { launchDateToEvent } from "@/lib/onboarding/answers";
import { resolveSignOff } from "@/lib/signOff";
import { StepImage } from "@/lib/images";
import type { CampaignBrief } from "@/lib/ai/brief";
import { StepEditor, type VariationStatus } from "@/components/builder/StepEditor";
import { AgentLauncher } from "@/components/agent/AgentLauncher";
import { AgentPanelCampaignStep } from "@/components/agent/AgentPanel";
import { buildTimeline, ScheduledStep } from "@/lib/engine/buildTimeline";
import { getTemplate, keyDatesFor } from "@/lib/templates";
import { nextDateForSale, saleName } from "@/lib/salesCalendar";
import { catalog } from "@/lib/templates/catalog";
import { OfferContext, formatForPrompt } from "@/lib/ai/prompts";
import { useAuth } from "@/lib/firebase/AuthProvider";
import { useRequireAccess } from "@/lib/firebase/useRequireAccess";
import { useSubscription } from "@/lib/firebase/useSubscription";
import { getSubscription, isActive } from "@/lib/firebase/subscription";
import {
  createCampaign,
  getCampaignWithSteps,
  saveCampaignSkips,
  saveCampaignOffer,
  saveStepCopy,
  saveStepCheck,
  saveStepSent,
  saveStepTime,
  saveCampaignBrief,
  addCustomStep as saveCustomStepDoc,
  deleteCampaignStep,
  saveCustomStepTitle,
  duplicateCampaignWithOffer,
  listCampaigns,
  Campaign,
  CampaignStepDoc,
} from "@/lib/firebase/campaigns";
import { CampaignSelector } from "@/components/builder/CampaignSelector";
import type { Offer } from "@/lib/firebase/offers";
import { campaignForOfferSwitch, campaignIsForOffer } from "@/lib/currentOffer";
import { makeCustomStep } from "@/lib/engine/customStep";
import {
  addWinningCopy,
  addSalesCall,
  deleteWinningCopy,
  listWinningCopyEntries,
  listCallThemes,
  markAsWinner,
} from "@/lib/firebase/library";
import { findWinner, winnersForPrompt, WinnerEntry } from "@/lib/winners";
import { checkAndIncrementUsage } from "@/lib/firebase/usage";
import { getBusinessProfile, saveFirstCampaignId } from "@/lib/firebase/businessProfile";
import { templateChannelsFor, CHANNEL_LABELS } from "@/lib/onboarding/answers";
import type { Channel } from "@/lib/templates/types";
import { listInsights } from "@/lib/firebase/insights";
import { insightLines, insightProof as readProofItems } from "@/lib/insights/ui";
import { ProofItem } from "@/lib/insights/types";
import { authFetch } from "@/lib/firebase/authFetch";
import { keptPromiseLines } from "@/lib/sharpen/logic";
import { copyKey, type CopyChief } from "@/lib/builder/postCheck";
import { track } from "@/lib/analytics";

// The Campaign Builder — Builder.dc.html, wired to the real engine, the
// real /api/generate-step route, and real Firestore persistence.
// New campaign: /builder — starts from the webinar template, nothing
// saved until you click "Generate campaign copy."
// Existing campaign: /builder?id=<campaignId> — loads saved steps and
// copy instead of starting fresh.
// A new campaign's event defaults to 7 PM, 8 days from today: the
// webinar template's earliest step goes out 6 days before the event, so
// this puts every step in the future with a day to spare. (This used to
// be a fixed date, which put every new campaign in the past.)
/** /builder?date=2026-11-27 (from the dashboard's sales-date cards):
 * the campaign goes live at 9 AM that day. Ignored if it's not a real
 * future date. */
function eventDateFromParam(value: string | null): Date | null {
  const m = value?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 9, 0, 0, 0);
  return isNaN(d.getTime()) || d.getTime() < Date.now() ? null : d;
}

function defaultEventDate(): Date {
  const d = new Date();
  d.setDate(d.getDate() + 8);
  d.setHours(19, 0, 0, 0);
  return d;
}

/** For a template tied to one real sales day (Black Friday, Cyber Monday,
 * Christmas, Valentine's Day), the next real occurrence of that day, at
 * 7 PM — same convention as every other go-live date. Null for a
 * template with no fixed real date (a flash sale, a webinar, ...). */
function saleDateForTemplate(templateId: string | null): Date | null {
  const d = templateId ? nextDateForSale(templateId, new Date()) : null;
  if (!d) return null;
  const withTime = new Date(d);
  withTime.setHours(19, 0, 0, 0);
  return withTime;
}

function toDateInput(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// How many steps a free account gets written. Must match FREE_STEP_LIMIT
// in lib/access.ts (the server is what actually enforces it).
const FREE_STEPS = 3;

// No more default offer. A brand-new campaign now starts with an empty
// one and waits for the new-campaign questions (CampaignWizard) to fill it in — the
// old hardcoded "Fall Reset Program" placeholder was never meant to be
// real campaign content, but nothing forced it to be replaced, which is
// also what was producing near-identical draft rows.
const EMPTY_OFFER: OfferContext = {
  name: "",
  price: "",
  audience: "",
  whatTheyGet: "",
  tone: "Friendly",
  readingLevel: "5th grade",
};

export default function BuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center bg-paper text-muted">
          Loading...
        </div>
      }
    >
      <BuilderInner />
    </Suspense>
  );
}

type MobilePanel = "setup" | "timeline";

/** What we're doing while the campaign writes. There's one request, so these
 * advance on a timer, in the order the work really happens: read the offer,
 * plan, then write each channel. They stop on the last line rather than loop. */
function useWritingLine(generating: boolean, channels: string[], percent: number, anyWritten: boolean): string {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!generating) {
      setN(0);
      return;
    }
    const t = setInterval(() => setN((x) => x + 1), 6500);
    return () => clearInterval(t);
  }, [generating]);
  const has = (c: string) => channels.includes(c);
  // These three run first and are the only ones true before anything has
  // been written: the server researches the offer/audience and writes one
  // step alone (so the rest can share its cached prompt) before any post
  // comes back at all, which can itself take the better part of a minute.
  const setupLines = [
    "Reading your offer...",
    "Working out who you're writing to...",
    "Planning the order of your posts...",
  ];
  const lines = [
    ...setupLines,
    ...(has("ad") ? ["Writing your ad..."] : []),
    ...(has("email") ? ["Writing your emails..."] : []),
    ...(has("sms") ? ["Writing your texts..."] : []),
    ...(has("social") ? ["Writing your posts..."] : []),
    ...(has("video") ? ["Planning your videos..."] : []),
    ...(has("store") ? ["Writing your App Store listing..."] : []),
    "Checking every post sounds like you...",
    "Almost done...",
  ];
  // Nothing has come back yet: stay on the setup lines rather than let the
  // plain 6.5s timer drift into "Writing your emails..." while that post
  // doesn't exist yet — the research-and-first-step phase can easily run
  // longer than a few of these ticks.
  if (!anyWritten) return lines[Math.min(n, setupLines.length - 1)];
  // "Almost done" is only true once most posts are in.
  const last = percent >= 70 ? lines.length - 1 : lines.length - 2;
  return lines[Math.min(n, last)];
}

function BuilderInner() {
  const { user } = useAuth();
  const { ready } = useRequireAccess();
  const { loading: subLoading, active } = useSubscription();
  const router = useRouter();
  const searchParams = useSearchParams();
  const existingId = searchParams.get("id");
  // New campaign: which template to start from, e.g. /builder?template=cart-close.
  // Defaults to the webinar template (the original /builder behavior).
  const templateParam = searchParams.get("template");
  // /builder?first=1 is where onboarding lands: the offer they just
  // described is already picked, so skip the questions entirely.
  const isFirst = searchParams.get("first") === "1" && !existingId;
  // /builder?template=...&offerId=... is the campaign selector's "New
  // campaign with this offer" link: the offer was already chosen
  // elsewhere, so the wizard should open with it picked instead of
  // asking again.
  const preselectOfferId = searchParams.get("offerId");

  const [campaignId, setCampaignId] = useState<string | null>(null);
  // Which saved offer this campaign is built from (saved on the campaign,
  // so the Offer Sharpener can find it later). Null for a typed-in offer.
  const [offerId, setOfferId] = useState<string | null>(null);
  // Picking a different saved offer from the sidebar switcher, mid-
  // campaign: guards against clicking it twice while the lookup/navigate
  // below is still running.
  const [switchingOffer, setSwitchingOffer] = useState(false);
  // The campaign this page just created and saved itself. Its ?id= then
  // goes into the URL, which would normally reload it from Firestore —
  // but everything is already on screen, and that reload briefly showed
  // the "Opening your campaign" screen, flashed the default template's
  // name (Webinar) over the "Campaign ready" pop-up, and fired the
  // confetti twice. So that one reload is skipped.
  const justCreatedId = useRef<string | null>(null);
  // Posts that were written but whose first save failed: kept so the
  // error bar's "Save campaign" can retry without writing them again.
  const [unsaved, setUnsaved] = useState<{
    next: Record<string, Record<string, string>>;
    newBrief: CampaignBrief | undefined;
    briefKey: string;
  } | null>(null);
  const [retryingSave, setRetryingSave] = useState(false);
  // Leaving the page with written-but-unsaved posts loses them: have the
  // browser ask first.
  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);
  // Every campaign that already exists for the current offer (any
  // template, most-recent first — see listCampaigns), for the header's
  // campaign selector. Only fetched once an offer and a saved campaign
  // are both in hand.
  const [offerCampaigns, setOfferCampaigns] = useState<Campaign[]>([]);
  // /builder?id=...&write=1 is where the Offer Sharpener sends a new
  // version (or a rewrite) of a campaign: its copy is empty, so start
  // writing as soon as it loads.
  const writeOnOpen = searchParams.get("write") === "1" && !!existingId;
  const [profileTemplate, setProfileTemplate] = useState<string | null>(null);
  const [offer, setOffer] = useState<OfferContext>(EMPTY_OFFER);
  const [eventDate, setEventDate] = useState<Date>(
    () =>
      eventDateFromParam(searchParams.get("date")) ??
      saleDateForTemplate(templateParam) ??
      defaultEventDate()
  );
  // False until the user (or onboarding, a sales-date link, or a template
  // with its own real sales day) has set the date. Until then the header
  // says "Pick a date" instead of showing a date nobody chose as if it
  // were real.
  const [dateChosen, setDateChosen] = useState(
    () =>
      !!existingId ||
      !!eventDateFromParam(searchParams.get("date")) ||
      !!saleDateForTemplate(templateParam)
  );
  const [loadedSteps, setLoadedSteps] = useState<CampaignStepDoc[] | null>(null);
  const [loadingCampaign, setLoadingCampaign] = useState(!!existingId);
  // A brand-new campaign (no ?id=) shows the CampaignWizard questions until an offer
  // is actually chosen or created; a loaded campaign already has one.
  const [offerPicked, setOfferPicked] = useState(!!existingId);
  // Once a saved campaign loads, its own templateId wins over whatever
  // was in the URL — a saved campaign always rebuilds from the template
  // it was actually created with.
  const [loadedTemplateId, setLoadedTemplateId] = useState<string | null>(null);

  // Onboarding's "Where do you reach your customers?" answer, mapped onto
  // template channels (lib/onboarding/answers.ts). null = no answer saved
  // (older accounts), which keeps every step like before.
  const [allowedChannels, setAllowedChannels] = useState<Set<Channel> | null>(null);
  const [profileLoading, setProfileLoading] = useState(!existingId);
  const [showFirstRun, setShowFirstRun] = useState(isFirst);
  const [planOpen, setPlanOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [setupOpen, setSetupOpen] = useState(false);
  // Messages and whole channels switched off in the sequence. Saved on
  // the campaign doc (lib/firebase/campaigns.ts), local until it exists.
  const [skippedSteps, setSkippedSteps] = useState<Set<string>>(new Set());
  const [skippedChannels, setSkippedChannels] = useState<Set<string>>(new Set());
  // The platforms they picked in onboarding, for the real logos.
  const [userPlatforms, setUserPlatforms] = useState<string[]>([]);
  // Account default for "Sign emails as" (Settings).
  const [defaultSignOff, setDefaultSignOff] = useState<string>("");
  // The currency they picked in onboarding, for the price on a new offer.
  const [profileCurrency, setProfileCurrency] = useState<string>("");
  // Their sales page (link or text) from onboarding: research for the brief.
  const [salesPage, setSalesPage] = useState<string>("");
  // The campaign's buyer brief, reused while the offer and research stay
  // the same (see lib/ai/brief.ts).
  const [brief, setBrief] = useState<{ brief: CampaignBrief; key: string } | null>(null);
  // Set once the first auto-generate has been kicked off, so a re-render
  // can't start a second one.
  const autoStarted = useRef(false);

  useEffect(() => {
    if (!user) return;
    getBusinessProfile(user.uid)
      .then((profile) => {
        if (!profile) return;
        setUserPlatforms(profile.channels ?? []);
        setDefaultSignOff(profile.signOffName ?? "");
        setProfileCurrency(profile.currency ?? "");
        setSalesPage(profile.salesPage ?? "");
        if (existingId) return;
        setAllowedChannels(templateChannelsFor(profile.channels));
        // Came back to /builder?first=1 after the first campaign already
        // exists: open that one instead of starting a duplicate.
        if (isFirst && profile.firstCampaignId) {
          router.replace(`/builder?id=${profile.firstCampaignId}`);
          return;
        }
        // The first campaign follows what they picked in onboarding.
        if (isFirst && !templateParam && profile.campaignType) setProfileTemplate(profile.campaignType);
        if (isFirst && profile.launchDate) {
          const d = launchDateToEvent(profile.launchDate);
          if (d && d.getTime() > Date.now()) {
            setEventDate(d);
            setDateChosen(true);
          }
        }
        if (isFirst && profile.name) {
          setOffer({
            name: profile.name,
            price: profile.price ?? "",
            audience: profile.audience ?? "",
            whatTheyGet: profile.whatTheyGet ?? "",
            tone: profile.tone || "Friendly",
            readingLevel: profile.readingLevel || "5th grade",
            fromName: profile.fromName || profile.signOffName || undefined,
          });
          setOfferPicked(true);
        }
      })
      .catch(() => {})
      .finally(() => setProfileLoading(false));
  }, [existingId, isFirst, user, router]);

  // Load an existing campaign's saved steps and copy when ?id= is present.
  // Also clears addedSteps/customTitles — otherwise a custom post added
  // on one campaign would still show up after navigating straight to a
  // different one without a full page reload, since those two bits of
  // state (unlike the others here) aren't rebuilt from what this load
  // returns.
  useEffect(() => {
    if (!existingId) return;
    if (existingId === justCreatedId.current) {
      justCreatedId.current = null;
      return;
    }
    // An offer switch navigates here to a different ?id= without
    // unmounting the page, so clear its in-flight flag or every switch
    // after the first is silently ignored.
    setSwitchingOffer(false);
    setLoadingCampaign(true);
    setAddedSteps([]);
    setCustomTitles({});
    getCampaignWithSteps(existingId)
      .then((result) => {
        if (!result) return;
        setCampaignId(result.campaign.id);
        setOffer(result.campaign.offer);
        setOfferId(result.campaign.offerId ?? null);
        setEventDate(new Date(result.campaign.eventDate));
        setDateChosen(true);
        setLoadedSteps(result.steps);
        setLoadedTemplateId(result.campaign.templateId);
        setSkippedSteps(new Set(result.campaign.skippedSteps ?? []));
        setSkippedChannels(new Set(result.campaign.skippedChannels ?? []));
        if (result.campaign.brief && result.campaign.briefKey) {
          setBrief({ brief: result.campaign.brief, key: result.campaign.briefKey });
        }
      })
      .finally(() => setLoadingCampaign(false));
  }, [existingId]);

  // All campaigns that exist for the current offer, for the header's
  // campaign selector — across every template, not just this one, so
  // picking the offer elsewhere doesn't strand the user on the wrong
  // campaign type. Refetched whenever the offer or the open campaign
  // changes (e.g. after switching offers lands on a different campaign).
  useEffect(() => {
    if (!user || !campaignId || (!offerId && !offer.name)) {
      setOfferCampaigns([]);
      return;
    }
    let live = true;
    listCampaigns(user.uid)
      .then((all) => {
        if (!live) return;
        setOfferCampaigns(
          all.filter((c) => campaignIsForOffer(c, { id: offerId, name: offer.name }))
        );
      })
      .catch(() => live && setOfferCampaigns([]));
    return () => {
      live = false;
    };
  }, [user, campaignId, offerId, offer.name]);

  // Unknown/missing template id (bad link, old bookmark) falls back to
  // webinar rather than throwing and blanking the page.
  const activeTemplate = useMemo(() => {
    const id = loadedTemplateId ?? templateParam ?? profileTemplate ?? "webinar";
    try {
      return getTemplate(id);
    } catch {
      return getTemplate("webinar");
    }
  }, [loadedTemplateId, templateParam, profileTemplate]);

  // For a template tied to one real sales day, the real date its later
  // posts (e.g. Cyber Monday inside Black Friday) are calibrated to —
  // offered as a quick-pick in the go-live step, and warned about if the
  // person picks something else. Recomputed from the resolved template id
  // so it still applies when a saved campaign reloads.
  const recommendedSaleDate = useMemo(
    () => nextDateForSale(activeTemplate.id, new Date()),
    [activeTemplate.id]
  );

  // A deadline-driven sale (seasonal or flash) is the only kind of
  // campaign with one real deal to name — a webinar or a launch has no
  // discount/bonus/deadline-reason to ask for. Read off the gallery's own
  // category rather than hardcoding the id list a second time here.
  const collectsDeal = useMemo(() => {
    const category = catalog.find((c) => c.id === activeTemplate.id)?.category;
    return category === "seasonal" || category === "flash";
  }, [activeTemplate.id]);

  // A brand-new campaign's schedule comes from the engine; a loaded one
  // uses the dates already saved on each step.
  // Steps on channels the user said they don't use are left out. If that
  // would leave nothing (a template with none of their channels), keep
  // the full template rather than show an empty timeline.
  const freshSteps = useMemo(() => {
    const all = buildTimeline(activeTemplate, { event: eventDate });
    if (!allowedChannels) return all;
    const kept = all.filter((s) => allowedChannels.has(s.channel as Channel));
    return kept.length > 0 ? kept : all;
  }, [activeTemplate, eventDate, allowedChannels]);

  // Posts added from the builder's "+ Add a post" button (see
  // lib/engine/customStep.ts), this session. Once a custom step has been
  // saved, reloading the campaign reads it back from Firestore as part of
  // loadedSteps like any other step, same as the rest of this page's data
  // — this only carries ones added since the page opened.
  const [addedSteps, setAddedSteps] = useState<ScheduledStep[]>([]);
  // Renames for user-added posts, keyed by templateStepId — kept apart
  // from addedSteps so a rename still applies after the step has become
  // part of loadedSteps (a reload) rather than only existing in
  // addedSteps (this session).
  const [customTitles, setCustomTitles] = useState<Record<string, string>>({});

  // Send times moved by hand in the post editor, and posts marked as sent.
  const [timeOverrides, setTimeOverrides] = useState<Record<string, Date>>({});
  const [sentByStep, setSentByStep] = useState<Record<string, boolean>>({});
  const [recheckingId, setRecheckingId] = useState<string | null>(null);

  const scheduledSteps: ScheduledStep[] = [
    ...(loadedSteps ? loadedSteps.map((s) => ({ ...s, scheduledAt: new Date(s.scheduledAt) })) : freshSteps),
    ...addedSteps,
  ]
    .map((s) => (customTitles[s.templateStepId] ? { ...s, title: customTitles[s.templateStepId] } : s))
    // A send time moved by hand in the post editor.
    .map((s) => (timeOverrides[s.templateStepId] ? { ...s, scheduledAt: timeOverrides[s.templateStepId] } : s));

  const [copyByStep, setCopyByStep] = useState<Record<string, Record<string, string>>>({});
  // The copy chief's verdict on each post, from when it was written. Also
  // kept in a ref so the first save of a new campaign can include it.
  const [checkByStep, setCheckByStep] = useState<Record<string, CopyChief>>({});
  const checksRef = useRef<Record<string, CopyChief>>({});

  // Direct, in-panel editing of a step's own fields (separate from the
  // "Ask Campeos" variation flow below) — Google Docs-style: no Save
  // button, just autosave shortly after typing stops, and a flush the
  // instant the panel closes so the last keystroke or two is never
  // stranded in a timer that never got to fire. copyByStepRef mirrors
  // copyByStep so the debounced save, which fires well after the
  // keystroke that scheduled it, always writes the latest value rather
  // than whatever was current when the timer was set.
  const copyByStepRef = useRef(copyByStep);
  useEffect(() => {
    copyByStepRef.current = copyByStep;
  }, [copyByStep]);
  const fieldSaveTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const [fieldSaveStatus, setFieldSaveStatus] = useState<"idle" | "saving" | "saved">("idle");

  async function flushFieldSave(templateStepId: string) {
    const timer = fieldSaveTimersRef.current[templateStepId];
    if (timer) {
      clearTimeout(timer);
      delete fieldSaveTimersRef.current[templateStepId];
    }
    // Nothing to write yet for a brand-new, unsaved campaign — same
    // "local state only until the first Generate" rule the variation
    // flow below already follows.
    if (!campaignId) return;
    const copy = copyByStepRef.current[templateStepId];
    if (!copy) return;
    setFieldSaveStatus("saving");
    try {
      await saveStepCopy(campaignId, templateStepId, copy);
      setFieldSaveStatus("saved");
      setTimeout(() => setFieldSaveStatus((s) => (s === "saved" ? "idle" : s)), 1500);
    } catch {
      setFieldSaveStatus("idle");
    }
  }

  function handleFieldEdit(templateStepId: string, fieldKey: string, value: string) {
    setCopyByStep((prev) => ({
      ...prev,
      [templateStepId]: { ...prev[templateStepId], [fieldKey]: value },
    }));
    if (!campaignId) return;
    clearTimeout(fieldSaveTimersRef.current[templateStepId]);
    fieldSaveTimersRef.current[templateStepId] = setTimeout(() => {
      flushFieldSave(templateStepId);
    }, 800);
  }

  // Pictures on each message, by step then slot (see lib/images.ts).
  // ImageSlot saves them itself; this just keeps the editor in sync.
  const [imagesByStep, setImagesByStep] = useState<Record<string, Record<string, StepImage>>>({});

  useEffect(() => {
    if (!loadedSteps) return;
    const copy: Record<string, Record<string, string>> = {};
    const images: Record<string, Record<string, StepImage>> = {};
    const checks: Record<string, CopyChief> = {};
    const sent: Record<string, boolean> = {};
    for (const s of loadedSteps) {
      if (s.copy) copy[s.templateStepId] = s.copy;
      if (s.check) checks[s.templateStepId] = s.check;
      if (s.sentAt) sent[s.templateStepId] = true;
      if (s.images) images[s.templateStepId] = s.images;
    }
    setCopyByStep(copy);
    setImagesByStep(images);
    checksRef.current = checks;
    setCheckByStep(checks);
    setSentByStep(sent);
    setTimeOverrides({});
  }, [loadedSteps]);

  const [selectedId, setSelectedId] = useState("");
  useEffect(() => {
    if (!selectedId && scheduledSteps[0]) setSelectedId(scheduledSteps[0].templateStepId);
  }, [scheduledSteps, selectedId]);

  // The step editor is a near-fullscreen pop-open panel (StepEditor),
  // not a third column — it opens only when a step is actually clicked,
  // closed otherwise. selectedId still tracks which step it shows once
  // open, same as before.
  const [stepModalOpen, setStepModalOpen] = useState(false);

  // Below lg, the Setup/Timeline desktop columns don't fit side by side
  // — shown one at a time instead, picked with the tab row in the mobile
  // header. Starts on "timeline" since that's the main view. The step
  // panel itself isn't one of these tabs — it pops open over whichever
  // tab is showing, on both mobile and desktop.
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>("timeline");

  const [generating, setGenerating] = useState(false);
  // Banner progress before the first post lands (see setupPercent): timer
  // ticks during research/planning, frozen once a post comes back.
  const [setupTicks, setSetupTicks] = useState(0);
  const [landedThisRun, setLandedThisRun] = useState(false);
  useEffect(() => {
    if (!generating || landedThisRun) return;
    const t = setInterval(() => setSetupTicks((n) => n + 1), SETUP_TICK_MS);
    return () => clearInterval(t);
  }, [generating, landedThisRun]);
  // Set when a full write finishes with every post in: shows the
  // "Your campaign is ready" pop-up (CampaignReady).
  const [readyPosts, setReadyPosts] = useState<number | null>(null);
  const [variationPending, setVariationPending] = useState(false);
  // The editor's latest "Ask Campeos" request: working / done (with what
  // changed) / failed, shown inside the editor. `variationUndo` is the
  // post's copy from just before the last change, for Undo.
  const [variationStatus, setVariationStatus] = useState<VariationStatus | null>(null);
  const variationUndo = useRef<{ stepId: string; copy: Record<string, string> } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // The user's own library of proven copy and sales-call themes — scoped
  // to their account, reused across every campaign they build. See
  // lib/firebase/library.ts.
  const [winnerEntries, setWinnerEntries] = useState<WinnerEntry[]>([]);
  // Plain text for the setup card; the tagged, capped version the AI reads
  // is built from the same entries (winnersForPrompt) when copy is written.
  const winningCopy = useMemo(() => winnerEntries.map((e) => e.text), [winnerEntries]);
  const [callThemes, setCallThemes] = useState<string[]>([]);
  // Real proof (testimonials, results) and buyer research from Buyer
  // insights. Read when the page opens and again just before writing, so
  // anything added or edited on the Buyer insights page is used.
  const [insightProof, setInsightProof] = useState<string[]>([]);
  const [insightResearch, setInsightResearch] = useState<string[]>([]);
  const [proofItems, setProofItems] = useState<ProofItem[]>([]);
  const [proofResults, setProofResults] = useState<string[]>([]);

  useEffect(() => {
    if (!user) {
      setWinnerEntries([]);
      setCallThemes([]);
      setInsightProof([]);
      setInsightResearch([]);
      setProofItems([]);
      setProofResults([]);
      return;
    }
    listWinningCopyEntries(user.uid).then(setWinnerEntries).catch(() => {});
    listCallThemes(user.uid).then(setCallThemes);
    listInsights(user.uid)
      .then((all) => {
        const lines = insightLines(user.uid, all);
        setInsightProof(lines.proof);
        setInsightResearch(lines.research);
        const p = readProofItems(user.uid, all);
        setProofItems(p.items);
        setProofResults(p.results);
      })
      .catch(() => {});
  }, [user]);

  async function handleAddWinningCopy(text: string) {
    if (!user) throw new Error("Sign in first to save winning copy.");
    await addWinningCopy(user.uid, text);
    setWinnerEntries(await listWinningCopyEntries(user.uid));
  }

  // "Mark as winner" in the step editor. Clicking a saved winner again
  // takes it back out of Best performers.
  async function handleToggleWinner(field: { key: string; label: string }, text: string) {
    if (!user) throw new Error("Sign in first to save winners.");
    const existing = findWinner(winnerEntries, text);
    if (existing) {
      await deleteWinningCopy(existing.id);
    } else {
      await markAsWinner(user.uid, text, {
        channel: selected?.channel,
        fieldLabel: field.label,
        campaignType: activeTemplate.name,
      });
    }
    setWinnerEntries(await listWinningCopyEntries(user.uid));
  }

  async function handleAddSalesCall(transcript: string) {
    if (!user) throw new Error("Sign in first to save a sales call.");
    const res = await authFetch("/api/analyze-call", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcript }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Couldn't analyze that call.");
    await addSalesCall(user.uid, transcript, data.themes);
    setCallThemes(await listCallThemes(user.uid));
  }

  const steps: UIStep[] = scheduledSteps.map((s) => ({
    ...s,
    copy: copyByStep[s.templateStepId],
  }));
  const selected = steps.find((s) => s.templateStepId === selectedId);
  const selectedIndex = steps.findIndex((s) => s.templateStepId === selectedId);

  const signOff = resolveSignOff(offer.fromName, defaultSignOff, user?.displayName);

  function isOn(s: { templateStepId: string; channel: string }) {
    return !skippedSteps.has(s.templateStepId) && !skippedChannels.has(s.channel);
  }

  function persistSkips(steps: Set<string>, channels: Set<string>) {
    if (campaignId) saveCampaignSkips(campaignId, Array.from(steps), Array.from(channels)).catch(() => {});
  }

  function toggleStep(id: string) {
    const next = new Set(skippedSteps);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSkippedSteps(next);
    persistSkips(next, skippedChannels);
  }

  function toggleChannel(ch: string) {
    const next = new Set(skippedChannels);
    if (next.has(ch)) next.delete(ch);
    else next.add(ch);
    setSkippedChannels(next);
    persistSkips(skippedSteps, next);
  }

  // "+ Add a post": a blank post for one channel, on top of whatever the
  // template already plans, saved to this campaign only (see
  // lib/engine/customStep.ts and lib/firebase/campaigns.ts). Scheduled a
  // day out by default — nothing in the builder lets the send time be
  // edited yet, same as every other step.
  // Custom posts carry phaseName "Your own posts" (see
  // lib/engine/customStep.ts), which matches no phase in the template —
  // SequenceView would otherwise fold them quietly into the template's
  // last chapter. Giving them a real, matching phase of their own puts
  // them in a clearly labeled chapter instead.
  const hasCustomStep = scheduledSteps.some((s) => s.phaseName === "Your own posts");
  const sequencePhases = hasCustomStep
    ? [
        ...activeTemplate.phases,
        { id: "custom", name: "Your own posts", objective: "Posts you added yourself, outside the campaign's built-in plan." },
      ]
    : activeTemplate.phases;

  function addCustomStep(channel: Channel) {
    const step = makeCustomStep(channel, new Date(Date.now() + 24 * 60 * 60 * 1000));
    setAddedSteps((prev) => [...prev, step]);
    setSelectedId(step.templateStepId);
    setStepModalOpen(true);
    if (campaignId) {
      saveCustomStepDoc(campaignId, {
        templateStepId: step.templateStepId,
        channel: step.channel,
        title: step.title,
        purpose: step.purpose,
        angle: step.angle,
        goals: step.goals,
        persuasionElements: step.persuasionElements,
        phaseName: step.phaseName,
        phaseObjective: step.phaseObjective,
        fields: step.fields,
        scheduledAt: step.scheduledAt.toISOString(),
        copy: null,
      }).catch(() => {});
    }
    // No campaign saved yet: it rides along in addedSteps and gets
    // written for the first time in generateCampaign()'s initial
    // createCampaign() call, same as every template step.
  }

  function updateCustomStepTitle(templateStepId: string, title: string) {
    setCustomTitles((prev) => ({ ...prev, [templateStepId]: title }));
    if (campaignId) saveCustomStepTitle(campaignId, templateStepId, title).catch(() => {});
  }

  function removeCustomStep(templateStepId: string) {
    setAddedSteps((prev) => prev.filter((s) => s.templateStepId !== templateStepId));
    setCopyByStep((prev) => {
      const next = { ...prev };
      delete next[templateStepId];
      return next;
    });
    setStepModalOpen(false);
    if (campaignId) deleteCampaignStep(campaignId, templateStepId).catch(() => {});
  }

  /** Writes every on, unwritten step — or, with onlyStepId (from the
   * step editor's "Write this one"), just that single step. Everything
   * else (plan/usage limits, the brief, saving) is identical either way;
   * a single-step call just has a todo list of one. */
  async function generateCampaign(onlyStepId?: string) {
    if (!user) {
      setError("Sign in first. Campaigns are saved to your account.");
      return;
    }
    if (!campaignId && !dateChosen) {
      setError("Pick the day this goes live first. Every post is timed around it.");
      return;
    }
    setGenerating(true);
    setSetupTicks(0);
    setLandedThisRun(false);
    setError(null);
    try {
      // No plan: write just the first FREE_STEPS steps (by send time) so
      // they see their own launch. The server enforces this and says no
      // once the free steps are used (see lib/access.ts).
      // Only messages that are switched on and not written yet, so
      // writing again never overwrites copy you've already edited.
      const sub = await getSubscription(user.uid);
      const paid = isActive(sub);
      const todo = [...scheduledSteps]
        .filter((s) => isOn(s) && !copyByStep[s.templateStepId] && (!onlyStepId || s.templateStepId === onlyStepId))
        .sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime());
      const stepsToWrite = paid ? todo : todo.slice(0, Math.max(0, FREE_STEPS - Object.keys(copyByStep).length));
      if (stepsToWrite.length === 0) {
        if (!paid && todo.length > 0) setPlanOpen(true);
        setGenerating(false);
        return;
      }

      // Same daily cap the agent's build path already enforces (see
      // lib/firebase/usage.ts) — this was the one way to burn through
      // the OpenAI budget with no limit at all, since it's a manual
      // click a user can hit repeatedly.
      const allowed = await checkAndIncrementUsage(user.uid, stepsToWrite.length);
      if (!allowed) {
        setError(
          "You've hit today's generation limit for your account. Try again tomorrow, or generate fewer steps at a time."
        );
        setGenerating(false);
        return;
      }

      const eventAt = keyDatesFor(activeTemplate, eventDate);
      // Fresh read of Buyer insights, so edits made there a minute ago count.
      let proofLines = insightProof;
      let researchLines = insightResearch;
      try {
        const all = await listInsights(user.uid);
        const lines = insightLines(user.uid, all);
        proofLines = lines.proof;
        researchLines = lines.research;
        setInsightProof(proofLines);
        setInsightResearch(researchLines);
        const p = readProofItems(user.uid, all);
        setProofItems(p.items);
        setProofResults(p.results);
      } catch {
        /* keep what was loaded */
      }
      const writeWinning = [...winnersForPrompt(winnerEntries), ...proofLines];
      const writeThemes = [...callThemes, ...researchLines];
      const briefKey = JSON.stringify([
        offer.name, offer.price, offer.audience, offer.whatTheyGet, offer.tone,
        writeWinning, writeThemes, salesPage.length, activeTemplate.id,
        // A sharpened offer changes what the brief should say, so a change
        // to its confirmed promises rebuilds the brief too.
        keptPromiseLines(offer.sharpened),
      ]);
      const res = await authFetch("/api/generate-step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "generate",
          uid: user.uid,
          offer: { ...offer, fromName: signOff },
          steps: stepsToWrite.map((s) => ({
            templateStepId: s.templateStepId,
            step: {
              channel: s.channel,
              title: s.title,
              purpose: s.purpose,
              angle: s.angle,
              goals: s.goals,
              persuasionElements: s.persuasionElements,
              phaseName: s.phaseName,
              phaseObjective: s.phaseObjective,
              scheduledAt: formatForPrompt(s.scheduledAt),
              eventAt,
              fields: s.fields,
            },
          })),
          source: { winningCopy: writeWinning, callThemes: writeThemes, salesPage: salesPage || undefined },
          templateId: activeTemplate.id,
          brief: brief?.key === briefKey ? brief.brief : undefined,
          stream: true,
          // No campaign saved yet under this id: this write is what
          // creates one (see the createCampaign() call below), so it's
          // what a plan's per-period campaign limit gates.
          isNewCampaign: !campaignId,
        }),
      });
      // Plan and limit problems come back as ordinary JSON; a good run
      // comes back as one line per written post.
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 402) {
          setPlanOpen(true);
          throw new Error(data.error ?? "Pick a plan to write the rest of your campaign.");
        }
        throw new Error(data.error ?? "Generation failed.");
      }

      // Each post lands on screen as it is written, so the percent in the
      // banner is real and climbs while you watch.
      const next: Record<string, Record<string, string>> = { ...copyByStep };
      const data = await readStepStream(res, (templateStepId, copy, check) => {
        setLandedThisRun(true);
        next[templateStepId] = copy;
        setCopyByStep((prev) => ({ ...prev, [templateStepId]: copy }));
        if (check) {
          const chief: CopyChief = { ...check, copyKey: copyKey(copy) };
          checksRef.current = { ...checksRef.current, [templateStepId]: chief };
          setCheckByStep((prev) => ({ ...prev, [templateStepId]: chief }));
        }
      });
      const newBrief = data.brief as CampaignBrief | undefined;
      if (newBrief) setBrief({ brief: newBrief, key: briefKey });

      // Save to Firestore: create the campaign the first time, or update
      // each step's copy if it already exists.
      if (!campaignId) {
        try {
          await saveNewCampaign(next, newBrief, briefKey);
        } catch (saveErr) {
          // The posts are written and on screen; only the save failed.
          // Keep them so "Save campaign" can retry without writing again.
          console.error("saving the new campaign failed", saveErr);
          setUnsaved({ next, newBrief, briefKey });
          throw new Error("Your posts are written but the campaign didn't save. Click Save campaign before you leave this page.");
        }
      } else {
        if (newBrief) saveCampaignBrief(campaignId, newBrief, briefKey).catch(() => {});
        await Promise.all(
          Object.entries(next).map(([templateStepId, copy]) =>
            saveStepCopy(campaignId, templateStepId, copy, checksRef.current[templateStepId])
          )
        );
      }

      // A full write that left nothing unwritten: celebrate. Not for a
      // single post rewritten on its own, and not when some failed (the
      // error bar says what to retry instead).
      const onNow = scheduledSteps.filter(isOn);
      track(onlyStepId ? "post_written" : "campaign_written", {
        template: activeTemplate.id,
        posts: Object.keys(next).length,
        failed: data.failed.length,
        new_campaign: !campaignId,
      });
      if (!onlyStepId && !data.failed.length && onNow.length > 0 && onNow.every((s) => next[s.templateStepId])) {
        setReadyPosts(onNow.length);
      }

      if (data.failed.length) {
        const failedList = (data.failed as { templateStepId: string; error: string }[])
          .map((f) => {
            const title = scheduledSteps.find((s) => s.templateStepId === f.templateStepId)?.title;
            return title ? `"${title}" (${f.error})` : f.error;
          })
          .join(", ");
        setError(`${data.failed.length} step(s) failed to generate: ${failedList}. Try again.`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setGenerating(false);
    }
  }

  // The first save of a brand-new campaign: the campaign doc plus every
  // step with whatever copy was just written. Split out so a failed save
  // can be retried from the error bar without writing the posts again.
  async function saveNewCampaign(
    next: Record<string, Record<string, string>>,
    newBrief: CampaignBrief | undefined,
    briefKey: string
  ) {
    if (!user) throw new Error("Sign in first.");
    const stepDocs: CampaignStepDoc[] = scheduledSteps.map((s) => ({
      templateStepId: s.templateStepId,
      channel: s.channel,
      title: s.title,
      purpose: s.purpose,
      angle: s.angle,
      goals: s.goals,
      persuasionElements: s.persuasionElements,
      phaseName: s.phaseName,
      phaseObjective: s.phaseObjective,
      fields: s.fields,
      scheduledAt: s.scheduledAt.toISOString(),
      copy: next[s.templateStepId] ?? null,
      ...(checksRef.current[s.templateStepId] ? { check: checksRef.current[s.templateStepId] } : {}),
    }));
    const newId = await createCampaign(
      user.uid,
      offer.name || "Untitled campaign",
      activeTemplate.id,
      offer,
      eventDate,
      stepDocs,
      offerId ?? undefined
    );
    setCampaignId(newId);
    if (newBrief) saveCampaignBrief(newId, newBrief, briefKey).catch(() => {});
    if (isFirst) saveFirstCampaignId(user.uid, newId).catch(() => {});
    if (skippedSteps.size || skippedChannels.size) {
      saveCampaignSkips(newId, Array.from(skippedSteps), Array.from(skippedChannels)).catch(() => {});
    }
    // Pin the template to the one this campaign was built from: once the
    // URL drops ?template= below, nothing else names it.
    setLoadedTemplateId(activeTemplate.id);
    justCreatedId.current = newId;
    // Bake the new campaign into the URL so browser back/forward and
    // refresh don't lose it — without this, forward-navigating here
    // reloads a blank /builder with nothing to load (the page only
    // knows to load an existing campaign from ?id= on mount).
    router.replace(`/builder?id=${newId}`);
    setUnsaved(null);
  }

  async function retrySave() {
    if (!unsaved || retryingSave) return;
    setRetryingSave(true);
    try {
      await saveNewCampaign(unsaved.next, unsaved.newBrief, unsaved.briefKey);
      setError(null);
    } catch (err) {
      setError(`Still couldn't save: ${err instanceof Error ? err.message : "unknown error"}. Your posts are still here. Try again.`);
    } finally {
      setRetryingSave(false);
    }
  }

  async function requestVariation(instruction: string) {
    if (!selected || variationPending) return;
    const stepId = selected.templateStepId;
    if (!user) {
      setVariationStatus({ stepId, instruction, state: "error", message: "Sign in first. Campaigns are saved to your account." });
      return;
    }
    const before = { ...(copyByStep[stepId] ?? selected.copy ?? {}) };
    setVariationPending(true);
    setVariationStatus({ stepId, instruction, state: "working" });
    try {
      const allowed = await checkAndIncrementUsage(user.uid, 1);
      if (!allowed) throw new Error("You've hit today's limit for changes. Try again tomorrow.");

      const res = await authFetch("/api/generate-step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "variation",
          uid: user.uid,
          offer: { ...offer, fromName: signOff },
          step: {
            channel: selected.channel,
            title: selected.title,
            purpose: selected.purpose,
            angle: selected.angle,
            goals: selected.goals,
            persuasionElements: selected.persuasionElements,
            phaseName: selected.phaseName,
            phaseObjective: selected.phaseObjective,
            scheduledAt: formatForPrompt(selected.scheduledAt),
            eventAt: keyDatesFor(activeTemplate, eventDate),
            fields: selected.fields,
          },
          currentCopy: selected.copy ?? {},
          instruction,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "That didn't work. Try again.");

      // `changed` is the AI's own one-line note on what it changed — it
      // used to be thrown away, so a change just appeared with no word
      // about what was different.
      const { changed, ...rest } = data.result as { changed?: string } & Record<string, string>;
      const updatedCopy = { ...before, ...rest };
      const changedKeys = Object.keys(rest).filter((k) => (before[k] ?? "") !== (rest[k] ?? ""));
      setCopyByStep((prev) => ({ ...prev, [stepId]: updatedCopy }));
      variationUndo.current = { stepId, copy: before };
      setVariationStatus({ stepId, instruction, state: "done", changed, changedKeys, nonce: Date.now() });
      track("eos_change", { channel: selected.channel, changed: changedKeys.length });

      if (campaignId) {
        await saveStepCopy(campaignId, stepId, updatedCopy);
      }
    } catch (err) {
      setVariationStatus({
        stepId,
        instruction,
        state: "error",
        message: err instanceof Error ? err.message : "Something went wrong.",
      });
    } finally {
      setVariationPending(false);
    }
  }

  // "Check again": the copy chief re-scores the open post after edits.
  async function recheckStep() {
    if (!selected || !user || recheckingId) return;
    const stepId = selected.templateStepId;
    const copy = copyByStep[stepId] ?? selected.copy;
    if (!copy) return;
    setRecheckingId(stepId);
    try {
      const allowed = await checkAndIncrementUsage(user.uid, 1);
      if (!allowed) throw new Error("You've hit today's limit for changes. Try again tomorrow.");
      const res = await authFetch("/api/generate-step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "check",
          offer: { ...offer, fromName: signOff },
          step: {
            channel: selected.channel,
            title: selected.title,
            purpose: selected.purpose,
            angle: selected.angle,
            goals: selected.goals,
            persuasionElements: selected.persuasionElements,
            phaseName: selected.phaseName,
            phaseObjective: selected.phaseObjective,
            scheduledAt: formatForPrompt(selected.scheduledAt),
            eventAt: keyDatesFor(activeTemplate, eventDate),
            fields: selected.fields,
          },
          copy,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 402) setPlanOpen(true);
        throw new Error(data.error ?? "That check didn't work. Try again.");
      }
      const prev = checksRef.current[stepId];
      const chief: CopyChief = {
        score: data.check.score,
        problems: data.check.problems ?? [],
        ...(Array.isArray(data.check.notes) ? { notes: data.check.notes } : {}),
        rewritten: false,
        copyKey: copyKey(copy),
        // The line notes still apply wherever their words are still there.
        ...(prev?.lines ? { lines: prev.lines } : {}),
      };
      checksRef.current = { ...checksRef.current, [stepId]: chief };
      setCheckByStep((all) => ({ ...all, [stepId]: chief }));
      if (campaignId) saveStepCheck(campaignId, stepId, chief).catch(() => {});
      track("check_again", { score: chief.score });
    } catch (err) {
      setError(err instanceof Error ? err.message : "That check didn't work. Try again.");
    } finally {
      setRecheckingId(null);
    }
  }

  // "Make it stronger": a real rewrite aiming for 9/10 with the copy
  // chief, not a one-line patch. Undo puts the old version back.
  async function improvePost() {
    if (!selected || variationPending) return;
    const stepId = selected.templateStepId;
    const instruction = "Make it stronger";
    if (!user) {
      setVariationStatus({ stepId, instruction, state: "error", message: "Sign in first. Campaigns are saved to your account." });
      return;
    }
    const before = { ...(copyByStep[stepId] ?? selected.copy ?? {}) };
    setVariationPending(true);
    setVariationStatus({ stepId, instruction, state: "working" });
    try {
      const allowed = await checkAndIncrementUsage(user.uid, 1);
      if (!allowed) throw new Error("You've hit today's limit for changes. Try again tomorrow.");
      const res = await authFetch("/api/generate-step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "improve",
          offer: { ...offer, fromName: signOff },
          step: {
            channel: selected.channel,
            title: selected.title,
            purpose: selected.purpose,
            angle: selected.angle,
            goals: selected.goals,
            persuasionElements: selected.persuasionElements,
            phaseName: selected.phaseName,
            phaseObjective: selected.phaseObjective,
            scheduledAt: formatForPrompt(selected.scheduledAt),
            eventAt: keyDatesFor(activeTemplate, eventDate),
            fields: selected.fields,
          },
          templateStepId: stepId,
          templateId: activeTemplate.id,
          copy: before,
          source: { winningCopy, callThemes },
          brief: brief?.brief,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 402) setPlanOpen(true);
        throw new Error(data.error ?? "That didn't work. Try again.");
      }
      const r = data.result as {
        copy: Record<string, string>;
        before: number;
        score: number;
        notes: { fix: string; quote?: string; why?: string }[];
        improved: boolean;
        lines: { line: string; move: string; why: string }[];
        tries?: (number | null)[];
      };
      const prev = checksRef.current[stepId];
      const chief: CopyChief = {
        score: r.score,
        problems: r.notes.map((n) => n.fix),
        notes: r.notes,
        rewritten: r.improved,
        copyKey: copyKey(r.copy),
        ...(r.lines.length ? { lines: r.lines } : prev?.lines ? { lines: prev.lines } : {}),
      };
      checksRef.current = { ...checksRef.current, [stepId]: chief };
      setCheckByStep((all) => ({ ...all, [stepId]: chief }));
      track("make_it_stronger", { before: r.before, after: r.score, improved: r.improved });
      if (!r.improved) {
        if (campaignId) saveStepCheck(campaignId, stepId, chief).catch(() => {});
        const scored = (r.tries ?? []).filter((t): t is number => typeof t === "number");
        throw new Error(
          scored.length
            ? `I wrote ${r.tries!.length} new drafts (scored ${scored.join(", ")}), and none beat yours (${r.score}/10), so I kept it. This post may be missing a fact only you have: check the notes.`
            : "the new drafts didn't come through. Try again in a minute."
        );
      }
      const changedKeys = Object.keys(r.copy).filter((k) => k !== "source" && (before[k] ?? "") !== (r.copy[k] ?? ""));
      setCopyByStep((all) => ({ ...all, [stepId]: r.copy }));
      variationUndo.current = { stepId, copy: before };
      setVariationStatus({
        stepId,
        instruction,
        state: "done",
        changed: `the post. The copy chief score went from ${r.before} to ${r.score}`,
        changedKeys,
        nonce: Date.now(),
      });
      if (campaignId) await saveStepCopy(campaignId, stepId, r.copy, chief);
    } catch (err) {
      setVariationStatus({ stepId, instruction, state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    } finally {
      setVariationPending(false);
    }
  }

  // "Mark as sent" in the post editor.
  function toggleSent(stepId: string) {
    const next = !sentByStep[stepId];
    setSentByStep((all) => ({ ...all, [stepId]: next }));
    if (next) track("post_marked_sent");
    if (campaignId) saveStepSent(campaignId, stepId, next).catch(() => setError("Couldn't save that. Try again."));
  }

  // A send time changed by hand in the post editor.
  function changeStepTime(stepId: string, when: Date) {
    if (Number.isNaN(when.getTime())) return;
    setTimeOverrides((all) => ({ ...all, [stepId]: when }));
    track("send_time_changed");
    if (campaignId) saveStepTime(campaignId, stepId, when).catch(() => setError("Couldn't save the new time. Try again."));
  }

  // Puts the post back the way it was before the last "Ask Campeos" change.
  function undoVariation() {
    const prev = variationUndo.current;
    if (!prev) return;
    setCopyByStep((all) => ({ ...all, [prev.stepId]: prev.copy }));
    if (campaignId) saveStepCopy(campaignId, prev.stepId, prev.copy).catch(() => {});
    variationUndo.current = null;
    setVariationStatus(null);
  }

  // Onboarding promised "your emails, texts and posts write themselves
  // while you watch", so the first campaign starts writing on arrival.
  useEffect(() => {
    if (!isFirst || autoStarted.current || !offerPicked || !user || campaignId || generating) return;
    if (!offer.name || subLoading) return;
    autoStarted.current = true;
    generateCampaign();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFirst, offerPicked, user, campaignId, offer.name, subLoading]);

  // A new version / rewrite from the Offer Sharpener: write once it has
  // loaded, then drop ?write=1 so a refresh doesn't start again.
  useEffect(() => {
    if (!writeOnOpen || autoStarted.current || !user || !campaignId || loadingCampaign || !loadedSteps || generating || subLoading) return;
    autoStarted.current = true;
    router.replace(`/builder?id=${campaignId}`);
    generateCampaign();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [writeOnOpen, user, campaignId, loadingCampaign, loadedSteps, subLoading]);

  // Free accounts: everything past the free first steps is locked.
  const lockedIds = useMemo(() => {
    if (subLoading || active) return undefined;
    const written = new Set(Object.keys(copyByStep));
    const unwritten = [...scheduledSteps]
      .filter((s) => !written.has(s.templateStepId) && isOn(s))
      .sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime());
    // Whatever's left of the free steps isn't locked yet.
    const freeLeft = Math.max(0, FREE_STEPS - written.size);
    return new Set(unwritten.slice(freeLeft).map((s) => s.templateStepId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subLoading, active, copyByStep, scheduledSteps, skippedSteps, skippedChannels]);

  const onSteps = scheduledSteps.filter((s) => isOn(s));
  const writtenCount = onSteps.filter((s) => copyByStep[s.templateStepId]).length;
  const readyCount = onSteps.filter((s) => copyByStep[s.templateStepId] && !needsInput(copyByStep[s.templateStepId])).length;
  const unwrittenCount = onSteps.filter((s) => !copyByStep[s.templateStepId]).length;
  // "24 of 24 written" reads as "done" even when several of those 24
  // still need the user's own input before they're postable — once
  // every on-step has copy, say so plainly instead.
  const progressLabel =
    writtenCount >= onSteps.length && writtenCount > readyCount
      ? `${readyCount} ready, ${writtenCount - readyCount} need${writtenCount - readyCount === 1 ? "s" : ""} your input`
      : `${writtenCount} of ${onSteps.length} written`;
  const writableCount = unwrittenCount - (lockedIds ? Array.from(lockedIds).filter((id) => onSteps.some((s) => s.templateStepId === id)).length : 0);
  const channelsInUse = (Object.keys(CHANNEL_LABELS) as Channel[]).filter((c) =>
    scheduledSteps.some((s) => s.channel === c)
  );

  async function copyCampaign() {
    const text = scheduledSteps
      .filter((s) => copyByStep[s.templateStepId] && isOn(s))
      .map((s) => {
        const when = s.scheduledAt.toLocaleString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        });
        const fields = s.fields
          .map((f) => {
            const v = copyByStep[s.templateStepId]?.[f.key];
            return v ? `${f.label}:\n${v}` : null;
          })
          .filter(Boolean)
          .join("\n\n");
        return `${s.title.toUpperCase()} (${CHANNEL_LABELS[s.channel as Channel] ?? s.channel}, ${when})\n\n${fields}`;
      })
      .join("\n\n---\n\n");
    if (!text) {
      setError("Nothing to copy yet. Write the campaign first.");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Your browser blocked copying. Open a step to copy it by hand.");
    }
  }

  const writeTarget = writingTarget(onSteps.length, lockedIds?.size ?? 0);
  const realWritePct = writingPercent(writtenCount, writeTarget);
  // What the banner and button show: never sits at 0% during the research
  // and planning before the first post lands.
  const writePct = generating ? shownPercent(realWritePct, setupPercent(setupTicks)) : realWritePct;
  const writingLine = useWritingLine(generating, onSteps.map((x) => x.channel), realWritePct, writtenCount > 0);

  if (!ready) {
    return <LoadingScreen />;
  }

  if (loadingCampaign || (profileLoading && !offerPicked)) {
    return <LoadingScreen steps={["Opening your campaign"]} />;
  }

  if (!offerPicked) {
    if (!user) {
      return (
        <div className="h-screen flex items-center justify-center bg-paper text-muted text-sm">
          Sign in first. Campaigns are saved to your account.
        </div>
      );
    }
    return (
      <CampaignWizard
        uid={user.uid}
        templateName={activeTemplate.name}
        collectsDeal={collectsDeal}
        defaults={{
          currency: profileCurrency || undefined,
          fromName: defaultSignOff || undefined,
          goLive: dateChosen ? toDateInput(eventDate) : undefined,
          recommendedGoLive: recommendedSaleDate ? toDateInput(recommendedSaleDate) : undefined,
          recommendedName: recommendedSaleDate ? saleName(activeTemplate.id) ?? undefined : undefined,
        }}
        backHref="/campaigns"
        preselectOfferId={preselectOfferId ?? undefined}
        onDone={(picked, goLive, pickedOfferId) => {
          track("campaign_setup_done", { template: activeTemplate.id });
          setOffer(picked);
          setOfferId(pickedOfferId ?? null);
          setEventDate(goLive);
          setDateChosen(true);
          setOfferPicked(true);
        }}
      />
    );
  }

  const channelKeys = Array.from(new Set(scheduledSteps.map((s) => s.channel)));

  // Setup edits (offer details, sign-off name) are kept on the campaign
  // itself once it exists, so they're still there next time.
  function closeSetup() {
    setSetupOpen(false);
    if (campaignId) saveCampaignOffer(campaignId, offer).catch(() => {});
  }

  // The sidebar's offer switcher, used from inside the builder. It keeps
  // the campaign TYPE you're on and swaps the offer: nothing saved yet
  // for this draft means just swap it in place. Otherwise, open the
  // newest campaign of this same template already built for the picked
  // offer, or, if there isn't one, a fresh copy of this one's schedule
  // and channels with the new offer and no copy, landing on "Write N
  // posts" ready to click — never auto-written, never overwriting what's
  // here. It never jumps to a different campaign type: that's what the
  // header's "This offer's campaigns" menu is for. (Jumping to the
  // offer's newest campaign of ANY type sent a 48 Hour Flash Sale to a
  // Black Friday draft.)
  async function pickOfferInBuilder(picked: Offer) {
    if (!user || switchingOffer) return;
    if (picked.id === offerId) return;
    if (!campaignId) {
      setOffer(picked);
      setOfferId(picked.id);
      return;
    }
    setSwitchingOffer(true);
    setError(null);
    try {
      const all = await listCampaigns(user.uid);
      const match = campaignForOfferSwitch(all, {
        offer: { id: picked.id, name: picked.name },
        templateId: activeTemplate.id,
        excludeId: campaignId,
      });
      const targetId = match ? match.id : await duplicateCampaignWithOffer(campaignId, picked, picked.id);
      router.push(`/builder?id=${targetId}`);
    } catch {
      setSwitchingOffer(false);
      setError("Couldn't switch offers. Try again.");
    }
  }

  // Clicking a message opens the full-screen editor: read it, edit it
  // by hand, or ask for a change, one message at a time.
  function select(id: string) {
    setSelectedId(id);
    setStepModalOpen(true);
  }

  // Prev/Next inside the open editor (buttons, arrow keys, or a swipe —
  // see StepEditor) — same flush-before-you-leave the current post does
  // on close, then just swaps which step is open instead of closing the
  // panel. `steps` always reflects skip/rename/custom-step state in the
  // same order the timeline shows, so index math here lines up with what
  // the person actually sees and can never land on the wrong post.
  function goToStep(delta: 1 | -1) {
    if (selected) flushFieldSave(selected.templateStepId);
    const nextIndex = selectedIndex + delta;
    if (nextIndex < 0 || nextIndex >= steps.length) return;
    setSelectedId(steps[nextIndex].templateStepId);
  }

  return (
    <div className="h-[100dvh] overflow-hidden flex flex-col bg-paper text-slate font-body">
      {!subLoading && !active && <SubscribeBanner />}
      <div className="flex-grow min-h-0 flex">
        <Sidebar
          active={null}
          inBuilder
          currentOfferName={offer.name}
          onPickOffer={pickOfferInBuilder}
        />

        <div className="flex-grow min-w-0 flex flex-col min-h-0">
          {/* Header: what this campaign is, in one line, plus progress */}
          <header className="shrink-0 flex flex-wrap items-center gap-x-4 gap-y-3 px-4 sm:px-7 py-4 border-b border-[#F0F0F0]">
            <Link
              href="/dashboard"
              aria-label="Back to home"
              className="shrink-0 w-10 h-10 rounded-xl border border-[#ECEAF0] flex items-center justify-center hover:bg-[#FAFAFA]"
            >
              <BackIcon />
            </Link>
            <div className="flex-[1_1_320px] min-w-0">
              {offer.name && <div className="text-[11px] font-bold uppercase tracking-wider text-muted">Campaign for</div>}
              <div className="flex items-center gap-2.5">
                <h1 className="font-serif text-[26px] sm:text-[30px] font-medium tracking-tight leading-tight truncate">
                  {offer.name || "Untitled campaign"}
                </h1>
                <span
                  className={`shrink-0 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    !campaignId ? "bg-[#F2F1F5] text-muted" : writtenCount > 0 ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#F2F1F5] text-muted"
                  }`}
                >
                  {!campaignId ? "Draft" : writtenCount > 0 ? "Saved" : "Draft"}
                </span>
              </div>
              {offerId && campaignId && (
                <div className="mt-1">
                  <CampaignSelector
                    campaigns={offerCampaigns}
                    currentId={campaignId}
                    newHref={`/campaigns?offerId=${offerId}&offerName=${encodeURIComponent(offer.name || "")}`}
                    onPick={(id) => router.push(`/builder?id=${id}`)}
                  />
                </div>
              )}
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted mt-1">
                <span>{activeTemplate.name}</span>
                <span>·</span>
                {campaignId ? (
                  <span>
                    Goes live{" "}
                    <b className="text-slate font-semibold">
                      {eventDate.toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
                    </b>
                  </span>
                ) : (
                  <label className="inline-flex items-center gap-1.5">
                    Goes live
                    <input
                      type="date"
                      name="goLiveDate"
                      value={dateChosen ? toDateInput(eventDate) : ""}
                      min={toDateInput(new Date())}
                      onChange={(e) => {
                        const [y, m, d] = e.target.value.split("-").map(Number);
                        if (!y || !m || !d) return;
                        const next = new Date(eventDate);
                        next.setFullYear(y, m - 1, d);
                        setEventDate(next);
                        setDateChosen(true);
                      }}
                      className={`h-7 px-1.5 rounded-lg border bg-paper text-slate text-[13px] ${
                        dateChosen ? "border-[#E3E1E8]" : "border-[#F59E0B] ring-2 ring-[#FEF3C7]"
                      }`}
                    />
                    {!dateChosen && <span className="font-semibold text-[#9A3412]">Pick a date</span>}
                  </label>
                )}
                {offer.price && (
                  <>
                    <span>·</span>
                    <span>{offer.price}</span>
                  </>
                )}
                <span>·</span>
                <span>
                  {offer.readingLevel ?? "5th grade"}, {offer.tone || "Friendly"}
                </span>
                <span>·</span>
                <button onClick={() => setSetupOpen(true)} className="font-semibold text-[#5B21B6] hover:underline">
                  Edit setup
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {onSteps.length > 0 && (
                <div className="text-right">
                  <div className="text-[13px] font-semibold">
                    {progressLabel}
                  </div>
                  <div className="w-[140px] h-[5px] rounded-full bg-[#F0EEF4] mt-1.5 overflow-hidden">
                    <div className="h-full rounded-full bg-slate transition-[width] duration-500" style={{ width: `${onSteps.length ? Math.round((writtenCount / onSteps.length) * 100) : 0}%` }} />
                  </div>
                </div>
              )}
              {unwrittenCount > 0 && writableCount > 0 && (
                <button
                  onClick={() => generateCampaign()}
                  disabled={generating}
                  className={`h-11 px-4 rounded-xl text-white text-[15px] font-bold inline-flex items-center gap-2 tabular-nums ${generating ? "disabled:cursor-wait motion-safe:animate-sweep" : writtenCount === 0 ? "write-nudge" : "disabled:opacity-60"}`}
                  style={
                    generating
                      ? { background: "linear-gradient(110deg,#3B1FD1 20%,#B04BE8 40%,#E0109F 50%,#B04BE8 60%,#3B1FD1 80%)", backgroundSize: "200% 100%" }
                      : { background: "linear-gradient(90deg,#3B1FD1,#9B1FD6 55%,#E0109F)" }
                  }
                >
                  {generating ? `Writing ${writePct}%` : `Write ${writableCount} ${writableCount === 1 ? "post" : "posts"}`}
                </button>
              )}
              {unwrittenCount > 0 && writableCount === 0 && lockedIds && lockedIds.size > 0 && !(showFirstRun && !generating) && (
                <button
                  onClick={() => setPlanOpen(true)}
                  className="h-11 px-4 rounded-xl text-white text-[15px] font-bold"
                  style={{ background: "linear-gradient(90deg,#3B1FD1,#9B1FD6 55%,#E0109F)" }}
                >
                  Unlock {unwrittenCount} more
                </button>
              )}
              <button
                onClick={copyCampaign}
                disabled={writtenCount === 0}
                className="h-11 px-4 rounded-xl border border-[#E3E1E8] bg-paper text-slate text-[15px] font-semibold disabled:opacity-40 inline-flex items-center gap-2 hover:bg-[#FAFAFA]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                </svg>
                {copied ? "Copied" : "Copy all"}
              </button>
            </div>
          </header>

          {error && (
            <div className="shrink-0 px-4 sm:px-7 py-2.5 bg-[#FFF7ED] border-b border-[#FED7AA] text-sm text-[#7C2D12] flex items-center gap-3">
              <span className="flex-grow">{error}</span>
              {unsaved && (
                <button
                  onClick={retrySave}
                  disabled={retryingSave}
                  className="shrink-0 h-8 px-3.5 rounded-lg bg-slate text-white text-xs font-bold disabled:opacity-60"
                >
                  {retryingSave ? "Saving..." : "Save campaign"}
                </button>
              )}
              {!unsaved && (
                <button onClick={() => setError(null)} className="text-xs font-semibold">
                  Dismiss
                </button>
              )}
            </div>
          )}

          {generating && (
            <div role="status" aria-live="polite" className="shrink-0 relative overflow-hidden border-b border-[#E9DDFB] text-sm">
              {/* Soft moving light, so you can see it's working. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 motion-safe:animate-sweep"
                style={{
                  background: "linear-gradient(110deg,#F4EEFE 25%,#E6D6FC 40%,#FBE3F3 50%,#E6D6FC 60%,#F4EEFE 75%)",
                  backgroundSize: "200% 100%",
                }}
              />
              {/* The real progress: grows as each post appears. */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 transition-[width] duration-700 ease-out"
                style={{ width: `${writePct}%`, background: "linear-gradient(90deg,rgba(59,31,209,.16),rgba(224,16,159,.16))" }}
              />
              <div className="relative flex flex-wrap items-center gap-x-3 gap-y-1 px-4 sm:px-7 py-3">
                <span className="min-w-[48px] text-center px-2 py-0.5 rounded-full bg-white/80 text-[#5B21B6] text-[13px] font-bold tabular-nums">
                  {writePct}%
                </span>
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9B1FD6" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-6.2-8.6" />
                </svg>
                <span className="font-semibold">{writingLine}</span>
                <span className="text-muted">
                  {writtenCount > 0
                    ? `${writtenCount} of ${writeTarget} written so far.`
                    : "Researching your offer and audience first, then every post lands at once. This takes about a minute."}
                </span>
              </div>
            </div>
          )}

          {showFirstRun && !generating && writtenCount > 0 && (
            <div className="shrink-0 flex flex-wrap items-center gap-x-3 gap-y-1 px-4 sm:px-7 py-2.5 bg-agentWash border-b border-[#F0F0F0] text-sm">
              <span className="font-semibold">
                {progressLabel}.
              </span>
              <span className="text-muted">
                {lockedIds && lockedIds.size > 0 ? "Tap one to read or edit it." : "Tap any post to read or edit it."}
              </span>
              <span className="ml-auto flex items-center gap-2">
                {lockedIds && lockedIds.size > 0 && (
                  <button onClick={() => setPlanOpen(true)} className="h-9 px-4 rounded-lg bg-slate text-white text-sm font-bold">
                    Unlock my launch
                  </button>
                )}
                <button onClick={() => setShowFirstRun(false)} aria-label="Hide this bar" className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-muted hover:bg-[#F0EEF4]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </span>
            </div>
          )}

          {/* Channels: real logos, tap one to leave all its messages out */}
          <div className="shrink-0 flex flex-wrap items-center gap-2 px-4 sm:px-7 py-3 border-b border-[#F0F0F0] bg-[#FCFCFD]">
            <span className="text-[13px] text-muted mr-1">Going out on</span>
            {channelKeys.map((ch) => {
              const info = channelInfo(ch, userPlatforms);
              const off = skippedChannels.has(ch);
              const count = scheduledSteps.filter((s) => s.channel === ch).length;
              return (
                <button
                  key={ch}
                  onClick={() => toggleChannel(ch)}
                  aria-pressed={!off}
                  title={off ? `Put ${info.short} back` : `Leave ${info.short} out`}
                  className={`inline-flex items-center gap-2 h-[38px] pl-2 pr-3 rounded-full text-sm font-semibold bg-paper ${
                    off ? "border border-dashed border-[#D4D1DB] text-faint" : "border-[1.5px] border-slate text-slate"
                  }`}
                >
                  {info.platforms.length > 1 ? (
                    <LogoStack platforms={info.platforms.slice(0, 3)} size={14} />
                  ) : (
                    <PlatformLogo platform={info.platforms[0]} size={20} muted={off} />
                  )}
                  {info.short}
                  <span className="font-mono text-xs text-muted font-medium">{count}</span>
                </button>
              );
            })}
            <span className="flex-grow" />
            <span className="hidden sm:inline text-[13px] text-muted">Tap a channel to leave it out</span>
          </div>

          <div className="flex-grow min-h-0 overflow-y-auto">
            <section aria-label="Sequence" className="max-w-[880px] mx-auto px-4 sm:px-7 pt-6 pb-28">
              {activeTemplate.preflight && (
                <Preflight
                  templateId={activeTemplate.id}
                  title={activeTemplate.preflight.title}
                  intro={activeTemplate.preflight.intro}
                  items={activeTemplate.preflight.items}
                />
              )}
              <SequenceView
                steps={steps}
                phases={sequencePhases}
                eventDate={eventDate}
                liveLabel={activeTemplate.liveLabel}
                selectedId={stepModalOpen ? selectedId : ""}
                onSelect={(id) => (lockedIds?.has(id) && !copyByStep[id] ? setPlanOpen(true) : select(id))}
                isOn={isOn}
                onToggleStep={toggleStep}
                lockedIds={lockedIds}
                generating={generating}
                userPlatforms={userPlatforms}
                imageCounts={Object.fromEntries(Object.entries(imagesByStep).map(([id, m]) => [id, Object.keys(m).length]))}
                onAddStep={addCustomStep}
              />
            </section>
          </div>

          <StepEditor
            step={selected}
            stepNumber={selectedIndex + 1}
            totalSteps={steps.length}
            onRequestVariation={requestVariation}
            variationPending={variationPending}
            variationStatus={variationStatus}
            onUndoVariation={undoVariation}
            onDismissVariation={() => setVariationStatus(null)}
            onWriteThisOne={selected ? () => generateCampaign(selected.templateStepId) : undefined}
            writingThisOne={generating}
            isOpen={stepModalOpen}
            onClose={() => {
              if (selected) flushFieldSave(selected.templateStepId);
              setStepModalOpen(false);
            }}
            onPrev={selectedIndex > 0 ? () => goToStep(-1) : undefined}
            onNext={selectedIndex >= 0 && selectedIndex < steps.length - 1 ? () => goToStep(1) : undefined}
            onFieldChange={(fieldKey, value) => {
              if (!selected) return;
              handleFieldEdit(selected.templateStepId, fieldKey, value);
            }}
            proof={proofItems}
            proofResults={proofResults}
            isWinner={(text) => !!findWinner(winnerEntries, text)}
            onToggleWinner={user ? handleToggleWinner : undefined}
            hasWinners={winnerEntries.length > 0}
            saveStatus={fieldSaveStatus}
            draft={!campaignId}
            campaignId={campaignId}
            userPlatforms={userPlatforms}
            images={selected ? imagesByStep[selected.templateStepId] : undefined}
            onImageChange={(slot, img) => {
              if (!selected) return;
              const id = selected.templateStepId;
              setImagesByStep((prev) => {
                const cur = { ...(prev[id] ?? {}) };
                if (img) cur[slot] = img;
                else delete cur[slot];
                return { ...prev, [id]: cur };
              });
            }}
            onTitleChange={(title) => {
              if (selected) updateCustomStepTitle(selected.templateStepId, title);
            }}
            onRemove={() => {
              if (selected) removeCustomStep(selected.templateStepId);
            }}
            allSteps={steps}
            eventDate={eventDate}
            isOn={isOn}
            lockedIds={lockedIds}
            fromName={signOff}
            checks={checkByStep}
            onRecheck={user ? recheckStep : undefined}
            onImprove={improvePost}
            rechecking={!!selected && recheckingId === selected.templateStepId}
            sent={sentByStep}
            onToggleSent={(id) => toggleSent(id)}
            onChangeTime={(when) => {
              if (selected) changeStepTime(selected.templateStepId, when);
            }}
            offerWords={[offer.name, offer.audience, offer.whatTheyGet].filter(Boolean).join(" ")}
            onSelectStep={(id) => {
              if (id === selectedId) return;
              if (lockedIds?.has(id) && !copyByStep[id]) {
                setPlanOpen(true);
                return;
              }
              if (selected) flushFieldSave(selected.templateStepId);
              setSelectedId(id);
            }}
          />
        </div>

        {/* Edit setup: a centred pop-up, opened from the header */}
        {setupOpen && (
          <div
            className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-[rgba(23,19,31,0.45)] animate-step-in"
            onClick={closeSetup}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Campaign setup"
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[560px] max-h-[calc(100dvh-24px)] sm:max-h-[86vh] flex flex-col bg-paper rounded-[28px] shadow-[0_40px_80px_-30px_rgba(23,19,31,.5)] overflow-hidden"
            >
              <div className="shrink-0 flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-7 pb-4 border-b border-[#F0F0F0]">
                <div>
                  <h2 className="font-serif text-[30px] leading-tight font-medium tracking-tight">Campaign setup</h2>
                  <p className="text-[15px] text-muted mt-1">Every post is written from these details.</p>
                </div>
                <button
                  onClick={closeSetup}
                  aria-label="Close setup"
                  className="shrink-0 w-10 h-10 rounded-full border border-[#ECEAF0] flex items-center justify-center hover:bg-[#FAFAFA]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className="flex-grow min-h-0 overflow-y-auto px-2 sm:px-4 [&>aside]:!w-full [&>aside]:!overflow-visible [&>aside]:!pb-6 [&_aside>h2]:hidden">
                <SetupPanel
                  offer={offer}
                  onOfferChange={setOffer}
                  winningCopy={winningCopy}
                  callThemes={callThemes}
                  onAddWinningCopy={handleAddWinningCopy}
                  onAddSalesCall={handleAddSalesCall}
                  onGenerate={() => {
                    setSetupOpen(false);
                    generateCampaign();
                  }}
                  generating={generating}
                  signOffPlaceholder={resolveSignOff(undefined, defaultSignOff, user?.displayName)}
                />
              </div>
              <div className="shrink-0 flex justify-end gap-2 px-6 sm:px-8 py-4 border-t border-[#F0F0F0] bg-[#FCFCFD]">
                <button onClick={closeSetup} className="h-11 px-5 rounded-xl bg-slate text-white text-[15px] font-semibold">
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

        <PlanModal open={planOpen} onClose={() => setPlanOpen(false)} />
        {readyPosts !== null && (
          <CampaignReady
            postCount={readyPosts}
            offerName={offer.name}
            campaignType={activeTemplate.name}
            onClose={() => setReadyPosts(null)}
          />
        )}

        <AgentLauncher
          campaign={
            campaignId
              ? {
                  campaignId,
                  offer: { ...offer, fromName: signOff },
                  steps: steps.map(
                    (st): AgentPanelCampaignStep => ({
                      templateStepId: st.templateStepId,
                      channel: st.channel,
                      title: st.title,
                      purpose: st.purpose,
                      angle: st.angle,
                      goals: st.goals,
                      persuasionElements: st.persuasionElements,
                      phaseName: st.phaseName,
                      phaseObjective: st.phaseObjective,
                      scheduledAt: formatForPrompt(st.scheduledAt),
                      eventAt: keyDatesFor(activeTemplate, eventDate),
                      fields: st.fields,
                      copy: st.copy ?? null,
                    })
                  ),
                  onStepUpdated: (templateStepId, copy) =>
                    setCopyByStep((prev) => ({ ...prev, [templateStepId]: copy })),
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}
