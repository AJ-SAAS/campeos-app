import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function FlashSalePartsSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="Five parts add up to a sale that sells" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A FLASH SALE THAT SELLS"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="60" y="82" width="52" height="60" rx="4" /><rect x="74" y="76" width="24" height="12" rx="3" /><path d="M70 104H102M70 116H102M70 128H92" /><path d="M233 80L241 100L262 101L245 114L251 135L233 122L215 135L221 114L204 101L225 100Z" stroke={acc} /><rect x="352" y="98" width="56" height="40" rx="3" /><rect x="346" y="86" width="68" height="12" rx="3" /><path d="M380 86V138M380 86C367 68 353 80 380 86C407 80 393 68 380 86" /><path d="M505 132Q507 92 527 88Q547 92 549 132ZM499 132H555M527 82V88" /><circle cx="527" cy="140" r="4" /><path d="M559 96Q565 104 559 112M495 96Q489 104 495 112" stroke={acc} /><circle cx="674" cy="110" r="28" />
          <path d="M150 110H170M160 100V120M296 110H316M306 100V120M443 110H463M453 100V120M590 110H610M600 100V120" />
          <circle cx="86" cy="174" r="14" strokeWidth="2.5" /><circle cx="233" cy="174" r="14" strokeWidth="2.5" /><circle cx="380" cy="174" r="14" strokeWidth="2.5" /><circle cx="527" cy="174" r="14" strokeWidth="2.5" /><circle cx="674" cy="174" r="14" strokeWidth="2.5" />
          <path d="M232 282H260M232 294H260" />
          <path d="M280 308Q360 300 440 308T610 306" stroke={acc} />
        </g>
        <text x="674" y="116" textAnchor="middle" fontSize="18" fill={ink}>48H</text>
        <text x="86" y="180" textAnchor="middle" fontSize="16" fill={ink}>1</text>
        <text x="233" y="180" textAnchor="middle" fontSize="16" fill={ink}>2</text>
        <text x="380" y="180" textAnchor="middle" fontSize="16" fill={ink}>3</text>
        <text x="527" y="180" textAnchor="middle" fontSize="16" fill={ink}>4</text>
        <text x="674" y="180" textAnchor="middle" fontSize="16" fill={ink}>5</text>
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE BRIEF"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE REASON"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE OFFER"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"HEADS-UP"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"48 HOURS"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what's on sale"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"why right now"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"bonus first"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who's ready"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what goes when"}</text>
        <text x="280" y="298" fontSize="28" fill={ink}>{"A SALE THAT SELLS"}</text>
      </svg>
    </Sketch>
  );
}
