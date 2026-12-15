import { Callout, Email, Example, H2, KeepGoing, Lead, P, Table, UL } from "@/components/blog/Prose";
import ReEngageParts from "@/components/blog/sketches/ReEngageParts";
import ReEngageScene from "@/components/blog/sketches/ReEngageScene";

export default function ReEngagementEmailCampaign() {
  return (
    <>
<Lead>{"The go-to guide for waking up the people on your list who stopped opening your emails. Probably the most overlooked fix in email marketing, because a quiet list doesn't just stop buying. It can quietly drag down how many of your emails reach anyone at all."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" A re-engagement campaign (also called an audience revival) is 3 or 4 emails sent to subscribers who haven't opened in about 90 days. It says hello honestly, gives them something useful, asks if they want to stay, and removes the people who don't answer. You end up with a smaller list that actually reads your emails, and mailbox providers like Gmail tend to treat a list like that better. Run it two to four times a year."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably have a healthier email list than 99% of people who sell online."}</P>
<P>{"Most people deal with a quiet list the same way. They don't. They keep emailing everyone, watch open rates slide a little each month, and assume email \"doesn't work anymore.\""}</P>
<P>{"The people with lists that keep opening are using the same email tools. What they have is a routine: every few months, they find the sleepers, say hello honestly, give them a reason to stay, and let the rest go."}</P>
<P>{"What I find strange is how scary this feels to most people. Removing subscribers feels like losing money. But people who haven't opened in months aren't buying anyway, and they can make it harder for your emails to reach the people who would!!"}</P>
<P>{"So I wrote the guide I'd want if I were cleaning up my list for the first time. It has seven parts, and each one comes with templates and prompts you can copy."}</P>
<ReEngageParts />
<P>{"These five steps add up to a list that listens. The first five parts of this guide cover them, and the last two cover testing and the routine."}</P>
<H2>{"First, decide what \"quiet\" means"}</H2>
<P>{"There are 3 ways to define a quiet subscriber (this guide works with any of them)."}</P>
<P>{"The first is "}<strong>{"no opens in 90 days."}</strong>{" The most common rule, and a good default."}</P>
<P>{"The second is "}<strong>{"no clicks in 6 months."}</strong>{" Stricter, and more reliable, because some email apps open emails automatically, which can make opens look higher than they are."}</P>
<P>{"The third is "}<strong>{"never opened at all."}</strong>{" People who joined and never opened a single email. They're the first to go."}</P>
<P>{"I wouldn't spend long on this. Use \"no opens in 90 days\" and \"never opened.\" Most email tools can build that segment in a few clicks."}</P>
<ReEngageScene />
<H2>{"1. Find the sleepers"}</H2>
<P>{"Before you write, look at the numbers. In your email tool, build two segments:"}</P>
<UL>
  <li><strong>{"Sleepers:"}</strong>{" subscribed more than 90 days ago, no opens in the last 90 days."}</li>
  <li><strong>{"Never opened:"}</strong>{" subscribed more than 30 days ago, zero opens ever."}</li>
</UL>
<P>{"Look at the size of each. If a big share of your list is asleep, this campaign is one of the most valuable things you can do this month."}</P>
<H2>{"2. Say hello, honestly"}</H2>
<P>{"The first email should sound like a person noticing someone went quiet. No guilt, no \"we miss you!!\" with three hearts."}</P>
<Email subject={"Still want these?"}>
{`Hey [name],

I noticed you haven't opened my emails in a while. Totally fine. Inboxes get busy.

Quick question: do you still want to hear from me? If you do, just click here: [Yes, keep me on]

If not, no hard feelings. I'll take you off the list in a couple of weeks, so I'm not cluttering your inbox.

Sam`}
</Email>
<P>{"Notice the subject line. It's a real question, it's short, and it sounds like a person. Re-engagement subject lines work best when they're honest about what the email is."}</P>
<H2>{"3. Give them something worth staying for"}</H2>
<P>{"Email two (3 days later) gives them a reason to stay: your best, most useful thing. Your most popular email, your best freebie, or a quick win they can use today."}</P>
<Email subject={"My most useful email (in case you missed it)"}>
{`Hey [name],

If you're still deciding whether to stay, here's the email people tell me they use most:

[One clear tip in 3 or 4 sentences.]

If that was useful, click here and you'll keep getting one like it every week: [Keep me on]

Sam`}
</Email>
<P>{"To pick the right one:"}</P>
<Example label="Copy this">
{`Here are my last 20 emails, with their open and click rates.
Find the 3 that got the most clicks and replies.
Tell me which one would make the best "reason to stay" email for someone who stopped reading.
Rewrite it under 150 words.`}
</Example>
<H2>{"4. Ask them to choose"}</H2>
<P>{"Email three (4 days later) is the last call. Short, kind and clear."}</P>
<Email subject={"Last email (unless you want more)"}>
{`Hey [name],

This is the last email you'll get from me, unless you click below.

[Keep me on the list]

Thanks for reading over the years. If you ever want back in, you can join again anytime at [your site].

Sam`}
</Email>
<P>{"A short last email like this can get more clicks than the first two, because the choice is finally clear."}</P>
<H2>{"5. Clean up the list"}</H2>
<P>{"A week after the last email, remove everyone who didn't click, open or reply. Most email tools let you unsubscribe or archive a segment in one step."}</P>
<P>{"It feels scary. Here's why it's worth it:"}</P>
<UL>
  <li><strong>{"Your open rate goes up,"}</strong>{" so you can actually see what's working."}</li>
  <li><strong>{"Many email tools charge by list size,"}</strong>{" so you stop paying for people who don't read."}</li>
  <li><strong>{"Mailbox providers watch engagement."}</strong>{" Sending to people who never open can hurt how many of your emails land in anyone's inbox."}</li>
</UL>
<P>{"The people who clicked \"keep me on\" go back into your regular emails, and many of them will read more than before."}</P>
<P>{"Here's the whole campaign:"}</P>
<Table
  headers={["Day", "Email", "Its one job"]}
  rows={[["1", "Still want these?", "An honest question, one click to stay"], ["4", "My most useful email", "A reason to stay"], ["8", "Last email", "A clear final choice"], ["15", "(No email)", "Remove everyone who didn't respond"]]}
/>
<H2>{"6. Test it and keep what worked"}</H2>
<P>{"Watch three numbers: how many sleepers click \"keep me on,\" how many you remove, and your open rate one month later. The last one is the real result."}</P>
<Example label="Copy this">
{`Grade this email. Answer each question PASS or FAIL, with one sentence why:
1. Is it honest about why they're getting it?
2. Is there no guilt or pressure?
3. Is there one clear click to stay?
4. Is it under 150 words?
5. Would I send it without rewriting it?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<P>{"Save the subject line that got the most \"keep me on\" clicks. You'll use it again next time."}</P>
<H2>{"7. Make it a routine"}</H2>
<P>{"A list goes quiet a little every month, so cleaning it once isn't enough. Run this campaign two to four times a year, or set it up as an automation that runs on its own for anyone who hits 90 days without an open."}</P>
<P>{"A few habits that keep people from going quiet in the first place:"}</P>
<UL>
  <li><strong>{"Send a real "}<a href="/blog/welcome-email-sequence" className="text-clay font-bold underline">{"welcome sequence"}</a></strong>{" so new subscribers know what to expect."}</li>
  <li><strong>{"Email on a schedule,"}</strong>{" like every Tuesday. Long gaps make people forget who you are."}</li>
  <li><strong>{"Make most emails useful,"}</strong>{" not sales. People stay for the help."}</li>
</UL>
<P>{"Two rules: AI drafts, you send. And always honor the choice. If you said you'd remove them, remove them."}</P>
<H2>{"The shortcut: have AI build the campaign with you"}</H2>
<P>{"Paste this into ChatGPT, Claude or whichever tool you use."}</P>
<Example label="Copy this">
{`I want a re-engagement campaign for my quiet subscribers. Go one step at a time and wait for my answer each time.

1. Help me define who counts as quiet on my list.
2. Ask me to paste my last 20 emails with their stats. Pick my best "reason to stay" email.
3. Write the 3 emails: still want these, my most useful email, last email.
4. Grade each one and fix anything that fails.
5. Give me the steps to remove non-responders in my email tool.`}
</Example>
<P>{"And if you'd rather skip the setup, "}<strong>{"Campeos"}</strong>{" has an audience revival campaign built in. It writes the emails and the posts that bring quiet followers back. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"Removing people from your list feels like going backwards (I felt that too). In practice it's three short emails, and you keep everyone who still wants to hear from you."}</P>
<P>{"Every part of this guide comes back to one idea: a smaller list that reads beats a bigger list that doesn't."}</P>
<P>{"It also gets easier every time. Run it a few times a year and the quiet group stays small."}</P>
<P>{"I started by saying most people deal with a quiet list by ignoring it. Now you have a better option."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"build your \"no opens in 90 days\" segment today"}</strong>{" and look at how big it is."}</P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/welcome-email-sequence", "label": "Welcome email sequence"}, {"href": "/blog/win-back-email-sequence", "label": "Win-back email campaign"}, {"href": "/blog/launch-playbook", "label": "The Launch Playbook"}]} />
    </>
  );
}
