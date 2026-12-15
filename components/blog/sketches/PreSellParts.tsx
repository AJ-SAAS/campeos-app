import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function PreSellParts() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="5 parts of a pre-sell launch" fontFamily={HAND_FONT}>
        <text x="24" y="38" fontSize="22" fill={ink}>{"5 PARTS OF A PRE-SELL LAUNCH"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M72 142V106M72 106V90Q72 84 78 84Q84 84 84 90V104M84 90V80Q84 74 90 74Q96 74 96 80V104M96 84Q96 78 102 78Q108 78 108 84V108Q108 142 86 142H72" /><path d="M52 84L60 90M48 100H58" stroke={acc} /><rect x="207" y="82" width="52" height="60" rx="4" /><rect x="221" y="76" width="24" height="12" rx="3" /><path d="M217 104H249M217 116H249M217 128H239" /><path d="M350 86H388L412 110L388 134H350Z" /><circle cx="364" cy="110" r="5" stroke={acc} /><rect x="497" y="82" width="60" height="56" rx="4" /><path d="M497 98H557M512 74V88M542 74V88M497 114H557M517 98V138M537 98V138" /><path d="M700 110A26 26 0 1 1 688 88" /><path d="M680 82L690 88L684 98" /><path d="M648 110A26 26 0 0 0 694 128" stroke={acc} />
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
        <text x="86" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE HAND-RAISE"}</text>
        <text x="233" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE OUTLINE"}</text>
        <text x="380" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"FOUNDER PRICE"}</text>
        <text x="527" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"THE DEADLINE"}</text>
        <text x="674" y="214" textAnchor="middle" fontSize="16" fill={ink}>{"BUILD WITH THEM"}</text>
        <text x="86" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"who wants it"}</text>
        <text x="233" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"what it will cover"}</text>
        <text x="380" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"a reason to go first"}</text>
        <text x="527" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"doors close"}</text>
        <text x="674" y="234" textAnchor="middle" fontSize="13.5" fill={quiet}>{"made with buyers"}</text>
        <text x="270" y="298" fontSize="28" fill={ink}>{"SOLD BEFORE IT'S BUILT"}</text>
      </svg>
    </Sketch>
  );
}
