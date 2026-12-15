import { Callout, Email, Example, H2, KeepGoing, Lead, P, Table, UL } from "@/components/blog/Prose";
import BlackFridayParts from "@/components/blog/sketches/BlackFridayParts";
import BlackFridayScene from "@/components/blog/sketches/BlackFridayScene";

export default function BlackFridayEmailSequence() {
  return (
    <>
<Lead>{"The go-to guide for running a Black Friday sale that stands out in the loudest inbox week of the year. Probably your biggest sales week if you sell a course, coaching, a membership or any digital product, and the one most people plan the latest."}</Lead>
<Callout><strong>{"The short version:"}</strong>{" A Black Friday email sequence runs from about mid-November through Cyber Monday. In 2027, Black Friday is Friday, November 26 and Cyber Monday is Monday, November 29, so start writing by November 5. Warm up your list first, lead with a bonus or bundle instead of the biggest discount, open early on Friday, use the weekend for stories and proof, and end with a real deadline on Cyber Monday night."}</Callout>
<P>{"If you stick around to the end of this article, you'll probably run a better Black Friday sale than 99% of online businesses."}</P>
<P>{"Most businesses run Black Friday the same way. They decide on a discount the week before, send \"BLACK FRIDAY: 50% OFF!!!\" on Friday morning, and get lost among dozens of other sale emails that same day."}</P>
<P>{"The small businesses that do well on Black Friday are using the same email tools. What they have is a plan that starts weeks early: a list that's been warmed up, an offer that isn't just a bigger discount, messages that sound like a person, and a weekend schedule that answers every doubt."}</P>
<P>{"What I find strange is how little this gets explained for small businesses. You hear \"plan your Black Friday early,\" and then nobody shows you what to send, or when, if you're not a big store!!"}</P>
<P>{"So I wrote the guide I'd want if I were planning Black Friday for a small online business. It has seven parts, and each one comes with templates and prompts you can copy."}</P>
<BlackFridayParts />
<P>{"These five parts add up to your biggest week of the year. The first five parts of this guide cover them, and the last two cover testing and saving it for next year."}</P>
<H2>{"First, pick your Black Friday offer type"}</H2>
<P>{"There are 4 kinds of Black Friday offers (this guide works with any of them)."}</P>
<P>{"The first is a "}<strong>{"bonus."}</strong>{" Same price, but buyers get something extra this week only. Your price stays safe."}</P>
<P>{"The second is a "}<strong>{"bundle."}</strong>{" Two or three of your products together, for less than buying them separately. It feels like a big deal without cutting your main price."}</P>
<P>{"The third is a "}<strong>{"discount."}</strong>{" A lower price for the week. It works, but every store is doing it, so you'll compete on numbers."}</P>
<P>{"The fourth is a "}<strong>{"price lock."}</strong>{" The price goes up in January, and Black Friday is the last chance at the current one. Only use it if the price really goes up."}</P>
<P>{"I wouldn't spend long on this. For most small businesses, a bundle or a bonus beats a discount. You stand out, and your list doesn't learn to wait for November."}</P>
<BlackFridayScene />
<H2>{"1. Brief the sale like a new hire"}</H2>
<Example label="Copy this">
{`Offer: [what's on sale, and the normal price]
Offer type: [bonus / bundle / discount / price lock]
What's special: [exactly what they get this week only]
Who it's for: [one person, and why this is a good time for them]
Dates: [early access, open, close, with time zone]
Proof: [two or three real results]
Avoid: [ALL CAPS, fake "biggest sale ever," anything that flopped]

Before you write anything, ask me up to five questions about anything unclear.`}
</Example>
<P>{"Here's one filled in, for a made-up business:"}</P>
<Example label="Copy this">
{`Offer: The Writing Room. A membership for first-time novelists. $29 a month.
Offer type: Bundle.
What's special: A year of The Writing Room plus the Plot Planner course ($199 on its own) for $249. Only until Cyber Monday.
Who it's for: People who've started a novel three times and finished zero.
Dates: Early access Thursday 6 PM, open Friday 6 AM, closes Monday midnight Eastern.
Proof: Maya finished her first draft in 9 months in the Room.
Avoid: "Unleash your story." Promises about getting published.`}
</Example>
<H2>{"2. Warm up the list in early November"}</H2>
<P>{"A list that hasn't heard from you since summer won't open your Black Friday emails. Start warming it up two weeks out, with useful emails and no selling."}</P>
<UL>
  <li><strong>{"Mid-November:"}</strong>{" two useful emails. Your best tips, a story, a free resource."}</li>
  <li><strong>{"About a week before:"}</strong>{" a "}<a href="/blog/hand-raiser-email" className="text-clay font-bold underline">{"hand-raiser"}</a>{". \"I'm doing something special for Black Friday. Want early access? Reply yes.\""}</li>
  <li><strong>{"A few days before:"}</strong>{" a heads-up. \"Something's coming Friday. Watch your inbox at 6 AM.\""}</li>
</UL>
<P>{"The people who reply yes to the hand-raiser are your most likely buyers. Give them early access on Thursday evening."}</P>
<H2>{"3. Open early, and say why"}</H2>
<P>{"Friday morning, every inbox fills up. Opening early, at 6 AM or the evening before for your early-access list, helps your email get seen before the rush."}</P>
<P>{"Your opening email should do what most Black Friday emails don't: explain why this sale exists."}</P>
<Email subject={"It's open (and why I'm doing a bundle this year)"}>
{`Hey [name],

The Black Friday bundle is open.

A year of The Writing Room plus the Plot Planner course. Normally $547. This week it's $249.

Why a bundle instead of a discount? Because most people who quit their novel quit at the plot, and the Planner fixes that. I wanted you to have both.

It ends Monday at midnight Eastern.

[Get the bundle]

Maya's first draft took 9 months in the Room. Yours could start this weekend.

Dana`}
</Email>
<H2>{"4. Use the weekend for stories and doubts"}</H2>
<P>{"Saturday and Sunday are when people who didn't buy on Friday are deciding. Don't send \"Still on sale!!\" three times. Answer the reasons they haven't bought."}</P>
<P>{"To find the reasons, run this on your replies, DMs and past sales calls:"}</P>
<Example label="Copy this">
{`Read these replies, DMs and sales call notes from my audience.
List every reason people give for not buying, or waiting, in their exact words.
Group them, and rank by how often they come up.
For the top 3, write one honest sentence that answers each.`}
</Example>
<P>{"Then give each doubt its own email. \"I don't have time to write\" gets a short email about writing 20 minutes a day. \"I've started before and quit\" gets Maya's story."}</P>
<H2>{"5. Lay out the week"}</H2>
<P>{"Here's the full schedule for 2027:"}</P>
<Table
  headers={["When", "Channel", "Its one job"]}
  rows={[["Tue, Nov 16", "Email", "A useful tip or story. No selling."], ["Thu, Nov 18", "Email", "Another useful email, plus your best free resource."], ["Mon, Nov 22", "Email", "Hand-raiser: \"Want early access? Reply yes.\""], ["Wed, Nov 24", "Email", "Heads-up: \"Something's coming Friday at 6 AM.\""], ["Thu, Nov 25", "Email (yes list only)", "Early access opens at 6 PM."], ["Fri, Nov 26", "Email, posts and SMS", "6 AM: it's open. The offer, why it exists, the deadline."], ["Fri, Nov 26", "Email", "Afternoon: one customer story."], ["Sat, Nov 27", "Email", "Answer doubt #1."], ["Sun, Nov 28", "Email", "Answer doubt #2, with a second story."], ["Mon, Nov 29", "Email", "Cyber Monday morning: \"Last day.\" Recap everything."], ["Mon, Nov 29", "Email and SMS", "Evening: \"Ends at midnight.\""], ["Tue, Nov 30", "Email", "It's closed. Thank you. Nothing else."]]}
/>
<P>{"Take buyers off the list as they buy. Nobody who bought on Friday should get \"Last day\" on Monday."}</P>
<H2>{"6. Test it and keep what sold"}</H2>
<P>{"Black Friday comes once a year, so what you learn has to be written down, or it's gone by next November."}</P>
<P>{"Grade every email before it goes out:"}</P>
<Example label="Copy this">
{`Grade this email. Answer each question PASS or FAIL, with one sentence why:
1. Does it sound like a person, not a store?
2. Is the reason for the sale clear?
3. Is the deadline real and stated plainly, with the time zone?
4. Is there one clear ask?
5. Does it avoid ALL CAPS and "biggest sale ever"?

Be strict. If you're unsure, it's a FAIL.`}
</Example>
<P>{"After the sale, look at each email on its own: opens, clicks and sales. Then save the winners:"}</P>
<Example label="Copy this">
{`Here are the results from my Black Friday sale, email by email.
Add the top 3 subject lines, the best story and the best doubt email to my winners file, with the date.
Add the weakest email to my flops page, with your best guess at why.
Suggest one change for next year.`}
</Example>
<H2>{"7. Plan next year now"}</H2>
<P>{"The best time to plan next Black Friday is the week after this one, while it's fresh."}</P>
<UL>
  <li><strong>{"Black Friday 2028 is Friday, November 24,"}</strong>{" so start writing by November 3, 2028."}</li>
  <li><strong>{"Run a flash sale or two in the summer"}</strong>{" as a practice run. See the "}<a href="/blog/flash-sale-email-sequence" className="text-clay font-bold underline">{"flash sale guide"}</a>{"."}</li>
  <li><strong>{"Check the "}<a href="/blog/promo-calendar-2027" className="text-clay font-bold underline">{"promo calendar"}</a></strong>{" for the other big dates around it, like Small Business Saturday and Giving Tuesday."}</li>
</UL>
<P>{"Two rules: AI drafts, you send. And don't extend the deadline. \"Extended by popular demand\" teaches your list that next year's deadline won't be real either."}</P>
<H2>{"The shortcut: have AI plan your Black Friday with you"}</H2>
<P>{"Paste this into ChatGPT, Claude or whichever tool you use."}</P>
<Example label="Copy this">
{`I want to plan my Black Friday sale. Go one step at a time and wait for my answer each time.

1. Ask about my offer and my last Black Friday. Help me pick: bonus, bundle, discount or price lock.
2. Interview me to write the sale brief. One question at a time.
3. Ask for replies or DMs. Find my buyers' top 3 doubts in their words.
4. Lay out every email, text and post from mid-November to Cyber Monday. Wait for my OK.
5. Write every message. Grade each one and fix anything that fails.
6. Give me a 1-page results tracker for after the sale.`}
</Example>
<P>{"And if you'd rather skip the setup, "}<strong>{"Campeos"}</strong>{" has Black Friday and Cyber Monday campaigns built in. It writes every email, text, post and ad on one day-by-day timeline. You can see your first 3 posts free at "}<a href="/auth?signup" className="text-clay font-bold underline">{"campeos.com"}</a>{"."}</P>
<H2>{"Before you go"}</H2>
<P>{"Two weeks of emails for one sale is a lot to think about in November (I know). That's exactly why this guide starts in early November, not on Thanksgiving night."}</P>
<P>{"Every part of this guide comes back to one idea: in the loudest week of the year, sound like a person with a reason, not a store with a discount."}</P>
<P>{"It also gets easier every year. Your stories, your doubt emails and your winners carry straight into next November."}</P>
<P>{"I started by saying most businesses send \"50% OFF!!!\" on Friday morning and get lost in the noise. Now you have a plan that starts weeks before anyone else's."}</P>
<P>{"If you only do one thing from this guide, "}<strong>{"put November 5 in your calendar"}</strong>{" as the day you start writing."}</P>
<P>{"I'm rooting for you."}</P>
<div className="mt-10 pt-6 border-t border-line text-[15px] leading-[1.6] text-muted">
  <strong className="text-slate">{"Ajay Sharma"}</strong>
  <br />
  {"Founder of "}<a href="/" className="text-clay font-bold underline">{"Campeos"}</a>{". I run a done-for-you launch business, and every campaign in this guide comes from launches I've run for real clients."}
  <br />
  {"More from me: "}<a href="https://ajaysharma.co" className="text-clay font-bold underline">{"ajaysharma.co"}</a>
</div>
<KeepGoing links={[{"href": "/blog/promo-calendar-2027", "label": "2027 promo calendar"}, {"href": "/blog/flash-sale-email-sequence", "label": "48-hour flash sale"}, {"href": "/blog/cart-close-email-sequence", "label": "Cart close: the last 72 hours"}]} />
    </>
  );
}
