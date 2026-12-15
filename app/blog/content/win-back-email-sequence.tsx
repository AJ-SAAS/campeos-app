import { Callout, Email, Example, H2, KeepGoing, Lead, P, Table, UL } from "@/components/blog/Prose";
import WinBackParts from "@/components/blog/sketches/WinBackParts";
import WinBackScene from "@/components/blog/sketches/WinBackScene";

export default function WinBackEmailSequence() {
  return (
    <>
<Lead>{"The go-to guide for bringing past customers back. Probably the easiest sales you'll make all year, because these people already know you, already trusted you once, and already paid you."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" A win-back campaign is a short series of 3 to 5 emails sent to past customers who haven't bought in a while. It works when you give them a real reason to come back (something new, a bonus or an invite), ask an honest question about why they left, set a real deadline, and end with a polite goodbye. Run it two to four times a year to people who bought from you 6 to 12 months ago."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably win back more past customers than 99% of businesses."}</P>
<P>{"Most businesses treat past customers the same way. They sell to them once, add them to the newsletter and never speak to them directly again. A year later, those customers have forgotten the business exists."}</P>
<P>{"The businesses that sell to the same people again and again are using the same email tools. What they have is a habit: they check in with past buyers, they ask why they went quiet, they give them a real reason to return, and they make it easy."}</P>
<P>{"What I find strange is how much money goes into finding new customers and how little goes into the ones who already said yes. You hear \"it's easier to sell to past customers,\" and then nobody shows you what to send them!!"}</P>
<P>{"So I wrote the guide I'd want if I were running my first win-back campaign. It has seven parts, and each one comes with templates and prompts you can copy."}</P>
<WinBackParts />
<P>{"These five parts add up to customers who come back. The first five parts of this guide cover them, and the last two cover testing and the yearly rhythm."}</P>
<H2>{"First, pick who you're winning back"}</H2>
<P>{"There are 3 groups of past customers (this guide works with any of them)."}</P>
<P>{"The first is "}<strong>{"one-time buyers."}</strong>{" They bought once, a while ago, and never again. They're the biggest group and the easiest win."}</P>
<P>{"The second is "}<strong>{"cancelled members or subscribers."}</strong>{" They paid monthly, then stopped. They need to know what's changed since they left."}</P>
<P>{"The third is "}<strong>{"almost-buyers."}</strong>{" They started checkout, booked a call or joined a waitlist, but didn't buy. That's closer to a cart close, but the same ideas work."}</P>
<P>{"I wouldn't spend long on this. Start with one-time buyers from 6 to 12 months ago. Most email tools can filter by purchase date."}</P>
<WinBackScene />
<H2>{"1. Find out why they left"}</H2>
<P>{"Before you write a word, think about why people stop buying. It's almost never because they hated you. Usually it's one of these:"}</P>
<UL>
  <li><strong>{"They got what they needed."}</strong>{" The problem is solved, for now."}</li>
  <li><strong>{"Life got busy."}</strong>{" They meant to come back and forgot."}</li>
  <li><strong>{"They didn't see what's next."}</strong>{" They didn't know you had more to offer."}</li>
  <li><strong>{"The price or timing was wrong."}</strong>{" It was a \"not now,\" not a \"no.\""}</li>
  <li><strong>{"Something disappointed them."}</strong>{" It happens. Better to know."}</li>
</UL>
<P>{"If you have exit surveys, cancellation reasons or old support emails, run this:"}</P>
<Example label="Copy this">
{`Read these cancellation reasons, exit surveys and support emails from past customers.
Sort the reasons people stopped buying into groups.
Quote them exactly. Don't rewrite anything.
Rank the groups by how often they come up.
For the top 3, tell me what a win-back email should say to each group.`}
</Example>
<H2>{"2. Brief the campaign like a new hire"}</H2>
<Example label="Copy this">
{`Who: [which past customers, and when they last bought]
What they bought: [the product, and what it did for them]
Why they likely left: [the top reasons from step 1]
What's new: [anything new since they bought: a product, an update, results]
The reason to come back: [a bonus, a returning-customer price, an invite]
Deadline: [the real end date, with time zone]
Avoid: [guilt, "we miss you" clichés, anything that flopped]

Before you write anything, ask me up to five questions about anything unclear.`}
</Example>
<H2>{"3. Start with a real check-in"}</H2>
<P>{"The first email shouldn't sell anything. It should sound like a real person checking in. Short, honest, with a question."}</P>
<Email subject={"Quick question"}>
{`Hey [name],

You took my Budget Basics course last spring. I hope it's still helping.

Quick question: what's the money thing you're stuck on right now?

Just hit reply. I read every one, and I might write my next email about it.

Lena`}
</Email>
<P>{"The replies tell you what your past customers need now. Sometimes they tell you exactly what to sell them next."}</P>
<H2>{"4. Give them a reason to come back"}</H2>
<P>{"Email two (3 days later) gives them a real reason to return. \"We miss you, here's 10% off\" is the weakest version. Stronger reasons:"}</P>
<UL>
  <li><strong>{"Something new."}</strong>{" \"Since you joined, I added a whole module on paying off debt.\""}</li>
  <li><strong>{"A returning-customer invite."}</strong>{" \"Past students get first access, before I open it to everyone.\""}</li>
  <li><strong>{"A bonus only for them."}</strong>{" A live Q&A, a template pack or a check-in call."}</li>
  <li><strong>{"A result from someone like them."}</strong>{" \"Dana took the course with you last spring. Here's what she did next.\""}</li>
</UL>
<Email subject={"For past students only"}>
{`Hey [name],

Since you took Budget Basics, I built the next step: Debt-Free Plan, a 6-week program for paying off debt without feeling broke.

Because you were one of my first students, you get it before anyone else, with a free 1:1 budget review.

That ends Sunday at midnight.

[See Debt-Free Plan]

Lena`}
</Email>
<H2>{"5. Set a deadline, then say goodbye"}</H2>
<P>{"Email three (2 days later) is the deadline reminder. Short and plain."}</P>
<P>{"Then, for people who still don't respond, a final goodbye email a few weeks later. It's polite, it gives them an easy way to stay, and it cleans up your list."}</P>
<Email subject={"Should I stop emailing you?"}>
{`Hey [name],

I haven't heard from you in a while, and I don't want to fill your inbox with stuff you don't need.

If you still want my emails, click here and you'll stay on the list: [Keep me on the list]

If not, no hard feelings. I'll take you off next week.

Thanks for being a student,
Lena`}
</Email>
<P>{"Here's the whole campaign:"}</P>
<Table
  headers={["Day", "Email", "Its one job"]}
  rows={[["1", "The check-in", "A real question, no selling"], ["4", "The reason to come back", "Something new, plus a returning-customer bonus"], ["6", "The deadline", "\"Ends tonight.\" Short and plain"], ["21", "The goodbye", "Stay or go, and clean the list"]]}
/>
<H2>{"6. Test it and keep what worked"}</H2>
<P>{"Win-back campaigns are small, so watch a few simple numbers: how many people reply to the check-in, how many click the offer, and how many come back."}</P>
<P>{"The replies to email one are the real treasure. Read every one. Paste them in and run this:"}</P>
<Example label="Copy this">
{`Here are the replies to my win-back check-in email.
Group what people are stuck on now.
For each group, tell me what offer or content would help them most.
Then update my buyer-words file with the best quotes.`}
</Example>
<P>{"Grade each email before you send:"}</P>
<Example label="Copy this">
{`Grade this email. Answer each question PASS or FAIL, with one sentence why:
1. Does it sound like a person checking in, not a store?
2. Is there a real reason to come back (not just "we miss you")?
3. Is the deadline real and stated plainly?
4. Is there no guilt or pressure?
5. Would I send it without rewriting it?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<H2>{"7. Run it two to four times a year"}</H2>
<P>{"Win-back works best as a habit. Every quarter or so, pull a fresh list of people who bought 6 to 12 months ago and run the campaign again, with a new reason to come back each time."}</P>
<P>{"Each time, start from what worked last time:"}</P>
<Example label="Copy this">
{`Here are the results from my last win-back campaign: replies, clicks and customers who came back.
Add the best subject line and the best reason to come back to my winners file, with today's date.
Suggest a new reason to come back for this quarter.`}
</Example>
<P>{"Two rules: AI drafts, you send. And respect the goodbye. If someone doesn't click to stay, take them off the list like you said you would."}</P>
<H2>{"The shortcut: have AI build the campaign with you"}</H2>
<P>{"Paste this into ChatGPT, Claude or whichever tool you use."}</P>
<Example label="Copy this">
{`I want a win-back campaign for past customers. Go one step at a time and wait for my answer each time.

1. Ask what I sell and who my past customers are.
2. Ask for cancellation reasons or support emails, and find why people left.
3. Interview me to write the campaign brief. One question at a time.
4. Write the check-in email with a real question.
5. Write the reason-to-come-back email, the deadline email and the goodbye email.
6. Grade all 4 and fix anything that fails.`}
</Example>
<P>{"And if you'd rather skip the setup, "}<strong>{"Campeos"}</strong>{" has a win-back campaign built in. It writes every email, text and post on one timeline. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"Four emails to people who already know you is one of the smallest campaigns you'll ever run (really). It's also often one of the best."}</P>
<P>{"Every part of this guide comes back to one idea: past customers didn't say no to you. They just stopped hearing from you."}</P>
<P>{"It also gets easier each time. The check-in replies tell you what to sell next, and your winners carry into the next round."}</P>
<P>{"I started by saying most businesses sell to someone once and never speak to them directly again. You don't have to be one of them."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"send the check-in email to last year's customers this week."}</strong>{" Just the question. See what comes back."}</P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/re-engagement-email-campaign", "label": "Re-engagement email campaign"}, {"href": "/blog/low-ticket-offer-email-sequence", "label": "Low-ticket offer sequence"}, {"href": "/blog/launch-playbook", "label": "The Launch Playbook"}]} />
    </>
  );
}
