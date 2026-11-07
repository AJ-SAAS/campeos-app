import Link from "next/link";
import { Callout, Example, H2, Lead, P } from "@/components/blog/Prose";

export default function FourteenDayLaunchCalendar() {
  return (
    <>
      <Lead>
        Here&apos;s a plain, copyable 14-day send calendar for a product launch. It&apos;s the same nine emails from
        the full sequence, laid out on actual dates so you can see the gaps, not just the list.
      </Lead>

      <P>
        For what each email is actually for, see{" "}
        <Link href="/blog/launch-email-sequence" className="text-clay font-bold">
          the full 9-email launch sequence
        </Link>
        . This is just the calendar.
      </P>

      <H2>The calendar</H2>
      <Example label="A 2-week launch">
        {`Day -3   Heads-up: "something's coming"
Day 0    Doors open
Day 2    The problem email
Day 4    Proof
Day 6    Objection email
Day 8    The teaching email (give something away free)
Day 10   Social proof roundup
Day 12   Deadline warning (morning)
Day 14   Last chance (a few hours before close)`}
      </Example>

      <H2>Why the gaps aren't even</H2>
      <P>
        The front half has 2-day gaps because each email is doing a different job and needs room to land before
        the next one shows up. The back half compresses on purpose. "Doors close in two weeks" doesn&apos;t feel
        urgent; "doors close tomorrow" does. Squeezing the calendar at the end is what makes the deadline feel real
        instead of theoretical.
      </P>

      <H2>Adjusting it</H2>
      <P>
        A shorter runway (one week instead of two) compresses every gap roughly in half rather than cutting emails
        from the middle. A longer one (three-plus weeks) is usually better served by adding a second proof or
        objection email than by stretching the existing gaps further apart, since too much silence between emails
        lets people forget the launch is happening at all.
      </P>

      <Callout>
        Pick actual send times, not just days. A B2B list does better on weekday mornings; a consumer list often
        does better in the evening. The day matters less than picking one time and staying consistent across the
        sequence, so your list starts to expect you.
      </Callout>
    </>
  );
}
