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
}: StepEditorProps) {
  const [instruction, setInstruction] = useState("");
  const [whyOpen, setWhyOpen] = useState(false);
  // Which field's winner button is mid-save, so a double click can't fire twice.
  const [winnerBusy, setWinnerBusy] = useState<string | null>(null);
  const [winnerError, setWinnerError] = useState<string | null>(null);

  // Reset per-step UI state (the dropdown, the draft instruction) each
  // time a different step opens, rather than carrying over whatever was
  // left expanded/typed on the previous one.
  useEffect(() => {
    setWhyOpen(false);
    setInstruction("");
    setWinnerError(null);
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

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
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

  return (
    <div
      aria-modal="true"
      role="dialog"
      aria-label={step.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 lg:p-8"
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-[#0F0C14]/55 backdrop-blur-sm cursor-default"
      />

      {/* Prev/Next — floating off the sides of the panel rather than inside
          it, so they read as "move between posts" and not as part of any
          one post's own controls. Hidden below sm: the panel goes full-
          bleed there and swipe is the primary way to move between posts
          on a touch screen anyway. */}
      {onPrev && <NavArrow direction="prev" onClick={onPrev} />}
      {onNext && <NavArrow direction="next" onClick={onNext} />}

      <div
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className="relative w-full h-full sm:h-auto sm:max-h-full max-w-[1400px] bg-paper rounded-none sm:rounded-[28px] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* panel header */}
        <div className="shrink-0 flex items-center justify-between px-5 sm:px-10 py-4 sm:py-6 border-b border-line/60">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: lane.bg, color: lane.fg }}
            >
              {lane.label}
            </span>
            <span className="font-mono text-xs text-muted">
              Step {stepNumber} of {totalSteps}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {/* Always visible, so after any edit you can see it's kept:
                "Saving..." while typing, then "Saved" with a tick. */}
            <span role="status" aria-live="polite" className="inline-flex items-center gap-2 text-[15px] sm:text-base font-semibold">
              {draft ? (
                <span className="text-muted text-[14px]">Saves when you write the campaign</span>
              ) : saveStatus === "saving" ? (
                <>
                  <svg className="animate-spin text-[#15803D]" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M21 12a9 9 0 1 1-6.2-8.6" />
                  </svg>
                  <span className="text-[#15803D]">Saving...</span>
                </>
              ) : (
                <span key={saveStatus} className={`inline-flex items-center gap-2 text-[#15803D] ${saveStatus === "saved" ? "animate-step-in" : ""}`}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  Saved
                </span>
              )}
            </span>
            {isCustom && onRemove && (
              <button
                onClick={() => {
                  if (window.confirm("Remove this post? This only removes it from this campaign.")) onRemove();
                }}
                className="hidden sm:inline text-[13px] font-semibold text-muted hover:text-[#B4342A]"
              >
                Remove this post
              </button>
            )}
            <button
              aria-label="Close"
              onClick={onClose}
              className="w-9 h-9 rounded-[10px] bg-ivory flex items-center justify-center text-muted"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* centered content column */}
        <div className="flex-grow min-h-0 overflow-y-auto flex justify-center px-5 sm:px-10 pt-9 sm:pt-12">
          <div
            key={step.templateStepId}
            className={`w-full max-w-[680px] flex flex-col items-center text-center gap-9 sm:gap-10 pb-12 ${navClass}`}
          >
            <div className="flex flex-col items-center gap-3.5">
              {isCustom && onTitleChange ? (
                <input
                  value={step.title}
                  onChange={(e) => onTitleChange(e.target.value)}
                  placeholder="Name this post"
                  aria-label="Post name"
                  className="font-serif text-[28px] sm:text-[34px] font-medium leading-[1.15] tracking-tight text-center bg-transparent border-b border-dashed border-line focus:border-slate outline-none px-1 max-w-full"
                />
              ) : (
                <h1 className="font-serif text-[28px] sm:text-[34px] font-medium leading-[1.15] tracking-tight">
                  {step.title}
                </h1>
              )}
              {isCustom && onRemove && (
                <button
                  onClick={() => {
                    if (window.confirm("Remove this post? This only removes it from this campaign.")) onRemove();
                  }}
                  className="sm:hidden text-[13px] font-semibold text-muted"
                >
                  Remove this post
                </button>
              )}
              <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
                <ClockIcon />
                Suggested send time:{" "}
                {step.scheduledAt.toLocaleString(undefined, {
                  weekday: "short",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </span>
            </div>

            {(step.phaseName || step.purpose || step.goals.length > 0) && (
              <div className="w-full max-w-[560px] flex flex-col">
                <button
                  onClick={() => setWhyOpen((v) => !v)}
                  aria-expanded={whyOpen}
                  className="self-center inline-flex items-center gap-2 rounded-full px-4 py-2"
                >
                  <ChevronIcon open={whyOpen} />
                  <span className="text-[13px] font-semibold text-muted">Why this step</span>
                  {!whyOpen && (
                    <span className="text-xs text-faint">
                      · {step.phaseName ? `${step.phaseName} phase` : ""}
                      {step.phaseName && step.angle ? " · " : ""}
                      {step.angle}
                    </span>
                  )}
                </button>

                {whyOpen && (
                  <div className="mt-4 pt-5 border-t border-line/60 flex flex-col items-center gap-4 text-left">
                    {step.phaseObjective && (
                      <p className="text-center max-w-[480px] text-sm leading-relaxed text-muted">
                        {step.phaseObjective}
                      </p>
                    )}
                    {step.purpose && (
                      <p className="text-[15px] leading-relaxed text-slate">{step.purpose}</p>
                    )}
                    {step.goals.length > 0 && (
                      <ul className="w-full flex flex-col gap-2">
                        {step.goals.map((g, i) => (
                          <li key={i} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
                            <span className="shrink-0 text-[#C9A9F5]">&bull;</span>
                            <span>{g}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {step.persuasionElements.length > 0 && (
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5">
                        {step.persuasionElements.map((el, i) => (
                          <span key={i} className="text-[11.5px] font-semibold text-clay">
                            {el}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <span className="text-xs text-faint">
              Built from: {step.copy?.source ?? "not written yet"}
            </span>

            {needs && (
              <span className="inline-flex px-3 py-1.5 rounded-full bg-warnBg text-warnFg text-[13px] leading-snug">
                {missingDetailsLabel(step.copy)}. Find the parts in [CAPS] below and type over them before you copy this step.
              </span>
            )}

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

            <div className="w-full flex flex-col gap-7 text-left">
              {step.fields.map((field) => {
                const value = step.copy?.[field.key] ?? "";
                const flash = flashKeys.includes(field.key);
                return (
                  <div
                    key={flash && ask?.state === "done" ? `${field.key}-${ask.nonce}` : field.key}
                    className={`flex flex-col gap-1.5 rounded-xl transition-opacity ${asking ? "opacity-50 motion-safe:animate-pulse" : ""} ${flash ? "cps-field-changed" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-faint">
                        {field.label}
                      </span>
                      {onToggleWinner && isWinnableField(field.key) && value.trim() && (
                        <WinnerButton
                          saved={!!isWinner?.(value)}
                          busy={winnerBusy === field.key}
                          blocked={sharedNeedsInput({ [field.key]: value })}
                          onClick={async (button) => {
                            const wasSaved = !!isWinner?.(value);
                            setWinnerBusy(field.key);
                            setWinnerError(null);
                            try {
                              await onToggleWinner({ key: field.key, label: field.label }, value);
                              // Confetti only when it becomes a winner, not when it's taken back out.
                              if (!wasSaved) burstConfetti(button);
                            } catch (err) {
                              setWinnerError(
                                err instanceof Error ? err.message : "Couldn't save that. Try again."
                              );
                            } finally {
                              setWinnerBusy(null);
                            }
                          }}
                        />
                      )}
                    </div>
                    {field.kind === "short" ? (
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => onFieldChange(field.key, e.target.value)}
                        placeholder="Not written yet"
                        // Inline style, not a Tailwind class: the site-wide
                        // `:focus-visible` rule in globals.css sets its own
                        // outline at the same CSS specificity as a
                        // `focus:outline-none` utility and comes later in
                        // the stylesheet, so it would otherwise win. These
                        // fields read as plain text either way (the caret
                        // is cue enough), so they opt out of that outline
                        // on purpose rather than failing to apply it.
                        style={{ outline: "none" }}
                        // `truncate` (overflow-hidden + text-overflow:ellipsis +
                        // whitespace-nowrap) so a value longer than the field is
                        // wide shows "…" when unfocused, instead of a plain
                        // <input>'s default raw clip (which just chops the text
                        // off mid-word with nothing to show more was cut).
                        // Clicking in still scrolls to reveal the full value.
                        className="w-full -mx-2 truncate rounded-md border-none bg-transparent px-2 py-1 text-[17px] font-semibold text-slate placeholder:font-normal placeholder:text-faint"
                      />
                    ) : (
                      <AutoGrowTextarea
                        value={value}
                        onChange={(v) => onFieldChange(field.key, v)}
                        placeholder="Not written yet"
                        className="w-full -mx-2 resize-none rounded-md border-none bg-transparent px-2 py-1 text-[16px] leading-[1.7] text-slate placeholder:text-faint"
                      />
                    )}
                    {field.key === "visual" && !isEmail && slots[0] && <div className="mt-2">{slotEl(slots[0].id, "")}</div>}
                  </div>
                );
              })}

              {winnerError && <div className="text-xs text-dangerFg">{winnerError}</div>}

              {/* Ads saved before they had an image idea field still get a picture */}
              {!isEmail && slots[0] && !step.fields.some((f) => f.key === "visual") && (
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-faint">Image</span>
                  {slotEl(slots[0].id, "")}
                </div>
              )}

              {isEmail && hasBody && (
                <div className="flex flex-col gap-2.5 pt-2 border-t border-line/60">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-faint pt-5">Pictures in this email</span>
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
          </div>
        </div>

        {/* Bottom bar, pinned to the panel not the page: "Write this one"
            for a step that's never been generated, the Ask Campeos bar
            once it has copy to work with. */}
        <div className="shrink-0 flex justify-center px-5 sm:px-10 py-4 sm:py-5 border-t border-line/60 bg-paper">
          <div className="w-full max-w-[680px] flex flex-col gap-2.5">
            {!hasCopy ? (
              <>
                <button
                  onClick={onWriteThisOne}
                  disabled={!onWriteThisOne || writingThisOne}
                  className="h-12 rounded-2xl bg-gradient-to-br from-clay to-pink text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-wait"
                >
                  {writingThisOne ? "Writing..." : "Write this one"}
                </button>
                <div className="text-[11px] leading-snug text-faint text-center">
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
                </div>
                <div className="flex items-center gap-2 min-h-12 pl-4 pr-1.5 py-1.5 border border-line rounded-2xl bg-ivory/60">
                  <input
                    type="text"
                    value={instruction}
                    onChange={(e) => setInstruction(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    placeholder={variationPending ? "Working on your change..." : "Tell Campeos what to write or change..."}
                    disabled={variationPending}
                    className="flex-grow min-w-0 border-none outline-none text-[14px] bg-transparent"
                  />
                  <button
                    aria-label="Send"
                    onClick={send}
                    disabled={variationPending}
                    className="shrink-0 w-9 h-9 rounded-[11px] bg-gradient-to-br from-clay to-pink text-white flex items-center justify-center disabled:opacity-50"
                  >
                    <SendIcon />
                  </button>
                </div>
                <div className="text-[11px] leading-snug text-faint text-center">
                  It already knows this offer, your winning copy, and why this step exists. No need to explain.
                </div>
              </>
            )}
          </div>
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
}: {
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
      className={`shrink-0 inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-xs font-semibold border transition-colors disabled:opacity-50 ${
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
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  return (
    <textarea
      ref={ref}
      rows={1}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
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
          <span className="text-muted"> · rewriting this post, a few seconds</span>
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

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8A9089" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
    </svg>
  );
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

// Prev/Next — floats just outside the panel on either side (desktop and
// up only; see isOpen effect above for the matching arrow-key handling,
// and onTouchStart/onTouchMove/onTouchEnd on the panel for the swipe
// equivalent on touch). A frosted glass circle over the dimmed backdrop,
// same visual language as the dialog it sits beside.
function NavArrow({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous post" : "Next post"}
      onClick={onClick}
      className={`hidden sm:flex fixed top-1/2 -translate-y-1/2 z-[60] w-12 h-12 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-white/60 text-slate shadow-[0_12px_32px_-10px_rgba(23,19,31,.45)] transition-all duration-200 hover:scale-110 hover:bg-white active:scale-95 ${
        direction === "prev" ? "left-4 lg:left-8" : "right-4 lg:right-8"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={direction === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}
function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#8A9089"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
    >
      <path d="M6 9l6 6 6-6" />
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
