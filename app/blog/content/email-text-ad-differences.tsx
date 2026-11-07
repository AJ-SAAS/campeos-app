import { Example, H2, H3, Lead, P } from "@/components/blog/Prose";

export default function EmailTextAdDifferences() {
  return (
    <>
      <Lead>
        The same offer, written the same way for email, a text message, and an ad, is a missed opportunity. Each one
        is read in a completely different context, and good copy respects that instead of just resizing itself.
      </Lead>

      <H3>Email: room to build a case</H3>
      <P>
        Email is the only one of the three where you can assume the reader already knows who you are and has some
        patience. It&apos;s where the problem gets named, the proof gets shown, and the objection gets handled —
        the full argument, across a sequence.
      </P>

      <H3>Text: short, personal, time-sensitive</H3>
      <P>
        A text reads like it&apos;s from a person, so it should. No subject line, no formatting, one idea, and
        usually only worth sending when there&apos;s real urgency (a deadline closing, a spot opening up) rather than
        for routine updates.
      </P>

      <H3>Ad: has to work with zero context</H3>
      <P>
        Nobody scrolling past an ad already knows who you are or why they should care. An ad hook has to do in one
        line what an email does across nine: name the problem sharply enough that someone stops scrolling for it.
      </P>

      <H2>Same offer, three versions</H2>
      <Example label="A $97 cohort course launching Thursday">
        {`Email subject:
"Opening [COURSE] again Thursday"

Text:
"Hey, [COURSE] opens Thursday at 9am. Replying here if you want first access before it's public."

Ad hook:
"Still doing [OLD PAINFUL WAY]? There's a faster way, and it's not what you think."`}
      </Example>

      <P>
        Notice the ad doesn&apos;t mention the course name or the price at all. Its only job is to earn the click;
        the landing page and the email sequence after that do the actual selling.
      </P>

      <H2>The one mistake that shows up in all three</H2>
      <P>
        Writing all three in the same formal, "marketing voice" tone. A text that reads like an email blast gets
        ignored (or reported), and an ad that reads like a brochure gets scrolled past. The format is a signal for
        how to read it — match the voice to the format, not just the length.
      </P>
    </>
  );
}
