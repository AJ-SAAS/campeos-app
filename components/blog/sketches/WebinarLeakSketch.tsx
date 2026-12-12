import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

const mini = (cx: number, y0: number) => (
  <g>
    <circle cx={cx} cy={y0 + 10} r="10" />
    <path d={`M${cx} ${y0 + 20}V${y0 + 50}M${cx - 12} ${y0 + 38}L${cx} ${y0 + 30}L${cx + 12} ${y0 + 38}M${cx - 10} ${y0 + 72}L${cx} ${y0 + 50}L${cx + 10} ${y0 + 72}`} />
  </g>
);

const drop = (x: number, y: number) => (
  <path d={`M${x} ${y}C${x - 7} ${y + 13} ${x - 7} ${y + 21} ${x} ${y + 22}C${x + 7} ${y + 21} ${x + 7} ${y + 13} ${x} ${y}Z`} stroke={acc} />
);

export default function WebinarLeakSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 290" role="img" aria-label="Where webinar launches leak" fontFamily={HAND_FONT}>
        <text x="24" y="36" fontSize="22" fill={ink}>{"WHERE WEBINAR LAUNCHES LEAK"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="45" y="60" width="170" height="52" rx="8" />
          <rect x="295" y="60" width="170" height="52" rx="8" />
          <rect x="545" y="60" width="170" height="52" rx="8" />
          <path d="M222 86H286M276 78L288 86L276 94M472 86H536M526 78L538 86L526 94" />
          {mini(85, 136)}
          {mini(115, 136)}
          {mini(145, 136)}
          {mini(175, 136)}
          {mini(365, 136)}
          {mini(395, 136)}
          <circle cx="630" cy="146" r="10" />
          <path d="M630 156V186M616 154L630 166L644 154M620 208L630 186L640 208" />
          {drop(255, 124)}
          {drop(255, 156)}
          {drop(255, 188)}
        </g>
        <text x="130" y="92" textAnchor="middle" fontSize="18" fill={ink}>{"SIGNED UP"}</text>
        <text x="380" y="92" textAnchor="middle" fontSize="18" fill={ink}>{"SHOWED UP"}</text>
        <text x="630" y="92" textAnchor="middle" fontSize="18" fill={ink}>{"BOUGHT"}</text>
        <text x="255" y="240" textAnchor="middle" fontSize="17" fill={ink}>{"THE LEAK"}</text>
        <text x="255" y="260" textAnchor="middle" fontSize="13.5" fill={quiet}>{"no reminders, no show"}</text>
      </svg>
    </Sketch>
  );
}
