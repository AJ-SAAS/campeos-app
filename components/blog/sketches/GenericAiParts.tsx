import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function GenericAiParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="Why ai copy sounds generic" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"WHY AI COPY SOUNDS GENERIC"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="60" y="82" width="52" height="60" rx="4" /><rect x="74" y="76" width="24" height="12" rx="3" /><path d="M70 104H102M70 116H102M70 128H92" /><path d="M198 84H268Q279 84 279 95V119Q279 130 268 130H227L211 145L214 130H198Q187 130 187 119V95Q187 84 198 84Z" /><path d="M360 82H400V100A20 20 0 0 1 360 100Z" stroke={acc} /><path d="M360 88H350Q350 104 364 108M400 88H410Q410 104 396 108M380 120V132M366 138H394" /><circle cx="527" cy="110" r="28" /><path d="M513 110L523 122L543 97" stroke={acc} /><path d="M639 84H709Q720 84 720 95V119Q720 130 709 130H668L652 145L655 130H639Q628 130 628 119V95Q628 84 639 84Z" />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M222 282H250M222 294H250" />
          <path d="M270 308Q350 300 430 308T600 306" stroke={acc} />
        </g>
        <circle cx="215" cy="107" r="2.5" fill={ink} /><circle cx="233" cy="107" r="2.5" fill={ink} /><circle cx="251" cy="107" r="2.5" fill={ink} /><circle cx="656" cy="107" r="2.5" fill={ink} /><circle cx="674" cy="107" r="2.5" fill={ink} /><circle cx="692" cy="107" r="2.5" fill={ink} />
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"A THIN BRIEF"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"NO BUYER WORDS"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"NO WINNERS"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"NO GRADING"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"NO VOICE"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"one line in"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"it guesses"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"starts from zero"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"first draft ships"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"sounds like no one"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"COPY ANYONE COULD WRITE"}</text>
      </svg>
    </Sketch>
  );
}
