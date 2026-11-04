"use client";

import { useEffect, useRef } from "react";
import { Mascot } from "@/components/mascot/Mascot";
import { AGENT_NAME } from "@/lib/brand";
import { burstConfetti } from "@/lib/confetti";

// The "your campaign is ready" moment, shown once when a full write
// finishes with every post in. Without it the banner just disappeared and
// the page looked the same as before, so nothing said "you're done."
// Big confetti from the card (skipped for reduced motion — see
// lib/confetti.ts), then one clear next step.
export function CampaignReady({
  postCount,
  offerName,
  campaignType,
  onClose,
}: {
  postCount: number;
  offerName: string;
  campaignType: string;
  onClose: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // The parent passes a fresh onClose every render; read it through a ref
  // so the confetti fires once on open, not again on every re-render.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const el = cardRef.current;
    // Starts just after the card has popped in and the mascot has drawn
    // its first frame (that first frame can briefly stall a slower
    // machine, which would otherwise swallow the start of the burst).
    const timers = [350, 650, 1000].map((ms, i) =>
      setTimeout(() => burstConfetti(el, { count: i === 0 ? 70 : 45, scale: i === 0 ? 3.4 : 2.6 }), ms)
    );
    buttonRef.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", esc);
    return () => {
      timers.forEach(clearTimeout);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(23,19,31,0.45)] backdrop-blur-[2px] cps-ready-fade"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="campaign-ready-title"
        className="relative w-full max-w-[420px] rounded-3xl bg-white px-7 pt-6 pb-7 text-center shadow-[0_30px_80px_-20px_rgba(59,31,209,0.45)] cps-ready-pop overflow-hidden"
      >
        <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#3B1FD1] via-[#9B1FD6] to-[#E0109F]" />
        <div className="flex justify-center -mt-1 mb-1">
          <Mascot noFlat size={150} fit={1.05} centered glow={false} bubble={false} restless={false} mood="happy" hopKey={1} label={AGENT_NAME} />
        </div>
        <div className="text-[12px] font-bold uppercase tracking-wider text-[#7C3AED]">{campaignType}</div>
        <h2 id="campaign-ready-title" className="font-serif text-[30px] font-medium tracking-tight leading-tight mt-1">
          Your campaign is ready
        </h2>
        <p className="text-[15px] text-muted mt-2 leading-relaxed">
          All {postCount} {postCount === 1 ? "post is" : "posts are"} written for <b className="text-slate">{offerName || "your offer"}</b>.
          Tap any post to read it, change it, or copy it.
        </p>
        <button
          ref={buttonRef}
          onClick={onClose}
          className="mt-6 w-full h-12 rounded-xl text-white text-[15px] font-bold bg-gradient-to-r from-[#3B1FD1] to-[#E0109F] hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E6D6FC]"
        >
          See my campaign
        </button>
      </div>
      <style>{`
        @keyframes cps-ready-fade{from{opacity:0}to{opacity:1}}
        @keyframes cps-ready-pop{0%{opacity:0;transform:translateY(14px) scale(.92)}60%{opacity:1;transform:translateY(-3px) scale(1.02)}100%{transform:none}}
        .cps-ready-fade{animation:cps-ready-fade .25s ease both}
        .cps-ready-pop{animation:cps-ready-pop .5s cubic-bezier(.2,.8,.3,1.1) both}
        @media (prefers-reduced-motion: reduce){.cps-ready-fade,.cps-ready-pop{animation:none}}
      `}</style>
    </div>
  );
}
