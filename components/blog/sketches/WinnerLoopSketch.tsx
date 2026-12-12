import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function WinnerLoopSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 236" role="img" aria-label="Every launch makes the next one easier" fontFamily={HAND_FONT}>
        <text x="24" y="34" fontSize="22" fill={ink}>{"EVERY LAUNCH MAKES THE NEXT ONE EASIER"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="36" y="64" width="160" height="64" rx="8" />
          <rect x="212" y="64" width="160" height="64" rx="8" />
          <rect x="388" y="64" width="160" height="64" rx="8" />
          <rect x="564" y="64" width="160" height="64" rx="8" stroke={acc} />
          <path d="M198 96H210M202 90L210 96L202 102M374 96H386M378 90L386 96L378 102M550 96H562M554 90L562 96L554 102" />
          <path d="M644 130C644 176 600 172 380 172C160 172 116 176 116 132M108 140L116 130L124 140" />
        </g>
        <text x="116" y="94" textAnchor="middle" fontSize="19" fill={ink}>{"WRITE"}</text>
        <text x="292" y="94" textAnchor="middle" fontSize="19" fill={ink}>{"TEST"}</text>
        <text x="468" y="94" textAnchor="middle" fontSize="19" fill={ink}>{"SAVE WINNERS"}</text>
        <text x="644" y="94" textAnchor="middle" fontSize="19" fill={ink}>{"DOUBLE DOWN"}</text>
        <text x="116" y="114" textAnchor="middle" fontSize="13.5" fill={quiet}>{"the whole launch"}</text>
        <text x="292" y="114" textAnchor="middle" fontSize="13.5" fill={quiet}>{"grade it, then send it"}</text>
        <text x="468" y="114" textAnchor="middle" fontSize="13.5" fill={quiet}>{"with the numbers"}</text>
        <text x="644" y="114" textAnchor="middle" fontSize="13.5" fill={quiet}>{"build the next on it"}</text>
        <text x="380" y="204" textAnchor="middle" fontSize="16" fill={ink}>{"YOUR NEXT LAUNCH STARTS HERE, NOT FROM ZERO"}</text>
      </svg>
    </Sketch>
  );
}
