import { Callout, Email, Example, H2, KeepGoing, Lead, P, Table, UL } from "@/components/blog/Prose";
import ProductLaunchPartsSketch from "@/components/blog/sketches/ProductLaunchPartsSketch";
import LaunchWaveSketch from "@/components/blog/sketches/LaunchWaveSketch";

export default function ProductLaunchEmailSequence() {
  return (
    <>
<Lead>{"The go-to guide for launching a new course, program or digital product. Probably the most important skill to learn right now if you're about to launch something new, relaunch something old or want sales that don't depend on luck."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" A product launch runs in phases: a 5-day warm-up, an open cart with a reason to buy fast, a middle that answers doubts, and a close with a real deadline. A full launch takes about two weeks. Below is every message, day by day, with templates you can copy."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably plan a launch better than 99% of people who hit \"publish\" and hope."}</P>
<P>{"Most people launch the same way. They finish the product, send one \"It's live!\" email, post about it twice and move on."}</P>
<P>{"The people getting real sales from a launch are using the same email tool and the same social apps. What they have is a launch built in phases: they warm people up before the doors open, they open with a clear offer and a reason to act fast, they answer every doubt in the middle, and they close with a real deadline."}</P>
<P>{"The weird part is that almost nobody teaches the inside of a launch. Like, you hear about \"pre-launch,\" \"open cart\" and \"close cart,\" and then nobody shows you what actually goes in each one!!"}</P>
<P>{"So I wrote down the launch plan I use for clients, phase by phase. It has seven parts, and each one comes with templates and prompts you can copy."}</P>
<ProductLaunchPartsSketch />
<P>{"Everyone has the same launch day. What makes the difference is these five parts. They're the first five parts of this guide, and the last two parts are about testing it and launching it again."}</P>
<H2>{"First, pick your launch size"}</H2>
<P>{"There are 3 sizes of launch (this guide works with any of them)."}</P>
<P>{"The first is a "}<strong>{"mini-launch."}</strong>{" About a week, a few emails, a smaller offer or a smaller list. It's the right size for your first launch, or for a product under $100."}</P>
<P>{"The second is a "}<strong>{"full launch."}</strong>{" About two weeks: five days of warm-up, then a week of open cart. It's the right size for a bigger offer, like a course or a group program."}</P>
<P>{"The third is an "}<strong>{"MVP launch."}</strong>{" You sell it before it's fully built, often at a lower \"founding\" price, and build it with the first buyers. It's the right size when you're not sure people want it yet."}</P>
<P>{"I wouldn't spend long on this decision. If you've never launched to your list before, start with a mini-launch. You'll learn what your buyers respond to, and the full launch will go better for it."}</P>
<H2>{"1. Brief the launch like a new hire"}</H2>
<P>{"A flat launch is almost always a flat brief. When someone types \"write my launch emails\" and gets something generic, they blame the AI. But the AI only had one line to work with."}</P>
<P>{"Think about how you'd hand your launch to a great copywriter on day one. You'd tell them what the product is, who it's for, what changes for them, why they should buy now and what to stay away from."}</P>
<Example label="Copy this">
{`Product: [what it is, what's inside, and the price]
Who it's for: [one person, and where they're stuck right now]
The promise: [what changes for them, and how fast]
Proof: [results, testimonials, or your own story if it's brand new]
Fast-action bonus: [what the first buyers get, and when it ends]
Launch dates: [warm-up starts, doors open, doors close, with time zone]
Avoid: [hype words, claims you can't back up, anything that flopped]

Before you write anything, ask me up to five questions about anything unclear.`}
</Example>
<P>{"Keep that last line. The questions it gets back will show you what's fuzzy about your offer before your buyers notice."}</P>
<P>{"Here's what it looks like filled in, for a made-up course."}</P>
<Example label="Copy this">
{`Product: The Freelance Pricing Playbook. A 5-module video course plus pricing templates. $197.
Who it's for: Freelance designers who are fully booked and still broke because they charge too little.
The promise: Raise your prices with confidence in 30 days, without losing your best clients.
Proof: Priya raised her day rate from $300 to $500 and kept 4 of her 5 clients.
Fast-action bonus: A live pricing Q&A call for anyone who buys in the first 48 hours.
Launch dates: Warm-up Monday, doors open Saturday 9 AM Eastern, doors close the next Sunday at midnight.
Avoid: "Know your worth." Income screenshots. The "I'm so excited to announce" opener.`}
</Example>
<P>{"Once you've done this once or twice, add these:"}</P>
<UL>
  <li><strong>{"Say it out loud."}</strong>{" Talk for two minutes about who this is for and why you made it, then ask the AI to sort it into the template."}</li>
  <li><strong>{"Put your flops under Avoid."}</strong>{" Whatever didn't work last launch, write it down so you don't get it handed back."}</li>
  <li><strong>{"Ask for push-back on purpose."}</strong>{" AI agrees with you by default. Ask it: \"Why would my buyer not buy this? What am I missing?\""}</li>
  <li><strong>{"Fix the brief, not the copy."}</strong>{" When an email misses, fix the brief and run it again. The better brief is still there for the relaunch."}</li>
</UL>
<H2>{"2. Warm them up before you sell"}</H2>
<P>{"The biggest launch mistake is opening the doors cold. If your list hasn't heard from you in a month and the first email says \"Buy my course,\" most people won't even open it."}</P>
<P>{"The warm-up is 5 days where you don't sell anything. You just get people thinking about the problem, so that when the doors open, they're ready. Here's what goes in it:"}</P>
<UL>
  <li><strong>{"The story email."}</strong>{" Why you made this. What you saw that nobody else was fixing."}</li>
  <li><strong>{"The problem posts."}</strong>{" Two or three posts that name the pain in your buyers' words."}</li>
  <li><strong>{"The free win."}</strong>{" One useful tip, template or lesson. Proof that you know your stuff."}</li>
  <li><strong>{"The hand-raiser."}</strong>{" One email asking who wants to hear first."}</li>
  <li><strong>{"The \"doors open tomorrow\" email."}</strong>{" What's coming, and when."}</li>
</UL>
<P>{"The hand-raiser does the most work, because it tells you who's interested before you sell. Here's what it looks like:"}</P>
<Email subject={"Should I make this?"}>
{`Hey [name],

Quick question. I've been working on a short course about raising your prices without losing clients.

It's for freelancers who are busy all the time and still feel broke.

If that sounds like you, hit reply and type "yes." I'll send you the details first, before anyone else.

Ajay`}
</Email>
<P>{"Every \"yes\" is a warm buyer. Email them first when the doors open, and read their replies for words to use in your sales emails."}</P>
<H2>{"3. Open the doors with a bang"}</H2>
<P>{"Open cart day is the biggest day of the launch. It's also where most people bury the offer under three paragraphs of story."}</P>
<P>{"The open cart email has one job: make the offer clear enough that a busy person can decide in 30 seconds. Here's the shape:"}</P>
<Example label="Copy this">
{`1. The headline: what it is and what it does for them.
2. Who it's for (and who it's not for).
3. What's inside, in a short list.
4. The price.
5. The fast-action bonus, and when it ends.
6. One link, repeated at the end.`}
</Example>
<P>{"Here's what that looks like for the made-up course:"}</P>
<Email subject={"It's open (and the bonus ends Monday)"}>
{`Hey [name],

The Freelance Pricing Playbook is open.

It's for freelance designers who are fully booked and still broke. If you've ever said "I'm busy all the time but the money doesn't add up," this is for you.

Inside:
- 5 short video lessons
- The exact email I use to raise prices
- Pricing templates you can copy

It's $197.

Buy in the next 48 hours and you also get a live pricing Q&A with me.

[Get the Playbook]

Ajay`}
</Email>
<P>{"The fast-action bonus is what makes day one big. It gives people a reason to buy now instead of \"sometime this week,\" which usually means never."}</P>
<H2>{"4. Get through the messy middle"}</H2>
<P>{"Day one goes great. Then sales slow down, and most people panic or go quiet. Both are mistakes."}</P>
<P>{"The middle of a launch is where you answer doubts. The people who didn't buy on day one aren't saying no. They're saying \"not sure yet.\" Every email in the middle should answer one reason they're not sure."}</P>
<LaunchWaveSketch />
<P>{"The doubts are usually the same handful: \"I don't have time,\" \"I've tried courses before,\" \"Will this work for me?\" and \"Is it worth the money?\" To find yours, run this on your sales calls, DMs and replies:"}</P>
<Example label="Copy this">
{`Read these sales calls, DMs and email replies.
List every reason people gave for not buying, or for waiting, in their exact words.
Group them, and rank the groups by how often they come up.
For the top 4, write the one sentence that answers each doubt honestly.`}
</Example>
<P>{"Then give each doubt its own email. Use a story where you can. \"Priya had the same worry\" beats a list of features every time."}</P>
<P>{"Here's what a doubt email looks like for the made-up course:"}</P>
<Email subject={"\"I don't have time for a course\""}>
{`Hey [name],

I hear this one more than any other, so let's talk about it.

The Playbook is 5 lessons. Each one is under 20 minutes. You can finish the whole thing in one weekend.

Priya watched it on her lunch breaks. She sent her first price-raise email on day 4.

The truth is, charging too little is what's eating your time. Fix that, and you get hours back every week.

Doors close Sunday at midnight.

[Get the Playbook]

Ajay`}
</Email>
<P>{"Notice the shape: name the doubt in their words, answer it with a fact, prove it with a story, then remind them of the deadline. Every doubt email can follow that same shape."}</P>
<H2>{"5. Lay out the full timeline"}</H2>
<P>{"A launch is a sequence, not a pile of emails. Every message has one job, and it only works if the one before it did its job too."}</P>
<P>{"Here's the full two-week launch for the made-up course, with doors opening on Saturday:"}</P>
<Table
  headers={["Day", "Channel", "Its one job"]}
  rows={[["Day 1 (Mon)", "Email", "The story: why you made this."], ["Day 2 (Tue)", "2 social posts", "Name the problem in your buyers' words."], ["Day 3 (Wed)", "Email", "A free win: one tip they can use today."], ["Day 4 (Thu)", "Email", "The hand-raiser: \"Reply yes if you want details first.\""], ["Day 5 (Fri)", "Email", "\"Doors open tomorrow.\" What's coming and when."], ["Day 6 (Sat)", "Email, posts and ad", "Doors open. The offer, the price, the 48-hour bonus."], ["Day 7 (Sun)", "Email", "Who it's for, and who it's not for."], ["Day 8 (Mon)", "Email", "\"The bonus ends this morning.\" Short."], ["Day 9 (Tue)", "Email", "A client story. Show the change, not the product."], ["Day 10 (Wed)", "Email", "Doubt #1: \"I don't have time.\""], ["Day 11 (Thu)", "Email", "Doubt #2: \"I've tried courses before.\""], ["Day 12 (Fri)", "Email", "FAQ. Answer every question in one place."], ["Day 13 (Sat)", "Email", "\"Doors close tomorrow.\" Recap the offer."], ["Day 14 (Sun)", "Email, email and SMS", "Morning \"last day,\" evening \"closes at midnight,\" and a text."]]}
/>
<P>{"See how it flows? No message repeats another. The warm-up gets people ready, the open gets the eager buyers, the middle answers the doubters, and the close gets the fence-sitters."}</P>
<P>{"To build your own, run this:"}</P>
<Example label="Copy this">
{`Here is my launch brief and my list of buyer doubts.
I'm running a [mini / full / MVP] launch. Doors open on [date] and close on [date].
Lay out every email, text, ad and post, day by day.
For each one, give me: day, channel, send time, its one job, and a subject line.
Don't write the full copy yet. I'll approve the plan first.`}
</Example>
<P>{"Sign off on the plan first, then write. It's much easier to move a day around than to rewrite fourteen emails."}</P>
<H2>{"6. Test it and keep what sold"}</H2>
<P>{"Most people judge a launch by the final number. \"We did okay.\" That tells you nothing about what to change next time."}</P>
<P>{"Before anything goes out, grade it with a short pass or fail checklist. Skip the 1 to 10 scores. A \"6 out of 10\" doesn't tell you what to fix."}</P>
<Example label="Copy this">
{`Grade this email. Answer each question PASS or FAIL, with one sentence why:
1. Does the first line use my buyers' own words?
2. Is there one clear ask, and only one?
3. Is the deadline real and stated plainly?
4. Would a 10-year-old understand every sentence?
5. Does it avoid everything on my flops page?
6. Would I send this without editing it?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<P>{"And have a second AI do the grading. The one that wrote the email will go easy on it."}</P>
<P>{"After the launch, look at each email on its own: opens, clicks and sales. You'll usually find one or two emails did most of the work. Those go in your "}<strong>{"winners file."}</strong>{" The ones that did nothing go on your "}<strong>{"flops"}</strong>{" page, with a guess at why."}</P>
<P>{"Then "}<strong>{"change one thing next launch."}</strong>{" A new subject line style, a different bonus, an extra email on the last day. If the numbers go up, keep it. If they go down, undo it."}</P>
<H2>{"7. Relaunch it"}</H2>
<P>{"Here's what most people miss: the first launch is the hardest one you'll ever do. Every launch after that starts from what you already have."}</P>
<P>{"I'd relaunch most products two to four times a year. New people join your list all the time, and plenty of the old ones were \"not yet,\" not \"no.\""}</P>
<P>{"Before each relaunch, run this:"}</P>
<Example label="Copy this">
{`Here are the results from my last launch, my winners file and my flops page.
Tell me which emails to keep as they are, which to rewrite, and which to cut.
Suggest one new bonus and one new doubt email to test.
Then give me the dates for the next launch.`}
</Example>
<P>{"Two rules I'd hold onto no matter what. AI drafts, you send: never let a tool send emails or spend ad money without you pressing the button. And every deadline must be real. If doors close at midnight, they close at midnight, or the next launch gets harder."}</P>
<H2>{"The shortcut: have AI build it with you"}</H2>
<P>{"You'll learn more by doing it yourself the first time. If you'd rather start fast, paste this into the AI you use every day and let it walk you through."}</P>
<Example label="Copy this">
{`I want to plan a product launch. Do it with me one step at a time, and wait for my answer before you move on.

1. Help me pick a launch size: mini, full or MVP. Ask about my product, my price and my list first.
2. Interview me to write my launch brief: product, who it's for, promise, proof, fast-action bonus, dates and avoid. One question at a time.
3. Write my 5-day warm-up, including a hand-raiser email.
4. Ask me for sales calls, DMs or replies. List my buyers' top 4 doubts, in their exact words.
5. Lay out the full launch day by day: warm-up, open cart, the middle and the close, with one job for each message. Wait for my OK.
6. Write every email, text and post. Grade each one with a pass or fail checklist and fix anything that fails.
7. Give me a one-page tracker for opens, clicks and sales per email.

After each step, tell me what you made.`}
</Example>
<P>{"It works even better if you paste this whole article in first, so the AI understands the thinking behind each phase."}</P>
<P>{"And if you'd rather skip the setup completely, that's why I built "}<strong>{"Campeos."}</strong>{" It has product launch, mini-launch and MVP launch campaigns built in. Paste your sales page link and it finds your offer, hook and testimonials. Add your sales calls and it pulls out your buyers' words and doubts. Then it writes the whole launch (emails, texts, ads and posts) on one day-by-day timeline, ready to copy. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"Fourteen days of messages sounds like a mountain. It isn't. It's one brief, five warm-up messages, one open email and a handful of follow-ups, and you can write most of them in a weekend."}</P>
<P>{"If there's one idea under all seven parts, it's this. You take something that only lives in your head (what you made, who it's for, why they're not sure yet) and you write it down where you and your AI can use it."}</P>
<P>{"The good news is that launches stack. The first launch takes a while. The relaunch goes fast, because by then your brief, your doubt emails and your winners file are doing most of the work."}</P>
<P>{"I started by saying most people send one \"It's live!\" email and move on. I think that's not because they don't care. It's because nobody showed them what goes before and after that email. Now you know."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"send the hand-raiser email this week,"}</strong>{" because everything else gets easier once you know who wants it."}</P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/launch-playbook", "label": "The Launch Playbook: how to get dangerously good at launches"}, {"href": "/blog/cart-close-email-sequence", "label": "Cart close: the last 72 hours"}, {"href": "/blog/webinar-email-sequence", "label": "Webinar launch: invites, reminders, replay, close"}]} />
    </>
  );
}
