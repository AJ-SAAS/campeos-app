"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Campaign } from "@/lib/firebase/campaigns";
import { getTemplate } from "@/lib/templates";

// Shown in the builder header once an offer is picked: every campaign that
// exists for that offer (across every template, not just the one
// currently open, so switching offers doesn't silently strand the user on
// the wrong campaign type), plus a way to start another one. Clicking an
// existing entry navigates straight to it; the open campaign gets a
// checkmark. "New campaign with this offer" goes to the template gallery
// with this offer carried along, so picking a type doesn't mean re-typing
// the offer from scratch.
export function CampaignSelector({
  campaigns,
  currentId,
  newHref,
  onPick,
}: {
  campaigns: Campaign[];
  currentId: string | null;
  /** Omitted when the current offer isn't a saved one (nothing to carry
   * across to a new campaign type) — hides the "+ New" row entirely. */
  newHref?: string;
  onPick: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  if (campaigns.length === 0 && !newHref) return null;

  function nameFor(c: Campaign): string {
    try {
      return getTemplate(c.templateId).name;
    } catch {
      return c.title || "Campaign";
    }
  }

  const label = campaigns.length > 1 ? `${campaigns.length} campaigns for this offer` : "This offer's campaigns";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center gap-1 text-sm font-semibold text-[#5B21B6] hover:underline"
      >
        {label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute left-0 top-7 z-20 min-w-[250px] py-1.5 rounded-xl bg-white border border-line shadow-[0_12px_32px_-12px_rgba(23,19,31,.3)]"
        >
          {campaigns.map((c) => {
            const live = c.id === currentId;
            const when = new Date(c.eventDate).toLocaleDateString(undefined, { month: "short", day: "numeric" });
            return (
              <button
                key={c.id}
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  if (!live) onPick(c.id);
                }}
                className={`w-full flex items-center justify-between gap-2 text-left px-3.5 py-2 text-sm hover:bg-agentWash ${
                  live ? "font-semibold" : "font-medium"
                }`}
              >
                <span className="truncate">
                  {nameFor(c)} <span className="text-muted font-normal">· {when}</span>
                </span>
                {live && <span className="shrink-0 text-[#5B21B6]">✓</span>}
              </button>
            );
          })}
          {newHref && (
            <>
              {campaigns.length > 0 && <div role="separator" className="my-1 border-t border-line" />}
              <Link
                href={newHref}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-[#5B21B6] hover:bg-agentWash"
              >
                <span aria-hidden="true" className="text-base leading-none">
                  +
                </span>
                New campaign with this offer
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
