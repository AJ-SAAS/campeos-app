import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function LeadMagnetParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a lead magnet sequence" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A LEAD MAGNET SEQUENCE"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M62 84V112A24 24 0 0 0 110 112V84H96V112A10 10 0 0 1 76 112V84Z" /><path d="M62 94H76M96 94H110" stroke={acc} /><rect x="199" y="88" width="68" height="46" rx="3" /><path d="M199 88L233 114L267 88" /><path d="M380 80L388 100L409 101L392 114L398 135L380 122L362 135L368 114L351 101L372 100Z" stroke={acc} /><path d="M492 84H562Q573 84 573 95V119Q573 130 562 130H521L505 145L508 130H492Q481 130 481 119V95Q481 84 492 84Z" /><rect x="650" y="80" width="48" height="64" rx="2" /><path d="M650 80L672 88V150L650 144Z" />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M222 282H250M222 294H250" />
          <path d="M270 308Q350 300 430 308T600 306" stroke={acc} />
        </g>
        <circle cx="509" cy="107" r="2.5" fill={ink} /><circle cx="527" cy="107" r="2.5" fill={ink} /><circle cx="545" cy="107" r="2.5" fill={ink} />
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE FREEBIE"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE DELIVERY"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE QUICK WIN"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE STORY"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE OFFER"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"one small problem"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"email 1, right away"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"a result in a day"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"why it works"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"the next step"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"NEW LEADS WHO BUY"}</text>
      </svg>
    </Sketch>
  );
}
