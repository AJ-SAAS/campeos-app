import { Callout, Example, H2, H3, Lead, P } from "@/components/blog/Prose";

export default function SubjectLineFormula() {
  return (
    <>
      <Lead>
        Most subject-line advice is a list of tricks: use curiosity, use numbers, use emoji, keep it under 50
        characters. None of that is the actual structure. Here&apos;s the structure underneath the subject lines
        that work.
      </Lead>

      <H2>The three parts</H2>
      <P>A subject line that earns an open is almost always doing one of these three things, not all at once:</P>

      <H3>1. It names something the reader already feels</H3>
      <P>
        Not a clever angle on the product, the actual thing happening in their life right now. "Your inbox is a
        mess" beats "The secret to inbox zero" because it names the feeling instead of selling a fix for it.
      </P>

      <H3>2. It opens a question the body answers</H3>
      <P>
        A real open loop, not a fake one. "What I changed after losing my biggest client" opens a specific question.
        "You won&apos;t believe what happened next" opens nothing, because it doesn&apos;t point at anything real, and
        readers have learned to recognize the difference.
      </P>

      <H3>3. It states a fact plainly, timed right</H3>
      <P>
        "Doors close tonight at 11:59pm" isn&apos;t clever. It doesn&apos;t need to be. Plain and specific wins when
        the reader already cares about the thing, which is exactly the situation a deadline email is in.
      </P>

      <H2>Before and after</H2>
      <Example label="Weak → better">
        {`Weak:   You don't want to miss this!!
Better: Doors close at 6pm today

Weak:   The #1 mistake marketers make
Better: Why your launch emails all sound the same

Weak:   Something big is coming...
Better: I'm opening [COURSE] again Thursday`}
      </Example>

      <P>
        Notice the better versions are all more specific, not more exciting. Specificity is what makes a subject line
        feel like it was written by a person about a real thing, instead of pulled from a template.
      </P>

      <Callout>
        The weak column has one thing in common: it could be the subject line for almost anything. If you can swap
        in a competitor&apos;s product name and the subject line still works, it&apos;s not doing its job yet.
      </Callout>
    </>
  );
}
