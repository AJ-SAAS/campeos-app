import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function LaunchWaveSketch() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 300" role="img" aria-label="Sales come in waves, so keep sending through the dip" fontFamily={HAND_FONT}>
        <text x="24" y="32" fontSize="22" fill={ink}>{"THE LAUNCH WAVE"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 254H730" stroke={quiet} strokeWidth="2" />
          <path d="M40 240C120 235 180 215 230 195C260 180 280 95 300 92C320 90 340 190 380 205C420 215 450 212 470 210C520 208 600 90 640 72C660 64 690 210 720 232" stroke={acc} strokeWidth="3.5" />
          <circle cx="470" cy="98" r="18" />
          <path d="M462 105Q466 101 470 105T478 105" />
          <path d="M470 116V170M448 120L470 132L492 120M452 208L470 170L488 208" />
          <ellipse cx="470" cy="46" rx="112" ry="24" />
          <circle cx="436" cy="80" r="4" />
          <circle cx="446" cy="72" r="2.5" />
        </g>
        <circle cx="464" cy="94" r="2" fill={ink} />
        <circle cx="476" cy="94" r="2" fill={ink} />
        <text x="470" y="52" textAnchor="middle" fontSize="16" fill={ink}>{"DON'T GO QUIET HERE"}</text>
        <text x="300" y="78" textAnchor="middle" fontSize="14" fill={quiet}>{"eager buyers"}</text>
        <text x="640" y="56" textAnchor="middle" fontSize="14" fill={quiet}>{"fence-sitters"}</text>
        <text x="135" y="282" textAnchor="middle" fontSize="16" fill={ink}>{"WARM-UP"}</text>
        <text x="300" y="282" textAnchor="middle" fontSize="16" fill={ink}>{"OPEN"}</text>
        <text x="470" y="282" textAnchor="middle" fontSize="16" fill={ink}>{"THE MIDDLE"}</text>
        <text x="640" y="282" textAnchor="middle" fontSize="16" fill={ink}>{"CLOSE"}</text>
      </svg>
    </Sketch>
  );
}
