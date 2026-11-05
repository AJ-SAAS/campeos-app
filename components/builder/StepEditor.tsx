"use client";

import { missingDetailsLabel, needsInput as sharedNeedsInput } from "@/lib/dashboard";
import { useEffect, useRef, useState } from "react";
import { UIStep } from "./Timeline";
import { ImageSlot } from "./ImageSlot";
import { imageSlots, shapesFor, StepImage } from "@/lib/images";
import { fillPlaceholders, FillChange, scanPlaceholders } from "@/lib/insights/logic";
import { ProofItem } from "@/lib/insights/types";
import { isCustomStepId } from "@/lib/engine/customStep";
import { isWinnableField } from "@/lib/winners";
import { burstConfetti } from "@/lib/confetti";
import { Mascot } from "@/components/mascot/Mascot";
import { AGENT_NAME } from "@/lib/brand";
import { EDITOR_OPEN_EVENT, OPEN_EOS_EVENT } from "@/components/agent/events";
import { blanksIn, checkPost, cleanForPaste, copyKey, fixFor, liveLines, needsALook, postAsText, CHIEF_PASS, type CheckRow, type CopyChief, type OtherPost } from "@/lib/builder/postCheck";
import type { LineWhy } from "@/lib/frameworks/lineMoves";
import { track } from "@/lib/analytics";

/** Where an "Ask Campeos" request for one post stands, so the editor can
 * say what it's doing, what it changed, and offer to undo it. */
export type VariationStatus =
  | { stepId: string; instruction: string; state: "working" }
  | {
      stepId: string;
      instruction: string;
      state: "done";
      /** The AI's own short note on what it changed, if it gave one. */
      changed?: string;
      /** Which fields actually changed, so they can flash. */
      changedKeys: string[];
      /** Bumped on every finished change, so the flash replays. */
      nonce: number;
    }
  | { stepId: string; instruction: string; state: "error"; message: string };

interface StepEditorProps {
  step: UIStep | undefined;
  stepNumber: number;
  totalSteps: number;
  onRequestVariation: (instruction: string) => void;
  variationPending: boolean;
  /** The latest "Ask Campeos" request. Only shown on the post it was for. */
  variationStatus?: VariationStatus | null;
  /** Puts back the copy from before the last change. */
  onUndoVariation?: () => void;
  onDismissVariation?: () => void;
  /** Writes this one step from scratch — the only option for a step that
   * has never been generated at all, since "Ask Campeos" below only
   * varies copy that already exists. Omitted (not just disabled) once
   * the step has copy, same convention as onPrev/onNext. */
  onWriteThisOne?: () => void;
  writingThisOne?: boolean;
  isOpen: boolean;
  onClose: () => void;
  /** Move to the previous/next post in this campaign without leaving the
   * editor — the parent flushes the current field save, then swaps which
   * step is open. Omitted (not just disabled) at either end of the list,
   * so the arrow/key/swipe simply does nothing past the first or last
   * post rather than wrapping around. */
  onPrev?: () => void;
  onNext?: () => void;
  // Fired on every keystroke in a field. The parent owns the actual
  // value (step.copy flows back down as a prop) and is responsible for
  // persisting it — debounced while typing, flushed the moment this
  // panel closes — so this component stays a plain controlled view with
  // no save logic or local copy of its own to drift out of sync.
  onFieldChange: (fieldKey: string, value: string) => void;
  // Optional autosave indicator, shown next to "Step X of Y" — mirrors
  // the quiet "Saving.../Saved" Docs shows, so it's clear edits here
  // aren't sitting unsaved in a modal waiting for a Save button.
  saveStatus?: "idle" | "saving" | "saved";
  /** True for a campaign that hasn't been written yet: there's nothing
   * saved to Firestore until it is, so the badge says so. */
  draft?: boolean;
  /** Saved campaign id (null until the campaign is written). Pictures
   * can only be added once there's somewhere to save them. */
  campaignId?: string | null;
  /** Social platforms picked in onboarding, for the best picture size. */
  userPlatforms?: string[];
  /** This step's saved pictures, by slot. */
  images?: Record<string, StepImage>;
  onImageChange?: (slot: string, image: StepImage | null) => void;
  /** Real testimonials from Buyer insights, for "Fill from your proof". */
  proof?: ProofItem[];
  proofResults?: string[];
  /** For a post the user added themselves (see lib/engine/customStep.ts)
   * only: renames it, and permanently removes it from this campaign.
   * Left out for the campaign's own template steps, which can only be
   * switched off, never deleted. */
  onTitleChange?: (title: string) => void;
  onRemove?: () => void;
  /** "Mark as winner": saves one field's copy to Best performers. Left out
   * when nobody is signed in, which hides the button. `isWinner` says
   * whether this exact text is already saved. Clicking a saved winner
   * again takes it back out. */
  isWinner?: (text: string) => boolean;
  onToggleWinner?: (field: { key: string; label: string }, text: string) => Promise<void>;
  /** Whether this account has at least one saved winner. "Match my
   * winning headline" has nothing to match against without one, so it's
   * left out entirely rather than shown as a suggestion that always
   * fails. Defaults true so a caller that hasn't been updated keeps
   * today's behavior. */
  hasWinners?: boolean;
  /** Every post in the campaign, in timeline order, for the left timeline
   * and the "ready" count in the top bar. */
  allSteps?: UIStep[];
  /** Launch day, for the "Day -3 / Day 0" labels on the timeline. */
  eventDate?: Date;
  /** Whether a post is switched on (switched-off posts show faded). */
  isOn?: (s: { templateStepId: string; channel: string }) => boolean;
  /** Posts a free account can't have written yet. */
  lockedIds?: Set<string>;
  /** Jump straight to another post from the timeline. */
  onSelectStep?: (templateStepId: string) => void;
  /** Who the emails are from, shown as the From line. */
  fromName?: string;
  /** The copy chief's verdict on each post, from when it was written. */
  checks?: Record<string, CopyChief>;
  /** The offer's own words (name, audience, what they get), so a check
   * never flags a word that is part of the offer itself. */
  offerWords?: string;
  /** "Check again": the copy chief re-scores this post. Left out when
   * nobody is signed in. */
  onRecheck?: () => void;
  rechecking?: boolean;
  /** Posts marked as sent, and the toggle. */
  sent?: Record<string, boolean>;
  onToggleSent?: (templateStepId: string) => void;
  /** Moves this post to a new send time. */
  onChangeTime?: (when: Date) => void;
  /** "Make it stronger": a full rewrite aiming for 9/10. */
  onImprove?: () => void;
}

const LANE_STYLE: Record<string, { label: string; fg: string; bg: string }> = {
  ad: { label: "Facebook ad", fg: "#1B6B4F", bg: "#DFF0E8" },
  email: { label: "Email", fg: "#1F5FA6", bg: "#E4EDF8" },
  sms: { label: "Text message", fg: "#6B4FA3", bg: "#ECE7F5" },
  store: { label: "App Store", fg: "#1F5FA6", bg: "#E4EDF8" },
  video: { label: "Video", fg: "#B4342A", bg: "#F8E4E1" },
  social: { label: "Social post", fg: "#1B6B4F", bg: "#DFF0E8" },
};

// A near-fullscreen pop-open panel for the selected step — replaces the
// old fixed 360px sidebar. That sidebar meant the copy itself (the
// actual product) lived in a cramped column next to a wall of metadata.
// This keeps all the same information — send time, why the step exists,
// the fields, the "Ask Campeos" bar — but gives the copy the whole
// centered column, and tucks "why this step" behind a one-line dropdown
// (closed by default) instead of an always-open callout box. Approved
// as a Design-canvas mockup before building: see that artifact's
// "Closed (default)" and "Expanded" artboards for the reference.
export function StepEditor({
  step,
  stepNumber,
  totalSteps,
  onRequestVariation,
  variationPending,
  variationStatus = null,
  onUndoVariation,
  onDismissVariation,
  onWriteThisOne,
  writingThisOne = false,
  isOpen,
  onClose,
  onPrev,
  onNext,
  onFieldChange,
  saveStatus = "idle",
  draft = false,
  campaignId = null,
  userPlatforms = [],
  images = {},
  onImageChange,
  proof = [],
  proofResults = [],
  onTitleChange,
  onRemove,
  isWinner,
  onToggleWinner,
  hasWinners = true,
  allSteps = [],
  eventDate = new Date(),
  isOn,
  lockedIds,
  onSelectStep,
  fromName,
  checks = {},
  offerWords = "",
  onRecheck,
  rechecking = false,
  sent = {},
  onToggleSent,
  onChangeTime,
  onImprove,
}: StepEditorProps) {
  // The phone's slide-up timeline, and the send-time picker.
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingTime, setEditingTime] = useState(false);
  // "Copied" feedback on the copy buttons, by what was copied.
  const [copiedWhat, setCopiedWhat] = useState<string | null>(null);
  async function copyText(what: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      track(what === "post" ? "post_copied" : "field_copied", { channel: step?.channel ?? "" });
      setCopiedWhat(what);
      setTimeout(() => setCopiedWhat((w) => (w === what ? null : w)), 1800);
    } catch {
      setCopiedWhat("blocked");
    }
  }
  // Bumped on "Ask Eos" so the mascot hops.
  const [eosHop, setEosHop] = useState(0);
  // Right-hand panel: the live checks, or why this post exists.
  const [panelTab, setPanelTab] = useState<"check" | "why">("check");
  // The post's own fields, so "Find it" on a blank can jump into the text.
  const fieldRefs = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({});
  function findBlank(token: string, fieldKey: string) {
    const el = fieldRefs.current[fieldKey];
    if (!el) return;
    selectIn(el, el.value.indexOf(token), token.length);
  }
  // "Show me" on a line note: find those words in whichever field has them.
  function findLine(line: string) {
    for (const el of Object.values(fieldRefs.current)) {
      if (!el) continue;
      const at = el.value.toLowerCase().indexOf(line.toLowerCase());
      if (at >= 0) return selectIn(el, at, line.length);
    }
  }
  function selectIn(el: HTMLInputElement | HTMLTextAreaElement, at: number, length: number) {
    el.focus();
    if (at >= 0) el.setSelectionRange(at, at + length);
    el.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  const [instruction, setInstruction] = useState("");
  // The timeline on the left can be hidden to a slim strip for focus.
  // Remembered per browser; if storage is blocked it just starts open.
  const [railOpen, setRailOpen] = useState(true);
  useEffect(() => {
    try {
      if (localStorage.getItem(RAIL_KEY) === "closed") setRailOpen(false);
    } catch {
      /* storage blocked: keep it open */
    }
  }, []);
  function toggleRail() {
    setRailOpen((open) => {
      try {
        localStorage.setItem(RAIL_KEY, open ? "closed" : "open");
      } catch {
        /* storage blocked: still toggles for this visit */
      }
      return !open;
    });
  }
  // Which field's winner button is mid-save, so a double click can't fire twice.
  const [winnerBusy, setWinnerBusy] = useState<string | null>(null);
  const [winnerError, setWinnerError] = useState<string | null>(null);

  // Reset per-step UI state (the dropdown, the draft instruction) each
  // time a different step opens, rather than carrying over whatever was
  // left expanded/typed on the previous one.
  useEffect(() => {
    setInstruction("");
    setWinnerError(null);
    setEditingTime(false);
    setSheetOpen(false);
  }, [step?.templateStepId]);

  // Which way we just navigated (Prev/Next, arrow key, or swipe) — read
  // once per step change to pick the entrance animation's direction
  // (post-in-right after Next, post-in-left after Prev), then applied via
  // a `key` on the content column so it replays every time, even if the
  // same direction fires twice in a row. stepNumber is 1-based and ordered
  // the same way the timeline is, so comparing it against the previous
  // value is all "which way" needs.
  const prevStepNumberRef = useRef(stepNumber);
  const [navClass, setNavClass] = useState("");
  useEffect(() => {
    if (stepNumber > prevStepNumberRef.current) setNavClass("animate-post-in-right");
    else if (stepNumber < prevStepNumberRef.current) setNavClass("animate-post-in-left");
    prevStepNumberRef.current = stepNumber;
  }, [stepNumber]);

  // Horizontal swipe, left/right only — up/down is left alone so it keeps
  // scrolling the field list normally. Only tracked when the gesture
  // starts outside a text input/textarea, so dragging to select or
  // position the caret in a field is never mistaken for a page swipe.
  const touchRef = useRef<{ x: number; y: number; tracking: boolean } | null>(null);
  const SWIPE_THRESHOLD = 56;

  function onTouchStart(e: React.TouchEvent) {
    const target = e.target as HTMLElement | null;
    const editable = target?.closest("input, textarea, [contenteditable='true']");
    const t = e.touches[0];
    touchRef.current = editable ? null : { x: t.clientX, y: t.clientY, tracking: true };
  }
  function onTouchMove(e: React.TouchEvent) {
    const started = touchRef.current;
    if (!started?.tracking) return;
    const t = e.touches[0];
    const dx = t.clientX - started.x;
    const dy = t.clientY - started.y;
    // Once it's clearly a horizontal gesture, stop the page from also
    // scrolling or refreshing underneath the swipe.
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) e.preventDefault();
  }
  function onTouchEnd(e: React.TouchEvent) {
    const started = touchRef.current;
    touchRef.current = null;
    if (!started?.tracking) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - started.x;
    const dy = t.clientY - started.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) onNext?.();
    else onPrev?.();
  }

  // Tell the corner Eos to pause while the editor covers it.
  useEffect(() => {
    if (!isOpen) return;
    window.dispatchEvent(new CustomEvent(EDITOR_OPEN_EVENT, { detail: true }));
    return () => {
      window.dispatchEvent(new CustomEvent(EDITOR_OPEN_EVENT, { detail: false }));
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        // Eos's chat sits on top of the editor: Escape closes that first.
        if (document.querySelector("[data-eos-open='true']")) return;
        onClose();
        return;
      }
      // Left/right must still move the text caret while typing — only
      // treat the arrow keys as page navigation when focus isn't in an
      // editable field.
      const target = e.target as HTMLElement | null;
      const editable =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;
      if (editable) return;
      if (e.key === "ArrowRight" && onNext) {
        e.preventDefault();
        onNext();
      } else if (e.key === "ArrowLeft" && onPrev) {
        e.preventDefault();
        onPrev();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !step) return null;

  const lane = LANE_STYLE[step.channel] ?? LANE_STYLE.ad;
  const isCustom = isCustomStepId(step.templateStepId);
  const needs = needsInput(step);
  const shapes = shapesFor(step.channel, userPlatforms);
  const slots = imageSlots(step.channel, step.copy);
  // Pictures whose [IMAGE] line was deleted from the email still show,
  // so they can be removed instead of sitting in storage unseen.
  const orphanSlots = Object.keys(images).filter((id) => !slots.some((s) => s.id === id));
  const isEmail = step.channel === "email";
  const hasBody = step.fields.some((f) => f.key === "body");
  // Same test page.tsx uses to decide what still needs writing: no copy
  // object at all means this step has never been generated. "Ask Campeos"
  // below can only vary existing copy (its schema is built from
  // currentCopy's own keys), so it's no use on a step in this state.
  const hasCopy = !!step.copy;

  function addPictureSpot() {
    const body = step?.copy?.body ?? "";
    onFieldChange("body", `${body.replace(/\s+$/, "")}\n\n[IMAGE: describe the picture]\n`);
  }

  const slotEl = (id: string, label: string) => (
    <ImageSlot
      key={id}
      campaignId={campaignId}
      stepId={step.templateStepId}
      slot={id}
      label={label}
      shapes={shapes}
      image={images[id]}
      onChange={(img) => onImageChange?.(id, img)}
    />
  );

  // Only the request for the post that's open right now.
  const ask = variationStatus && step && variationStatus.stepId === step.templateStepId ? variationStatus : null;
  const asking = ask?.state === "working";
  const flashKeys = ask?.state === "done" ? ask.changedKeys : [];

  function send() {
    if (!instruction.trim() || variationPending) return;
    onRequestVariation(instruction.trim());
    setInstruction("");
  }

  // The whole campaign, for the left timeline and the "ready" count.
  const onList = allSteps.filter((s) => (isOn ? isOn(s) : true));
  const written: (OtherPost & { id: string })[] = onList.filter((s) => s.copy).map((s) => ({ id: s.templateStepId, title: s.title, copy: s.copy }));
  const othersOf = (id: string) => written.filter((o) => o.id !== id);
  const statusOf = (s: UIStep) =>
    stepStatus(s, isOn, lockedIds, needsALook(s.copy, s.channel, offerWords, checks[s.templateStepId], othersOf(s.templateStepId)));
  const sentCount = onList.filter((s) => sent[s.templateStepId]).length;
  const isSent = !!sent[step.templateStepId];
  const onStatuses = onList.map(statusOf);
  const readyCount = onStatuses.filter((x) => x === "ready").length;
  const lookCount = onStatuses.filter((x) => x === "look").length;
  const fillCount = onStatuses.filter((x) => x === "fill").length;
  const unwritten = onList.length - readyCount - lookCount - fillCount;
  const blanks = blanksIn(step.copy);
  const readyPct = onList.length ? Math.round((readyCount / onList.length) * 100) : 0;
  const days = groupByDay(allSteps, eventDate);
  const shortFields = step.fields.filter((f) => f.kind === "short" && f.key !== "visual");
  const bodyFields = step.fields.filter((f) => !(f.kind === "short" && f.key !== "visual"));

  function renderField(field: UIStep["fields"][number], asRow: boolean) {
    const value = step!.copy?.[field.key] ?? "";
    const flash = flashKeys.includes(field.key);
    const label = fieldLabel(step!.channel, field);
    return (
      <div
        key={flash && ask?.state === "done" ? `${field.key}-${ask.nonce}` : field.key}
        className={`group rounded-xl transition-opacity ${asking ? "opacity-50 motion-safe:animate-pulse" : ""} ${flash ? "cps-field-changed" : ""} ${
          asRow ? "flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4" : "flex flex-col gap-1.5"
        }`}
      >
        <div className={`flex items-center justify-between gap-3 ${asRow ? "sm:w-[86px] sm:shrink-0" : ""}`}>
          <span className="text-[13px] text-muted">{label}</span>
          {!asRow && value.trim() && (
            <span className="flex items-center gap-1.5">
              {onToggleWinner && isWinnableField(field.key) && winnerFor(field, value)}
              {copyFieldButton(field.key, label, value)}
            </span>
          )}
        </div>
        <div className="flex-grow min-w-0 flex flex-wrap sm:flex-nowrap items-start gap-2">
          {field.kind === "short" && asRow ? (
            // Wraps instead of cutting off long subject lines; stays one line of text.
            <AutoGrowTextarea
              inputRef={(el) => {
                fieldRefs.current[field.key] = el;
              }}
              value={value}
              onChange={(v) => onFieldChange(field.key, v.replace(/\n+/g, " "))}
              placeholder="Not written yet"
              ariaLabel={label}
              className={`w-full min-w-0 basis-full sm:basis-auto sm:flex-1 -mx-2 resize-none rounded-md border-none bg-transparent px-2 py-1 leading-snug text-slate placeholder:font-normal placeholder:text-faint ${
                field.key === "headline" ? "text-[18px] font-semibold" : "text-[15px]"
              }`}
            />
          ) : field.kind === "short" ? (
            <input
              ref={(el) => {
                fieldRefs.current[field.key] = el;
              }}
              type="text"
              value={value}
              onChange={(e) => onFieldChange(field.key, e.target.value)}
              placeholder="Not written yet"
              aria-label={label}
              // Inline style: the site-wide :focus-visible outline would
              // otherwise win over a Tailwind class (see globals.css).
              style={{ outline: "none" }}
              className={`w-full min-w-0 basis-full sm:basis-auto sm:flex-1 -mx-2 truncate rounded-md border-none bg-transparent px-2 py-1 text-slate placeholder:font-normal placeholder:text-faint ${
                asRow && field.key === "headline" ? "text-[18px] font-semibold" : asRow ? "text-[15px]" : "text-[16px] font-semibold"
              }`}
            />
          ) : (
            <AutoGrowTextarea
              inputRef={(el) => {
                fieldRefs.current[field.key] = el;
              }}
              value={value}
              onChange={(v) => onFieldChange(field.key, v)}
              placeholder="Not written yet"
              ariaLabel={label}
              className="w-full -mx-2 resize-none rounded-md border-none bg-transparent px-2 py-1 text-[17px] leading-[1.65] text-slate placeholder:text-faint"
            />
          )}
          {asRow && value.trim() && (
            <span className="shrink-0 flex items-center gap-1.5 sm:self-center">
              {onToggleWinner && isWinnableField(field.key) && winnerFor(field, value)}
              {copyFieldButton(field.key, label, value)}
            </span>
          )}
        </div>
        {field.key === "visual" && !isEmail && slots[0] && <div className="mt-2">{slotEl(slots[0].id, "")}</div>}
      </div>
    );
  }

  // A small "Copy" for one field, shown on hover (always on touch screens).
  function copyFieldButton(key: string, label: string, value: string) {
    const done = copiedWhat === key;
    return (
      <button
        type="button"
        onClick={() => copyText(key, cleanForPaste(value))}
        aria-label={`Copy the ${label.toLowerCase()}`}
        className={`shrink-0 inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-xs font-semibold border border-line text-muted hover:text-slate transition-opacity ${
          done ? "opacity-100 text-[#166534] border-[#BBF0D2]" : "sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
        }`}
      >
        {done ? "Copied" : "Copy"}
      </button>
    );
  }

  function winnerFor(field: { key: string; label: string }, value: string) {
    const saved = !!isWinner?.(value);
    return (
      <WinnerButton
        hoverOnly={!saved}
        saved={saved}
        busy={winnerBusy === field.key}
        blocked={sharedNeedsInput({ [field.key]: value })}
        onClick={async (button) => {
          const wasSaved = !!isWinner?.(value);
          setWinnerBusy(field.key);
          setWinnerError(null);
          try {
            await onToggleWinner!({ key: field.key, label: field.label }, value);
            // Confetti only when it becomes a winner, not when it's taken back out.
            if (!wasSaved) burstConfetti(button);
          } catch (err) {
            setWinnerError(err instanceof Error ? err.message : "Couldn't save that. Try again.");
          } finally {
            setWinnerBusy(null);
          }
        }}
      />
    );
  }

  // The timeline's posts by day: "open" is the full list, "mini" the slim
  // strip where only the open post keeps its colors.
  function renderDays(mode: "open" | "mini", onPick: (id: string) => void) {
    return days.map((day) => (
              <div key={day.key} className={`flex flex-col ${mode === "open" ? "gap-1" : "gap-1.5 items-center"}`}>
                {mode === "open" ? (
                  <div className="flex items-baseline gap-2 px-1 pt-1">
                    <span className="text-[13px] font-bold">{day.label}</span>
                    <span className="font-mono text-[12px] text-muted">{day.date}</span>
                  </div>
                ) : (
                  <span className="mt-2 font-mono text-[11px] font-medium text-muted">{day.short}</span>
                )}
                {day.steps.map((s) => {
                  const current = s.templateStepId === step!.templateStepId;
                  const status = statusOf(s);
                  const badge = CHANNEL_BADGE[s.channel] ?? CHANNEL_BADGE.ad;
                  const grey = mode === "mini" && !current;
                  return mode === "open" ? (
                    <button
                      key={s.templateStepId}
                      onClick={() => onPick(s.templateStepId)}
                      aria-current={current ? "true" : undefined}
                      className={`w-full min-h-[48px] flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left border ${
                        current ? "bg-paper border-clay shadow-[0_8px_24px_-16px_rgba(124,58,237,.6)]" : "border-transparent hover:bg-paper"
                      } ${status === "off" ? "opacity-50" : ""}`}
                    >
                      <span className="shrink-0 w-[30px] h-[30px] rounded-[9px] inline-flex items-center justify-center font-mono text-[12px] font-medium" style={{ background: badge.bg, color: badge.fg }} aria-hidden="true">
                        {badge.letter}
                      </span>
                      <span className="flex-grow min-w-0 flex flex-col">
                        <span className="text-[14px] font-medium truncate">{s.title}</span>
                        <span className="text-[12px] text-muted">
                          {s.scheduledAt.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })} · {sent[s.templateStepId] ? "Sent" : STATUS_LABEL[status]}
                        </span>
                      </span>
                      {sent[s.templateStepId] ? <SentTick /> : <StatusDot status={status} />}
                    </button>
                  ) : (
                    <button
                      key={s.templateStepId}
                      onClick={() => onPick(s.templateStepId)}
                      aria-current={current ? "true" : undefined}
                      aria-label={`${s.title}, ${STATUS_LABEL[status]}`}
                      title={s.title}
                      className={`relative w-11 h-11 rounded-xl inline-flex items-center justify-center border ${current ? "bg-paper border-clay" : "border-transparent hover:bg-paper"}`}
                    >
                      <span
                        className="w-[30px] h-[30px] rounded-[9px] inline-flex items-center justify-center font-mono text-[12px] font-medium"
                        style={grey ? { background: "#ECEEEA", color: "#767C76" } : { background: badge.bg, color: badge.fg }}
                        aria-hidden="true"
                      >
                        {badge.letter}
                      </span>
                      <span className="absolute right-0.5 top-0.5">
                        {sent[s.templateStepId] && !grey ? <SentTick small /> : <StatusDot status={status} grey={grey} small />}
                      </span>
                    </button>
                  );
                })}
              </div>
            ));
  }

  const why = (
    <SidePanel
      tab={hasCopy ? panelTab : "why"}
      onTab={setPanelTab}
      hasCopy={hasCopy}
      check={
        <CheckPanel
          copy={step.copy}
          channel={step.channel}
          allow={offerWords}
          chief={checks[step.templateStepId]}
          others={othersOf(step.templateStepId)}
          onFix={onRequestVariation}
          fixDisabled={variationPending}
          onRecheck={onRecheck}
          rechecking={rechecking}
          onImprove={onImprove}
          improving={asking && ask?.instruction === "Make it stronger"}
        />
      }
      why={<WhyThisPost step={step} lines={liveLines(step.copy, checks[step.templateStepId])} onShow={findLine} />}
    />
  );

  return (
    <div aria-modal="true" role="dialog" aria-label={step.title} className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 lg:p-6">
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 bg-[#0F0C14]/55 backdrop-blur-sm cursor-default" />

      <div
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className="relative w-full h-full max-w-[1560px] bg-ivory rounded-none sm:rounded-[28px] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Top bar: which post, is it saved, how much of the campaign is ready */}
        <header className="shrink-0 flex flex-wrap items-center gap-x-4 gap-y-3 px-4 sm:px-6 py-3 bg-paper border-b border-line">
          <div className="flex items-center gap-2.5 flex-[1_1_auto] sm:flex-[1_1_300px] min-w-0">
            <button
              aria-label="Back to the campaign"
              onClick={onClose}
              className="shrink-0 w-10 h-10 rounded-full border border-line flex items-center justify-center text-slate hover:bg-ivory"
            >
              <BackIcon />
            </button>
            <span className="shrink-0 inline-flex items-center gap-1.5 h-[30px] px-3 rounded-full text-[13px] font-semibold" style={{ background: lane.bg, color: lane.fg }}>
              {lane.label}
            </span>
            {/* Phones: the timeline slides up from here */}
            <button
              onClick={() => setSheetOpen(true)}
              className="lg:hidden shrink-0 h-9 px-3 rounded-full border border-line text-[13px] font-semibold inline-flex items-center gap-1.5"
              aria-label="Show all posts"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
              </svg>
              {stepNumber}/{totalSteps}
            </button>
            <span className="hidden lg:inline text-[14px] text-muted whitespace-nowrap">
              Post {stepNumber} of {totalSteps}
            </span>
            {editingTime && onChangeTime ? (
              <input
                type="datetime-local"
                autoFocus
                aria-label="Send time"
                defaultValue={toLocalInput(step.scheduledAt)}
                onChange={(e) => {
                  if (e.target.value) onChangeTime(new Date(e.target.value));
                }}
                onBlur={() => setEditingTime(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === "Escape") {
                    e.stopPropagation();
                    setEditingTime(false);
                  }
                }}
                style={{ outline: "none" }}
                className="h-9 px-2 rounded-lg border border-[#C9CEC7] bg-paper text-[14px]"
              />
            ) : (
              <button
                onClick={() => onChangeTime && setEditingTime(true)}
                disabled={!onChangeTime}
                title={onChangeTime ? "Change the send time" : undefined}
                className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 h-9 px-2.5 -mx-1 rounded-lg text-[14px] text-muted hover:bg-ivory hover:text-slate disabled:hover:bg-transparent"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                {step.scheduledAt.toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
              </button>
            )}
            <SaveBadge draft={draft} saveStatus={saveStatus} />
          </div>

          {onList.length > 0 && (
            <div className="order-last sm:order-none w-full sm:w-auto flex items-center gap-3 h-10 px-4 rounded-full bg-ivory border border-line" title="Ready means written, passed every check, and no blanks left to fill.">
              <div className="w-[96px] h-1.5 rounded-full bg-line overflow-hidden">
                <div className="h-full rounded-full bg-[#15803D] transition-[width] duration-500" style={{ width: `${readyPct}%` }} />
              </div>
              <span className="text-[14px] font-semibold tabular-nums whitespace-nowrap">
                {readyCount} of {onList.length} ready
              </span>
              {lookCount > 0 && <span className="hidden sm:inline text-[14px] font-medium text-warnFg whitespace-nowrap">{lookCount} to check</span>}
              {fillCount > 0 && <span className="hidden sm:inline text-[14px] font-medium text-[#8A4B00] whitespace-nowrap">{fillCount} to fill</span>}
              {unwritten > 0 && <span className="hidden 2xl:inline text-[14px] text-muted whitespace-nowrap">{unwritten} not written</span>}
              {sentCount > 0 && <span className="hidden xl:inline text-[14px] text-[#166534] whitespace-nowrap">{sentCount} sent</span>}
            </div>
          )}

          <div className="flex items-center gap-2 flex-[0_0_auto] sm:flex-[1_1_300px] justify-end">
            {isCustom && onRemove && (
              <button
                onClick={() => {
                  if (window.confirm("Remove this post? This only removes it from this campaign.")) onRemove();
                }}
                className="hidden sm:inline text-[13px] font-semibold text-muted hover:text-[#B4342A] mr-1"
              >
                Remove this post
              </button>
            )}
            <button
              aria-label="Previous post"
              onClick={onPrev}
              disabled={!onPrev}
              className="hidden sm:flex w-10 h-10 rounded-full border border-line bg-paper items-center justify-center text-slate disabled:opacity-35"
            >
              <BackIcon />
            </button>
            <button
              aria-label="Next post"
              onClick={onNext}
              disabled={!onNext}
              className="hidden sm:flex w-10 h-10 rounded-full border border-line bg-paper items-center justify-center text-slate disabled:opacity-35"
            >
              <BackIcon flip />
            </button>
            <button
              onClick={() => {
                setEosHop((h) => h + 1);
                window.dispatchEvent(new Event(OPEN_EOS_EVENT));
              }}
              className="h-11 pl-1.5 pr-4 rounded-full bg-slate text-white text-[14px] font-semibold inline-flex items-center gap-2 hover:bg-black"
            >
              {/* The real, live Eos (3D), same as the one in the corner */}
              <Mascot size={62} fit={1} centered bubble={false} glow={false} restless={false} hopKey={eosHop} style={{ margin: "-12px -8px -12px -10px" }} />
              <span className="hidden sm:inline">Ask {AGENT_NAME}</span>
              <span className="sm:hidden">{AGENT_NAME}</span>
            </button>
          </div>
        </header>

        {/* Phones: the whole timeline slides up from the bottom */}
        {sheetOpen && (
          <div className="lg:hidden fixed inset-0 z-[55] flex flex-col justify-end">
            <button aria-label="Close the list" onClick={() => setSheetOpen(false)} className="absolute inset-0 bg-[#0F0C14]/40" />
            <div role="dialog" aria-label="All posts" className="relative max-h-[75dvh] overflow-y-auto bg-ivory rounded-t-[24px] px-4 pt-3 pb-6 flex flex-col gap-4 animate-step-in">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold tracking-wider text-muted">
                  TIMELINE <span className="font-mono font-normal tracking-normal ml-1">{allSteps.length} posts</span>
                </span>
                <button onClick={() => setSheetOpen(false)} aria-label="Close the list" className="w-10 h-10 rounded-full bg-paper border border-line flex items-center justify-center">
                  <CloseIcon />
                </button>
              </div>
              {renderDays("open", (id) => {
                setSheetOpen(false);
                onSelectStep?.(id);
              })}
            </div>
          </div>
        )}

        <div className="flex-grow min-h-0 flex">
          {/* Left: the campaign timeline. Collapses to a slim strip so you
              can focus on the one post you're writing: then only that post
              keeps its colors, the rest go grey. */}
          <nav
            aria-label="Campaign posts"
            className={`hidden lg:flex shrink-0 flex-col border-r border-line bg-ivory overflow-y-auto transition-[width] duration-200 ${
              railOpen ? "w-[290px] px-4 py-4 gap-4" : "w-[72px] px-2 py-4 gap-1.5 items-center"
            }`}
          >
            <div className={`flex items-center ${railOpen ? "justify-between" : "justify-center"}`}>
              {railOpen && (
                <span className="text-[12px] font-semibold tracking-wider text-muted">
                  TIMELINE <span className="font-mono font-normal tracking-normal ml-1">{allSteps.length} posts</span>
                </span>
              )}
              <button
                onClick={toggleRail}
                aria-label={railOpen ? "Hide the timeline" : "Show the timeline"}
                aria-expanded={railOpen}
                className="w-10 h-10 rounded-xl border border-line bg-paper flex items-center justify-center text-slate hover:bg-white"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={railOpen ? "M18 17l-5-5 5-5M11 17l-5-5 5-5" : "M6 17l5-5-5-5M13 17l5-5-5-5"} />
                </svg>
              </button>
            </div>

            {renderDays(railOpen ? "open" : "mini", (id) => onSelectStep?.(id))}
          </nav>

          {/* Middle: the post itself, shown the way it will go out */}
          <main className="flex-grow min-w-0 flex flex-col">
            <div className="flex-grow min-h-0 overflow-y-auto px-4 sm:px-8 pt-6 sm:pt-8 pb-8">
              <div key={step.templateStepId} className={`w-full max-w-[760px] mx-auto flex flex-col gap-5 ${navClass}`}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {isCustom && onTitleChange ? (
                    <input
                      value={step.title}
                      onChange={(e) => onTitleChange(e.target.value)}
                      placeholder="Name this post"
                      aria-label="Post name"
                      style={{ outline: "none", boxShadow: "none" }}
                      className="font-serif text-[26px] sm:text-[30px] font-medium leading-tight tracking-tight bg-transparent border-b border-dashed border-line focus:border-slate px-1 min-w-0 flex-grow"
                    />
                  ) : (
                    <h1 className="font-serif text-[26px] sm:text-[30px] font-medium leading-tight tracking-tight">{step.title}</h1>
                  )}
                  {step.angle && <span className="text-[14px] text-muted">Play: <b className="font-semibold text-slate">{step.angle}</b></span>}
                </div>

                {/* Copy it out, and tick it off once it's gone out */}
                {hasCopy && (
                  <div className="flex flex-wrap items-center gap-2 -mt-1">
                    <button
                      onClick={() => copyText("post", postAsText(step.copy, step.fields, step.channel))}
                      className="h-10 px-4 rounded-full bg-slate text-white text-[14px] font-semibold inline-flex items-center gap-2 hover:bg-black"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                      </svg>
                      {copiedWhat === "post" ? "Copied" : `Copy ${POST_NOUN[step.channel] ?? "post"}`}
                    </button>
                    {onToggleSent && (
                      <button
                        onClick={() => onToggleSent(step.templateStepId)}
                        aria-pressed={isSent}
                        className={`h-10 px-4 rounded-full text-[14px] font-semibold inline-flex items-center gap-2 border ${
                          isSent ? "bg-[#E8F5EC] border-[#BBF0D2] text-[#166534]" : "bg-paper border-line text-slate hover:bg-white"
                        }`}
                      >
                        {isSent ? <SentTick /> : <span aria-hidden="true" className="w-4 h-4 rounded-full border-2 border-[#B9BEB7]" />}
                        {isSent ? "Sent" : "Mark as sent"}
                      </button>
                    )}
                    {blanks.length > 0 && (
                      <span className="text-[13px] font-medium text-[#8A4B00]">
                        {blanks.length} blank{blanks.length === 1 ? "" : "s"} still to fill
                      </span>
                    )}
                    {copiedWhat === "blocked" && <span className="text-[13px] text-dangerFg">Your browser blocked copying. Select the text and copy it by hand.</span>}
                  </div>
                )}
                {isCustom && onRemove && (
                  <button
                    onClick={() => {
                      if (window.confirm("Remove this post? This only removes it from this campaign.")) onRemove();
                    }}
                    className="sm:hidden self-start text-[13px] font-semibold text-muted"
                  >
                    Remove this post
                  </button>
                )}

                <article className="bg-paper border border-line rounded-[20px] shadow-[0_20px_50px_-30px_rgba(19,23,26,.25)]">
                  {(shortFields.length > 0 || (isEmail && fromName)) && (
                    <div className="px-5 sm:px-8 py-5 border-b border-line flex flex-col gap-2.5">
                      {isEmail && fromName && (
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                          <span className="sm:w-[86px] sm:shrink-0 text-[13px] text-muted">From</span>
                          <span className="text-[15px] px-0 sm:px-0">{fromName}</span>
                        </div>
                      )}
                      {shortFields.map((f) => renderField(f, true))}
                    </div>
                  )}
                  <div className="px-5 sm:px-8 py-6 flex flex-col gap-6">
                    {bodyFields.map((f) => renderField(f, false))}
                    {winnerError && <div className="text-xs text-dangerFg">{winnerError}</div>}

                    {/* Ads saved before they had an image idea field still get a picture */}
                    {!isEmail && slots[0] && !step.fields.some((f) => f.key === "visual") && (
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[13px] text-muted">Image</span>
                        {slotEl(slots[0].id, "")}
                      </div>
                    )}

                    {isEmail && hasBody && (
                      <div className="flex flex-col gap-2.5 pt-5 border-t border-line">
                        <span className="text-[13px] text-muted">Pictures in this email</span>
                        {slots.length === 0 && orphanSlots.length === 0 && (
                          <p className="text-[14px] text-muted leading-relaxed">
                            No pictures yet. Add a spot, then move its [IMAGE: ...] line to where the picture should go.
                          </p>
                        )}
                        {slots.map((sl, i) => slotEl(sl.id, sl.label || `Picture ${i + 1}`))}
                        {orphanSlots.map((id) => slotEl(id, "This picture's [IMAGE] line was deleted"))}
                        <button
                          onClick={addPictureSpot}
                          className="self-start inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[10px] border border-[#E3E1E8] bg-white text-[13px] font-semibold"
                        >
                          <span aria-hidden="true" className="text-[16px] leading-none">+</span> Add a picture spot
                        </button>
                        <p className="text-[12px] text-faint leading-snug">
                          When you paste this email into your email tool, put each picture where its [IMAGE] line is.
                        </p>
                      </div>
                    )}
                  </div>
                </article>

                {/* Blanks only the owner can fill: each one with a jump into the text */}
                {blanks.length > 0 && (
                  <div className="flex flex-col gap-2.5 p-4 rounded-2xl border-[1.5px] border-dashed border-[#E8A33D] bg-[#FFF8EC]">
                    <span className="text-[14px] font-semibold text-[#7A4B00]">
                      {needs ? missingDetailsLabel(step.copy) : `${blanks.length} blank${blanks.length === 1 ? "" : "s"} to fill`}. We never make up results, quotes or numbers.
                    </span>
                    {blanks.map((b) => (
                      <div key={b.token} className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="font-mono text-[13px] font-medium text-[#7A4B00]">{b.token.replace(/^\[|\]$/g, "")}</span>
                        <span className="flex-grow" />
                        <button
                          onClick={() => findBlank(b.token, b.fieldKey)}
                          className="h-9 px-3.5 rounded-full bg-slate text-white text-[13px] font-semibold"
                        >
                          Find it
                        </button>
                      </div>
                    ))}
                    <FillFromProof
                      copy={step.copy}
                      proof={proof}
                      results={proofResults}
                      onApply={(next) => {
                        Object.entries(next).forEach(([k, v]) => {
                          if (k !== "source" && v !== step.copy?.[k]) onFieldChange(k, v);
                        });
                      }}
                    />
                  </div>
                )}

                {/* Narrow screens: the check and "why this post" sit under the post */}
                <div className="xl:hidden">{why}</div>
              </div>
            </div>

            {/* Bottom: "Write this one" for a post that's never been written,
                the Ask box once there's copy to work with. */}
            <div className="shrink-0 px-4 sm:px-8 py-3 sm:py-4 border-t border-line bg-paper">
              <div className="w-full max-w-[760px] mx-auto flex flex-col gap-2.5">
                {!hasCopy ? (
                  <>
                    <button
                      onClick={onWriteThisOne}
                      disabled={!onWriteThisOne || writingThisOne}
                      className="h-12 rounded-2xl bg-gradient-to-br from-clay to-pink text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-wait"
                    >
                      {writingThisOne ? "Writing..." : "Write this one"}
                    </button>
                    <div className="text-[12px] leading-snug text-muted text-center">
                      Writes just this post, from the same offer and details as the rest of the campaign.
                    </div>
                  </>
                ) : (
                  <>
                    {ask && <AskStatus ask={ask} onUndo={onUndoVariation} onDismiss={onDismissVariation} />}
                    <div className="flex flex-wrap gap-1.5">
                      {hasWinners && (
                        <SuggestionChip disabled={variationPending} onClick={() => onRequestVariation("Match my winning headline")}>
                          Match my winning headline
                        </SuggestionChip>
                      )}
                      <SuggestionChip disabled={variationPending} onClick={() => onRequestVariation("Make the hook stronger")}>
                        Make the hook stronger
                      </SuggestionChip>
                      <SuggestionChip disabled={variationPending} onClick={() => onRequestVariation("Make it shorter")}>
                        Make it shorter
                      </SuggestionChip>
                      <SuggestionChip disabled={variationPending} onClick={() => onRequestVariation("Add more urgency")}>
                        More urgency
                      </SuggestionChip>
                    </div>
                    <div className="flex items-center gap-2.5 min-h-[52px] pl-2 pr-1.5 py-1.5 border border-line rounded-2xl bg-ivory/60 transition-colors focus-within:border-[#C9CEC7] focus-within:bg-paper">
                      <Mascot
                        size={70}
                        fit={1}
                        centered
                        bubble={false}
                        glow={false}
                        restless={false}
                        mood={asking ? "thinking" : ask?.state === "done" ? "happy" : "idle"}
                        ring={asking}
                        hopKey={ask?.state === "done" ? ask.nonce : undefined}
                        style={{ margin: "-14px -10px -14px -12px" }}
                      />
                      <input
                        type="text"
                        value={instruction}
                        onChange={(e) => setInstruction(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && send()}
                        placeholder={variationPending ? "Working on your change..." : `Tell ${AGENT_NAME} what to change in this post...`}
                        aria-label={`Tell ${AGENT_NAME} what to change in this post`}
                        disabled={variationPending}
                        // Inline style: the site-wide :focus-visible ring in
                        // globals.css would win over a Tailwind class. The
                        // box around it shows focus instead (focus-within).
                        style={{ outline: "none", boxShadow: "none" }}
                        className="flex-grow min-w-0 border-none text-[15px] bg-transparent"
                      />
                      <button
                        aria-label="Send"
                        onClick={send}
                        disabled={variationPending}
                        className="shrink-0 w-10 h-10 rounded-xl bg-slate text-white flex items-center justify-center disabled:opacity-50"
                      >
                        <SendIcon />
                      </button>
                    </div>
                    <div className="text-[12px] leading-snug text-muted text-center">
                      It changes one thing at a time, and already knows this offer and why this post exists.
                    </div>
                  </>
                )}
              </div>
            </div>
          </main>

          {/* Right: why this post exists and what it's built from */}
          <aside aria-label="Check and why this post" className="hidden xl:flex shrink-0 w-[360px] flex-col border-l border-line bg-paper overflow-y-auto p-5">
            {why}
          </aside>
        </div>
      </div>
    </div>
  );
}

// "Mark as winner" for one field of copy. Saved copy shows a filled star
// and a second click takes it back out. Copy that still has [CAPS] blanks
// can't be saved: a winner with a blank in it is a bad example for the AI.
function WinnerButton({
  saved,
  busy,
  blocked,
  onClick,
  hoverOnly = false,
}: {
  /** Shown only while the field is hovered (desktop), to keep the post clean. */
  hoverOnly?: boolean;
  saved: boolean;
  busy: boolean;
  blocked: boolean;
  onClick: (button: HTMLButtonElement) => void;
}) {
  const disabled = busy || (blocked && !saved);
  return (
    <button
      type="button"
      onClick={(e) => onClick(e.currentTarget)}
      disabled={disabled}
      aria-pressed={saved}
      title={
        blocked && !saved
          ? "Fill in the [CAPS] parts first, then you can save this as a winner."
          : saved
            ? "Saved in Best performers. Click to remove."
            : "Save this to Best performers so Campeos can learn from it."
      }
      className={`shrink-0 inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-xs font-semibold border transition-[color,opacity] ${hoverOnly ? "disabled:text-faint" : "disabled:opacity-50"} ${
        hoverOnly && !busy ? "sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100" : ""
      } ${
        saved
          ? "border-transparent bg-[#FDF3D6] text-[#8A5A00]"
          : "border-line text-muted hover:text-slate hover:border-faint"
      }`}
    >
      <span aria-hidden>{saved ? "★" : "☆"}</span>
      {busy ? "Saving..." : saved ? "Winner" : "Mark as winner"}
    </button>
  );
}

// A plain <textarea> clips to a fixed box and forces its own scrollbar;
// the old read-only <div> just grew with the text. This keeps that
// same "grows with what you write" feel by measuring scrollHeight and
// setting the element's own height to match, on every value change —
// including the first render, so a long saved paragraph isn't clipped
// before the user ever touches it.
function AutoGrowTextarea({
  value,
  onChange,
  placeholder,
  className,
  ariaLabel,
  inputRef,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
  inputRef?: (el: HTMLTextAreaElement | null) => void;
}) {
  const ref = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  return (
    <textarea
      ref={(el) => {
        ref.current = el;
        inputRef?.(el);
      }}
      rows={1}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      style={{ outline: "none" }}
      className={className}
    />
  );
}

function SuggestionChip({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="min-h-8 px-2.5 rounded-full border border-line bg-paper text-muted text-xs font-medium disabled:opacity-50 disabled:cursor-wait"
    >
      {children}
    </button>
  );
}

// The line above the ask box: what Campeos is doing with your request,
// then what it changed (with Undo), or why it couldn't. Before this, a
// request showed nothing for a few seconds and then the copy just
// changed under you.
function AskStatus({ ask, onUndo, onDismiss }: { ask: VariationStatus; onUndo?: () => void; onDismiss?: () => void }) {
  const quote = ask.instruction.length > 60 ? `${ask.instruction.slice(0, 57)}...` : ask.instruction;
  if (ask.state === "working") {
    return (
      <div role="status" aria-live="polite" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F4EEFE] border border-[#E4D9FA] text-[13px] text-[#2A1F4D]">
        <svg className="shrink-0 animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9B1FD6" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
          <path d="M21 12a9 9 0 1 1-6.2-8.6" />
        </svg>
        <span className="min-w-0">
          <b className="font-semibold">Working on it:</b> &ldquo;{quote}&rdquo;
          <span className="text-muted">
            {ask.instruction === "Make it stronger"
              ? " · writing up to 3 new drafts and scoring each, about 30 seconds"
              : " · rewriting this post, a few seconds"}
          </span>
        </span>
      </div>
    );
  }
  if (ask.state === "error") {
    return (
      <div role="alert" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[13px] text-[#991B1B]">
        <span className="flex-grow min-w-0">Couldn&apos;t make that change: {ask.message}</span>
        {onDismiss && (
          <button onClick={onDismiss} className="shrink-0 text-xs font-semibold">
            Dismiss
          </button>
        )}
      </div>
    );
  }
  const note = ask.changed?.replace(/^changed\s+/i, "").replace(/\.$/, "");
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#ECFDF3] border border-[#BBF0D2] text-[13px] text-[#14532D]">
      <svg className="shrink-0" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      <span className="flex-grow min-w-0">
        <b className="font-semibold">Done.</b>{" "}
        {note ? `I changed ${note}.` : ask.changedKeys.length ? "The highlighted part is new." : "Nothing needed changing."}
      </span>
      {onUndo && ask.changedKeys.length > 0 && (
        <button onClick={onUndo} className="shrink-0 h-7 px-2.5 rounded-lg border border-[#BBF0D2] bg-white text-xs font-bold text-[#14532D]">
          Undo
        </button>
      )}
      {onDismiss && (
        <button onClick={onDismiss} aria-label="Dismiss" className="shrink-0 w-7 h-7 rounded-lg text-[#14532D]/70 hover:bg-white/70">
          ×
        </button>
      )}
    </div>
  );
}

function needsInput(step: UIStep): boolean {
  return sharedNeedsInput(step.copy);
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

// Blanks like [TESTIMONIAL] or [RESULT] can be filled with the user's real
// proof from Buyer insights. Shows exactly what will change first, and
// nothing is invented: with no proof saved, it says where to add some.
function FillFromProof({
  copy,
  proof,
  results,
  onApply,
}: {
  copy: Record<string, string> | undefined;
  proof: ProofItem[];
  results: string[];
  onApply: (next: Record<string, string>) => void;
}) {
  const [preview, setPreview] = useState<{ copy: Record<string, string>; changes: FillChange[] } | null>(null);
  const [none, setNone] = useState(false);
  const c = scanPlaceholders(copy);
  const fillable = c.testimonial + c.customerName + c.result;
  if (!copy || fillable === 0) return null;

  if (proof.length === 0 && results.length === 0) {
    return (
      <span className="text-[13px] text-muted leading-snug">
        The blanks here ([TESTIMONIAL], [RESULT]) can be filled with real proof.{" "}
        <a href="/buyer-insights" className="underline font-semibold">
          Add a testimonial
        </a>
        .
      </span>
    );
  }

  function run() {
    const r = fillPlaceholders(copy!, proof, { results });
    if (r.changes.length === 0) {
      setNone(true);
      return;
    }
    setNone(false);
    setPreview({ copy: r.copy, changes: r.changes });
  }

  return (
    <div className="w-full flex flex-col gap-2.5 text-left">
      {!preview && (
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={run}
            className="inline-flex items-center h-9 px-4 rounded-full bg-slate text-white text-[13px] font-semibold"
          >
            Fill from your proof
          </button>
          <span className="text-[12.5px] text-muted">
            {fillable} blank{fillable === 1 ? "" : "s"} real proof can fill
          </span>
          {none && <span className="text-[12.5px] text-muted">Nothing to fill with yet. Add more on the Buyer insights page.</span>}
        </div>
      )}
      {preview && (
        <div className="flex flex-col gap-2.5 p-3.5 border border-line rounded-xl bg-ivory/60">
          <span className="text-[13px] font-semibold">Here is what will change</span>
          {preview.changes.map((ch, i) => (
            <div key={i} className="flex flex-col gap-1 text-[13px] leading-snug">
              <span className="text-faint line-through">{ch.before}</span>
              <span className="text-slate">{ch.after}</span>
            </div>
          ))}
          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={() => {
                onApply(preview.copy);
                setPreview(null);
              }}
              className="inline-flex items-center h-9 px-4 rounded-full bg-slate text-white text-[13px] font-semibold"
            >
              Use these
            </button>
            <button onClick={() => setPreview(null)} className="text-[13px] text-muted font-medium">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- Helpers for the editor layout ----

const RAIL_KEY = "cps-editor-timeline";

const CHANNEL_BADGE: Record<string, { letter: string; bg: string; fg: string }> = {
  email: { letter: "E", bg: "#F4EEFE", fg: "#5B21B6" },
  social: { letter: "S", bg: "#FDEBF4", fg: "#9D174D" },
  sms: { letter: "T", bg: "#E8F5EC", fg: "#166534" },
  ad: { letter: "A", bg: "#E8F0FD", fg: "#1E40AF" },
  video: { letter: "V", bg: "#FDECEA", fg: "#B42318" },
  store: { letter: "P", bg: "#EEF0EC", fg: "#13171A" },
};

type PostStatus = "ready" | "look" | "fill" | "unwritten" | "locked" | "off";

const STATUS_LABEL: Record<PostStatus, string> = {
  ready: "Ready",
  look: "Worth a look",
  fill: "Has blanks to fill",
  unwritten: "Not written yet",
  locked: "Locked",
  off: "Switched off",
};

function stepStatus(
  s: UIStep,
  isOn: StepEditorProps["isOn"],
  lockedIds: Set<string> | undefined,
  look = false
): PostStatus {
  if (isOn && !isOn(s)) return "off";
  if (!s.copy) return lockedIds?.has(s.templateStepId) ? "locked" : "unwritten";
  if (sharedNeedsInput(s.copy)) return "fill";
  return look ? "look" : "ready";
}

function StatusDot({ status, grey = false, small = false }: { status: PostStatus; grey?: boolean; small?: boolean }) {
  const size = small ? 10 : 11;
  const base: React.CSSProperties = { width: size, height: size, borderRadius: 999, boxSizing: "border-box", flexShrink: 0, display: "inline-block" };
  if (grey) return <span aria-hidden="true" style={{ ...base, background: "#C5C9C3", border: "2px solid #F6F7F5" }} />;
  const ring = small ? "2px solid #F6F7F5" : undefined;
  const look: Record<PostStatus, React.CSSProperties> = {
    ready: { background: "#15803D", border: ring },
    look: { background: "#C27803", border: ring },
    fill: { background: "#fff", border: "2px solid #E8A33D" },
    unwritten: { background: "transparent", border: "2px solid #B9BEB7" },
    locked: { background: "#D6D9D3", border: ring },
    off: { background: "transparent", border: "2px dashed #B9BEB7" },
  };
  return <span aria-hidden="true" style={{ ...base, ...look[status] }} />;
}

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Posts grouped by calendar day, labelled against launch day. */
function groupByDay(steps: UIStep[], eventDate: Date) {
  const groups: { key: string; label: string; short: string; date: string; steps: UIStep[] }[] = [];
  const launch = startOfDay(eventDate);
  // In time order, so a post moved to another day shows under that day.
  const ordered = steps.map((s, i) => ({ s, i })).sort((a, b) => a.s.scheduledAt.getTime() - b.s.scheduledAt.getTime() || a.i - b.i).map((x) => x.s);
  for (const s of ordered) {
    const day = startOfDay(s.scheduledAt);
    const key = String(day);
    let g = groups.find((x) => x.key === key);
    if (!g) {
      const diff = Math.round((day - launch) / 86400000);
      const signed = diff === 0 ? "0" : diff > 0 ? `+${diff}` : String(diff);
      g = {
        key,
        label: `Day ${signed}`,
        short: `D${signed}`,
        date: s.scheduledAt.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }),
        steps: [],
      };
      groups.push(g);
    }
    g.steps.push(s);
  }
  return groups;
}

/** What a field is called on the post itself (an email's headline is its subject). */
function fieldLabel(channel: string, field: { key: string; label: string }): string {
  if (channel === "email" && field.key === "headline") return "Subject";
  if (channel === "email" && field.key === "body") return "Email";
  return field.label;
}

function SaveBadge({ draft, saveStatus }: { draft: boolean; saveStatus: "idle" | "saving" | "saved" }) {
  return (
    <span role="status" aria-live="polite" className="hidden sm:inline-flex shrink-0 items-center gap-1.5 text-[13px] text-muted">
      {draft ? (
        "Saves when you write the campaign"
      ) : saveStatus === "saving" ? (
        <>
          <svg className="animate-spin" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-6.2-8.6" />
          </svg>
          Saving...
        </>
      ) : (
        <span key={saveStatus} className={`inline-flex items-center gap-1.5 ${saveStatus === "saved" ? "animate-step-in" : ""}`}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          Saved
        </span>
      )}
    </span>
  );
}

function BackIcon({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={flip ? "M9 18l6-6-6-6" : "M15 18l-6-6 6-6"} />
    </svg>
  );
}

// Why this post exists, what it's built from, and what's left to fill.
// Lives in the right-hand panel on wide screens, under the post on narrow ones.
function WhyThisPost({ step, lines = [], onShow }: { step: UIStep; lines?: LineWhy[]; onShow?: (line: string) => void }) {
  return (
    <div className="flex flex-col gap-4">
      {lines.length > 0 && (
        <div className="flex flex-col gap-2.5 pb-4 border-b border-line">
          <span className="text-[12px] font-semibold tracking-wider text-muted">WHY THESE LINES WORK</span>
          {lines.map((l) => (
            <div key={l.line} className="flex flex-col gap-1.5 p-3.5 rounded-2xl border border-line">
              <span className="text-[14px] leading-snug text-slate border-b-2 border-dotted border-clay self-start">&ldquo;{l.line}&rdquo;</span>
              <span className="text-[15px] font-bold">{l.move}</span>
              <span className="text-[13px] leading-snug text-muted">{l.why}</span>
              {onShow && (
                <button onClick={() => onShow(l.line)} className="self-start mt-1 h-8 px-3 rounded-full border border-line text-[12px] font-semibold hover:bg-ivory">
                  Show me
                </button>
              )}
            </div>
          ))}
        </div>
      )}
      {step.purpose && <p className="text-[15px] leading-relaxed text-slate">{step.purpose}</p>}
      {step.phaseName && (
        <p className="text-[13px] leading-relaxed text-muted">
          <b className="font-semibold text-slate">{step.phaseName} phase.</b> {step.phaseObjective}
        </p>
      )}
      {step.goals.length > 0 && (
        <ul className="flex flex-col gap-2">
          {step.goals.map((g, i) => (
            <li key={i} className="flex gap-2.5 text-[14px] leading-relaxed text-muted">
              <span className="shrink-0 text-[#C9A9F5]">&bull;</span>
              <span>{g}</span>
            </li>
          ))}
        </ul>
      )}
      {step.persuasionElements.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {step.persuasionElements.map((el, i) => (
            <span key={i} className="px-2.5 py-1 rounded-full bg-agentWash text-[12px] font-semibold text-[#5B21B6]">
              {el}
            </span>
          ))}
        </div>
      )}
      <div className="flex items-center gap-1.5 text-[13px] text-muted pt-3 border-t border-line">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
        Built from: {step.copy?.source ?? "not written yet"}
      </div>
    </div>
  );
}

// The right-hand panel: tabs for the live checks and "why this post".
function SidePanel({
  tab,
  onTab,
  hasCopy,
  check,
  why,
}: {
  tab: "check" | "why";
  onTab: (t: "check" | "why") => void;
  hasCopy: boolean;
  check: React.ReactNode;
  why: React.ReactNode;
}) {
  const tabs: { id: "check" | "why"; label: string }[] = hasCopy
    ? [
        { id: "check", label: "Check" },
        { id: "why", label: "Why this post" },
      ]
    : [{ id: "why", label: "Why this post" }];
  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" aria-label="Post details" className="flex p-1 rounded-full bg-ivory border border-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => onTab(t.id)}
            className={`flex-1 h-9 rounded-full text-[14px] ${tab === t.id ? "bg-slate text-white font-semibold" : "text-muted font-medium hover:text-slate"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">{tab === "check" && hasCopy ? check : why}</div>
    </div>
  );
}

const VERDICT_PILL: Record<CheckRow["verdict"], { text: string; cls: string }> = {
  good: { text: "Looks good", cls: "bg-[#E8F5EC] text-[#166534]" },
  look: { text: "Worth a look", cls: "bg-warnBg text-warnFg" },
  fill: { text: "To fill", cls: "bg-[#FFF1DC] text-[#8A4B00] border border-dashed border-[#E8A33D]" },
};

// The copy chief's score from when the post was written, then the live
// checks, re-run on every edit.
function CheckPanel({
  copy,
  channel,
  allow,
  chief,
  others = [],
  onFix,
  fixDisabled = false,
  onRecheck,
  rechecking = false,
  onImprove,
  improving = false,
}: {
  copy: Record<string, string> | undefined;
  channel: string;
  allow: string;
  chief?: CopyChief;
  others?: OtherPost[];
  /** Asks Eos for one change (same as the Ask box). */
  onFix?: (instruction: string) => void;
  fixDisabled?: boolean;
  /** Re-scores the post with the copy chief. */
  onRecheck?: () => void;
  rechecking?: boolean;
  /** A full rewrite aiming for 9/10. */
  onImprove?: () => void;
  improving?: boolean;
}) {
  const rows = checkPost(copy, channel, allow, others);
  const hasScore = !!chief && chief.score >= 0;
  const fresh = hasScore && chief!.copyKey === copyKey(copy);
  const passed = hasScore && chief!.score >= CHIEF_PASS;
  const score = hasScore ? Math.max(0, Math.min(10, Math.round(chief!.score))) : 0;
  const ring = 2 * Math.PI * 32;
  return (
    <div className="flex flex-col gap-4">
      {hasScore && (
        <div className="flex items-center gap-4">
          <div className="relative w-[76px] h-[76px] shrink-0">
            <svg width="76" height="76" viewBox="0 0 76 76" role="img" aria-label={`Copy chief score ${score} out of 10`}>
              <circle cx="38" cy="38" r="32" fill="none" stroke="#E3E6E1" strokeWidth="7" />
              <circle
                cx="38"
                cy="38"
                r="32"
                fill="none"
                stroke={!fresh ? "#B9BEB7" : passed ? "#15803D" : "#C27803"}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${(ring * score) / 10} ${ring}`}
                transform="rotate(-90 38 38)"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[24px] font-bold">{score}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[16px] font-bold">
              {!fresh ? "Checked when it was written" : passed ? "Passed the copy chief" : "The copy chief wants a look"}
            </span>
            <span className="text-[13px] leading-snug text-muted">
              {!fresh
                ? "You've changed it since. The checks below are live."
                : chief!.rewritten
                  ? "Checked before you saw it, and rewritten once to fix what it found."
                  : "Checked before you saw it."}
            </span>
          </div>
        </div>
      )}
      {fresh && !passed && (
        <div className="flex flex-col gap-3 p-4 rounded-2xl bg-warnBg/60">
          <span className="text-[13px] font-semibold tracking-wide text-warnFg">WHAT TO FIX</span>
          <ol className="flex flex-col gap-3">
            {(chief!.notes?.length ? chief!.notes : chief!.problems.map((p) => ({ fix: p }) as { fix: string; quote?: string; why?: string })).slice(0, 4).map((n, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="shrink-0 w-6 h-6 rounded-full bg-white text-warnFg text-[12px] font-bold flex items-center justify-center">{i + 1}</span>
                <span className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-[14px] leading-snug text-slate">
                    <Emphasis text={n.fix} />
                  </span>
                  {n.quote && <span className="text-[13px] leading-snug text-muted italic">&ldquo;{n.quote}&rdquo;</span>}
                  {n.why && (
                    <span className="text-[13px] leading-snug text-[#5C4A1A]">
                      <Emphasis text={n.why} />
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ol>
          {onImprove && (
            <div className="flex flex-col gap-1.5 pt-1">
              <button
                onClick={onImprove}
                disabled={fixDisabled}
                className="self-start h-10 px-4 rounded-full bg-gradient-to-br from-clay to-pink text-white text-[14px] font-semibold inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-wait"
              >
                {improving && (
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M21 12a9 9 0 1 1-6.2-8.6" />
                  </svg>
                )}
                {improving ? "Rewriting..." : "Make it stronger"}
              </button>
              <span className="text-[12px] leading-snug text-muted">
                Writes up to 3 new drafts, scores each one, and keeps the best. About 30 seconds. Undo puts yours back.
              </span>
            </div>
          )}
        </div>
      )}
      {onRecheck && (!hasScore || !fresh) && (
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-ivory border border-line">
          <span className="flex-grow text-[13px] leading-snug text-muted">
            {hasScore ? "Edited since the last score. Get a fresh one." : "No copy chief score for this post yet."}
          </span>
          <button
            onClick={onRecheck}
            disabled={rechecking}
            className="shrink-0 h-9 px-3.5 rounded-full bg-slate text-white text-[13px] font-semibold disabled:opacity-60 disabled:cursor-wait"
          >
            {rechecking ? "Checking..." : hasScore ? "Check again" : "Get a score"}
          </button>
        </div>
      )}
      <div className="flex flex-col gap-2">
        {rows.map((r) => (
          <div key={r.id} className="flex flex-col gap-1 px-3.5 py-3 rounded-2xl border border-line">
            <div className="flex items-center gap-2.5">
              <span className="flex-grow text-[14px] font-medium">{r.name}</span>
              <span className={`shrink-0 px-2.5 py-1 rounded-full text-[12px] font-semibold ${VERDICT_PILL[r.verdict].cls}`}>
                {VERDICT_PILL[r.verdict].text}
              </span>
            </div>
            {r.note && <span className="text-[13px] leading-snug text-muted">{r.note}</span>}
            {onFix && fixFor(r) && (
              <button
                onClick={() => onFix(fixFor(r)!)}
                disabled={fixDisabled}
                className="self-start mt-1 h-8 px-3.5 rounded-full bg-slate text-white text-[12px] font-semibold disabled:opacity-50 disabled:cursor-wait"
              >
                Fix it
              </button>
            )}
          </div>
        ))}
      </div>
      <p className="text-[12px] leading-relaxed text-muted">
        We never make up results, quotes or numbers. Anything we don&apos;t know shows as a blank for you to fill.
      </p>
    </div>
  );
}

/** A green tick for a post marked as sent. */
function SentTick({ small = false }: { small?: boolean }) {
  const size = small ? 14 : 16;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <circle cx="12" cy="12" r="11" fill="#15803D" stroke="#F6F7F5" strokeWidth={small ? 2 : 0} />
      <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A date as a datetime-local input value, in the viewer's own time zone. */
function toLocalInput(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** What "Copy ..." calls each kind of post. */
const POST_NOUN: Record<string, string> = {
  email: "email",
  sms: "text",
  ad: "ad",
  social: "post",
  video: "script",
  store: "listing",
};

/**
 * Normal text with only the important words in bold. The copy chief marks
 * them with **double asterisks**. Older notes have no marks, so the words
 * they quote from the post are the bold part instead.
 */
function Emphasis({ text }: { text: string }) {
  const marked = /\*\*[^*]+\*\*/.test(text);
  const parts = marked ? text.split(/(\*\*[^*]+\*\*)/g) : text.split(/(“[^”]+”|"[^"]+")/g);
  return (
    <>
      {parts.map((p, i) => {
        if (marked && /^\*\*[^*]+\*\*$/.test(p)) return <b key={i} className="font-semibold text-slate">{p.slice(2, -2)}</b>;
        if (!marked && /^(“[^”]+”|"[^"]+")$/.test(p)) return <b key={i} className="font-semibold text-slate">{p}</b>;
        return <span key={i}>{p.replace(/\*\*/g, "")}</span>;
      })}
    </>
  );
}
