"use client";

import { buildTimeline } from "@/lib/engine/buildTimeline";
import { webinarTemplate } from "@/lib/templates/webinar";
import { OfferContext, StepContext, formatForPrompt } from "@/lib/ai/prompts";
import { createCampaign, CampaignStepDoc, saveCampaignBrief, saveStepCopy } from "@/lib/firebase/campaigns";
import { checkAndIncrementUsage } from "@/lib/firebase/usage";
import { saveBusinessProfile } from "@/lib/firebase/businessProfile";
import { listWinningCopy, listCallThemes } from "@/lib/firebase/library";
import { getSubscription, isActive } from "@/lib/firebase/subscription";
import { CreateCampaignArgs } from "@/lib/ai/agent";
import { authFetch } from "@/lib/firebase/authFetch";

export class UsageLimitError extends Error {}
export class SubscriptionRequiredError extends Error {}
export class CampaignLimitError extends Error {}

/**
 * Runs the agent's create_campaign tool call for real: builds the
 * timeline, writes the copy (same /api/generate-step call the builder's
 * "Generate campaign copy" button makes), and saves it to Firestore.
 * This is client-side, not inside the API route, because Firestore
 * writes here go through the signed-in user's own client SDK session —
 * same as every other write in the app (see lib/firebase/campaigns.ts).
 */
export async function executeCreateCampaign(
  uid: string,
  args: CreateCampaignArgs,
  // The signed-in user's display name, for real email sign-offs instead of
  // a [YOUR NAME] placeholder — see OfferContext.fromName in
  // lib/ai/prompts.ts. Passed in by the caller (AgentPanel.tsx) rather than
  // looked up here, since this file has no access to Firebase Auth state.
  fromName?: string
): Promise<{ campaignId: string; stepCount: number; writtenCount: number; failedCount: number }> {
  const eventDate = new Date(`${args.webinarDate}T19:00:00`);
  if (Number.isNaN(eventDate.getTime())) {
    throw new Error(`Couldn't understand the webinar date "${args.webinarDate}".`);
  }

  // The dashboard and builder are visible without a subscription (soft
  // gate) — this is the actual enforcement point, the moment copy would
  // get written. Mirrors the same check in app/builder/page.tsx's
  // generateCampaign(), which is the other path to this same write.
  const sub = await getSubscription(uid);
  if (!isActive(sub)) {
    throw new SubscriptionRequiredError(
      "Pick a plan and I can write your whole campaign. Tap See plans at the top of the page."
    );
  }

  const scheduledSteps = buildTimeline(webinarTemplate, { event: eventDate });

  // The schedule (dates, titles, channels) always saves in full — it's
  // free, deterministic date math. "stepScope" only controls how many
  // steps actually get COPY written and billed against the usage cap.
  // "first" picks the single earliest-dated step, since that's what
  // "just do the first one" means on a freshly built timeline.
  const stepsToWrite =
    args.stepScope === "first"
      ? [[...scheduledSteps].sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime())[0]]
      : scheduledSteps;

  const allowed = await checkAndIncrementUsage(uid, stepsToWrite.length);
  if (!allowed) {
    throw new UsageLimitError(
      "You've hit today's generation limit for your account. Try again tomorrow, or generate fewer steps at a time."
    );
  }

  const offer: OfferContext = {
    name: args.offerName,
    price: args.price,
    audience: args.audience,
    whatTheyGet: args.whatTheyGet,
    tone: args.tone,
    fromName,
  };

  const eventAt = formatForPrompt(eventDate);

  // Same source material the builder's own "Generate campaign copy"
  // button uses (lib/firebase/library.ts) — the agent's path was
  // skipping this and always sending empty arrays, which meant copy it
  // built never used anything the user had already saved.
  const [winningCopy, callThemes] = await Promise.all([
    listWinningCopy(uid),
    listCallThemes(uid),
  ]);

  const res = await authFetch("/api/generate-step", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      mode: "generate",
      offer,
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
      source: { winningCopy, callThemes },
      templateId: webinarTemplate.id,
      // This action only ever makes a brand-new campaign (see
      // createCampaign() below) — never adds to one that already
      // exists — so it always gates against the plan's campaign limit.
      isNewCampaign: true,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    if (data.code === "campaign_limit_reached") throw new CampaignLimitError(data.error);
    throw new Error(data.error ?? "Generation failed.");
  }

  const copyByStep: Record<string, Record<string, string>> = {};
  for (const r of data.results as { templateStepId: string; copy: Record<string, string> }[]) {
    copyByStep[r.templateStepId] = r.copy;
  }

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
    copy: copyByStep[s.templateStepId] ?? null,
  }));

  const campaignId = await createCampaign(
    uid,
    args.offerName,
    webinarTemplate.id,
    offer,
    eventDate,
    stepDocs
  );
  if (data.brief) {
    await saveCampaignBrief(
      campaignId,
      data.brief,
      JSON.stringify([offer.name, offer.price, offer.audience, offer.whatTheyGet, offer.tone, winningCopy.length, callThemes.length, 0, webinarTemplate.id])
    ).catch(() => {});
  }

  // Remember this offer for next time — so a second campaign doesn't
  // start the conversation from zero. Best-effort: a failure here
  // shouldn't undo a campaign that already built successfully.
  try {
    await saveBusinessProfile(uid, offer);
  } catch {
    // Not fatal — the campaign is already saved either way.
  }

  return {
    campaignId,
    stepCount: scheduledSteps.length,
    writtenCount: Object.keys(copyByStep).length,
    failedCount: data.failed?.length ?? 0,
  };
}

/**
 * Runs the agent's edit_step tool call for real: the same "variation"
 * request the builder's own StepEditor makes when you type an instruction
 * by hand, just triggered from the agent's floating launcher instead.
 * One change at a time — see the "variation" rules in CLAUDE.md and
 * lib/ai/prompts.ts, which this reuses unchanged.
 */
export async function executeEditStep(
  uid: string,
  campaignId: string,
  templateStepId: string,
  step: StepContext,
  currentCopy: Record<string, string>,
  instruction: string,
  offer: OfferContext
): Promise<{ copy: Record<string, string>; changed?: string }> {
  const allowed = await checkAndIncrementUsage(uid, 1);
  if (!allowed) {
    throw new UsageLimitError(
      "You've hit today's generation limit for your account. Try again tomorrow."
    );
  }

  // A step saved by create_campaign's "first"-only scope has no copy yet
  // (see executeCreateCampaign) — there's nothing to vary, so this is a
  // first write, not a change. "variation" mode needs existing copy to
  // react to; "generate" mode writes fresh copy from the step's own
  // purpose and angle, so fold the instruction in there instead.
  if (Object.keys(currentCopy).length === 0) {
    const [winningCopy, callThemes] = await Promise.all([
      listWinningCopy(uid),
      listCallThemes(uid),
    ]);
    const res = await authFetch("/api/generate-step", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "generate",
        offer,
        steps: [
          {
            templateStepId,
            step: { ...step, angle: `${step.angle}. ${instruction}` },
          },
        ],
        source: { winningCopy, callThemes },
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Generation failed.");
    const result = data.results?.[0] as { templateStepId: string; copy: Record<string, string> } | undefined;
    if (!result) {
      throw new Error(data.failed?.[0]?.error ?? "That step failed to generate.");
    }
    await saveStepCopy(campaignId, templateStepId, result.copy);
    return { copy: result.copy };
  }

  const res = await authFetch("/api/generate-step", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "variation", offer, step, currentCopy, instruction }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Variation failed.");

  const { changed, ...rest } = data.result as { changed?: string; [key: string]: string | undefined };
  const updatedCopy = { ...currentCopy, ...rest } as Record<string, string>;

  await saveStepCopy(campaignId, templateStepId, updatedCopy);

  return { copy: updatedCopy, changed };
}
