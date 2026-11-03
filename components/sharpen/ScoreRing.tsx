"use client";

/** The score in a gradient ring that fills as it counts up. */
export function ScoreRing({ value }: { value: number }) {
  const C = 2 * Math.PI * 80;
  return (
    <svg width="184" height="184" viewBox="0 0 184 184" role="img" aria-label={`Score ${value} out of 100`} className="shrink-0">
      <defs>
        <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <circle cx="92" cy="92" r="80" fill="#FFFFFF" fillOpacity="0.85" stroke="#EFE7FB" strokeWidth="14" />
      <circle
        cx="92"
        cy="92"
        r="80"
        fill="none"
        stroke="url(#ring-grad)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={`${(C * Math.min(100, value)) / 100} ${C}`}
        transform="rotate(-90 92 92)"
      />
      <text x="92" y="104" textAnchor="middle" fontFamily="Newsreader, serif" fontSize="60" fill="#13171A">
        {value}
      </text>
      <text x="92" y="128" textAnchor="middle" fontSize="13" fill="#8A9089" fontWeight="600">
        out of 100
      </text>
    </svg>
  );
}
