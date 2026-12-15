import { Callout, Email, Example, H2, KeepGoing, Lead, P, Table } from "@/components/blog/Prose";
import BookACallParts from "@/components/blog/sketches/BookACallParts";
import BookACallScene from "@/components/blog/sketches/BookACallScene";

export default function BookACallEmailSequence() {
  return (
    <>
<Lead>{"The go-to guide for filling your calendar with sales calls from the right people. Probably the most important campaign to master if you sell coaching, consulting, a service or anything over about $1,000."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" A book-a-call campaign is a one-week sequence that gets the right people to book a sales call. It works when the invite is specific (who the call is for and what happens on it), when you show proof from a client like them, when the spots are really limited, and when you follow up after the call. Below is the full week, day by day, plus the reminder and follow-up emails most people forget."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably book better calls than 99% of people selling high-ticket offers."}</P>
<P>{"Most people invite calls the same way. They add \"book a free call\" to the bottom of every email, post \"DM me\" once a week and wonder why the calendar is empty, or full of people who can't afford them."}</P>
<P>{"The people with a full calendar of good calls are using the same booking tools. What they have is a short campaign around the call: a clear invite, a real reason to book now, an answer to the fear of being sold to, and a follow-up after every call."}</P>
<P>{"What I find strange is how little this gets explained. Like, you hear \"get on more sales calls,\" and then nobody shows you what to send so the right people actually book!!"}</P>
<P>{"So I wrote the guide I'd want if I were filling my calendar from zero. It has seven parts, and each one comes with templates and prompts you can copy."}</P>
<BookACallParts />
<P>{"These five parts add up to booked calls with the right people. The first five parts of this guide cover them, and the last two cover testing and running it all year."}</P>
<H2>{"First, decide what kind of call it is"}</H2>
<P>{"There are 3 kinds of sales calls (this guide works with any of them)."}</P>
<P>{"The first is a "}<strong>{"strategy call."}</strong>{" Free, about 30 minutes, where you help them make a plan and offer your program at the end. It's the most common."}</P>
<P>{"The second is an "}<strong>{"application call."}</strong>{" People fill out a short form first, and you only take calls with people who fit. Fewer calls, better ones."}</P>
<P>{"The third is a "}<strong>{"paid call."}</strong>{" A small fee for an hour of real help, often taken off the program price if they join. It filters hard."}</P>
<P>{"I wouldn't spend long on this. If your calendar is empty, start with a strategy call plus a short form. If it's full of the wrong people, add an application or a fee."}</P>
<BookACallScene />
<H2>{"1. Brief the campaign like a new hire"}</H2>
<P>{"Fuzzy invites get fuzzy calls. Brief the whole campaign first."}</P>
<Example label="Copy this">
{`Offer: [what you sell after the call, and the price]
The call: [name, length, free or paid, and what happens on it]
Who it's for: [one person, and the sign they're ready]
Who it's NOT for: [who should not book]
Proof: [one client result from someone like them]
How many spots: [the real number this week or month]
Avoid: [pushy words, fake scarcity, anything that flopped]

Before you write anything, ask me up to five questions about anything unclear.`}
</Example>
<P>{"Here's one filled in, for a made-up consultant:"}</P>
<Example label="Copy this">
{`Offer: The Booked Out System. 3 months of consulting for physiotherapy clinics. $4,500.
The call: "Clinic Growth Call." 30 minutes, free. We look at where your new patients come from and find the biggest gap.
Who it's for: Clinic owners with 2 or more staff whose schedule has gaps every week.
Who it's NOT for: Brand new clinics with no patients yet.
Proof: Riverside Physio filled 18 empty slots a week within 2 months.
How many spots: 8 calls this month.
Avoid: "Free strategy session." "Limited time." Anything about guaranteed revenue.`}
</Example>
<H2>{"2. Write an invite they can picture"}</H2>
<P>{"Most call invites fail for one reason: nobody knows what happens on the call. \"Book a free call\" could mean anything, and to most people it means \"get sold to.\""}</P>
<P>{"A good invite answers four questions in a few lines: who it's for, what happens on the call, what they'll walk away with, and how many spots there are."}</P>
<Email subject={"8 calls this month"}>
{`Hey [name],

I'm opening 8 Clinic Growth Calls this month.

It's for clinic owners whose schedule has gaps every week.

On the call, we look at where your new patients come from and find the one gap costing you the most. You'll leave with a plan, whether or not we work together.

30 minutes. Free.

[Book your call]

Mike`}
</Email>
<H2>{"3. Answer the fear of being sold to"}</H2>
<P>{"This is the email most people skip, and it often does more work than the invite. Many people who don't book aren't unsure about you. They're afraid of a pushy call."}</P>
<P>{"Name the fear and answer it plainly:"}</P>
<Email subject={"\"Is this a sales call?\""}>
{`Hey [name],

Fair question. Here's exactly what happens on a Clinic Growth Call:

First 20 minutes: we look at your schedule and your patient sources, and find the biggest gap.
Last 10 minutes: if my program can help, I'll tell you how. If it can't, I'll tell you that too.

Saying no is completely fine. Most people leave with a plan they use either way.

[Book your call]

Mike`}
</Email>
<P>{"To find the exact fears your buyers have, run this on your past call notes or transcripts:"}</P>
<Example label="Copy this">
{`Read these sales call notes and transcripts.
List every worry people had about booking the call or about buying, in their exact words.
Rank them by how often they come up.
For the top 3, write one honest sentence that answers each worry.`}
</Example>
<H2>{"4. Lay out the week"}</H2>
<P>{"Here's the full campaign, for a week where calls open on Wednesday:"}</P>
<Table
  headers={["Day", "Channel", "Its one job"]}
  rows={[["Mon", "Email", "A client story: before, during, after. No pitch yet."], ["Tue", "2 social posts", "Name the problem in your buyers' words."], ["Wed", "Email", "The invite: who it's for, what happens, how many spots."], ["Thu", "Email", "\"Is this a sales call?\" Answer the fear."], ["Thu", "Social post", "What one person learned on a call last month (with permission)."], ["Fri", "Email", "A second client story, from a different kind of client."], ["Sun", "Email and SMS", "\"3 spots left this month.\" Only if it's true."]]}
/>
<P>{"Notice what this does. The story warms them up, the invite is clear, the fear email removes the biggest block, and the second story shows it works for different people."}</P>
<H2>{"5. Reminders and the follow-up"}</H2>
<P>{"A booked call that doesn't show up is a lost sale. And a call without a follow-up loses the people who needed a day to think."}</P>
<P><strong>{"Before the call:"}</strong></P>
<Table
  headers={["When", "Channel", "What it says"]}
  rows={[["Right after booking", "Email", "\"You're booked.\" Date, time, link, and one question to think about before the call."], ["Day before", "Email", "\"Tomorrow at 2 PM.\" The link, and what to have ready."], ["1 hour before", "SMS", "\"We talk in 1 hour. Here's the link.\""]]}
/>
<P><strong>{"After the call"}</strong>{" (if they didn't decide on the call):"}</P>
<Email subject={"Your plan from today"}>
{`Hey [name],

Thanks for today. Here's the plan we made:

1. [the first step we agreed on]
2. [the second step]
3. [the third step]

If you want help doing it, the Booked Out System starts on the 1st. Reply to this email and I'll save your spot until Friday.

Either way, I hope the plan helps.

Mike`}
</Email>
<P>{"Send that one within an hour of the call. It shows you listened, and it gives them a clear next step."}</P>
<H2>{"6. Test it and keep what booked calls"}</H2>
<P>{"Most people never know which email got someone to book. Add one question to your booking form: \"What made you book today?\""}</P>
<P>{"After each campaign, look at three numbers: bookings, show-up rate and calls that became clients. Fix the weakest one first. If bookings are low, rework the invite. If show-up is low, add the text reminder. If calls don't convert, that's a call problem, not an email problem."}</P>
<P>{"Grade every email before it goes out:"}</P>
<Example label="Copy this">
{`Grade this email. Answer each question PASS or FAIL, with one sentence why:
1. Can a reader picture what happens on the call?
2. Is it clear who the call is for, and who it's not for?
3. Are the spots real and stated plainly?
4. Is there one link and one ask?
5. Would I send it without rewriting it?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<H2>{"7. Run it every month"}</H2>
<P>{"Book-a-call campaigns work best on a rhythm: one week a month when calls open, and three weeks of useful emails with no pitch."}</P>
<P>{"Each month, start from last month's winners:"}</P>
<Example label="Copy this">
{`Here are last month's results: bookings, show-up rate, and the answers to "What made you book today?"
Add the best subject line and the best client story to my winners file, with today's date.
Tell me which email people mentioned most.
Suggest one change for this month's campaign.`}
</Example>
<P>{"Two rules: AI drafts, you send. And never fake the number of spots. If you say \"8 calls this month,\" take 8 calls."}</P>
<H2>{"The shortcut: have AI build the campaign with you"}</H2>
<P>{"Paste this into ChatGPT, Claude or whichever tool you use."}</P>
<Example label="Copy this">
{`I want a book-a-call campaign. Go one step at a time and wait for my answer each time.

1. Ask what I sell, my price, and what happens on my sales call.
2. Interview me to write the campaign brief, including who the call is NOT for.
3. Ask for my past call notes. Pull out my buyers' fears in their own words.
4. Lay out the week day by day, plus reminders and a follow-up email. Wait for my OK.
5. Write every message. Grade each one and fix anything that fails.`}
</Example>
<P>{"And if you'd rather skip the setup, "}<strong>{"Campeos"}</strong>{" has a book-a-call campaign built in. It writes the invites, reminders, posts and follow-ups on one timeline. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"That's a lot of emails for one call (I know). In practice it's one invite, one fear email, two stories and a few reminders. Most are under 100 words."}</P>
<P>{"Every part of this guide comes back to one idea: make the call easy to picture and safe to book."}</P>
<P>{"It also gets easier every month. Your stories, your fear email and your winners carry over, so each campaign takes less time than the last."}</P>
<P>{"I started by saying most people put \"book a free call\" at the bottom of every email and hope. Now you know what to send instead."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"write your \"Is this a sales call?\" email today."}</strong></P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/launch-software-for-coaches", "label": "Launch software for coaches"}, {"href": "/blog/webinar-email-sequence", "label": "Webinar launch email sequence"}, {"href": "/blog/launch-playbook", "label": "The Launch Playbook"}]} />
    </>
  );
}
