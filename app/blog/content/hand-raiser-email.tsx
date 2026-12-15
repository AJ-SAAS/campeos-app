import { Callout, Email, Example, H2, KeepGoing, Lead, P, Table, UL } from "@/components/blog/Prose";
import HandRaiserParts from "@/components/blog/sketches/HandRaiserParts";
import HandRaiserScene from "@/components/blog/sketches/HandRaiserScene";

export default function HandRaiserEmail() {
  return (
    <>
<Lead>{"The go-to guide for finding out if people want something before you build it or launch it. Probably the cheapest, fastest market research there is: one email, one question, real answers in a day."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" A hand-raiser email asks your list one simple question, like \"Would you want this? Reply yes,\" before you make or launch something. You describe the idea in a few lines, ask for a one-word reply, count the answers and decide. It's useful for testing a new offer, warming people up before a launch, or finding the buyers in a quiet list. Send it two to five days before a launch, or before you build anything new."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably test ideas better than 99% of people who sell online."}</P>
<P>{"Most people decide what to make the same way. They think about it, ask a friend, maybe run a poll on social media, and then guess. Polls get likes, not buyers."}</P>
<P>{"The people who launch with confidence are using the same email list. What they have is a habit of asking before they build: one short email, a one-word reply, and a clear rule for what counts as enough."}</P>
<P>{"What I find strange is how little this gets explained. You hear \"validate your idea,\" and then nobody tells you the simplest way to do it is to ask your list and count!!"}</P>
<P>{"So here's the guide to the one email I send before almost every launch. It has seven parts, and each one comes with templates and prompts you can copy."}</P>
<HandRaiserParts />
<P>{"These five parts add up to an idea you can trust. The first five parts of this guide cover them, and the last two cover testing and the other ways to use a hand-raiser."}</P>
<H2>{"First, pick what you're asking about"}</H2>
<P>{"There are 3 reasons to send a hand-raiser (this guide works with any of them)."}</P>
<P>{"The first is "}<strong>{"testing a new idea."}</strong>{" You haven't built it yet, and you want to know if anyone wants it."}</P>
<P>{"The second is "}<strong>{"warming up a launch."}</strong>{" It's built, the launch is coming, and you want to know who's interested so you can email them first."}</P>
<P>{"The third is "}<strong>{"waking up a quiet list."}</strong>{" You haven't emailed in a while, and you want to find the people still paying attention."}</P>
<P>{"I wouldn't spend long on this. The email is almost the same for all three. Only the last line changes."}</P>
<HandRaiserScene />
<H2>{"1. Ask one question only"}</H2>
<P>{"The power of a hand-raiser is that it's easy to answer. One question, one word. The moment you add a second question, replies drop."}</P>
<Email subject={"Should I make this?"}>
{`Hey [name],

Quick one.

I'm thinking about making [the thing], for people who [their situation].

It would help you [the result].

Would you want this? Just reply "yes."

Ali`}
</Email>
<P>{"That's the whole email. No price, no launch date, no long explanation. You're not selling. You're asking."}</P>
<H2>{"2. Give just enough detail"}</H2>
<P>{"Too little detail and people don't know what they're saying yes to. Too much and it reads like a sales page. Aim for three lines: who it's for, what it does, and one specific detail."}</P>
<P>{"Weak: \"Would you be interested in a course about email marketing?\""}</P>
<P>{"Strong: \"I'm thinking about a 4-week program for coaches who have a list but never email it. Each week, you'd write and send one real email with me, live. Would you want this?\""}</P>
<P>{"The strong one is specific enough to picture. That's what makes people reply."}</P>
<P>{"To sharpen your idea before you send:"}</P>
<Example label="Copy this">
{`Here is my idea in one paragraph: [your idea].
Rewrite it as 3 short lines: who it's for, what it helps them do, and one specific detail.
Then write 3 versions of a hand-raiser email under 80 words each.`}
</Example>
<H2>{"3. Make replying the only step"}</H2>
<P>{"Ask for a reply, not a click. Replies are easier for people, they tell you exactly who's interested, and they can help your emails land in the inbox."}</P>
<P>{"If you'd rather track it automatically, many email tools let you add a link that tags the subscriber (\"Click here if you want this\"). That's fine too. Just keep it to one action."}</P>
<H2>{"4. Count the replies, and decide in advance"}</H2>
<P>{"Decide what counts as enough before you send. Otherwise you'll talk yourself into building something three people said yes to."}</P>
<P>{"A simple way to set your bar:"}</P>
<Table
  headers={["What you're testing", "What counts as a clear yes"]}
  rows={[["A new group program", "Enough replies to fill it at least once"], ["A new course", "Enough replies that a fraction buying would cover your time"], ["A launch warm-up", "Use every reply as your \"email them first\" list"], ["A quiet list", "Anyone who replies is still listening, so keep them"]]}
/>
<P>{"Then read the replies, not just the count. People often add a line like \"yes, especially the part about...\" Those lines are gold for your sales copy."}</P>
<Example label="Copy this">
{`Here are the replies to my hand-raiser email.
Count the yeses.
Pull out any extra words people added about what they want most. Quote them exactly.
Tell me what to put first in my offer based on those words.`}
</Example>
<H2>{"5. Follow up with the people who said yes"}</H2>
<P>{"A hand-raiser only works if you follow through. Everyone who said yes gets the next step first:"}</P>
<UL>
  <li><strong>{"Testing an idea:"}</strong>{" if you hit your number, send them the "}<a href="/blog/how-to-pre-sell-an-offer" className="text-clay font-bold underline">{"pre-sell"}</a>{" a few hours before everyone else."}</li>
  <li><strong>{"Warming a launch:"}</strong>{" send them the open-cart email first, maybe with a small early bonus."}</li>
  <li><strong>{"Waking a quiet list:"}</strong>{" send them your best email next, and keep them on your main list."}</li>
</UL>
<P>{"And if you don't hit your number, tell them. \"Thanks for the yeses. Not enough people wanted it to make it right now, so I'm going to work on something else.\" Honesty now earns trust for the next idea."}</P>
<H2>{"6. Test the email itself"}</H2>
<P>{"Hand-raisers are short, so small changes matter. Try a different subject line or a sharper detail the next time."}</P>
<Example label="Copy this">
{`Grade this hand-raiser. Answer each question PASS or FAIL, with one sentence why:
1. Is there only one question?
2. Can a reader picture the idea in 3 lines?
3. Is replying the only step?
4. Is it under 100 words?
5. Is there no selling (no price, no pitch)?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<H2>{"7. Use it before every launch"}</H2>
<P>{"Once you've sent one, you'll want to send one before every launch. Here's where it fits:"}</P>
<Table
  headers={["Before...", "Send the hand-raiser...", "Then"]}
  rows={[["A new offer", "1 to 2 weeks before you'd start building", "Pre-sell to the yeses"], ["A product launch", "2 to 5 days before doors open", "Email the yeses first"], ["A webinar", "1 week before invites go out", "Invite the yeses personally"], ["Black Friday", "Early November", "Give the yeses early access"]]}
/>
<P>{"Two rules: AI drafts, you send. And always follow up with the people who said yes, even if the answer is \"not this time.\""}</P>
<H2>{"The shortcut: have AI write it with you"}</H2>
<P>{"Paste this into ChatGPT, Claude or whichever tool you use."}</P>
<Example label="Copy this">
{`I want to send a hand-raiser email. Go one step at a time and wait for my answer each time.

1. Ask what I'm testing: a new idea, a launch warm-up or a quiet list.
2. Help me describe my idea in 3 lines: who, what, one detail.
3. Help me set what counts as enough replies.
4. Write 3 versions of the email, under 80 words each.
5. After I paste the replies, count them and pull out the best words.`}
</Example>
<P>{"And if you'd rather skip the setup, "}<strong>{"Campeos"}</strong>{" has a hand-raiser campaign built in, and it can turn the replies into your next launch. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"One email feels too simple to matter (I know). That's the point. It's the smallest step that tells you the most."}</P>
<P>{"Every part of this guide comes back to one idea: ask before you build."}</P>
<P>{"It also gets better over time. Every hand-raiser teaches you what your list wants, and every yes is a buyer you can email first."}</P>
<P>{"I started by saying most people decide what to make by guessing. You don't have to guess anymore."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"send a hand-raiser about your next idea this week."}</strong></P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/how-to-pre-sell-an-offer", "label": "How to pre-sell an offer"}, {"href": "/blog/product-launch-email-sequence", "label": "Product launch: the full 14-day plan"}, {"href": "/blog/launch-playbook", "label": "The Launch Playbook"}]} />
    </>
  );
}
