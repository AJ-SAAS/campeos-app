"use client";

import type { OfferCardModel } from "@/lib/sharpen/logic";
import type { LeverKey } from "@/lib/sharpen/types";

// The offer as buyers would see it, built from the Offer Sharpener's
// picks. `hot` lights up the part the current step just changed.
export function OfferCardView({
  card,
  price,
  name,
  hot,
  big = false,
  reveal,
}: {
  card: OfferCardModel;
  price: string;
  name?: string;
  hot?: LeverKey | null;
  big?: boolean;
  /** When set, each line slides in one after another as it turns true
   * (the reveal). Left out, everything just shows. */
  reveal?: boolean;
}) {
  const glow = (k: LeverKey) => (hot === k ? "bg-agentWash" : "bg-transparent");
  let n = 0;
  // Staggered fade-up for the reveal. Each call is the next line down.
  const fx = (): React.CSSProperties | undefined => {
    if (reveal === undefined) return undefined;
    const i = n++;
    return {
      opacity: reveal ? 1 : 0,
      transform: reveal ? "none" : "translateY(10px)",
      transition: "opacity .5s ease, transform .5s cubic-bezier(.2,.8,.2,1)",
      transitionDelay: reveal ? `${250 + i * 110}ms` : "0ms",
    };
  };
  return (
    <div className={`flex flex-col ${big ? "gap-4" : "gap-3"}`}>
      {name && <div style={fx()} className="text-xs font-bold uppercase tracking-wider text-clay">{name}</div>}
      <div style={fx()} className={`-mx-1.5 px-1.5 py-1 rounded-lg transition-colors duration-500 ${glow("dream")}`}>
        <div
          className={`font-serif leading-tight tracking-tight ${
            card.upgraded ? (big ? "text-4xl text-slate" : "text-[27px] text-slate") : "text-lg text-faint"
          }`}
        >
          {card.head}
        </div>
      </div>
      {card.sub && (
        <div style={fx()} className={`-mx-1.5 -mt-2 px-1.5 py-0.5 rounded-lg font-semibold text-muted transition-colors duration-500 ${big ? "text-lg" : "text-[15px]"} ${glow("speed")}`}>
          {card.sub}
        </div>
      )}
      {card.proof && (
        <div style={fx()} className={`-mx-1.5 px-1.5 py-1 rounded-lg flex items-center gap-2 text-sm font-semibold text-muted transition-colors duration-500 ${glow("proof")}`}>
          <Star />
          {card.proof}
        </div>
      )}
      {card.bullets.length > 0 && (
        <div className="flex flex-col gap-1">
          {card.bullets.map((b, i) => (
            <div
              key={i}
              style={fx()}
              className={`-mx-1.5 px-1.5 py-1 rounded-lg flex items-start gap-2.5 text-slate transition-colors duration-500 ${big ? "text-base" : "text-[14.5px]"} ${
                (hot === "effort" && i === 0) || (hot === "bonus" && b.startsWith("Bonus")) ? "bg-agentWash" : ""
              }`}
            >
              <Check />
              <span>{b}</span>
            </div>
          ))}
        </div>
      )}
      {card.badge && (
        <div style={fx()} className={`flex items-center gap-2.5 p-3 rounded-xl bg-agentWash ${hot === "guarantee" ? "ring-2 ring-clay" : ""}`}>
          <Shield />
          <span className="text-sm font-semibold text-slate">{card.badge}</span>
        </div>
      )}
      <div style={fx()} className="flex flex-col gap-2 pt-3 border-t border-[#F0EBF7]">
        <span className={`${big ? "text-2xl" : "text-xl"} font-extrabold`}>{price || "Price not set"}</span>
        {card.chips.length > 0 && (
          <div className="flex flex-col gap-1.5">
            {card.chips.map((c, i) => (
              <div
                key={i}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFF6EF] text-[#9A3412] text-[13px] font-semibold leading-snug ${
                  (hot === "scarcity" && i === 0) || (hot === "urgency" && i === card.chips.length - 1) ? "ring-2 ring-clay" : ""
                }`}
              >
                <Clock />
                <span>{c}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Clock() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 mt-0.5">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function Star() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true" className="shrink-0">
      <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
    </svg>
  );
}

function Shield() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}
