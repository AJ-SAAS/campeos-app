import { Callout, Email, FAQItem, H2, H3, KeepGoing, Lead, P, Table, TemplateCTA } from "@/components/blog/Prose";

export default function BookACallEmailSequence() {
  return (
    <>
      <Lead>
        A book a call email sequence has two jobs. First, get people to book. Send 3 to 4 invite emails that point
        to one booking link. Second, get them to show up. Send a confirmation right away, a reminder the day
        before, and a short note a couple of hours before. Add a no-show email for anyone who misses. All eight
        emails are written out below.
      </Lead>

      <H2>Who this is for</H2>
      <P>
        You sell a high-ticket offer on a call. Coaching, a program, a service, or a done-for-you package. Your
        list is warm. You want more calls on the calendar and fewer empty slots.
      </P>

      <H2>Meet the example</H2>
      <P>
        Chris is a business coach for gym owners. He offers a free 30-minute Gym Growth Call. On the call he
        decides if his 12-week coaching program is a fit. He takes 5 calls a week. Chris, the program and the links
        are made up. Swap in your own.
      </P>

      <H2>Part 1: Get the booking</H2>
      <Table
        headers={["#", "When", "Email", "Job"]}
        rows={[
          [1, "Day 1", "The invite", "Say who the call is for"],
          [2, "Day 3", "Proof", "Show a result"],
          [3, "Day 5", "What happens on the call", "Remove the fear"],
          [4, "Day 7", "Last spots", "Real scarcity only"],
        ]}
      />

      <H3>Email 1: The invite</H3>
      <Email subject="Want to talk?">
        {`I'm opening 5 calls this week.

They're for gym owners who want more members and are stuck at the same number for months.

On the call we will look at where your members come from, find the biggest leak, and pick the first fix.

If I can help, I'll tell you how. If I can't, I'll say so.

Pick a time: https://example.com/book

Chris`}
      </Email>

      <H3>Email 2: Proof</H3>
      <Email subject="What Dana said after our call">
        {`Dana owns a small gym. She told me:

"I thought I needed more ads. After one call I saw my problem was people leaving after month two. We fixed that first."

It started with a short call like this one.

https://example.com/book

Chris`}
      </Email>
      <P>Dana is made up for the example. Use a real client quote in yours.</P>

      <H3>Email 3: What happens on the call</H3>
      <Email subject="What to expect on the call">
        {`People ask what the call is like. So here it is.

1. We spend 10 minutes on where your gym is today.
2. We spend 10 minutes on where you want it to be.
3. For the last 10, I tell you what I'd do. If you want help doing it, I'll share how I work. If not, you keep the plan.

No pressure. No tricks.

https://example.com/book

Chris`}
      </Email>

      <H3>Email 4: Last spots</H3>
      <Email subject="2 spots left this week">
        {`I have 2 calls left this week.

After that I'm booked until the 20th.

https://example.com/book

Chris`}
      </Email>
      <P>Only use this if it is true.</P>

      <H2>Part 2: Get them to show up</H2>
      <P>Most no-shows are not rude. They forgot. Or the call fell out of their head. A few small emails fix a lot of this.</P>
      <Table
        headers={["#", "When", "Email"]}
        rows={[
          [5, "Right after booking", "Confirmation"],
          [6, "24 hours before", "Reminder"],
          [7, "2 hours before", "Short primer"],
          [8, "15 minutes after a miss", "No-show"],
        ]}
      />

      <H3>Email 5: Confirmation</H3>
      <Email subject="You're booked: Thursday at 2pm">
        {`You're on the calendar.

When: Thursday at 2pm ET
Where: https://example.com/zoom/chris

Add it to your calendar: https://example.com/calendar/chris

Before the call, please think about one thing: what is the number one thing holding your gym back right now?

Need to move it? https://example.com/reschedule

Chris`}
      </Email>
      <P>
        Always put a reschedule link in every message. A person who can move the call easily is less likely to
        ghost it.
      </P>

      <H3>Email 6: Reminder</H3>
      <Email subject="Tomorrow at 2pm">
        {`Quick reminder. We talk tomorrow at 2pm ET.

On the call, we'll find the biggest leak in your gym and pick the first fix.

Link: https://example.com/zoom/chris

Need to move it? https://example.com/reschedule

Chris`}
      </Email>
      <P>Say why the call is worth their time. A reminder that only has the time is easy to ignore.</P>

      <H3>Email 7: Short primer</H3>
      <Email subject="See you at 2pm">
        {`See you in a couple of hours.

Have these ready: your current member count and how many joined last month.

Link: https://example.com/zoom/chris

Chris`}
      </Email>

      <H3>Email 8: No-show</H3>
      <Email subject="Sorry we missed each other">
        {`I saw we missed our call. It happens.

Want to pick another time? https://example.com/book

If it's not the right time, that's fine too.

Chris`}
      </Email>
      <P>Keep it kind. A cold tone loses the rebook.</P>

      <H2>Add a text reminder</H2>
      <P>If people gave you their number and agreed to texts, a short message two hours before can help.</P>
      <Email subject="Text message">
        {`Hi Alex, it's Chris. See you at 2pm today. Link: https://example.com/zoom/chris`}
      </Email>

      <H2>Qualify before you book</H2>
      <P>
        Short forms help. Two or three questions before the calendar page lets the right people through. Ask about
        their goal, their situation, and why now.
      </P>

      <H2>Frequently asked questions</H2>
      <FAQItem q="How many reminder emails should I send?">
        Two or three. One at booking, one the day before, and a short one a couple of hours before.
      </FAQItem>
      <FAQItem q="What should a reminder say?">
        The time, the link, why the call matters, and how to reschedule.
      </FAQItem>
      <FAQItem q="How do I cut no-shows?">
        Send reminders, add a short form before booking, and tell them what happens on the call. Track your own
        show rate so you can see what works.
      </FAQItem>
      <FAQItem q="Should I chase a no-show?">Once or twice, kindly. Offer a new time. Then let it go.</FAQItem>
      <FAQItem q="Can I do this without a CRM?">
        Yes. Many booking tools send reminders. You can also send these by email on a schedule.
      </FAQItem>

      <TemplateCTA href="/builder?template=book-a-call">
        Campeos has a Book a Call campaign that writes the invites and the follow-ups from your offer, and a
        Hand-Raiser campaign to find your hottest leads first.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/webinar-email-sequence", label: "Webinar email sequence" },
          { href: "/blog/low-ticket-offer-email-sequence", label: "Low ticket offer email sequence" },
          { href: "/blog/win-back-email-sequence", label: "Win-back email sequence" },
        ]}
      />

      <Callout>
        Example names, offers and links in this post (Chris, Dana, example.com) are made up to illustrate the
        structure. Swap in your own before you publish.
      </Callout>
    </>
  );
}
