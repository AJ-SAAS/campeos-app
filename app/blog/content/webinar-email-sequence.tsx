import { Callout, Email, FAQItem, H2, H3, KeepGoing, Lead, P, Table, TemplateCTA, UL } from "@/components/blog/Prose";

export default function WebinarEmailSequence() {
  return (
    <>
      <Lead>
        A webinar email sequence has two parts. Before the webinar, send 3 invites, 1 confirmation, and 3 reminders
        (a day before, an hour before, and at start time). After the webinar, send the replay, then 3 sales emails
        that end with a deadline. That is 11 emails, and every one is written out below.
      </Lead>

      <H2>Meet the example</H2>
      <P>
        Lena is a resume coach. She is running a free webinar called{" "}
        <strong>3 Resume Fixes That Get Interviews</strong> on Wednesday at 7pm ET. At the end she sells{" "}
        <strong>Interview Ready</strong>, a program with four coaching calls, for $497. Lena, the program, and the
        links are made up. Swap in your own.
      </P>

      <H2>Part 1: Fill the room</H2>
      <P>The goal here is simple. Get people to sign up, and get them to show up.</P>
      <Table
        headers={["#", "When", "Email"]}
        rows={[
          [1, "7 days before", "Invite 1: the promise"],
          [2, "4 days before", "Invite 2: the mistake"],
          [3, "2 days before", "Invite 3: last call to sign up"],
          [4, "Right after signup", "Confirmation"],
          [5, "1 day before", "Reminder: tomorrow"],
          [6, "1 hour before", "Reminder: starting soon"],
          [7, "At start time", "Reminder: we are live"],
        ]}
      />

      <H3>Invite 1: The promise</H3>
      <Email subject="Free training: 3 resume fixes that get interviews">
        {`Hi,

Next Wednesday at 7pm ET, I'm teaching a free live training: 3 Resume Fixes That Get Interviews.

You'll learn:
- The one line recruiters read first, and how to rewrite it
- Why a longer resume often gets fewer replies
- How to match any job post in 10 minutes

It's free. It's live. Save your seat: https://example.com/resume-webinar

Lena`}
      </Email>

      <H3>Invite 2: The mistake</H3>
      <Email subject="The resume mistake I see every day">
        {`I've read a lot of resumes. One mistake shows up in almost every one.

People list what they were responsible for. Recruiters want what they got done.

"Managed a team of 5" says nothing. "Cut onboarding time by half for a team of 5" says a lot.

I'll show you how to fix every line on the webinar.

Next Wednesday at 7pm ET. Save your seat: https://example.com/resume-webinar

Lena`}
      </Email>

      <H3>Invite 3: Last call to sign up</H3>
      <Email subject="Wednesday at 7pm">
        {`The webinar is Wednesday at 7pm ET.

If you want more interviews this month, this is a good place to start.

Save your seat here: https://example.com/resume-webinar

Lena`}
      </Email>

      <H3>Confirmation</H3>
      <Email subject="You're in. Here's your link">
        {`You're signed up.

When: Wednesday at 7pm ET
Link: https://example.com/resume-webinar/live

Add it to your calendar now so you don't forget: https://example.com/resume-webinar/calendar

One thing to do before then: open your current resume. We'll fix it live.

Lena`}
      </Email>
      <P>The confirmation matters more than people think. Put the time, the link, and a calendar button in the first few lines.</P>

      <H3>Reminder: tomorrow</H3>
      <Email subject="Tomorrow at 7pm ET">
        {`The webinar is tomorrow at 7pm ET.

We'll cover the three fixes that get resumes read.

Your link: https://example.com/resume-webinar/live

Can't make it live? You'll still get the replay.

Lena`}
      </Email>
      <P>
        Saying &quot;you&apos;ll still get the replay&quot; can lower live attendance. Some teachers skip that line on purpose.
        Test it on your list.
      </P>

      <H3>Reminder: starting soon</H3>
      <Email subject="Starting in 1 hour">
        {`We start in one hour.

Join here: https://example.com/resume-webinar/live

Have your resume open and bring your biggest question.

Lena`}
      </Email>

      <H3>Reminder: we are live</H3>
      <Email subject="We're live">{`I'm on right now. Come in: https://example.com/resume-webinar/live`}</Email>
      <P>Keep this one very short.</P>

      <H2>Part 2: Turn the room into sales</H2>
      <P>The goal here is to help people decide, then close with a deadline.</P>
      <Table
        headers={["#", "When", "Email"]}
        rows={[
          [8, "1 hour after", "Replay"],
          [9, "Next day", "The offer, in writing"],
          [10, "2 days after", "Questions and doubts"],
          [11, "Close day", "Last chance"],
        ]}
      />
      <P>Lena&apos;s offer is open for four days after the webinar.</P>

      <H3>Replay</H3>
      <Email subject="Here's the replay">
        {`Thanks for coming. If you missed any of it, here is the replay: https://example.com/resume-webinar/replay

It's up until Sunday at 9pm ET.

At the end I talked about Interview Ready, my 4-call coaching program. Details here: https://example.com/interview-ready

Lena`}
      </Email>

      <H3>The offer in writing</H3>
      <Email subject="What I offered on the webinar">
        {`If you missed the end of the webinar, here is the offer.

Interview Ready is for job seekers who want more interviews in the next 30 days.

You get:
- 4 one-on-one coaching calls
- A full resume and LinkedIn rewrite
- A job-match checklist you can use on every application

Price: $497. If you join by Sunday at 9pm ET, you also get my interview question bank.

https://example.com/interview-ready

Lena`}
      </Email>

      <H3>Questions and doubts</H3>
      <Email subject="The questions I got most">
        {`After every webinar I get the same questions.

Will this work in my field? Yes. I've worked with nurses, engineers and teachers. The method is the same. The words change.

I'm not sure I can afford it. I get it. You can split the $497 into 3 payments. The link has the option.

What if I don't get interviews? If you finish all four calls and do the work and still feel it didn't help, tell me. I'll make it right.

https://example.com/interview-ready

Lena`}
      </Email>

      <H3>Last chance</H3>
      <Email subject="Closes tonight">
        {`The offer closes at 9pm ET tonight.

If you want in: https://example.com/interview-ready

If not, no hard feelings. Thanks for showing up.

Lena`}
      </Email>
      <P>
        For the exact timing of the final push, see our{" "}
        <a href="/blog/cart-close-email-sequence" className="text-clay font-bold">
          cart close email sequence
        </a>
        .
      </P>

      <H2>What to do about no-shows</H2>
      <P>
        People who signed up but did not show are still warm. Send them the replay within an hour. Keep the
        subject line plain: &quot;Sorry we missed you&quot;. Then send the same sales emails as everyone else.
      </P>

      <H2>Frequently asked questions</H2>
      <FAQItem q="How many emails should a webinar have?">
        About 11. Seven before and four after is a good split.
      </FAQItem>
      <FAQItem q="When should I send reminders?">
        One day before, one hour before, and at start time. Add a text reminder if you collect phone numbers with
        consent.
      </FAQItem>
      <FAQItem q="Should I send the replay?">
        Yes, with a deadline. A replay with no end date does not get watched.
      </FAQItem>
      <FAQItem q="How long should the sales window be after a webinar?">
        Three to five days is common. Short enough to feel real. Long enough to decide.
      </FAQItem>
      <FAQItem q="What if few people show up live?">
        That is normal. Many sales often come from the replay and the follow-up emails. Do not skip them.
      </FAQItem>

      <TemplateCTA href="/builder?template=webinar">
        Campeos has a Webinar Launch campaign that writes the invites, the reminders, and the sales follow-up from
        your topic and your offer.
      </TemplateCTA>

      <KeepGoing
        links={[
          { href: "/blog/product-launch-email-sequence", label: "Product launch email sequence" },
          { href: "/blog/cart-close-email-sequence", label: "Cart close email sequence" },
          { href: "/blog/launch-email-subject-lines", label: "Launch email subject lines" },
          { href: "/blog/book-a-call-email-sequence", label: "Book a call email sequence" },
        ]}
      />

      <Callout>
        Example names, offers and links in this post (Lena, Interview Ready, example.com) are made up to illustrate
        the structure. Swap in your own before you publish.
      </Callout>
    </>
  );
}
