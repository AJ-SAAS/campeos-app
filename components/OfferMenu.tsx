"use client";

import { useEffect, useRef, useState } from "react";

// The "..." menu on a saved offer: Edit and Delete tucked away so the
// card stays clean. Closes on outside click, Escape, or picking an item.
export function OfferMenu({ name, onEdit, onDelete }: { name: string; onEdit: () => void; onDelete: () => void }) {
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

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`More options for ${name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        className="w-8 h-8 rounded-full inline-flex items-center justify-center text-muted hover:bg-agentWash hover:text-clay focus:outline-none focus-visible:ring-2 focus-visible:ring-clay/30"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="1.9" />
          <circle cx="12" cy="12" r="1.9" />
          <circle cx="19" cy="12" r="1.9" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-9 z-20 min-w-[130px] py-1.5 rounded-xl bg-white border border-line shadow-[0_12px_32px_-12px_rgba(23,19,31,.3)]"
        >
          <button
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onEdit();
            }}
            className="w-full text-left px-3.5 py-2 text-sm font-medium hover:bg-agentWash"
          >
            Edit
          </button>
          <button
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            className="w-full text-left px-3.5 py-2 text-sm font-medium text-dangerFg hover:bg-agentWash"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
