import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function BookACallParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a book-a-call campaign" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A BOOK-A-CALL CAMPAIGN"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M72 142V106M72 106V90Q72 84 78 84Q84 84 84 90V104M84 90V80Q84 74 90 74Q96 74 96 80V104M96 84Q96 78 102 78Q108 78 108 84V108Q108 142 86 142H72" /><path d="M52 84L60 90M48 100H58" stroke={acc} /><path d="M198 84H268Q279 84 279 95V119Q279 130 268 130H227L211 145L214 130H198Q187 130 187 119V95Q187 84 198 84Z" /><rect x="350" y="82" width="60" height="56" rx="4" /><path d="M350 98H410M365 74V88M395 74V88M350 114H410M370 98V138M390 98V138" /><rect x="509" y="78" width="36" height="64" rx="6" /><path d="M521 132H533" /><path d="M555 92Q563 102 555 112M563 86Q575 102 563 118" stroke={acc} /><path d="M700 110A26 26 0 1 1 688 88" /><path d="M680 82L690 88L684 98" /><path d="M648 110A26 26 0 0 0 694 128" stroke={acc} />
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
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE INVITE"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE PROOF"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE SLOTS"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE CALL"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE FOLLOW-UP"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who it's for"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"a client story"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"real limits"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"show-up reminders"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"after the call"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"BOOKED CALLS"}</text>
      </svg>
    </Sketch>
  );
}
