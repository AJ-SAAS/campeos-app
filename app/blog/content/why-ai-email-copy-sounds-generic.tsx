import { Example, FAQItem, H2, H3, KeepGoing, Lead, OL, P, Table, TemplateCTA, UL } from "@/components/blog/Prose";

export default function WhyAiEmailCopySoundsGeneric() {
  return (
    <>
      <Lead>
        AI email copy sounds generic because it is given generic input. It reaches for the safest, most common
        words. To fix it, give the AI your real story, your real customer words, and your own voice. Then edit it
        by reading it out loud and cutting anything you would never say.
      </Lead>

      <H2>Why it happens</H2>
      <P>
        An AI tool learns from a huge amount of writing. When you give it a thin request, like &quot;write a launch
        email for my course&quot;, it gives back the average of everything it has seen. That average sounds like
        nobody.
      </P>
      <P>Three causes show up again and again.</P>
      <OL>
        <li>
          <strong>Thin input.</strong> No story, no customer words, no price, no deadline.
        </li>
        <li>
          <strong>No voice.</strong> The tool does not know how you talk.
        </li>
        <li>
          <strong>No editing.</strong> The first draft goes straight out.
        </li>
      </OL>

      <H2>7 signs your email sounds like AI</H2>
      <UL>
        <li>It opens with &quot;I hope this email finds you well.&quot;</li>
        <li>It uses big words where small ones work.</li>
        <li>It lists three benefits that could belong to any product.</li>
        <li>It has no story, name, or detail.</li>
        <li>Every sentence is about the same length.</li>
        <li>It over-promises with words like &quot;revolutionary&quot; and &quot;game-changing&quot;.</li>
        <li>You would never say it to a friend.</li>
      </UL>

      <H2>7 ways to fix it</H2>

      <H3>1. Feed it your real story</H3>
      <P>Write two or three lines on why you made the offer. Paste them in. The AI cannot invent your story. You have to bring it.</P>

      <H3>2. Give it your customers&apos; exact words</H3>
      <P>Copy lines from reviews, DMs, and sales calls. Real words beat polished ones.</P>

      <H3>3. Show it a sample of your writing</H3>
      <P>Paste an email you wrote that you like. Ask it to match the tone and sentence length.</P>

      <H3>4. Set clear rules</H3>
      <P>Tell it: short sentences, plain words, no hype words, one action per email. Rules beat vibes.</P>

      <H3>5. Give it the facts</H3>
      <P>Price. Deadline. What is included. Who it is for. If the AI has to guess, it fills in fluff.</P>

      <H3>6. Ask for one email at a time</H3>
      <P>A full sequence in one request tends to come out samey. Do one email, check it, then move on.</P>

      <H3>7. Edit out loud</H3>
      <P>Read it aloud. Wherever you stumble, rewrite. Wherever you would never say it, cut it.</P>

      <H2>Before and after</H2>
      <P>The example below is made up to show the idea.</P>
      <Example label="Before (generic)">
        Are you struggling to grow your business? Our revolutionary program provides innovative solutions to help
        you achieve your goals. Don&apos;t miss this amazing opportunity!
      </Example>
      <Example label="After (specific)">
        Last year I spent three weeks writing one launch email. It got six replies. So I built a better way to do
        it. Doors open Friday at 9am.
      </Example>
      <P>The second one has a detail, a number, and a date. It sounds like a person.</P>

      <H2>What good AI email copy needs</H2>
      <Table
        headers={["Input", "Why it matters"]}
        rows={[
          ["Your story", "Makes it yours"],
          ["Customer words", "Makes it believable"],
          ["Your voice sample", "Makes it sound like you"],
          ["The offer facts", "Stops the fluff"],
          ["A deadline and a reason", "Makes it urgent for real"],
        ]}
      />

      <H2>Don&apos;t skip the human check</H2>
      <P>AI is a fast first draft. It is not a final draft. Before you send:</P>
      <UL>
        <li>Check every fact, price, and date.</li>
        <li>Remove any claim you cannot back up.</li>
        <li>Make sure the deadline is real.</li>
        <li>Read the whole thing out loud.</li>
      </UL>

      <H2>Frequently asked questions</H2>
      <FAQItem q="Can AI write good sales emails?">
        It can write a solid first draft if you give it the right input. You still need to add your story and
        edit.
      </FAQItem>
      <FAQItem q="Will people know an email was written by AI?">
        They notice flat, vague, hype-heavy writing. Specific details and a human voice are what stop that.
      </FAQItem>
      <FAQItem q="What should I give the AI?">
        Your offer, price, deadline, story, customer words, and a sample of your writing.
      </FAQItem>
      <FAQItem q="Should I use AI for every email?">
        Use it to save time on drafts. Keep personal emails, like replies and thank-yous, in your own words.
      </FAQItem>
      <FAQItem q="How does Campeos handle this?">
        Campeos asks for your offer, your story and your voice first, then writes each email for you to review and
        edit before anything is sent.
      </FAQItem>

      <TemplateCTA href="/builder">
        Campeos builds full campaigns from your offer, your story and your voice. You see every email first.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/product-launch-email-sequence", label: "Product launch email sequence" },
          { href: "/blog/launch-email-subject-lines", label: "Launch email subject lines" },
          { href: "/blog/win-back-email-sequence", label: "Win-back email sequence" },
        ]}
      />
    </>
  );
}
