import Link from "next/link";
import { Callout, H2, Lead, P, UL } from "@/components/blog/Prose";

export default function AiCopywritingToolsWhatTheyGetWrong() {
  return (
    <>
      <Lead>
        AI is genuinely good at writing a sentence. It&apos;s a lot worse at deciding what a sentence should say on
        day 6 of a launch versus day 1. That gap is where most "AI copywriting tool" disappointment actually comes
        from.
      </Lead>

      <H2>What it's actually good at</H2>
      <UL>
        <li>Turning a rough idea into a clean, readable sentence quickly.</li>
        <li>Producing several different phrasings of the same point to pick from.</li>
        <li>Matching a tone or reading level once it's told what to match.</li>
        <li>Not getting tired or bored on the fortieth variation of the same line.</li>
      </UL>
      <P>All of that is real and useful. None of it is the hard part of launch copy.</P>

      <H2>What it gets wrong</H2>

      <P>
        <strong>It doesn&apos;t know the shape of a campaign.</strong> Ask a general-purpose AI tool to "write a
        launch email" and you get one decent email. Ask it for nine, and you usually get nine versions of the same
        email, because nothing told it that email 3 should build the case, email 9 should close it, and they need to
        be different on purpose. (See{" "}
        <Link href="/blog/launch-email-sequence" className="text-clay font-bold">
          the actual sequence
        </Link>{" "}
        for what that structure looks like.)
      </P>

      <P>
        <strong>It invents facts when it runs out of real ones.</strong> Ask for a testimonial, a statistic, or "a
        story about a customer," and most tools will happily make one up that sounds plausible. In marketing copy,
        a fabricated testimonial isn&apos;t a shortcut, it&apos;s a liability the moment anyone checks.
      </P>

      <P>
        <strong>It doesn&apos;t know your buyers&apos; actual words.</strong> Generic AI copy sounds generic because
        it has no sales calls, no winning past copy, and no specific audience to draw from, just the training data
        average of how marketing copy usually sounds.{" "}
        <Link href="/blog/sales-call-to-campaign-copy" className="text-clay font-bold">
          Real buyer language
        </Link>{" "}
        is what makes copy sound specific instead of templated, and that has to come from somewhere real.
      </P>

      <P>
        <strong>It has no opinion on timing.</strong> A good launch is also a calendar: which email goes out when,
        and why the gaps compress toward the deadline. A tool that only writes text, one prompt at a time, never
        actually solves that part.
      </P>

      <Callout>
        This is the actual difference between a general AI chat tool and something built specifically for campaigns.
        Campeos never invents facts (missing ones become a placeholder you fill in, not a fabricated testimonial), it
        reads your real sales-call notes and past winning copy instead of writing from a blank slate, and it writes
        the whole sequence as a sequence, laid out on a timeline with send times already picked, because the
        structure is what the tool was actually built to get right.
      </Callout>
    </>
  );
}
