import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function WinBackParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a win-back campaign" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A WIN-BACK CAMPAIGN"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M86 136C46 106 60 70 86 93C112 70 126 106 86 136Z" stroke={acc} /><path d="M198 84H268Q279 84 279 95V119Q279 130 268 130H227L211 145L214 130H198Q187 130 187 119V95Q187 84 198 84Z" /><rect x="352" y="98" width="56" height="40" rx="3" /><rect x="346" y="86" width="68" height="12" rx="3" /><path d="M380 86V138M380 86C367 68 353 80 380 86C407 80 393 68 380 86" /><rect x="497" y="82" width="60" height="56" rx="4" /><path d="M497 98H557M512 74V88M542 74V88M497 114H557M517 98V138M537 98V138" /><rect x="650" y="80" width="48" height="64" rx="2" /><path d="M650 80L672 88V150L650 144Z" />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M222 282H250M222 294H250" />
          <path d="M270 308Q350 300 430 308T600 306" stroke={acc} />
        </g>
        <circle cx="215" cy="107" r="2.5" fill={ink} /><circle cx="233" cy="107" r="2.5" fill={ink} /><circle cx="251" cy="107" r="2.5" fill={ink} />
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE REASON"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE CHECK-IN"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE INVITE BACK"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE DEADLINE"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE GOODBYE"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"why they left"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"a real question"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"a reason to return"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"a real end date"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"clean the list"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"CUSTOMERS WHO COME BACK"}</text>
      </svg>
    </Sketch>
  );
}
