import { Callout, Email, Example, H2, KeepGoing, Lead, P, Table, UL } from "@/components/blog/Prose";
import LeadMagnetParts from "@/components/blog/sketches/LeadMagnetParts";
import LeadMagnetScene from "@/components/blog/sketches/LeadMagnetScene";

export default function LeadMagnetEmailSequence() {
  return (
    <>
<Lead>{"The go-to guide for turning free sign-ups into buyers. Probably the most important email sequence you can write if you give away a guide, a checklist, a free class or a quiz, and most of those people never buy."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" A lead magnet email sequence is the 5 to 7 emails someone gets after they download your freebie. It delivers the freebie, gives them a quick win, tells your story, shares what you believe, and then makes an offer. Most people send the freebie and then nothing for weeks. Send the sequence over 7 to 10 days, give a real result before you pitch, and end with one clear next step."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably turn more free sign-ups into buyers than 99% of people with a freebie."}</P>
<P>{"Most people run lead magnets the same way. They make a nice PDF, set up a form, send the download link and move on. Three weeks later, they send a newsletter to people who forgot they ever signed up."}</P>
<P>{"The people whose freebies actually turn into sales are using the same email tools and the same kind of freebie. What they have is a sequence behind it: a delivery email people open, a quick win in the first two days, a story that builds trust, and an offer that feels like the obvious next step."}</P>
<P>{"What I find strange is how much effort goes into the freebie and how little goes into what comes after. You hear \"build your list with a lead magnet,\" and then nobody shows you what to send once someone joins!!"}</P>
<P>{"So I wrote the guide I'd want if I were setting up my first lead magnet sequence. It has seven parts, and each one comes with templates and prompts you can copy."}</P>
<LeadMagnetParts />
<P>{"These five parts add up to new leads who buy. The first five parts of this guide cover each email, and the last two cover testing and running it all year."}</P>
<H2>{"First, pick your freebie type"}</H2>
<P>{"There are 4 kinds of lead magnets (this guide works with any of them)."}</P>
<P>{"The first is a "}<strong>{"checklist or cheat sheet."}</strong>{" One page, one problem. Fast to make, fast to use."}</P>
<P>{"The second is a "}<strong>{"template or swipe file."}</strong>{" Something they can copy and use today, like email templates or a planner."}</P>
<P>{"The third is a "}<strong>{"free class or mini-course."}</strong>{" A video or a short series. It builds more trust, and takes more time to make."}</P>
<P>{"The fourth is a "}<strong>{"quiz."}</strong>{" People answer a few questions and get a result. It tells you what each person needs, so your offer can fit."}</P>
<P>{"I wouldn't spend long on this. Pick the one that solves one small problem fast. A freebie that gets someone a result in a day beats a 60-page ebook nobody finishes."}</P>
<LeadMagnetScene />
<H2>{"1. Brief the sequence like a new hire"}</H2>
<P>{"Before you write, fill in this brief. It makes sure every email points toward the same offer."}</P>
<Example label="Copy this">
{`Freebie: [what it is, and the one problem it solves]
Who downloads it: [one person, and why they want it today]
The quick win: [the small result they can get in 24 hours]
Your story: [why you care about this problem, in 3 sentences]
The offer: [what you'll sell at the end, the price, and why it's the next step]
Proof: [one or two real results]
Avoid: [hype, claims you can't make, anything that flopped]

Before you write anything, ask me up to five questions about anything unclear.`}
</Example>
<P>{"Here's one filled in, for a made-up business:"}</P>
<Example label="Copy this">
{`Freebie: The 7-Day Meal Prep Planner. A one-page plan plus a shopping list.
Who downloads it: Busy parents who order takeout 4 nights a week and feel bad about it.
The quick win: Prep 3 dinners in one hour this Sunday.
Your story: I'm a nurse and a mom of 3. I used to eat cereal for dinner after night shifts.
The offer: Prep Club, $19 a month. New plans every week plus a live Q&A.
Proof: Tasha went from 4 takeout nights a week to 1.
Avoid: Diet talk. Weight loss claims. "Clean eating."`}
</Example>
<H2>{"2. Send the delivery email right away"}</H2>
<P>{"The first email has one job: get them the freebie, and get them to open your next email. It's usually the most-opened email in the whole sequence, so don't waste it."}</P>
<Email subject={"Your meal prep planner is here"}>
{`Hey [name],

Here's your planner: [Download it here]

Quick tip before you start: do Sunday's prep first. It's the one that makes the whole week easier.

Tomorrow I'll send you the one mistake that makes most meal prep fall apart by Wednesday. Watch for it.

Talk soon,
Jess`}
</Email>
<P>{"Notice the last line. It tells them another email is coming, and gives them a reason to open it. That one line helps more people open email two."}</P>
<H2>{"3. Give them a quick win before you sell"}</H2>
<P>{"Email two (day 2) is the most important email in the sequence. It gets them a small result, fast. People buy from people who already helped them."}</P>
<P>{"Good quick-win emails have one tip, one step and one result. Not five tips. One."}</P>
<Email subject={"Why meal prep falls apart by Wednesday"}>
{`Hey [name],

Most meal prep dies on Wednesday. Not because you're lazy. Because Monday's food got eaten first, and Wednesday's food went soggy.

Here's the fix: prep your Wednesday and Thursday meals last, and keep the sauce separate.

That's it. Try it this Sunday.

Jess`}
</Email>
<P>{"Then email three (day 4) does it again, with a different small win. Two quick wins before any pitch is a good rule."}</P>
<H2>{"4. Tell your story, and what you believe"}</H2>
<P>{"Emails four and five build trust. Email four is your story: why you care about this problem. Email five is what you believe, and who you're for."}</P>
<P>{"Your story doesn't have to be dramatic. It has to be true and short:"}</P>
<Email subject={"Cereal for dinner (again)"}>
{`Hey [name],

Three years ago, I was a night-shift nurse with three kids. Most nights, dinner was cereal. Sometimes it was cereal for me and takeout for them.

I didn't need a fancy diet. I needed a plan I could do in one hour on a Sunday.

So I made one. That's the planner you downloaded.

Tomorrow I'll tell you what I wish someone had told me back then.

Jess`}
</Email>
<P>{"Then, to find the words for your belief email, use your buyers' own:"}</P>
<Example label="Copy this">
{`Read these replies, DMs and reviews from my audience.
Pull out what they believe about [topic] that's holding them back, in their exact words.
Then write a short email that says what I believe instead, using their words.`}
</Example>
<H2>{"5. Make the offer, plainly"}</H2>
<P>{"Emails six and seven (days 7 to 10) make the offer. By now they've had two wins and they know your story. The offer should feel like the next step, not a switch to sales mode."}</P>
<Email subject={"Want me to plan next week for you?"}>
{`Hey [name],

If the planner helped, here's the next step.

Prep Club gives you a new plan every week, the shopping list, and a live Q&A every Thursday. It's $19 a month. Cancel anytime.

Tasha went from 4 takeout nights a week to 1.

If you join by Sunday, you also get my 20 freezer meals guide, free.

[Join Prep Club]

Jess`}
</Email>
<P>{"Then one more email two days later: a short reminder, with the bonus deadline. That's it. If they don't buy, they move into your regular weekly emails. Don't keep pitching."}</P>
<P>{"Here's the full sequence at a glance:"}</P>
<Table
  headers={["Day", "Email", "Its one job"]}
  rows={[["0", "Delivery", "Send the freebie, and tease tomorrow's email"], ["2", "Quick win #1", "One tip, one result"], ["4", "Quick win #2", "Another small result"], ["5", "Your story", "Why you care, in a few lines"], ["6", "What you believe", "Who you're for, and what you stand against"], ["7", "The offer", "The next step, the price, a bonus with a deadline"], ["9", "Last call", "Short reminder that the bonus ends tonight"]]}
/>
<H2>{"6. Test it and keep what works"}</H2>
<P>{"A lead magnet sequence runs all year, so small improvements add up. Check it once a month."}</P>
<P>{"The numbers to watch: the open rate of email two (is the teaser working?), the click rate on the offer email, and sales per 100 sign-ups. Fix the weakest number first."}</P>
<P>{"Before you turn the sequence on, grade every email:"}</P>
<Example label="Copy this">
{`Grade this email. Answer each question PASS or FAIL, with one sentence why:
1. Does it have one job, and only one?
2. Does it use my buyers' words?
3. If it's a quick-win email, can they get the result in a day?
4. Is the next step clear?
5. Would I send it without rewriting it?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<P>{"Grade with a different AI than the one that wrote it. Models tend to go easy on their own work."}</P>
<H2>{"7. Run it all year"}</H2>
<P>{"Once the sequence works, it works every day, for every new sign-up. Three things keep it working:"}</P>
<UL>
  <li><strong>{"Make a new freebie every few months,"}</strong>{" for a different problem. Each one gets its own short sequence that ends in the same offer."}</li>
  <li><strong>{"Promote the freebie"}</strong>{" in your posts, your bio link and the end of your blog posts."}</li>
  <li><strong>{"Send everyone into your weekly emails"}</strong>{" after the sequence ends. That's where the people who weren't ready yet will buy later."}</li>
</UL>
<P>{"Two rules: AI drafts, you send. Never let a tool send emails without you checking them. And keep every promise in the sequence: if you say \"tomorrow I'll send,\" send it tomorrow."}</P>
<H2>{"The shortcut: have AI build the sequence with you"}</H2>
<P>{"Paste this into ChatGPT, Claude or whichever tool you use."}</P>
<Example label="Copy this">
{`I want a lead magnet email sequence. Go one step at a time and wait for my answer each time.

1. Ask about my freebie, my audience and what I sell.
2. Interview me to write the sequence brief. One question at a time.
3. Write the delivery email, with a teaser for email 2.
4. Write 2 quick-win emails, each with one tip and one result.
5. Write my story email and my belief email.
6. Write the offer email and the last-call email.
7. Grade all 7 emails and fix anything that fails.`}
</Example>
<P>{"And if you'd rather skip the setup, "}<strong>{"Campeos"}</strong>{" has a lead magnet campaign built in. It writes the emails, the posts that promote your freebie and the ads, on one timeline. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"Seven emails sounds like a lot for a free download (I know). In practice most of them are under 150 words, and you write them once."}</P>
<P>{"Every part of this guide is the same idea: help first, sell second. People buy from the person who already helped them."}</P>
<P>{"It also keeps paying off. A sequence you write this week will be talking to new sign-ups a year from now."}</P>
<P>{"I started by saying most people send the freebie and then go quiet. That silence is where most of the sales get lost. Now you know what to send instead."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"write your quick-win email today."}</strong>{" It's the email that makes the rest work."}</P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/welcome-email-sequence", "label": "Welcome email sequence"}, {"href": "/blog/low-ticket-offer-email-sequence", "label": "Low-ticket offer sequence"}, {"href": "/blog/launch-playbook", "label": "The Launch Playbook"}]} />
    </>
  );
}
