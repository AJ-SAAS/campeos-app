import Link from "next/link";
import { Example, H2, Lead, OL, P } from "@/components/blog/Prose";

export default function SalesCallToCampaignCopy() {
  return (
    <>
      <Lead>
        A sales call is a transcript of someone describing their problem in their own words, out loud, under no
        pressure to sound polished. That raw language is better marketing copy than almost anything you&apos;ll come
        up with staring at a blank page.
      </Lead>

      <H2>What to actually pull out</H2>
      <P>Read (or re-listen to) the call looking for exactly these things, not a general summary:</P>
      <OL>
        <li>
          <strong>The exact phrase they used for the problem.</strong> Not your professional term for it, theirs.
          "I keep forgetting to follow up" beats "lead nurturing gaps."
        </li>
        <li>
          <strong>What they&apos;d already tried.</strong> This becomes your objection-handling email, almost word
          for word.
        </li>
        <li>
          <strong>The moment it clicked for them.</strong> Whatever you said, demoed, or explained that made them go
          "oh, that&apos;s different." That&apos;s your proof email or your hook, whichever fits.
        </li>
        <li>
          <strong>What they were afraid of before buying.</strong> Price, time, "will this actually work for my
          situation" — this is the single most useful thing on the whole call for writing honest, specific copy.
        </li>
      </OL>

      <H2>Turning one call into a week of copy</H2>
      <P>One good call can realistically cover several emails in a sequence:</P>
      <Example label="One call, mapped to a sequence">
        {`Their exact problem phrase      → the problem email's opening line
What they'd already tried       → the objection email
The moment it clicked           → the proof/results email
What they were afraid of        → the FAQ section or a dedicated objection email`}
      </Example>

      <P>
        This is also exactly why a single generic "write me a launch email" prompt to a general AI tool produces
        something that reads fine but says nothing specific — it has no sales call to pull from. Campeos reads your
        sales-call notes the same way described above and writes from them directly, rather than from a generic
        template.
      </P>

      <P>
        Once you&apos;ve pulled these out, they slot straight into{" "}
        <Link href="/blog/launch-email-sequence" className="text-clay font-bold">
          the 9-email launch sequence
        </Link>
        .
      </P>
    </>
  );
}
