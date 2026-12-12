import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

const sitter = (cx: number) => (
  <g>
    <circle cx={cx} cy="138" r="18" />
    <path d={`M${cx} 156V210M${cx} 170L${cx - 22} 210M${cx} 170L${cx + 22} 210M${cx} 210L${cx - 8} 252M${cx} 210L${cx + 8} 252`} />
    <ellipse cx={cx} cy="72" rx="80" ry="24" />
    <circle cx={cx + 16} cy="104" r="5" />
    <circle cx={cx + 9} cy="114" r="2.5" />
  </g>
);

const eyes = (cx: number) => (
  <g>
    <circle cx={cx - 6} cy="134" r="2" fill={ink} />
    <circle cx={cx + 6} cy="134" r="2" fill={ink} />
  </g>
);

export default function FenceSittersSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="The 4 fence-sitters" fontFamily={HAND_FONT}>
        <text x="24" y="32" fontSize="22" fill={ink}>{"THE 4 FENCE-SITTERS"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M30 210H730M30 236H730M40 196V272M205 196V272M375 196V272M545 196V272M715 196V272" stroke={quiet} />
          {sitter(120)}
          {sitter(290)}
          {sitter(460)}
          {sitter(630)}
          <path d="M113 145H127" />
          <path d="M282 146Q286 142 290 146T298 146" />
          <path d="M452 149Q460 141 468 149" />
          <path d="M471 136Q467 143 471 145Q475 143 471 136Z" stroke={acc} strokeWidth="2" />
          <path d="M626 146H638" />
        </g>
        {eyes(120)}
        {eyes(290)}
        {eyes(460)}
        {eyes(630)}
        <text x="120" y="77" textAnchor="middle" fontSize="14.5" fill={ink}>{"READ IT LATER..."}</text>
        <text x="290" y="77" textAnchor="middle" fontSize="14.5" fill={ink}>{"WILL IT WORK?"}</text>
        <text x="460" y="77" textAnchor="middle" fontSize="14.5" fill={ink}>{"IS IT WORTH IT?"}</text>
        <text x="630" y="77" textAnchor="middle" fontSize="14.5" fill={ink}>{"MAYBE NEXT TIME"}</text>
        <text x="120" y="300" textAnchor="middle" fontSize="16" fill={ink}>{"THE BUSY ONE"}</text>
        <text x="290" y="300" textAnchor="middle" fontSize="16" fill={ink}>{"THE DOUBTER"}</text>
        <text x="460" y="300" textAnchor="middle" fontSize="16" fill={ink}>{"PRICE WORRIER"}</text>
        <text x="630" y="300" textAnchor="middle" fontSize="16" fill={ink}>{"THE LATER ONE"}</text>
      </svg>
    </Sketch>
  );
}
