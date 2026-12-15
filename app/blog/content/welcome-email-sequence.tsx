import { Callout, Email, Example, H2, KeepGoing, Lead, P, Table, UL } from "@/components/blog/Prose";
import WelcomeParts from "@/components/blog/sketches/WelcomeParts";
import WelcomeScene from "@/components/blog/sketches/WelcomeScene";

export default function WelcomeEmailSequence() {
  return (
    <>
<Lead>{"The go-to guide for the first week of emails every new subscriber gets. Probably the most valuable emails in your whole business, because new subscribers pay more attention in their first few days than they usually will again."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" A welcome email sequence is the 4 to 6 emails a new subscriber gets in their first week. It tells them what to expect, gives them something useful right away, shares your story and what you believe, and then shows them the next step. Send the first email instantly, the rest over 7 to 10 days, and only then move them to your regular newsletter."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably welcome new subscribers better than 99% of people with an email list."}</P>
<P>{"Most people welcome subscribers the same way. They send one \"Thanks for subscribing!\" email, then nothing until the next newsletter, which might be three weeks later. By then the person has forgotten why they signed up."}</P>
<P>{"The people with lists that open, reply and buy are using the same email tools. What they have is a first week that feels like meeting a person: a clear welcome, a quick win, a real story, and a reason to keep opening."}</P>
<P>{"What I find strange is how much work goes into getting subscribers and how little goes into their first week. You hear \"grow your list,\" and then nobody shows you what to send the moment someone joins!!"}</P>
<P>{"So I wrote the guide I'd want if I were setting up my first welcome sequence. It has seven parts, and each one comes with templates and prompts you can copy."}</P>
<WelcomeParts />
<P>{"These five emails add up to subscribers who stay and open. The first five parts of this guide cover them, and the last two cover testing and keeping it fresh."}</P>
<H2>{"First, pick what your list is for"}</H2>
<P>{"There are 3 kinds of email lists (this guide works with any of them)."}</P>
<P>{"The first is a "}<strong>{"newsletter list."}</strong>{" People join to read you every week. The welcome sequence teaches them why your emails are worth opening."}</P>
<P>{"The second is a "}<strong>{"buyer list."}</strong>{" People join because they're close to buying. The welcome sequence moves them to an offer quickly."}</P>
<P>{"The third is a "}<strong>{"community list."}</strong>{" People join a movement or a cause. The welcome sequence is about belonging and what you stand for."}</P>
<P>{"I wouldn't spend long on this. Most coaches and creators have a newsletter list that also sells. Write for that, and put a gentle offer at the end."}</P>
<WelcomeScene />
<H2>{"1. Brief the sequence like a new hire"}</H2>
<P>{"Write the brief before the emails, so the five emails sound like one person."}</P>
<Example label="Copy this">
{`Who joins: [one person, and why they signed up today]
What they'll get: [how often you email, and what's in each email]
The quick win: [one small, useful thing they can do this week]
Your story: [why you do this, in 3 sentences]
What you believe: [one thing you believe that others in your space don't]
The next step: [your offer, or the one place to go next]
Avoid: [hype, words you hate, anything that flopped]

Before you write anything, ask me up to five questions about anything unclear.`}
</Example>
<H2>{"2. Send a real welcome, right away"}</H2>
<P>{"The first email has three jobs: say thanks, say what to expect, and start a conversation. Send it the second they join."}</P>
<Email subject={"Welcome! (and one quick question)"}>
{`Hey [name],

Glad you're here.

Here's what to expect: one email every Tuesday, with one idea you can use that week. No fluff. Unsubscribe anytime.

Quick question so I can send you the right stuff: what's the hardest part of [topic] for you right now?

Just hit reply. I read every one.

Sam`}
</Email>
<P>{"The question at the end does two things. It gets replies, which can help your emails land in the inbox instead of spam. And the replies tell you exactly what to write about."}</P>
<H2>{"3. Give them a quick win on day 2"}</H2>
<P>{"Email two should be the most useful thing you've ever written, in under 200 words. One idea, one step, one result."}</P>
<Email subject={"The 10-minute fix"}>
{`Hey [name],

Here's the one change that helps most of my clients first:

[One clear tip, in 2 or 3 sentences.]

Try it today. It takes about 10 minutes.

Tell me how it goes. I'm curious.

Sam`}
</Email>
<P>{"To find the right quick win, look at what people ask you most:"}</P>
<Example label="Copy this">
{`Here are the replies, DMs and questions I get most from my audience.
Find the problem that comes up most often.
Write one quick-win email that solves a small part of it in under 10 minutes.
Under 200 words. 5th grade reading level.`}
</Example>
<H2>{"4. Tell your story, then what you believe"}</H2>
<P>{"Email three (day 4) is your story: why you do this. Keep it short and true. One moment, not your whole life."}</P>
<P>{"Email four (day 6) is what you believe, the thing that makes you different from everyone else in your space."}</P>
<Email subject={"What I believe (and why it's a little different)"}>
{`Hey [name],

Most people in [your field] say [the common advice].

I think that's wrong for most people. Here's why: [your reason, in 2 or 3 sentences].

That's what every email you get from me is built on.

If that sounds like you, you're in the right place.

Sam`}
</Email>
<P>{"A clear belief does something a list of tips never can: it makes the right people feel at home, and lets the wrong people leave early. Both are good for your list."}</P>
<H2>{"5. Show the next step"}</H2>
<P>{"Email five (day 8) shows them where to go next. That might be your offer, your best free resource or your community."}</P>
<P>{"It should feel like a door, not a hard sell:"}</P>
<Email subject={"When you're ready"}>
{`Hey [name],

You've been getting my emails for a week now. Thanks for reading.

When you want more help with [topic], here's how I can help: [your offer, in 2 sentences, and the price].

[See how it works]

No rush. You'll keep getting my Tuesday emails either way.

Sam`}
</Email>
<P>{"Here's the whole sequence at a glance:"}</P>
<Table
  headers={["Day", "Email", "Its one job"]}
  rows={[["0", "Welcome", "What to expect, plus one question to reply to"], ["2", "Quick win", "One tip, one small result"], ["4", "Your story", "Why you do this"], ["6", "What you believe", "What makes you different"], ["8", "The next step", "Your offer, gently"]]}
/>
<P>{"After day 8, they move to your regular weekly emails."}</P>
<H2>{"6. Test it and keep it working"}</H2>
<P>{"Your welcome sequence runs every day, for every new subscriber, so small fixes add up fast. Check it once a month."}</P>
<P>{"The numbers to watch: replies to email one, the open rate of email two, and how many people click the next step in email five. Fix the weakest one first."}</P>
<P>{"Grade every email before you turn it on:"}</P>
<Example label="Copy this">
{`Grade this email. Answer each question PASS or FAIL, with one sentence why:
1. Does it have one job, and only one?
2. Does it sound like a person, not a company?
3. Is it under 200 words?
4. Is there one clear thing to do (reply, try, click)?
5. Would I send it without rewriting it?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<H2>{"7. Keep it fresh"}</H2>
<P>{"A welcome sequence isn't something you write once and forget. Twice a year, reread it."}</P>
<UL>
  <li><strong>{"Is the story still true?"}</strong>{" Update numbers, dates and what you're working on."}</li>
  <li><strong>{"Is the quick win still your best?"}</strong>{" Swap in your newest, most useful tip."}</li>
  <li><strong>{"Is the offer still right?"}</strong>{" If you've launched something new, point the last email there."}</li>
</UL>
<P>{"Two rules: AI drafts, you send. And keep your welcome promise. If email one says \"every Tuesday,\" email every Tuesday."}</P>
<H2>{"The shortcut: have AI write the sequence with you"}</H2>
<P>{"Paste this into ChatGPT, Claude or whichever tool you use."}</P>
<Example label="Copy this">
{`I want a welcome email sequence for new subscribers. Go one step at a time and wait for my answer each time.

1. Ask what my list is for and how often I email.
2. Interview me to write the sequence brief. One question at a time.
3. Write the welcome email with one question to reply to.
4. Write a quick-win email based on the questions I get most.
5. Write my story email and my belief email.
6. Write the next-step email.
7. Grade all 5 emails and fix anything that fails.`}
</Example>
<P>{"And if you'd rather skip the setup, "}<strong>{"Campeos"}</strong>{" has a newsletter campaign built in that writes your welcome sequence and the posts that grow your list. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"Five emails to welcome someone might feel like a lot (I get it). But it's five emails you write once, and they work for every subscriber you'll ever get."}</P>
<P>{"Every part of this guide is the same idea: treat a new subscriber like someone who just walked into your shop. Say hello, help them, tell them who you are, and show them around."}</P>
<P>{"It also keeps paying off. The welcome you write this week will greet every subscriber who joins this year."}</P>
<P>{"I started by saying most people send one \"Thanks for subscribing!\" email and go quiet. Now you know what the first week should look like."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"add a question to the end of your welcome email"}</strong>{" and read every reply."}</P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/lead-magnet-email-sequence", "label": "Lead magnet email sequence"}, {"href": "/blog/re-engagement-email-campaign", "label": "Re-engagement email campaign"}, {"href": "/blog/launch-playbook", "label": "The Launch Playbook"}]} />
    </>
  );
}
