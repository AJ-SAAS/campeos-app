import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function CourseCreatorsParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a course launch" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A COURSE LAUNCH"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="60" y="82" width="52" height="60" rx="4" /><rect x="74" y="76" width="24" height="12" rx="3" /><path d="M70 104H102M70 116H102M70 128H92" /><path d="M198 84H268Q279 84 279 95V119Q279 130 268 130H227L211 145L214 130H198Q187 130 187 119V95Q187 84 198 84Z" /><rect x="356" y="80" width="48" height="64" rx="2" /><path d="M356 80L378 88V150L356 144Z" /><rect x="497" y="82" width="60" height="56" rx="4" /><path d="M497 98H557M512 74V88M542 74V88M497 114H557M517 98V138M537 98V138" /><path d="M700 110A26 26 0 1 1 688 88" /><path d="M680 82L690 88L684 98" /><path d="M648 110A26 26 0 0 0 694 128" stroke={acc} />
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
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE COURSE"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"STUDENT WORDS"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"LAUNCH TYPE"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE TIMELINE"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE RELAUNCH"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what they learn"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"how they talk"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"pre-sell or full"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what goes when"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"2 to 4 times a year"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"A COURSE THAT SELLS"}</text>
      </svg>
    </Sketch>
  );
}
