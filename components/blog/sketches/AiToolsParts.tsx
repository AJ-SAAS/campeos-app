import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function AiToolsParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 jobs in a launch stack" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 JOBS IN A LAUNCH STACK"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="86" cy="100" r="24" /><path d="M76 122V134H96V122M78 142H94" /><path d="M44 100H52M120 100H128M86 62V70M58 72L64 78M114 72L108 78" stroke={acc} /><rect x="203" y="82" width="60" height="56" rx="4" /><path d="M203 98H263M218 74V88M248 74V88M203 114H263M223 98V138M243 98V138" /><rect x="354" y="82" width="52" height="60" rx="4" /><rect x="368" y="76" width="24" height="12" rx="3" /><path d="M364 104H396M364 116H396M364 128H386" /><rect x="493" y="88" width="68" height="46" rx="3" /><path d="M493 88L527 114L561 88" /><path d="M654 82H694V100A20 20 0 0 1 654 100Z" stroke={acc} /><path d="M654 88H644Q644 104 658 108M694 88H704Q704 104 690 108M674 120V132M660 138H688" />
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
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THINK"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"PLAN"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"WRITE"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"SEND"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"LEARN"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"ideas and research"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what goes when"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"every message"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"your email tool"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"keep what sold"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"A STACK THAT WORKS"}</text>
      </svg>
    </Sketch>
  );
}
