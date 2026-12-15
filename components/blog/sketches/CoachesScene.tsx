import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function CoachesScene() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="Where a coach's time should go" fontFamily={HAND_FONT}>
        <text x="24" y="30" fontSize="22" fill={ink}>{"WHERE A COACH'S TIME SHOULD GO"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="190" cy="128" r="18" /><path d="M182 139Q190 131 198 139" /><path d="M201 126Q197 133 201 135Q205 133 201 126Z" stroke={acc} strokeWidth="2" /><path d="M190 146V200M168 196L190 166L212 196M172 238L190 200L208 238" /><ellipse cx="190" cy="62" rx="132" ry="26" /><circle cx="166" cy="98" r="4.5" /><circle cx="160" cy="88" r="2.5" />
          <circle cx="570" cy="128" r="18" /><path d="M562 133Q570 141 578 133" /><path d="M570 146V200M546 150L570 164L594 150M552 238L570 200L588 238" /><ellipse cx="570" cy="62" rx="132" ry="26" /><circle cx="546" cy="98" r="4.5" /><circle cx="540" cy="88" r="2.5" />
          <path d="M330 150H420M404 136L422 150L404 164" stroke={acc} strokeWidth="4" />
        </g>
        <circle cx="184" cy="124" r="2" fill={ink} />
        <circle cx="196" cy="124" r="2" fill={ink} />
        <circle cx="564" cy="124" r="2" fill={ink} />
        <circle cx="576" cy="124" r="2" fill={ink} />
        <text x="190" y="67" textAnchor="middle" fontSize="14.5" fill={ink}>{"IT'S 1AM AND I'M STILL WRITING"}</text>
        <text x="570" y="67" textAnchor="middle" fontSize="14.5" fill={ink}>{"LAUNCH DONE. BACK TO CLIENTS."}</text>
        <text x="190" y="280" textAnchor="middle" fontSize="17" fill={ink}>{"WRITING ALL NIGHT"}</text>
        <text x="570" y="280" textAnchor="middle" fontSize="17" fill={ink}>{"MORE TIME COACHING"}</text>
        <text x="190" y="302" textAnchor="middle" fontSize="13.5" fill={quiet}>{"every launch from scratch"}</text>
        <text x="570" y="302" textAnchor="middle" fontSize="13.5" fill={quiet}>{"the launch written in one evening"}</text>
      </svg>
    </Sketch>
  );
}
