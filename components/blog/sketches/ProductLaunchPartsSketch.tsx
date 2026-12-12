import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function ProductLaunchPartsSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="Five parts add up to a launch that sells" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A PRODUCT LAUNCH THAT SELLS"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="60" y="82" width="52" height="60" rx="4" /><rect x="74" y="76" width="24" height="12" rx="3" /><path d="M70 104H102M70 116H102M70 128H92" /><path d="M233 142C205 138 207 110 225 94C227 106 235 108 237 100C241 90 235 82 233 78C259 94 263 134 233 142Z" stroke={acc} /><rect x="356" y="80" width="48" height="64" rx="2" /><path d="M356 80L378 88V150L356 144Z" /><path d="M492 84H562Q573 84 573 95V119Q573 130 562 130H521L505 145L508 130H492Q481 130 481 119V95Q481 84 492 84Z" /><rect x="644" y="82" width="60" height="56" rx="4" /><path d="M644 98H704M659 74V88M689 74V88M644 114H704M664 98V138M684 98V138" />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M222 282H250M222 294H250" />
          <path d="M270 308Q350 300 430 308T600 306" stroke={acc} />
        </g>
        <circle cx="371" cy="118" r="2.5" fill={ink} /><text x="527" y="118" textAnchor="middle" fontSize="28" fill={ink}>?</text>
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE BRIEF"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"WARM-UP"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"OPEN CART"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE MIDDLE"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"TIMELINE"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what you sell"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who's listening"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"the eager buyers"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"doubts answered"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what goes when"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"A LAUNCH THAT SELLS"}</text>
      </svg>
    </Sketch>
  );
}
