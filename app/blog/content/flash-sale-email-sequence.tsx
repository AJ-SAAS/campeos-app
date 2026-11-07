import Link from "next/link";
import { Callout, Example, H2, Lead, P, Step } from "@/components/blog/Prose";

export default function FlashSaleEmailSequence() {
  return (
    <>
      <Lead>
        A flash sale is a launch sequence squeezed into a few days around one hard deadline. Same shape, much less
        time to build up to it. Here&apos;s the 7-email version, with a Black Friday example.
      </Lead>

      <P>
        If you want the full two-week version this is compressed from, see{" "}
        <Link href="/blog/launch-email-sequence" className="text-clay font-bold">
          the 9-email launch sequence
        </Link>
        . The difference here is there&apos;s no time to build a slow case — the whole job is getting people to
        notice, decide, and act inside a window measured in hours, not weeks.
      </P>

      <H2>The seven emails</H2>
      <div className="border-b border-line">
        <Step n={1} label="The announcement (sale opens)">
          What&apos;s on sale, how much off, and exactly when it ends. Put the end time in the first two lines. A
          flash sale without a visible deadline in the first email isn&apos;t a flash sale yet, it&apos;s just a
          discount.
        </Step>
        <Step n={2} label="Reminder (day 1, evening)">
          Short. Most people who are going to buy on impulse do it in the first 24 hours, and most people haven&apos;t
          opened the first email yet. This one just restates the deal and the deadline.
        </Step>
        <Step n={3} label="The 'why this price' email (day 2)">
          One real reason the discount exists — clearing stock, an anniversary, a seasonal push. Without this, a deep
          discount can read as "this is just what it&apos;s actually worth," which undercuts every future sale at
          full price.
        </Step>
        <Step n={4} label="Best sellers / proof (day 2-3)">
          What&apos;s moving, or a quick result from someone who bought. Short and visual if you can make it so.
        </Step>
        <Step n={5} label="24 hours left">
          The deadline moves from "a date" to "tomorrow." This is usually where open rates jump back up after
          dipping in the middle of the sequence.
        </Step>
        <Step n={6} label="A few hours left">
          Short, plain, almost no new copy. See{" "}
          <Link href="/blog/last-chance-email-timing" className="text-clay font-bold">
            why this one works best in the final 4 hours
          </Link>
          , not the morning of.
        </Step>
        <Step n={7} label="It's over">
          Yes, send this one. It tells people who missed it that they missed it (which some will regret enough to
          watch for the next one), and it closes the loop cleanly instead of just going quiet.
        </Step>
      </div>

      <H2>Black Friday example</H2>
      <P>A 4-day sale (Thursday open, Sunday night close) compresses the same seven emails like this:</P>
      <Example label="Send calendar">
        {`Thu 9am   — Announcement
Thu 8pm   — Reminder
Fri 10am  — Why this price / what's included
Sat 11am  — Best sellers
Sun 9am   — 24 hours left
Sun 8pm   — A few hours left (sale ends 11:59pm)
Mon 9am   — It's over (and what's next)`}
      </Example>

      <Callout>
        The one thing worth protecting even under time pressure: don&apos;t invent urgency you can&apos;t back up.
        If "sale ends Sunday" actually means "I&apos;ll probably still honor it Monday if someone asks," that leaks
        into your copy whether you mean it to or not, and it&apos;s the fastest way to train your list to ignore your
        deadlines.
      </Callout>
    </>
  );
}
