import Link from "next/link";
import { Callout, Example, H2, Lead, P } from "@/components/blog/Prose";

export default function LastChanceEmailTiming() {
  return (
    <>
      <Lead>
        The last-chance email is usually the highest-converting email in the whole sequence. Most people still send
        it at the wrong time: first thing in the morning, instead of a few hours before the actual deadline.
      </Lead>

      <H2>Why morning is too early</H2>
      <P>
        A 9am "last chance, ends tonight" email gives the reader twelve-plus hours to do nothing with it. By the
        time the deadline actually arrives, that morning email is buried under everything else that happened that
        day. The decision it was supposed to trigger has had all day to get postponed.
      </P>

      <H2>The window that actually works</H2>
      <P>
        Send it 2 to 4 hours before the deadline, not the morning of. Close enough that "later" isn&apos;t an option
        anymore, far enough out that there&apos;s still time to act on it without it feeling impossible.
      </P>
      <Example label="A sale ending at 11:59pm">
        {`Bad:  9:00am  — "Last chance, ends tonight"
Good: 8:00pm  — "Doors close at 11:59pm — here's the link"`}
      </Example>

      <H2>What to actually put in it</H2>
      <P>
        Almost nothing new. By the last-chance email, every piece of the pitch has already been made once. This
        email&apos;s only job is removing friction between "I was going to do this" and "I did it":
      </P>
      <P>
        State the deadline in the first line. Restate the offer in one sentence, not a full re-pitch. One link,
        repeated if the email has any length at all. Nothing that requires reading closely — this is a skim email
        by design.
      </P>

      <Callout>
        If your audience spans time zones, "4 hours before" means picking one time zone to anchor to and saying so
        plainly ("11:59pm Eastern") rather than leaving it ambiguous. An unclear deadline quietly kills the urgency
        it&apos;s supposed to create.
      </Callout>

      <P>
        This is one email inside a bigger sequence. See the full shape in{" "}
        <Link href="/blog/launch-email-sequence" className="text-clay font-bold">
          the 9-email launch sequence
        </Link>{" "}
        or the compressed{" "}
        <Link href="/blog/flash-sale-email-sequence" className="text-clay font-bold">
          7-email flash sale version
        </Link>
        .
      </P>
    </>
  );
}
