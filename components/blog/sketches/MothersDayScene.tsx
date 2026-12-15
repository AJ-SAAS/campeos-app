import { Sketch, HAND_FONT } from "../Sketch";

const ink = "#13171A";
const quiet = "#5B6560";
const acc = "#7C3AED";

export default function MothersDayScene() {
  return (
    <Sketch>
      <svg className="w-full h-auto" viewBox="0 0 760 320" role="img" aria-label="Two ways to sell on mother's day" fontFamily={HAND_FONT}>
        <text x="24" y="30" fontSize="22" fill={ink}>{"TWO WAYS TO SELL ON MOTHER'S DAY"}</text>
        <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="190" cy="128" r="18" /><path d="M182 133Q190 141 198 133" /><path d="M190 146V200M166 150L190 164L214 150M172 238L190 200L208 238" /><ellipse cx="190" cy="62" rx="132" ry="26" /><circle cx="166" cy="98" r="4.5" /><circle cx="160" cy="88" r="2.5" />
          <circle cx="570" cy="128" r="18" /><path d="M562 133Q570 141 578 133" /><path d="M570 146V200M546 150L570 164L594 150M552 238L570 200L588 238" /><ellipse cx="570" cy="62" rx="132" ry="26" /><circle cx="546" cy="98" r="4.5" /><circle cx="540" cy="88" r="2.5" />
          
        </g>
        <circle cx="184" cy="124" r="2" fill={ink} />
        <circle cx="196" cy="124" r="2" fill={ink} />
        <circle cx="564" cy="124" r="2" fill={ink} />
        <circle cx="576" cy="124" r="2" fill={ink} />
        <text x="190" y="67" textAnchor="middle" fontSize="14.5" fill={ink}>{"A GIFT FOR MY MOM!"}</text>
        <text x="570" y="67" textAnchor="middle" fontSize="14.5" fill={ink}>{"THIS ONE'S FOR ME."}</text>
        <text x="190" y="280" textAnchor="middle" fontSize="17" fill={ink}>{"GIFT IT TO HER"}</text>
        <text x="570" y="280" textAnchor="middle" fontSize="17" fill={ink}>{"A TREAT FOR MOM"}</text>
        <text x="190" y="302" textAnchor="middle" fontSize="13.5" fill={quiet}>{"buy it for someone"}</text>
        <text x="570" y="302" textAnchor="middle" fontSize="13.5" fill={quiet}>{"she buys it for herself"}</text>
        <text x="380" y="160" textAnchor="middle" fontSize="30" fill={acc}>{"OR"}</text>
      </svg>
    </Sketch>
  );
}
