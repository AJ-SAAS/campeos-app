import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

const face = (cx: number, cy: number) => (
  <g>
    <circle cx={cx - 6} cy={cy - 4} r="2" fill={ink} stroke="none" />
    <circle cx={cx + 6} cy={cy - 4} r="2" fill={ink} stroke="none" />
    <path d={`M${cx - 8} ${cy + 5}Q${cx} ${cy + 13} ${cx + 8} ${cy + 5}`} />
  </g>
);

const fig = (cx: number, y0: number) => (
  <g>
    <circle cx={cx} cy={y0 + 18} r="18" />
    {face(cx, y0 + 18)}
    <path d={`M${cx} ${y0 + 36}V${y0 + 90}M${cx - 18} ${y0 + 128}L${cx} ${y0 + 90}L${cx + 18} ${y0 + 128}`} />
  </g>
);

const heart = (x: number, y: number) => (
  <path d={`M${x} ${y + 14}C${x - 22} ${y - 2} ${x - 12} ${y - 20} ${x} ${y - 7}C${x + 12} ${y - 20} ${x + 22} ${y - 2} ${x} ${y + 14}Z`} stroke={acc} />
);

export default function ValentinesAnglesSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 305" role="img" aria-label="3 angles that fit any offer" fontFamily={HAND_FONT}>
        <text x="24" y="36" fontSize="22" fill={ink}>{"3 ANGLES THAT FIT ANY OFFER"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {fig(130, 96)}
          <path d="M130 146C104 150 112 172 140 166M130 146C156 150 148 172 120 166" />
          {heart(130, 70)}
          {fig(355, 96)}
          {fig(405, 96)}
          <path d="M355 146L333 176M355 146L380 168L405 146M405 146L427 176" />
          {heart(380, 70)}
          {fig(590, 96)}
          <path d="M590 146L568 176M590 146L624 160" />
          <rect x="634" y="138" width="58" height="40" rx="3" />
          <path d="M626 184H700" />
          <path d="M663 166C653 158 657 148 663 154C669 148 673 158 663 166Z" stroke={acc} />
          {heart(630, 70)}
        </g>
        <text x="130" y="262" textAnchor="middle" fontSize="17" fill={ink}>{"LOVE YOURSELF"}</text>
        <text x="380" y="262" textAnchor="middle" fontSize="17" fill={ink}>{"LOVE EACH OTHER"}</text>
        <text x="630" y="262" textAnchor="middle" fontSize="17" fill={ink}>{"LOVE YOUR BUSINESS"}</text>
        <text x="130" y="284" textAnchor="middle" fontSize="13.5" fill={quiet}>{"coaching, health, skills"}</text>
        <text x="380" y="284" textAnchor="middle" fontSize="13.5" fill={quiet}>{"dating, family, gifts"}</text>
        <text x="630" y="284" textAnchor="middle" fontSize="13.5" fill={quiet}>{"B2B, tools, services"}</text>
      </svg>
    </Sketch>
  );
}
