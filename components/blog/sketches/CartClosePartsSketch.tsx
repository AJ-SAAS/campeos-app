import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function CartClosePartsSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="Five parts add up to a close that sells" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A CLOSE THAT SELLS"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="60" y="82" width="52" height="60" rx="4" /><rect x="74" y="76" width="24" height="12" rx="3" /><path d="M70 104H102M70 116H102M70 128H92" /><circle cx="233" cy="110" r="28" /><path d="M233 94V114" stroke={acc} /><path d="M346 96V138M368 96V138M392 96V138M414 96V138M340 108H420M340 128H420M342 100L346 90L350 100M364 100L368 90L372 100M388 100L392 90L396 100M410 100L414 90L418 100" /><circle cx="527" cy="110" r="28" /><rect x="644" y="82" width="60" height="56" rx="4" /><path d="M644 98H704M659 74V88M689 74V88" /><path d="M662 106L686 132M686 106L662 132" stroke={acc} />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M232 282H260M232 294H260" />
          <path d="M280 308Q360 300 440 308T610 306" stroke={acc} />
        </g>
        <circle cx="233" cy="125" r="3" fill={acc} /><text x="527" y="116" textAnchor="middle" fontSize="18" fill={ink}>72H</text>
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE BRIEF"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE REASON"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"FENCE-SITTERS"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"72 HOURS"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"LAST DAY"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what ends, when"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"why it ends"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who's undecided"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what goes when"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"when they decide"}</text>
        <text x="280" y="298" fontSize="28" fill={ink}>{"A CLOSE THAT SELLS"}</text>
      </svg>
    </Sketch>
  );
}
