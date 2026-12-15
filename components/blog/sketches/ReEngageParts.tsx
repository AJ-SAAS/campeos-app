import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function ReEngageParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a re-engagement campaign" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A RE-ENGAGEMENT CAMPAIGN"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="52" y="88" width="68" height="46" rx="3" /><path d="M52 88L86 114L120 88" /><path d="M106 70H118L106 82H118" stroke={acc} /><path d="M198 84H268Q279 84 279 95V119Q279 130 268 130H227L211 145L214 130H198Q187 130 187 119V95Q187 84 198 84Z" /><path d="M380 80L388 100L409 101L392 114L398 135L380 122L362 135L368 114L351 101L372 100Z" stroke={acc} /><path d="M513 142V106M513 106V90Q513 84 519 84Q525 84 525 90V104M525 90V80Q525 74 531 74Q537 74 537 80V104M537 84Q537 78 543 78Q549 78 549 84V108Q549 142 527 142H513" /><path d="M493 84L501 90M489 100H499" stroke={acc} /><rect x="650" y="80" width="48" height="64" rx="2" /><path d="M650 80L672 88V150L650 144Z" />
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
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"FIND THEM"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"SAY HELLO"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"GIVE VALUE"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"ASK"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"CLEAN UP"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"no opens in 90 days"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"a real check-in"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"something useful"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"stay or go?"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"remove the rest"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"A LIST THAT LISTENS"}</text>
      </svg>
    </Sketch>
  );
}
