import { Callout, Email, FAQItem, H2, KeepGoing, Lead, P, Table, TemplateCTA, UL } from "@/components/blog/Prose";

export default function WinBackEmailSequence() {
  return (
    <>
      <Lead>
        A win-back email sequence is a short run of emails sent to people who stopped buying or stopped opening.
        Five emails over about a week is enough: a check-in, a useful tip, a story, an offer, and a goodbye. Anyone
        who still does not respond after the last one can be removed from your list. All five are written out
        below.
      </Lead>

      <H2>Meet the example</H2>
      <P>
        Elena sells a <strong>Garden Planner</strong> PDF for $59. About 400 people bought it and have not heard
        from her in six months. She is sending them a win-back sequence for the new edition, which they can get for
        $39. Elena, the planner and the links are made up. Swap in your own.
      </P>

      <H2>Who counts as cold</H2>
      <P>Pick a rule. For example:</P>
      <UL>
        <li>Past buyers who have not bought in 6 months.</li>
        <li>Subscribers who have not opened in 90 days.</li>
        <li>Leads who joined but never bought.</li>
      </UL>
      <P>The right window depends on how often you email and sell. Pick one that fits your business.</P>

      <H2>The 5 emails</H2>
      <Table
        headers={["#", "Day", "Email", "Job"]}
        rows={[
          [1, 1, "The check-in", "Say hello, no pitch"],
          [2, 3, "The useful tip", "Give something worth opening"],
          [3, 5, "The story", "Remind them why they joined"],
          [4, 7, "The offer", "Make a clear reason to return"],
          [5, 9, "The goodbye", "Offer a clean exit"],
        ]}
      />

      <H2>Email 1: The check-in</H2>
      <Email subject="Is this still useful?">
        {`Hi,

It's been a while.

I'm Elena. You bought my Garden Planner a while back.

Quick question: are you still growing a garden this year?

Hit reply and tell me. I read every answer.

Elena`}
      </Email>
      <P>Replies are a good sign to mail providers. They also tell you where people are now.</P>

      <H2>Email 2: The useful tip</H2>
      <Email subject="One thing I'd do this week">
        {`If you only do one thing in your garden this week, do this:

Pull a few weeds by the root, then cover the bare soil with a thin layer of mulch. Bare soil grows weeds. Covered soil doesn't.

That's all. More soon.

Elena`}
      </Email>

      <H2>Email 3: The story</H2>
      <Email subject="Why I started this">
        {`I started planning my garden on a napkin.

I planted tomatoes where they got no sun. I planted too many zucchini. I forgot everything by August.

So I made a planner that told me what to plant, where, and when. That planner became the one you bought.

If you still love your garden, I'm glad you're here.

Elena`}
      </Email>

      <H2>Email 4: The offer</H2>
      <Email subject="A reason to come back">
        {`I'd like to make it easy to return.

I just made a new edition of the Garden Planner. It has 12 new layouts and a pest guide.

Because you bought the first one, you get the new edition for $39 instead of $59.

Why: you were here first. That's it.

This price ends Sunday at 9pm ET. https://example.com/garden-planner-new

Elena`}
      </Email>
      <P>
        For past buyers, say &quot;welcome back&quot; and name what is new. For subscribers who never bought, make the first
        step small.
      </P>

      <H2>Email 5: The goodbye</H2>
      <Email subject="Should I stop emailing you?">
        {`I don't want to fill your inbox if this isn't for you anymore.

If you'd like to stay, click here: https://example.com/stay

If not, no hard feelings. You'll be removed in a few days.

Elena`}
      </Email>

      <H2>Clean your list afterward</H2>
      <P>
        People who do not click &quot;stay&quot; or open any of the five emails can be removed. A smaller, more active list
        is easier to send to. It also helps your emails reach inboxes. You are not losing buyers. You are losing
        dead addresses.
      </P>

      <H2>Win-back vs. audience revival</H2>
      <P>
        They are close cousins. A win-back focuses on a quick offer for past buyers or leads. An audience revival
        is a longer run, about three weeks, for a whole list or following that went quiet. It earns trust back
        before it makes a comeback offer. Campeos has a template for each.
      </P>

      <H2>Mistakes to skip</H2>
      <UL>
        <li>
          <strong>Guilt trips.</strong> &quot;Why did you leave us?&quot; makes people leave faster.
        </li>
        <li>
          <strong>Starting with a discount.</strong> Start with a hello.
        </li>
        <li>
          <strong>Sending the whole list at once.</strong> Start with a small part and watch the replies.
        </li>
        <li>
          <strong>Never cleaning up.</strong> The goodbye email only works if you follow through.
        </li>
      </UL>

      <H2>Frequently asked questions</H2>
      <FAQItem q="How many emails should a win-back have?">
        Three to five. Five gives you a full arc with a clear end.
      </FAQItem>
      <FAQItem q="When should I send one?">
        When a customer has been quiet for longer than usual for your business. Check your own average time
        between purchases.
      </FAQItem>
      <FAQItem q="Should I offer a discount?">
        It can help, but it is not required. Try a hello and a helpful tip first.
      </FAQItem>
      <FAQItem q="What if nobody replies?">
        That is useful data. Clean the list and spend your effort on people who are still interested.
      </FAQItem>
      <FAQItem q="Can I do this for subscribers who never bought?">
        Yes. Replace &quot;welcome back&quot; with a small first step they can take.
      </FAQItem>

      <TemplateCTA href="/builder?template=win-back">
        Campeos has a Win-Back campaign for quick re-engagement and an Audience Revival campaign for lists that
        went quiet.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/low-ticket-offer-email-sequence", label: "Low ticket offer email sequence" },
          { href: "/blog/flash-sale-email-sequence", label: "Flash sale email sequence" },
          { href: "/blog/why-ai-email-copy-sounds-generic", label: "Why AI email copy sounds generic" },
        ]}
      />

      <Callout>
        Example names, offers and links in this post (Elena, the Garden Planner, example.com) are made up to
        illustrate the structure. Swap in your own before you publish.
      </Callout>
    </>
  );
}
