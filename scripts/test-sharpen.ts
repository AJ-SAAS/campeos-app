// Prompt-quality check for the No-Brainer (see CLAUDE.md "scripts/").
// Needs OPENAI_API_KEY. Run: npx tsx scripts/test-sharpen.ts
// Prints the top option per lever for a few real offers so you can judge
// by eye: would a pro marketer call these generic?
import { sharpenOffer } from "../lib/ai/sharpenOffer";
import { LEVER_KEYS } from "../lib/sharpen/types";

const OFFERS = [
  {
    offer: { name: "Campeos", price: "$99", billing: "month", audience: "Coaches and course creators with an email list", whatTheyGet: "AI-written email, ad and text campaigns for every launch" },
    answers: { objection: "My list is too small to matter" },
  },
  {
    offer: { name: "Done-for-you campaigns", price: "$1500", audience: "Agency owners who sell webinars", whatTheyGet: "We write and schedule your whole launch" },
    answers: { bestResult: "", different: "We write in your voice from your sales calls" },
  },
  {
    offer: { name: "Pocket Budget", price: "$4.99", billing: "month", audience: "People who overspend and don't know where it goes", whatTheyGet: "iOS app that tracks spending and warns before you overspend" },
    answers: {},
  },
];

async function main() {
  for (const input of OFFERS) {
    const plan = await sharpenOffer(input);
    console.log(`\n=== ${input.offer.name} ===`);
    console.log("Grades:", Object.entries(plan.base).map(([k, v]) => `${k} ${v.score}`).join(", "));
    for (const k of LEVER_KEYS) {
      const top = plan.levers[k][0];
      console.log(`${k.padEnd(10)} [${top?.impact ?? "-"}] ${top?.line ?? "(none)"}`);
    }
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
