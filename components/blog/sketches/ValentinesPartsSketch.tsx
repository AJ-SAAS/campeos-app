import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function ValentinesPartsSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="Five parts add up to a sale that sells" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A VALENTINE'S SALE THAT SELLS"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M86 136C46 106 60 70 86 93C112 70 126 106 86 136Z" stroke={acc} /><rect x="205" y="98" width="56" height="40" rx="3" /><rect x="199" y="86" width="68" height="12" rx="3" /><path d="M233 86V138M233 86C220 68 206 80 233 86C260 80 246 68 233 86" /><path d="M345 84H415Q426 84 426 95V119Q426 130 415 130H374L358 145L361 130H345Q334 130 334 119V95Q334 84 345 84Z" /><rect x="497" y="82" width="60" height="56" rx="4" /><path d="M497 98H557M512 74V88M542 74V88M497 114H557M517 98V138M537 98V138" /><circle cx="674" cy="110" r="28" /><path d="M660 110L670 122L690 97" stroke={acc} />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M232 282H260M232 294H260" />
          <path d="M280 308Q360 300 440 308T610 306" stroke={acc} />
        </g>
        <circle cx="362" cy="107" r="2.5" fill={ink} /><circle cx="380" cy="107" r="2.5" fill={ink} /><circle cx="398" cy="107" r="2.5" fill={ink} />
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE ANGLE"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE REASON"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"BUYER WORDS"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE WEEK"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE GRADE"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"why it fits you"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"not just 20% off"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"how they talk"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"Feb 8 to 14"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"cheesy or not"}</text>
        <text x="280" y="298" fontSize="28" fill={ink}>{"A SALE THAT SELLS"}</text>
      </svg>
    </Sketch>
  );
}
