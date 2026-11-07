import Link from "next/link";
import { Example, H2, Lead, P, Step } from "@/components/blog/Prose";

export default function WebinarReminderEmails() {
  return (
    <>
      <Lead>
        Filling a webinar is a different job than running a launch. You&apos;re not selling the product yet, you&apos;re
        selling 45 minutes of someone&apos;s time. Here are the six emails that do that, from the moment someone
        registers to the moment it starts.
      </Lead>

      <H2>The six emails</H2>
      <div className="border-b border-line">
        <Step n={1} label="Instant confirmation (the moment they register)">
          The date, the time in their own time zone if you can manage it, and the join link. Nothing else. This
          email&apos;s only job is to make the registration feel real and findable later.
        </Step>
        <Step n={2} label="The 'what you'll walk away with' email (2-3 days before)">
          Not an agenda. A list of specific things they&apos;ll be able to do or understand after, written like
          outcomes, not topics. "How to..." beats "An overview of...".
        </Step>
        <Step n={3} label="The day-before reminder">
          Short. Restate the time, restate one reason to actually show up live rather than wait for a replay (if
          there isn&apos;t one, say so here).
        </Step>
        <Step n={4} label="Morning-of reminder">
          This is the email that actually drives same-day attendance more than any other in the sequence. Keep it to
          three lines: it&apos;s today, here&apos;s the time, here&apos;s the link.
        </Step>
        <Step n={5} label="1-hour-out reminder">
          Most people decide whether they&apos;re actually joining in the hour before, not the day before. This one
          email recovers a real chunk of registrants who would otherwise have forgotten.
        </Step>
        <Step n={6} label="'We're starting' (at start time, or a couple minutes after)">
          For the people who are on their phone, half-watching the clock, who need the nudge that it&apos;s
          literally happening right now.
        </Step>
      </div>

      <H2>Why the last two matter more than people expect</H2>
      <P>
        Most webinar funnels stop at the day-before reminder. The 1-hour and start-time emails are usually the two
        that get skipped, and they&apos;re often the two that save the most registrations. A sign-up made three days
        ago is easy to forget by lunchtime; a nudge an hour out catches people while the decision is still live in
        their head.
      </P>

      <H2>What goes in each one</H2>
      <Example label="Email 2 — what they'll walk away with">
        {`Subject: what we're covering Thursday

[FIRST NAME],

Thursday at [TIME], here's what you'll walk away knowing:

- [OUTCOME 1]
- [OUTCOME 2]
- [OUTCOME 3]

Save your spot if you haven't: [LINK]`}
      </Example>

      <P>
        Once someone&apos;s actually in the room, the follow-up sequence to sell them is its own thing, closer to{" "}
        <Link href="/blog/launch-email-sequence" className="text-clay font-bold">
          the standard launch sequence
        </Link>{" "}
        than to this one.
      </P>
    </>
  );
}
