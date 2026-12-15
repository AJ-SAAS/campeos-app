import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function LowTicketParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a low-ticket sequence" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A LOW-TICKET SEQUENCE"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M56 86H94L118 110L94 134H56Z" /><circle cx="70" cy="110" r="5" stroke={acc} /><path d="M233 80L241 100L262 101L245 114L251 135L233 122L215 135L221 114L204 101L225 100Z" stroke={acc} /><path d="M345 84H415Q426 84 426 95V119Q426 130 415 130H374L358 145L361 130H345Q334 130 334 119V95Q334 84 345 84Z" /><path d="M553 110A26 26 0 1 1 541 88" /><path d="M533 82L543 88L537 98" /><path d="M501 110A26 26 0 0 0 547 128" stroke={acc} /><rect x="650" y="80" width="48" height="64" rx="2" /><path d="M650 80L672 88V150L650 144Z" />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M222 282H250M222 294H250" />
          <path d="M270 308Q350 300 430 308T600 306" stroke={acc} />
        </g>
        <circle cx="362" cy="107" r="2.5" fill={ink} /><circle cx="380" cy="107" r="2.5" fill={ink} /><circle cx="398" cy="107" r="2.5" fill={ink} />
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE PRICE"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE QUICK WIN"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE PROOF"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE NUDGE"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE NEXT OFFER"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"easy yes"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"a result fast"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"it works"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"before it ends"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"the bigger step"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"BUYERS, NOT JUST LEADS"}</text>
      </svg>
    </Sketch>
  );
}
