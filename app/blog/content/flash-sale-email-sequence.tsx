import { Callout, Email, FAQItem, H2, KeepGoing, Lead, P, Table, TemplateCTA, UL } from "@/components/blog/Prose";

export default function FlashSaleEmailSequence() {
  return (
    <>
      <Lead>
        A flash sale email sequence is 4 to 6 emails sent over 1 to 3 days. Send one the morning the sale starts to
        warm up. Send one when it opens. Send one at the midpoint. Send three on the last day. Every email needs
        the same deadline and the same link. All six are fully written below.
      </Lead>

      <H2>Meet the example</H2>
      <P>
        Marcus sells a pack of 40 Instagram Reels templates for $49. He is running a 48-hour sale at $29. The sale
        opens Friday at 9pm ET and ends Sunday at 9pm ET. Marcus, the pack, and the link are made up. Swap in your
        own.
      </P>

      <H2>What makes a flash sale work</H2>
      <UL>
        <li>
          <strong>A short window.</strong> 24 to 72 hours.
        </li>
        <li>
          <strong>A real reason.</strong> Marcus is retiring the old price when version 2 comes out in April.
        </li>
        <li>
          <strong>A clear deal.</strong> One offer. One price. One link.
        </li>
      </UL>
      <P>If any of these is fuzzy, people wait. Waiting kills flash sales.</P>

      <H2>The 6-email schedule</H2>
      <Table
        headers={["#", "When", "Email", "Job"]}
        rows={[
          [1, "Friday, 9am", "Warm-up", "Tell them it starts tonight"],
          [2, "Friday, 9pm", "Sale open", "Make the offer"],
          [3, "Saturday, 9am", "Still on", "Catch the people who missed it"],
          [4, "Sunday, 9am", "Last day", "Say it ends tonight"],
          [5, "Sunday, 3pm", "Hours left", "Give a real countdown"],
          [6, "Sunday, 8pm", "Final call", "One hour left"],
        ]}
      />
      <P>These times are a starting point. Use the hours your list opens email.</P>

      <H2>Email 1: Warm-up</H2>
      <Email subject="Tonight at 9pm">
        {`Short note.

Tonight at 9pm ET, I'm starting a 48-hour sale on my Reels Template Pack.

The deal: $29 instead of $49.

Why: I'm retiring this version in April when version 2 comes out. The old price goes with it.

It ends Sunday at 9pm ET. No extensions.

I'll send the link tonight.

Marcus`}
      </Email>

      <H2>Email 2: Sale open</H2>
      <Email subject="It's on: $29 Reels templates">
        {`The sale is live.

The Reels Template Pack is $29 until Sunday at 9pm ET.

After that it goes back to $49.

What you get:
- 40 editable Reels templates
- A 10-minute guide to editing any template
- Free updates until version 2

Grab it here: https://example.com/reels-pack

Marcus`}
      </Email>

      <H2>Email 3: Still on</H2>
      <Email subject="Did you see this?">
        {`In case you missed my note last night:

The Reels Template Pack is $29 for the next 36 hours.

A creator I know made three Reels in one afternoon with the pack. Before, one Reel took her a whole weekend.

https://example.com/reels-pack

Marcus`}
      </Email>
      <P>That creator is made up for the example. Use a real one in your own email.</P>

      <H2>Email 4: Last day</H2>
      <Email subject="Last day">
        {`Today's the last day.

The sale ends at 9pm ET tonight.

After that, the pack goes back to $49. And when version 2 comes out in April, it will cost more.

If you've been waiting for a sign, this is it:

https://example.com/reels-pack

Marcus`}
      </Email>
      <P>
        The subject says &quot;Last day&quot;, not &quot;24 hours left&quot;. The email goes out in the morning and the sale ends
        that night. The label must match the clock.
      </P>

      <H2>Email 5: Hours left</H2>
      <Email subject="6 hours left">
        {`Six hours left on the Reels Template Pack.

Two quick answers before you go:

Is it worth $29? If you post even two more Reels a month, yes. The templates save you the hardest part, the layout.

What if it's not for me? Email me within 14 days and I'll refund you. No questions.

https://example.com/reels-pack

Marcus`}
      </Email>

      <H2>Email 6: Final call</H2>
      <Email subject="Ends in 1 hour">
        {`One hour left.

At 9pm ET, the Reels Template Pack goes back to $49.

https://example.com/reels-pack

That's it from me.

Marcus`}
      </Email>

      <H2>Rules that keep flash sales honest</H2>
      <UL>
        <li>
          <strong>End when you say you will.</strong> Extending teaches your list to wait.
        </li>
        <li>
          <strong>Never fake the discount.</strong> Do not raise the old price just to cut it.
        </li>
        <li>
          <strong>Never fake the count.</strong> Say &quot;a few spots left&quot; only if it is true.
        </li>
        <li>
          <strong>Send the last three emails to everyone who has not bought.</strong> Not only the openers.
        </li>
      </UL>

      <H2>Flash sale vs. cash injection</H2>
      <P>
        They look alike. They are not the same. A flash sale pushes a single deal for a short time. A cash
        injection campaign is built for when you need revenue fast, and may mix an offer to past buyers with one to
        your warm list. Campeos has a template for both.
      </P>

      <H2>Frequently asked questions</H2>
      <FAQItem q="How long should a flash sale be?">
        Twenty-four to seventy-two hours is common. Forty-eight hours gives people time to see the email and still
        feel the pressure.
      </FAQItem>
      <FAQItem q="How many emails should I send?">Four to six. Two or three on the final day is normal.</FAQItem>
      <FAQItem q="Will this annoy my list?">
        Not if the deal is real and the reason is honest. Tell them it is a short sale and tell them when it ends.
      </FAQItem>
      <FAQItem q="What discount should I offer?">
        That depends on your margins. Pick a discount you can afford, and make sure the savings are easy to see.
      </FAQItem>
      <FAQItem q="Can I do this for a course or a digital product?">
        Yes. The same six emails work. Add a line on what happens to the price and any bonuses when the sale ends.
      </FAQItem>

      <TemplateCTA href="/builder?template=flash-sale-48h">
        Campeos has a 48-Hour Flash Sale campaign. It writes the emails from your offer and your voice, and you
        approve each one.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/cart-close-email-sequence", label: "Cart close email sequence" },
          { href: "/blog/black-friday-email-sequence", label: "Black Friday email sequence" },
          { href: "/blog/product-launch-email-sequence", label: "Product launch email sequence" },
          { href: "/blog/launch-email-subject-lines", label: "Launch email subject lines" },
        ]}
      />

      <Callout>
        Example names, offers and links in this post (Marcus, the Reels Template Pack, example.com) are made up to
        illustrate the structure. Swap in your own before you publish.
      </Callout>
    </>
  );
}
