import { Callout, Example, H2, H3, Lead, P } from "@/components/blog/Prose";

export default function EmailOpenersThatWork() {
  return (
    <>
      <Lead>
        The subject line gets the open. The first line decides if the rest gets read at all. Here are five openers
        that actually work, and the one that quietly kills more emails than any other.
      </Lead>

      <H3>1. The moment, not the summary</H3>
      <P>
        Drop the reader straight into a specific, recognizable moment instead of explaining what the email is
        about. "It&apos;s 7am and your inbox already has forty unread emails" beats "Email overload is a common
        problem."
      </P>

      <H3>2. The direct question</H3>
      <P>
        A real question, not a rhetorical one you immediately answer yourself. "Have you actually checked your open
        rates this month?" works because it requires the reader to answer in their own head before reading on.
      </P>

      <H3>3. The admission</H3>
      <P>
        Starting with something slightly unflattering about yourself or your own process. People read on partly out
        of curiosity about where an honest admission is going.
      </P>

      <H3>4. The flat statement of fact</H3>
      <P>
        No warm-up. "We're raising the price Friday." Works especially well for short, deadline-driven emails where
        warming up would just waste the reader&apos;s time.
      </P>

      <H3>5. The callback</H3>
      <P>
        Referencing something from an earlier email in the same sequence ("Remember the thing I mentioned
        Tuesday?"). Only works if your list is actually reading in sequence, which is more often than people assume.
      </P>

      <H2>The opener that quietly kills emails</H2>
      <P>
        "I hope this email finds you well" and its cousins ("Hope you're having a great week," "Just wanted to
        reach out"). These openers do nothing: they don&apos;t set a scene, ask a question, or state a fact. They&apos;re
        a half-second of throat-clearing before the email actually starts, and on a skimmed inbox, that half-second
        is often the only one you get.
      </P>

      <Example label="Same email, two openers">
        {`Weak:
"I hope this finds you well! I wanted to let you know that doors are
closing on [COURSE] this Friday..."

Better:
"Doors close Friday at 6pm. Here's what you get if you're in before then..."`}
      </Example>

      <Callout>
        A useful test: read your first line alone, with nothing after it. If it doesn&apos;t make you want the next
        line, it&apos;s a throat-clearing opener, whatever it says.
      </Callout>
    </>
  );
}
