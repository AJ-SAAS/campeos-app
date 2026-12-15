import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function CoachesParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a coach's launch" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A COACH'S LAUNCH"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="60" y="82" width="52" height="60" rx="4" /><rect x="74" y="76" width="24" height="12" rx="3" /><path d="M70 104H102M70 116H102M70 128H92" /><rect x="215" y="78" width="36" height="64" rx="6" /><path d="M227 132H239" /><path d="M261 92Q269 102 261 112M269 86Q281 102 269 118" stroke={acc} /><rect x="350" y="82" width="60" height="56" rx="4" /><path d="M350 98H410M365 74V88M395 74V88M350 114H410M370 98V138M390 98V138" /><path d="M492 84H562Q573 84 573 95V119Q573 130 562 130H521L505 145L508 130H492Q481 130 481 119V95Q481 84 492 84Z" /><path d="M654 82H694V100A20 20 0 0 1 654 100Z" stroke={acc} /><path d="M654 88H644Q644 104 658 108M694 88H704Q704 104 690 108M674 120V132M660 138H688" />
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
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE OFFER"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"SALES CALLS"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE CALENDAR"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"YOUR VOICE"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE WINNERS"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what you coach"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"why they buy"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"4 promos a year"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"sounds like you"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"keep what sold"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"PROMOS THAT FILL CALLS"}</text>
      </svg>
    </Sketch>
  );
}
