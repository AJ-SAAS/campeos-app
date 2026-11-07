import Link from "next/link";
import { Callout, Example, H2, Lead, P, Step, UL } from "@/components/blog/Prose";

export default function LaunchEmailSequence() {
  return (
    <>
      <Lead>
        Most product launches send three or four emails: "we're launching," "here's the deal," and "last chance."
        That works, but it leaves money on the table. A full launch sequence has nine emails, each with one job, sent
        over about two weeks. Here&apos;s the whole thing, in order.
      </Lead>

      <P>
        This is the structure we use as the default launch template in Campeos. You can copy it by hand, or tell
        Campeos your offer and it writes all nine for you, already in your voice. Either way, here&apos;s what each
        email is actually for.
      </P>

      <H2>The nine emails</H2>

      <div className="border-b border-line">
        <Step n={1} label="The heads-up (3-5 days before doors open)">
          Not a pitch. One short email telling your list something is coming and roughly when. The only job here is
          to stop the eventual launch email from being a total surprise, which lowers how many people actually read
          it.
        </Step>
        <Step n={2} label="Doors open">
          The actual announcement. What it is, who it&apos;s for, what they get, and the price. This is the one email
          in the sequence that has to carry the whole offer clearly, because some people only ever read this one.
        </Step>
        <Step n={3} label="The problem email (day 2-3)">
          Zoom out from the offer and talk about the problem it solves, in the words your buyers actually use. If
          you&apos;ve got a sales call or two sitting around, this is the easiest email in the sequence to write well
          — see{" "}
          <Link href="/blog/sales-call-to-campaign-copy" className="text-clay font-bold">
            how to turn one sales call into a week of copy
          </Link>
          .
        </Step>
        <Step n={4} label="Proof (day 4-5)">
          A result, a case study, a before/after, a quote from someone who used it. If you don&apos;t have real proof
          yet, it&apos;s fine to skip this one rather than invent something — a launch sequence with a gap is better
          than one with a fake testimonial.
        </Step>
        <Step n={5} label="Objection email (day 6-7)">
          Pick the one reason people don&apos;t buy and answer it directly. Price, time, "will this work for me," "I
          already tried something like this" — whatever actually comes up when real people hesitate.
        </Step>
        <Step n={6} label="The teaching email (day 8-9)">
          Give away one genuinely useful piece of the thing you teach or sell, for free, no strings. This is the
          email most people skip, and it&apos;s usually the one that gets forwarded.
        </Step>
        <Step n={7} label="Social proof roundup (day 10-11)">
          A few more results or quotes, stacked together. By now the goal isn&apos;t to introduce the offer, it&apos;s
          to make not having it feel slightly behind.
        </Step>
        <Step n={8} label="Deadline warning (day 12, morning)">
          Doors close tomorrow at [TIME]. Plain, short, no new information. This email&apos;s only job is to get
          people who were planning to buy "eventually" to actually open their calendar.
        </Step>
        <Step n={9} label="Last chance (final day, a few hours before close)">
          The highest-converting email in the sequence, sent late. The exact timing matters more than the copy here
          — see{" "}
          <Link href="/blog/last-chance-email-timing" className="text-clay font-bold">
            why this one works better in the final 4 hours
          </Link>
          .
        </Step>
      </div>

      <H2>Why the gaps are there on purpose</H2>
      <P>
        The spacing isn&apos;t random. Early emails are a few days apart because you&apos;re still building a reason
        to buy. The back half compresses because urgency is supposed to compress — a deadline that&apos;s been "two
        weeks away" for two weeks doesn&apos;t feel like a deadline. If you want the whole thing laid out on an
        actual calendar instead of as a list, see{" "}
        <Link href="/blog/14-day-launch-calendar" className="text-clay font-bold">
          the 14-day send calendar
        </Link>
        .
      </P>

      <Callout>
        Not every launch needs all nine. A short, low-price offer can run on five or six. What shouldn&apos;t get cut
        is the shape: open → reason why → proof → handle the objection → deadline → last chance. Cut emails from the
        middle before you cut either end.
      </Callout>

      <H2>What changes for a flash sale or a webinar</H2>
      <P>
        This exact structure is for a launch with a few weeks of runway. A flash sale compresses the same shape into
        a few days around one hard deadline — see{" "}
        <Link href="/blog/flash-sale-email-sequence" className="text-clay font-bold">
          the 7-email flash sale version
        </Link>
        . Filling a webinar is a different job entirely (you&apos;re selling attendance, not the product, until
        after) — see{" "}
        <Link href="/blog/webinar-reminder-emails" className="text-clay font-bold">
          the 6 webinar reminder emails
        </Link>
        .
      </P>

      <H2>A worked example</H2>
      <P>Say you&apos;re launching a $97 cohort course. The first two emails might look like this:</P>
      <Example label="Email 1 — the heads-up">
        {`Subject: something's coming Thursday

[FIRST NAME],

Thursday I'm opening up [COURSE NAME] again. I'll send the full details then.

If you've been waiting, this is your heads-up.`}
      </Example>
      <Example label="Email 2 — doors open">
        {`Subject: [COURSE NAME] is open (until [DATE])

[FIRST NAME],

[COURSE NAME] is open. Here's what it is and who it's for:

[WHAT THEY GET]

$97, open until [DATE] at [TIME].

[LINK]`}
      </Example>
      <P>
        Those two alone aren&apos;t a launch. The other seven are what turns "I announced it" into "I sold through
        it."
      </P>
    </>
  );
}
