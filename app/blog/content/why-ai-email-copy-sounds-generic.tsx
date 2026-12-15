import { Callout, Email, Example, H2, KeepGoing, Lead, P, UL } from "@/components/blog/Prose";
import GenericAiParts from "@/components/blog/sketches/GenericAiParts";
import GenericAiScene from "@/components/blog/sketches/GenericAiScene";

export default function WhyAiEmailCopySoundsGeneric() {
  return (
    <>
<Lead>{"The go-to guide for anyone whose AI-written emails sound like everyone else's. Probably the most useful fix you can make to your marketing this year, because the problem is almost never the AI. It's what you give it."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" AI email copy sounds generic for five reasons: the brief is too thin, it has none of your buyers' words, it doesn't know what worked before, nobody grades the first draft, and it has no voice rules. Fix those five and the same AI writes copy that sounds like you. Below is each fix, with a before-and-after example and prompts you can copy."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably get better copy out of AI than 99% of people using it."}</P>
<P>{"Most people use AI for emails the same way. They type \"write a launch email for my coaching program,\" get something that starts with \"Are you ready to unlock your full potential?\", sigh, and rewrite it by hand."}</P>
<P>{"The people getting great copy out of AI are using the same models. What they have is a setup around the model: a real brief, their buyers' words, a file of what worked, a quick grading step, and a few voice rules."}</P>
<P>{"What I find strange is how this usually gets explained. People say \"AI can't write good copy,\" or they sell you a list of magic prompts. Neither is true!! The model can write well. It just can't read your mind."}</P>
<P>{"So I wrote the guide I'd want if I were trying to fix my own AI copy. It has seven parts, and each one comes with examples and prompts you can copy."}</P>
<GenericAiParts />
<P>{"These are the five reasons AI copy sounds generic. The first five parts of this guide fix each one, and the last two show a full before and after and how to keep it working."}</P>
<H2>{"First, see the problem clearly"}</H2>
<P>{"Here's what most people get when they ask AI for a launch email:"}</P>
<Email subject={"Unlock Your Potential Today!"}>
{`Are you ready to take your business to the next level? Our transformative coaching program is designed to help you achieve your goals and unlock your full potential. Don't miss this incredible opportunity!`}
</Email>
<P>{"Every line could be about any business. That's what \"generic\" means: nothing in it could only be about you."}</P>
<P>{"And here's the same email from the same AI, after the five fixes:"}</P>
<Email subject={"Still posting every day and no calls?"}>
{`You post every day. You reply to every comment. And your calendar is still empty.

That's what Dana told me in March. By May, she had 9 calls a week.

The Booked Out Program opens Monday. Here's what's different about it.`}
</Email>
<P>{"Same tool. Different input. (Dana is a made-up example.) Let's go through what changed."}</P>
<GenericAiScene />
<H2>{"1. Give it a real brief"}</H2>
<P>{"A one-line prompt gets a one-size-fits-all email. The AI fills every gap with the safest, most average guess, and the average of all marketing emails is \"unlock your potential.\""}</P>
<P>{"Give it a brief instead:"}</P>
<Example label="Copy this">
{`Offer: [what it is, and the price]
Who it's for: [one person, and what their week looks like]
The pain: [what's going wrong, in their words]
The promise: [what changes, and how fast]
Proof: [one real result, with a name if you have permission]
Why now: [the real deadline or reason]
Avoid: [words you hate, claims you can't make]

Before you write anything, ask me up to five questions about anything unclear.`}
</Example>
<P>{"The last line matters most. When the AI asks questions first, it finds the gaps it would otherwise fill with filler."}</P>
<H2>{"2. Give it your buyers' words"}</H2>
<P>{"The biggest difference between generic copy and copy that sells is whose words it uses. Generic copy uses marketing words. Good copy uses your buyers' words."}</P>
<P>{"\"Still posting every day and no calls?\" isn't clever. It's a buyer's exact sentence from a sales call. That's why it works."}</P>
<Example label="Copy this">
{`Read these sales calls, DMs and reviews.
Pull out how my buyers describe their problem, their doubts and their goals.
Quote them exactly. Don't rewrite anything. Group the quotes by theme.`}
</Example>
<P>{"Save the result as a buyer-words file, and include it every time you ask for copy."}</P>
<H2>{"3. Give it your past winners"}</H2>
<P>{"AI starts from zero every time, unless you give it a starting point. Your best subject lines, hooks and emails from past launches are that starting point."}</P>
<Example label="Copy this">
{`Here are my 5 best-performing subject lines and my best email, with their results.
Study what they have in common: length, tone, structure, words.
Write the new email in the same style.
Don't copy them. Use what made them work.`}
</Example>
<P>{"If you don't have winners yet, start a winners file today. After one launch, you'll have something to give it."}</P>
<H2>{"4. Grade the first draft"}</H2>
<P>{"Most generic copy goes out because the first draft got sent. A quick grading step catches it."}</P>
<Example label="Copy this">
{`Grade this email. Answer each question PASS or FAIL, with one sentence why:
1. Could this sentence be about any business? (If yes, FAIL)
2. Does the first line use my buyers' words?
3. Is there one specific detail (a name, a number, a day)?
4. Are there any hype words: unlock, transform, next level, game-changer?
5. Would I send this without rewriting it?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<P>{"Then ask it to fix only what failed. Use a different AI for grading than for writing if you can, because models tend to go easy on their own work."}</P>
<H2>{"5. Give it voice rules"}</H2>
<P>{"Voice is the last mile. Without rules, AI defaults to a polished, upbeat, slightly corporate tone. A few lines fix it:"}</P>
<Example label="Copy this">
{`Voice rules:
- Write like I talk to a friend. Plain, warm, direct.
- 5th grade reading level. Short sentences. One idea per line.
- Use specific details (names, numbers, days) instead of adjectives.
- Never use: unlock, transform, journey, elevate, game-changer, next level.
- No exclamation marks in subject lines. At most one in the email.
- Never invent results, numbers or testimonials.`}
</Example>
<P>{"Add two examples: one email you love and one you'd never send. Examples teach voice faster than rules."}</P>
<H2>{"6. The full before and after"}</H2>
<P>{"Here's the whole process on one email."}</P>
<P><strong>{"Before"}</strong>{" (one-line prompt: \"write a cart close email for my program\"):"}</P>
<Email subject={"Last Chance to Transform Your Life!"}>
{`Time is running out! This is your final opportunity to join our life-changing program and start your journey to success. Don't let this chance slip away!`}
</Email>
<P><strong>{"After"}</strong>{" (brief, buyer words, a past winner, grading and voice rules):"}</P>
<Email subject={"Closing in 6 hours"}>
{`Booked Out closes at midnight tonight.

If you're still thinking "maybe next round," that's fine. The next round is in April.

But if you're tired of posting every day to an empty calendar, this is the last time I'll ask until then.

[Join here]`}
</Email>
<P>{"The second one isn't fancier. It's more specific, more honest and more like a person. That's the whole difference."}</P>
<H2>{"7. Keep it working"}</H2>
<P>{"Once your setup works, save it so you never rebuild it:"}</P>
<UL>
  <li><strong>{"A brief template"}</strong>{" you fill in for every offer."}</li>
  <li><strong>{"A buyer-words file"}</strong>{" you add to after every few sales calls."}</li>
  <li><strong>{"A winners file"}</strong>{" you update after every launch."}</li>
  <li><strong>{"Your voice rules,"}</strong>{" pasted into every request or saved in a Project."}</li>
</UL>
<P>{"In ChatGPT or Claude, put all four in a Project so they're there every time. That alone fixes most generic copy."}</P>
<P>{"Two rules: AI drafts, you send. And never let it invent proof. Generic is bad. Made-up is worse."}</P>
<H2>{"The shortcut: have AI fix your setup with you"}</H2>
<P>{"Paste this into ChatGPT, Claude or whichever tool you use."}</P>
<Example label="Copy this">
{`My AI-written emails sound generic. Help me fix it. Go one step at a time and wait for my answer each time.

1. Interview me to write my offer brief. One question at a time.
2. Ask me for sales calls, DMs or reviews. Build my buyer-words file.
3. Ask for my best past emails and subject lines. Start my winners file.
4. Write my voice rules from 2 emails I'll paste in: one I love, one I hate.
5. Rewrite one of my generic emails using all of the above.
6. Grade the before and after side by side.`}
</Example>
<P>{"And if you'd rather skip the setup, that's why I built "}<strong>{"Campeos."}</strong>{" It keeps your brief, your buyers' words and your winners, and uses them in every email, text, ad and post. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"Five fixes for one problem might sound like a lot (I get it). In practice it's four short files you write once, and one grading prompt."}</P>
<P>{"Every part of this guide comes back to one idea: AI writes from what you give it. Give it something specific and it writes something specific."}</P>
<P>{"It also gets better every time. Every launch adds to your buyer words and your winners, so your AI copy keeps sounding more like you."}</P>
<P>{"I started by saying most people get \"unlock your full potential\" and rewrite it by hand. You won't need to anymore."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"add your buyers' words to your next prompt."}</strong>{" It's the biggest single fix."}</P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/campeos-vs-chatgpt", "label": "Campeos vs ChatGPT"}, {"href": "/blog/launch-email-subject-lines", "label": "Launch email subject lines"}, {"href": "/blog/best-ai-tools-for-launch-campaigns", "label": "Best AI tools for launch campaigns"}]} />
    </>
  );
}
