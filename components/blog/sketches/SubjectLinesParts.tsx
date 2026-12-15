import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function SubjectLinesParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a subject line that gets opened" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A SUBJECT LINE THAT GETS OPENED"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M51 84H121Q132 84 132 95V119Q132 130 121 130H80L64 145L67 130H51Q40 130 40 119V95Q40 84 51 84Z" /><circle cx="233" cy="100" r="24" /><path d="M223 122V134H243V122M225 142H241" /><path d="M191 100H199M267 100H275M233 62V70M205 72L211 78M261 72L255 78" stroke={acc} /><circle cx="380" cy="110" r="28" /><path d="M380 110V92M380 110H394" stroke={acc} /><circle cx="527" cy="110" r="28" /><path d="M513 110L523 122L543 97" stroke={acc} /><path d="M654 82H694V100A20 20 0 0 1 654 100Z" stroke={acc} /><path d="M654 88H644Q644 104 658 108M694 88H704Q704 104 690 108M674 120V132M660 138H688" />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M222 282H250M222 294H250" />
          <path d="M270 308Q350 300 430 308T600 306" stroke={acc} />
        </g>
        <circle cx="68" cy="107" r="2.5" fill={ink} /><circle cx="86" cy="107" r="2.5" fill={ink} /><circle cx="104" cy="107" r="2.5" fill={ink} />
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THEIR WORDS"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"ONE IDEA"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"A REASON NOW"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE TEST"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE WINNERS"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"sounds like them"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"not three"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"when it matters"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"two versions"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"save what worked"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"EMAILS THAT GET OPENED"}</text>
      </svg>
    </Sketch>
  );
}
