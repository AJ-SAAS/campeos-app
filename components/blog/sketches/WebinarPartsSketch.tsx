import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function WebinarPartsSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="Five parts add up to a launch that sells" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A WEBINAR LAUNCH THAT SELLS"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="86" cy="100" r="24" /><path d="M76 122V134H96V122M78 142H94" /><path d="M44 100H52M120 100H128M86 62V70M58 72L64 78M114 72L108 78" stroke={acc} /><rect x="199" y="88" width="68" height="46" rx="3" /><path d="M199 88L233 114L267 88" /><circle cx="380" cy="112" r="26" /><path d="M380 112V96M380 112H392M354 88Q350 76 364 80M406 88Q410 76 396 80M364 136L358 146M396 136L402 146" /><rect x="493" y="82" width="68" height="46" rx="3" /><path d="M507 128L499 146M547 128L555 146" /><path d="M503 118L519 106L531 112L551 94" stroke={acc} /><path d="M700 110A26 26 0 1 1 688 88" /><path d="M680 82L690 88L684 98" /><path d="M668 100L684 110L668 120Z" stroke={acc} />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M222 282H250M222 294H250" />
          <path d="M270 308Q350 300 430 308T600 306" stroke={acc} />
        </g>
        
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE PROMISE"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"INVITES"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"REMINDERS"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE PITCH"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE CLOSE"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"why they sign up"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who signs up"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who shows up"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who buys live"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who buys after"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"A LAUNCH THAT SELLS"}</text>
      </svg>
    </Sketch>
  );
}
