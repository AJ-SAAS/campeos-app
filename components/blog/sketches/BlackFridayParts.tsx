import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function BlackFridayParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a black friday sale" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A BLACK FRIDAY SALE"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="86" cy="100" r="24" /><path d="M76 122V134H96V122M78 142H94" /><path d="M44 100H52M120 100H128M86 62V70M58 72L64 78M114 72L108 78" stroke={acc} /><rect x="205" y="98" width="56" height="40" rx="3" /><rect x="199" y="86" width="68" height="12" rx="3" /><path d="M233 86V138M233 86C220 68 206 80 233 86C260 80 246 68 233 86" /><path d="M352 100L392 84V136L352 120ZM360 122L366 142" /><path d="M402 98Q408 110 402 122M410 92Q420 110 410 128" stroke={acc} /><rect x="497" y="82" width="60" height="56" rx="4" /><path d="M497 98H557M512 74V88M542 74V88M497 114H557M517 98V138M537 98V138" /><circle cx="674" cy="110" r="28" /><path d="M674 110V92M674 110H688" stroke={acc} />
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
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE WARM-UP"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE OFFER"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE OPEN"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE WEEKEND"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"CYBER MONDAY"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"start Nov 16"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"bonus over discount"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"Friday 6 AM"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"story and proof"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"last call"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"YOUR BIGGEST WEEK"}</text>
      </svg>
    </Sketch>
  );
}
