import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function BonusVsDiscountSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="A bonus beats a big discount" fontFamily={HAND_FONT}>
        <text x="24" y="32" fontSize="22" fill={ink}>{"A BONUS BEATS A BIG DISCOUNT"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="190" cy="128" r="18" />
          <path d="M182 133Q190 141 198 133" />
          <path d="M190 146V200M190 160L168 190M190 160L214 176M172 238L190 200L208 238" />
          <g stroke={acc}>
            <rect x="214" y="160" width="40" height="32" rx="3" />
            <rect x="210" y="152" width="48" height="9" rx="2" />
            <path d="M234 152V192M234 152C226 140 218 148 234 152C250 148 242 140 234 152" />
          </g>
          <path d="M355 140L405 166L355 192" stroke={acc} strokeWidth="5" />
          <circle cx="570" cy="128" r="18" />
          <path d="M562 137Q570 129 578 137" />
          <path d="M570 146V200M548 190L570 160L592 190M552 238L570 200L588 238" />
          <circle cx="660" cy="180" r="22" />
          <path d="M660 180V166M660 180H670" />
          <ellipse cx="570" cy="60" rx="126" ry="24" />
          <circle cx="546" cy="100" r="4" />
          <circle cx="540" cy="90" r="2.5" />
        </g>
        <circle cx="184" cy="124" r="2" fill={ink} />
        <circle cx="196" cy="124" r="2" fill={ink} />
        <circle cx="564" cy="124" r="2" fill={ink} />
        <circle cx="576" cy="124" r="2" fill={ink} />
        <text x="570" y="65" textAnchor="middle" fontSize="14" fill={ink}>{"I'LL WAIT FOR THE NEXT SALE..."}</text>
        <text x="190" y="282" textAnchor="middle" fontSize="17" fill={ink}>{"BONUS"}</text>
        <text x="570" y="282" textAnchor="middle" fontSize="17" fill={ink}>{"BIG DISCOUNT"}</text>
        <text x="190" y="304" textAnchor="middle" fontSize="13.5" fill={quiet}>{"your price stays the same"}</text>
        <text x="570" y="304" textAnchor="middle" fontSize="13.5" fill={quiet}>{"your list learns to wait"}</text>
      </svg>
    </Sketch>
  );
}
