import { Callout, Email, FAQItem, H2, KeepGoing, Lead, P, Table, TemplateCTA, UL } from "@/components/blog/Prose";

export default function ProductLaunchEmailSequence() {
  return (
    <>
      <Lead>
        A product launch email sequence is a planned set of emails that warms up your list, opens your cart, and
        closes it with a real deadline. Nine emails over 14 days is a strong start. One heads up, one open, four
        that build belief, and three that close. Every email below is fully written. Copy it and swap in your own
        offer.
      </Lead>

      <H2>Who this is for</H2>
      <P>
        You sell a webinar seat, a course, a program, a coaching offer, a digital product, or a drop from your
        store. You have a list, even a small one. You want a plan, not a blank page.
      </P>

      <H2>Meet the example</H2>
      <P>
        To make this easy to follow, every email below is written for one example seller. Her name is Dana. She
        runs a food blog and sells a 6-week course called <strong>Calm Kitchen</strong> for $197. It teaches busy
        parents a Sunday prep system so dinner is not a daily fight. Dana, Calm Kitchen, the people in her stories,
        and the link are all made up. Swap in your own details.
      </P>

      <H2>Before you write a word</H2>
      <P>Pick three things first.</P>
      <UL>
        <li>
          <strong>One offer.</strong> Not three. One.
        </li>
        <li>
          <strong>One deadline.</strong> A real one. Dana&apos;s cart closes because her live Q&amp;A group starts
          the next day.
        </li>
        <li>
          <strong>One link.</strong> Every email sends people to the same place.
        </li>
      </UL>
      <P>If you skip this, the emails get fuzzy. Fuzzy emails do not sell.</P>

      <H2>The 9 emails at a glance</H2>
      <Table
        headers={["#", "Day", "Dana sends it", "Its one job"]}
        rows={[
          [1, "-3", "Friday", "Heads up"],
          [2, "0", "Monday, 9am", "Doors open"],
          [3, "2", "Wednesday", "Proof"],
          [4, "5", "Saturday", "Objections"],
          [5, "8", "Tuesday", "The why"],
          [6, "10", "Thursday", "Four days left"],
          [7, "12", "Saturday", "Your questions"],
          [8, "13", "Sunday", "Closes tomorrow"],
          [9, "14", "Monday", "Last day"],
        ]}
      />
      <P>Day 0 is the day the cart opens. Day 14 is the day it shuts. A shorter launch works too. Keep the order.</P>

      <H2>Email 1 (Day -3): Heads up</H2>
      <P>
        <strong>Job:</strong> Make them watch for the next email.
      </P>
      <Email subject="Something opens Monday">
        {`Hey,

Quick heads up.

On Monday at 9am ET, I'm opening Calm Kitchen.

It's a 6-week course for busy parents who are tired of asking "what's for dinner?" at 5pm.

Here's why I made it.

I used to throw away half my groceries every week. And order pizza anyway.

So I built a system. One prep session on Sunday. Five dinners ready. About 90 minutes.

That system is Calm Kitchen.

I'll send the link Monday morning. Want in early? Reply with the word "dinner" and I'll save you a spot.

Dana`}
      </Email>

      <H2>Email 2 (Day 0): Doors open</H2>
      <P>
        <strong>Job:</strong> Make a clear offer. Say what it is, who it is for, and what it costs.
      </P>
      <Email subject="Calm Kitchen is open">
        {`It's open.

Calm Kitchen is for parents who want dinner handled by Monday night, not Thursday at 5pm.

Here is what you get:
- 6 short video lessons
- A weekly meal plan with the shopping list done for you
- A live Q&A group where I answer your questions

Price: $197.

The cart closes in two weeks, on Monday at 9pm ET.

Why it closes: the live Q&A group starts the next day, and I only run one group at a time. That way I can answer every question.

Join here: https://example.com/calm-kitchen

Dana`}
      </Email>
      <P>The &quot;why it closes&quot; line matters. People trust a deadline when they know the reason. Never make one up.</P>

      <H2>Email 3 (Day 2): Proof</H2>
      <P>
        <strong>Job:</strong> Show someone got a result.
      </P>
      <Email subject="What happened when Jess tried this">
        {`Jess is a nurse with two kids. Her shifts change every week.

She told me she was ordering takeout four nights out of seven.

She tried the Sunday prep system. Just one Sunday.

By Wednesday she said: "I opened the fridge and I already knew what we were eating. I almost cried."

That's what Calm Kitchen is built to do. Not fancy food. Less stress at 5pm.

Want the same? https://example.com/calm-kitchen

Dana`}
      </Email>
      <P>This story is made up for the example. In your own email, use a real customer, or tell your own story. Do not invent numbers.</P>

      <H2>Email 4 (Day 5): Objections</H2>
      <P>
        <strong>Job:</strong> Answer the doubts in their head.
      </P>
      <Email subject="'I don't have the time'">
        {`Three things I hear most:

"I don't have time." The Sunday prep takes about 90 minutes. The lessons are 10 minutes each. Most people save more time than they spend by the end of week one.

"I tried meal prep before and quit." Most plans fail because they are too big. This one starts with two recipes, not twenty.

"$197 is a lot." I get it. Think about what you spend on takeout in a month. If Calm Kitchen cuts even a few of those nights, it pays for itself.

Still unsure? Hit reply and ask me. I read every one.

https://example.com/calm-kitchen

Dana`}
      </Email>

      <H2>Email 5 (Day 8): The why</H2>
      <P>
        <strong>Job:</strong> Let them know you.
      </P>
      <Email subject="Why I built this">
        {`Three years ago, I stood in my kitchen at 6pm with a crying toddler and an empty fridge.

I told myself, never again.

I spent the next year testing ways to make dinner easy. Most were too hard. A few worked. I kept the few.

That's Calm Kitchen. It's the system I wish someone had handed me that night.

It's not for everyone. It's not for people who love cooking for three hours. It's for parents who want dinner done and a calm evening.

If that's you: https://example.com/calm-kitchen

Dana`}
      </Email>
      <P>Saying who it is not for builds trust. Try it.</P>

      <H2>Email 6 (Day 10): Four days left</H2>
      <P>
        <strong>Job:</strong> Restart the clock.
      </P>
      <Email subject="4 days left">
        {`Four days left to join Calm Kitchen.

Short version: six lessons, a weekly meal plan with shopping lists, and a live Q&A group, for $197.

The cart closes Monday at 9pm ET. After that, the next group opens next year.

https://example.com/calm-kitchen

Dana`}
      </Email>

      <H2>Email 7 (Day 12): Your questions</H2>
      <P>
        <strong>Job:</strong> Use real replies. Real questions beat made-up ones.
      </P>
      <Email subject="You asked, so here you go">
        {`A few of you wrote back. Here's what you asked:

Q: Is it okay for picky eaters? A: Yes. Every recipe has a swap list. Kids who hate sauce get theirs on the side.

Q: What if I miss the live Q&A? A: It's recorded. You can watch it any time.

Q: Do I need special tools? A: No. A big pot, a sheet pan, and some containers.

https://example.com/calm-kitchen

Dana`}
      </Email>

      <H2>Email 8 (Day 13): Closes tomorrow</H2>
      <P>
        <strong>Job:</strong> Warn them. Keep it short.
      </P>
      <Email subject="Closes tomorrow">
        {`Calm Kitchen closes tomorrow at 9pm ET.

If you've been thinking about it, now is the time to decide.

Yes or no is fine. A maybe just costs you the spot.

https://example.com/calm-kitchen

Dana`}
      </Email>

      <H2>Email 9 (Day 14): Last day</H2>
      <P>
        <strong>Job:</strong> Close the cart. Send it twice: once in the morning, once about three hours before the
        deadline.
      </P>
      <Email subject="Last day / 3 hours left">
        {`This is the last email about Calm Kitchen.

It closes at 9pm ET tonight. After that, the link stops working.

If it's a yes: https://example.com/calm-kitchen

If it's a no, that's okay. Thanks for reading.

Dana`}
      </Email>

      <H2>How to make these sound like you</H2>
      <UL>
        <li>Write like you talk. Read each email out loud. If you would not say it, cut it.</li>
        <li>Use short sentences. One idea per line.</li>
        <li>Give a reason for every claim and every deadline.</li>
        <li>End with one action. One link. One ask.</li>
        <li>Keep Dana&apos;s structure. Replace her kitchen stories with yours.</li>
      </UL>

      <H2>Mistakes that kill launches</H2>
      <UL>
        <li>
          <strong>Fake deadlines.</strong> If you extend the cart, people learn to wait. Only extend for a real
          reason, and say why.
        </li>
        <li>
          <strong>Too many offers.</strong> One offer per launch.
        </li>
        <li>
          <strong>Only sending the last-day email.</strong> The first 8 emails earn the right to send the 9th.
        </li>
        <li>
          <strong>No proof.</strong> Even one real story helps.
        </li>
        <li>
          <strong>Skipping the warm-up.</strong> Cold carts are harder to open.
        </li>
      </UL>

      <H2>Frequently asked questions</H2>
      <FAQItem q="How many emails should a product launch have?">
        Nine is a good start. A small offer can use five. A large offer can use twelve or more. Match it to the
        price and the trust you need.
      </FAQItem>
      <FAQItem q="How long should a launch run?">
        Two weeks for the cart is common. Seven days works for small offers. Keep a clear open day and a clear
        close day.
      </FAQItem>
      <FAQItem q="Should I send to people who did not open?">
        Yes, for the last 3 emails. Many people read the final reminders only. Try a new subject line for them.
      </FAQItem>
      <FAQItem q="What if my list is small?">
        Send the same plan. Reply to every answer. A small, warm list can beat a big, cold one.
      </FAQItem>
      <FAQItem q="Can I use the same sequence for a webinar?">
        The core is the same. See our{" "}
        <a href="/blog/webinar-email-sequence" className="text-clay font-bold">
          webinar email sequence
        </a>{" "}
        for the reminder emails.
      </FAQItem>

      <TemplateCTA href="/builder?template=product-launch">
        Campeos builds the whole sequence from your offer, in your voice. You review every email before it goes
        out.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/launch-email-subject-lines", label: "Launch email subject lines" },
          { href: "/blog/cart-close-email-sequence", label: "Cart close email sequence" },
          { href: "/blog/webinar-email-sequence", label: "Webinar email sequence" },
          { href: "/blog/flash-sale-email-sequence", label: "Flash sale email sequence" },
          { href: "/blog/why-ai-email-copy-sounds-generic", label: "Why AI email copy sounds generic" },
        ]}
      />

      <Callout>
        Example names, offers and links in this post (Dana, Jess, Calm Kitchen, example.com) are made up to
        illustrate the structure. Swap in your own before you publish.
      </Callout>
    </>
  );
}
