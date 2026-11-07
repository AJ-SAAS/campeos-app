import { Callout, Email, FAQItem, H2, KeepGoing, Lead, P, Table, TemplateCTA, UL } from "@/components/blog/Prose";

export default function CartCloseEmailSequence() {
  return (
    <>
      <Lead>
        A cart close email sequence is the set of emails you send in the final 3 days before your cart shuts. Five
        emails is a solid plan: one three days out, one the day before, a last-day morning email, a few-hours-left
        email, and a final call about an hour before the deadline. Each one needs the same deadline and the same
        link. All five are written out below.
      </Lead>

      <H2>Meet the example</H2>
      <P>
        Jordan runs <strong>Freelance Fast Start</strong>, an 8-week program for new freelancers. It costs $349. The
        cart closes Sunday at 9pm ET. Jordan, the program and the link are made up. Swap in your own.
      </P>

      <H2>Why the close matters</H2>
      <P>
        Most people decide at the deadline. Not before. The final stretch of a launch is where many of the sales
        come in. So give it your best emails.
      </P>
      <P>This also makes timing important. A late email can look fake. An early one can feel pushy. Match the label to the clock.</P>

      <H2>The 5-email timeline</H2>
      <Table
        headers={["#", "Send", "Subject", "Job"]}
        rows={[
          [1, "Friday morning", "3 days left", "Restart the clock"],
          [2, "Saturday morning", "Closes tomorrow", "Warn them"],
          [3, "Sunday, 8am", "Last day", "Say it ends tonight"],
          [4, "Sunday, 5pm", "4 hours left", "Give a real countdown"],
          [5, "Sunday, 8pm", "1 hour left", "Final call"],
        ]}
      />
      <P>
        Check the math on every label. If the cart closes tonight at 9pm, an email at 8am cannot say &quot;24 hours
        left&quot;. It is &quot;Last day&quot;.
      </P>

      <H2>Email 1: 3 days left</H2>
      <Email subject="3 days left">
        {`Freelance Fast Start closes Sunday at 9pm ET.

If you're still on the fence, here's the short version:
- An 8-week plan to land your first 3 clients
- Pitch scripts you can copy and send today
- Weekly group calls where I look at your work

It's $349. https://example.com/fast-start

Jordan`}
      </Email>

      <H2>Email 2: Closes tomorrow</H2>
      <Email subject="Closes tomorrow">
        {`Tomorrow night at 9pm ET, Freelance Fast Start is gone until next year.

Here's a note from Sam, who joined last round. He said: "I sent my first pitch in week one. I had a paid project by week three."

If that's what you want, this is the time: https://example.com/fast-start

Jordan`}
      </Email>
      <P>Sam is made up for this example. Use a real quote from a real student in yours.</P>

      <H2>Email 3: Last day</H2>
      <Email subject="Last day">
        {`Today's the day.

Freelance Fast Start closes at 9pm ET tonight.

Why it closes: I only run one group a year. I want every person in it to get my full attention.

https://example.com/fast-start

Jordan`}
      </Email>

      <H2>Email 4: Hours left</H2>
      <Email subject="4 hours left">
        {`Four hours left.

The three things people ask me right before they join:

Will it work for me? If you can do a task for someone and you're willing to pitch, yes.

What if I get stuck? Bring it to the weekly call. I'll go through it with you.

Can I get my money back? Yes. If you do the first two weeks of work and feel it isn't for you, email me and I'll refund you.

https://example.com/fast-start

Jordan`}
      </Email>

      <H2>Email 5: Final call</H2>
      <Email subject="1 hour left">
        {`One hour.

At 9pm ET, the link stops working.

If you're in: https://example.com/fast-start

If you're out, thank you for reading. I mean it.

Jordan`}
      </Email>

      <H2>What to do about people who do not open</H2>
      <P>
        The last two emails are worth resending to people who skipped the earlier ones. Change the subject line.
        Keep the body the same. Do not send them every email again.
      </P>

      <H2>Add a second channel</H2>
      <P>If you have texts or DMs with permission, send one short message on the last day. Keep it plain.</P>
      <Email subject="Text message">
        {`Hi, it's Jordan. Freelance Fast Start closes at 9pm ET tonight. Link: https://example.com/fast-start`}
      </Email>

      <H2>Never do these</H2>
      <UL>
        <li>
          <strong>Never extend a deadline for no reason.</strong> You teach people to wait.
        </li>
        <li>
          <strong>Never say &apos;last chance&apos; three times.</strong> Once is enough.
        </li>
        <li>
          <strong>Never hide the price.</strong> Say it in the first screen.
        </li>
        <li>
          <strong>Never promise a bonus you will not give.</strong>
        </li>
      </UL>

      <H2>Frequently asked questions</H2>
      <FAQItem q="How many emails should I send when the cart closes?">
        Three to six over the last 72 hours. Five is a good middle.
      </FAQItem>
      <FAQItem q="What time of day is best?">
        There is no single best time. Send when your own list tends to open. Check your past sends.
      </FAQItem>
      <FAQItem q="Can I extend the cart?">
        Only with a real reason, and say the reason. A one-day extension for a technical problem is fair. A random
        one is not.
      </FAQItem>
      <FAQItem q="Is it ok to send two emails in one day?">
        Yes, on the last day. Everyone expects it. Just make each one say something different.
      </FAQItem>
      <FAQItem q="What goes in the final email?">
        The deadline, the link, and one line of kindness. Keep it short.
      </FAQItem>

      <TemplateCTA href="/builder?template=cart-close">
        Campeos has a Cart Close campaign for the last 3 days of any launch. It writes each email with the right
        timing and you approve every one.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/product-launch-email-sequence", label: "Product launch email sequence" },
          { href: "/blog/flash-sale-email-sequence", label: "Flash sale email sequence" },
          { href: "/blog/launch-email-subject-lines", label: "Launch email subject lines" },
          { href: "/blog/webinar-email-sequence", label: "Webinar email sequence" },
        ]}
      />

      <Callout>
        Example names, offers and links in this post (Jordan, Sam, example.com) are made up to illustrate the
        structure. Swap in your own before you publish.
      </Callout>
    </>
  );
}
