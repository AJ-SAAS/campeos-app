import { Callout, Email, FAQItem, H2, KeepGoing, Lead, OL, P, Table, TemplateCTA, UL } from "@/components/blog/Prose";

export default function BlackFridayEmailSequence() {
  return (
    <>
      <Lead>
        A Black Friday email sequence starts about two weeks early with a waitlist, gives your list early access,
        opens the sale on Black Friday, and ends with a hard deadline on Cyber Monday. Ten emails is a good number:
        three to warm up, one for early access, three for Black Friday and the weekend, and three on Cyber Monday.
        All ten are written out below.
      </Lead>

      <H2>The key dates for 2026</H2>
      <UL>
        <li>
          <strong>Black Friday:</strong> Friday, November 27, 2026
        </li>
        <li>
          <strong>Cyber Monday:</strong> Monday, November 30, 2026
        </li>
      </UL>
      <P>If you are reading this close to those dates, skip the early emails and start at Email 4.</P>

      <H2>Meet the example</H2>
      <P>
        Omar sells <strong>Budget Bootcamp</strong>, a self-paced course on personal budgeting. It is normally $147.
        His Black Friday deal is $67, and it ends Cyber Monday at 11:59pm ET. Omar, the course and the links are
        made up. Swap in your own.
      </P>

      <H2>The plan at a glance</H2>
      <Table
        headers={["#", "Date", "Email", "Job"]}
        rows={[
          [1, "Fri, Nov 13", "Waitlist invite", "Build the early list"],
          [2, "Wed, Nov 18", "Why I'm doing a sale", "Give the reason"],
          [3, "Mon, Nov 23", "Early access is coming", "Tell the list to watch"],
          [4, "Wed, Nov 25", "Early access opens", "Reward the waitlist"],
          [5, "Fri, Nov 27, morning", "Black Friday is live", "Open to everyone"],
          [6, "Fri, Nov 27, evening", "Still on", "Catch the people who missed it"],
          [7, "Sat, Nov 28", "Weekend reminder", "Share answers"],
          [8, "Mon, Nov 30, morning", "Cyber Monday", "Last day"],
          [9, "Mon, Nov 30, afternoon", "Hours left", "Real countdown"],
          [10, "Mon, Nov 30, evening", "Final call", "Last nudge"],
        ]}
      />
      <P>Change the dates to fit your own sale.</P>

      <H2>Email 1: Waitlist invite</H2>
      <Email subject="Want first dibs on my Black Friday deal?">
        {`Hi,

I'm running a Black Friday sale on Budget Bootcamp.

The people on my early list get it first, before I announce it to anyone else.

Want in? Click here: https://example.com/bf-waitlist

That's it. I'll email you before it goes live.

Omar`}
      </Email>

      <H2>Email 2: Why I'm doing a sale</H2>
      <Email subject="Why I only do one sale a year">
        {`I don't discount often. Here's why I do this one.

This is the week most people think about money. Holiday spending. Year-end bills. New year plans.

I made Budget Bootcamp to help with exactly that. So once a year, I make it easier to say yes.

The deal: $67 instead of $147. It runs Black Friday through Cyber Monday.

Omar`}
      </Email>
      <P>Be honest about the reason. A made-up reason is easy to spot.</P>

      <H2>Email 3: Early access is coming</H2>
      <Email subject="Early access opens Wednesday">
        {`On Wednesday at 9am ET, early access opens for the waitlist.

You'll get the $67 price two days before everyone else.

Watch your inbox. I'll send the link.

Omar`}
      </Email>

      <H2>Email 4: Early access opens</H2>
      <Email subject="You're early. Here's your link">
        {`You signed up early, so you get this first.

Budget Bootcamp is $67 right now. It opens to everyone on Friday.

https://example.com/budget-bootcamp

Omar`}
      </Email>

      <H2>Email 5: Black Friday is live</H2>
      <Email subject="Black Friday: Budget Bootcamp is $67">
        {`It's live.

Budget Bootcamp is $67 until Monday at 11:59pm ET.

What you get:
- 8 short video lessons
- A simple budget spreadsheet
- A 30-day plan to track your first month

https://example.com/budget-bootcamp

Omar`}
      </Email>

      <H2>Email 6: Still on</H2>
      <Email subject="Did you see this?">
        {`Quick note in case the morning was busy.

Budget Bootcamp is $67 until Monday night.

A reader named Luis told me: "I found $240 a month I didn't know I was losing. I'd never looked."

https://example.com/budget-bootcamp

Omar`}
      </Email>
      <P>Luis is made up for the example. Use a real reader in yours.</P>

      <H2>Email 7: Weekend reminder</H2>
      <Email subject="3 questions about Budget Bootcamp">
        {`Here are the three questions I got most:

Is it for beginners? Yes. If you've never made a budget, start here.

How long does it take? About 2 hours for the lessons. Then 10 minutes a week.

What if I don't like it? Email me in 14 days and I'll refund you.

The sale ends Monday at 11:59pm ET. https://example.com/budget-bootcamp

Omar`}
      </Email>

      <H2>Email 8: Cyber Monday</H2>
      <Email subject="Cyber Monday: last day">
        {`Last day.

The $67 price ends tonight at 11:59pm ET.

After that it's back to $147.

https://example.com/budget-bootcamp

Omar`}
      </Email>

      <H2>Email 9: Hours left</H2>
      <Email subject="6 hours left">
        {`Six hours.

If you've been waiting for the right time to get your money in order, it's now.

https://example.com/budget-bootcamp

Omar`}
      </Email>

      <H2>Email 10: Final call</H2>
      <Email subject="Ends in 1 hour">
        {`One hour left.

At 11:59pm ET, the price changes.

https://example.com/budget-bootcamp

Thanks for reading.

Omar`}
      </Email>

      <H2>Black Friday tips for small sellers</H2>
      <OL>
        <li>
          <strong>Start with a waitlist.</strong> It gives you your warmest buyers first and a number to plan with.
        </li>
        <li>
          <strong>Pick one offer.</strong> Do not discount your whole store.
        </li>
        <li>
          <strong>Keep the deal simple.</strong> Say it in one line.
        </li>
        <li>
          <strong>Be honest about the price.</strong> Show what the usual price is. Never raise it just to cut it.
        </li>
        <li>
          <strong>Plan your sends ahead.</strong> Inboxes are crowded that week. Short, clear emails stand out.
        </li>
        <li>
          <strong>Send to non-openers.</strong> Try a new subject line on the last three emails.
        </li>
      </OL>

      <H2>What about the Holiday Sale?</H2>
      <P>
        Cyber Monday ends. The holidays do not. A holiday sale can run a few days in December with the same
        structure: a warm-up, an open, and a last chance. Campeos has separate templates for Black Friday, Cyber
        Monday, a Holiday Sale and an Xmas Holidays Campaign.
      </P>

      <H2>Frequently asked questions</H2>
      <FAQItem q="When should I start Black Friday emails?">
        About two weeks before. If you are late, start with the early-access email and go from there.
      </FAQItem>
      <FAQItem q="How many emails should I send?">Ten is a solid plan. A smaller offer can do six.</FAQItem>
      <FAQItem q="Should I send on Thanksgiving?">
        It depends on your list. Some sellers skip it. Look at your own past sends.
      </FAQItem>
      <FAQItem q="Should I keep the sale open past Cyber Monday?">
        Only if you say so up front. Extending a deadline without a reason hurts trust.
      </FAQItem>
      <FAQItem q="Does this work for coaches and course creators?">
        Yes. Replace the price with your offer and add a bonus or a seat limit if it is real.
      </FAQItem>

      <TemplateCTA href="/builder?template=cyber-monday">
        Campeos has a Black Friday campaign with a waitlist, early access and a hard countdown, plus a Cyber Monday
        campaign for the final push, and a Holiday Sale campaign for December.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/flash-sale-email-sequence", label: "Flash sale email sequence" },
          { href: "/blog/cart-close-email-sequence", label: "Cart close email sequence" },
          { href: "/blog/launch-email-subject-lines", label: "Launch email subject lines" },
        ]}
      />

      <Callout>
        Example names, offers and links in this post (Omar, Luis, Budget Bootcamp, example.com) are made up to
        illustrate the structure. Swap in your own before you publish, and update the dates each year.
      </Callout>
    </>
  );
}
