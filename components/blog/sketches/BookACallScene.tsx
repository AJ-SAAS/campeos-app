import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function BookACallScene() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="The call starts in the inbox" fontFamily={HAND_FONT}>
        <text x="24" y="30" fontSize="22" fill={ink}>{"THE CALL STARTS IN THE INBOX"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="190" cy="128" r="18" /><path d="M182 136Q186 132 190 136T198 136" /><path d="M190 146V200M168 196L190 166L212 196M172 238L190 200L208 238" /><ellipse cx="190" cy="62" rx="132" ry="26" /><circle cx="166" cy="98" r="4.5" /><circle cx="160" cy="88" r="2.5" />
          <circle cx="570" cy="128" r="18" /><path d="M562 133Q570 141 578 133" /><path d="M570 146V200M546 150L570 164L594 150M552 238L570 200L588 238" /><ellipse cx="570" cy="62" rx="132" ry="26" /><circle cx="546" cy="98" r="4.5" /><circle cx="540" cy="88" r="2.5" />
          <path d="M330 150H420M404 136L422 150L404 164" stroke={acc} strokeWidth="4" />
        </g>
        <circle cx="184" cy="124" r="2" fill={ink} />
        <circle cx="196" cy="124" r="2" fill={ink} />
        <circle cx="564" cy="124" r="2" fill={ink} />
        <circle cx="576" cy="124" r="2" fill={ink} />
        <text x="190" y="67" textAnchor="middle" fontSize="14.5" fill={ink}>{"WHAT IS THIS CALL EVEN FOR?"}</text>
        <text x="570" y="67" textAnchor="middle" fontSize="14.5" fill={ink}>{"I KNOW WHAT I'LL GET. BOOKED!"}</text>
        <text x="190" y="280" textAnchor="middle" fontSize="17" fill={ink}>{"A VAGUE INVITE"}</text>
        <text x="570" y="280" textAnchor="middle" fontSize="17" fill={ink}>{"A CLEAR INVITE"}</text>
        <text x="190" y="302" textAnchor="middle" fontSize="13.5" fill={quiet}>{"nobody books"}</text>
        <text x="570" y="302" textAnchor="middle" fontSize="13.5" fill={quiet}>{"the right people book"}</text>
      </svg>
    </Sketch>
  );
}
