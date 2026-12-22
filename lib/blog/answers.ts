// The "short version" box and the FAQ at the end of every guide.
//
// AI search tools (ChatGPT, Perplexity, Google's AI answers) quote short,
// direct answers far more often than long sections, so every guide gets:
//   - `short`: 2 or 3 plain sentences near the top that answer the
//     title's question on their own. Most guides already open with a
//     "The short version" box in their own body, so this is only set
//     where one is missing.
//   - `faqs`: 3 real questions with direct answers, rendered at the end
//     of the post and as FAQPage schema.
// Kept apart from posts.ts so the listing page and sitemap stay light.
// Copy rules: 5th grade reading level, no em dashes, no claims that
// Campeos makes anyone money.

export interface PostFAQ {
  q: string;
  a: string;
}

export interface PostAnswers {
  // Only for guides whose body doesn't already open with its own
  // "The short version" box (all but the pillar already do).
  short?: string;
  faqs: PostFAQ[];
}

export const POST_ANSWERS: Record<string, PostAnswers> = {
  "launch-playbook": {
    short:
      "A launch that sells comes from a system, not a burst of writing the night before. Brief your offer once, collect your buyers' own words, keep a file of lines that worked, pick the right campaign, lay it out day by day, then test and keep what sold.",
    faqs: [
      {
        q: "What is a launch campaign?",
        a: "A launch campaign is a planned set of emails, texts, social posts and ads that sells one offer over a set number of days. It has a warm-up, an open, a middle and a close with a real deadline.",
      },
      {
        q: "How long should a launch be?",
        a: "Most launches run 7 to 14 days. A flash sale can be 48 hours. A bigger product launch often uses a 5-day warm-up, then about a week of open cart.",
      },
      {
        q: "What should I do before I write any launch emails?",
        a: "Write a one-page brief of your offer: who it's for, the result, the price, the deadline and the doubts people have. Then gather words your buyers used on calls and in reviews. Good copy comes from those two things.",
      },
    ],
  },
  "best-ai-tools-for-launch-campaigns": {
    faqs: [
      {
        q: "What is the best AI tool for writing launch emails?",
        a: "It depends on the job. For one email, ChatGPT or Claude works well. For a whole launch with every email, text, post and ad planned day by day, a launch tool like Campeos saves the setup.",
      },
      {
        q: "Can I run a launch with only ChatGPT?",
        a: "Yes. Give it a clear brief, your buyers' words and your past winning lines, and ask for one piece at a time. You will still need to plan the days and keep track of what worked yourself.",
      },
      {
        q: "Do I still need an email tool if I use AI to write?",
        a: "Yes. AI writing tools write the copy, and your email tool (like Kit, MailerLite or ActiveCampaign) sends it. Campeos does not send email either. You copy the campaign into the tools you already use.",
      },
    ],
  },
  "campeos-vs-chatgpt": {
    faqs: [
      {
        q: "Is Campeos better than ChatGPT?",
        a: "Not for everything. ChatGPT is better for open-ended thinking and one-off writing. Campeos is better if you run a launch or promo most months and want the plan, the copy and your past winners in one place.",
      },
      {
        q: "Can ChatGPT plan a whole launch?",
        a: "It can, if you give it a strong brief and ask step by step. You'll usually need to build the day-by-day timeline yourself and paste in your past winners each time.",
      },
      {
        q: "Who should pick ChatGPT over Campeos?",
        a: "Pick ChatGPT if you launch once or twice a year, enjoy writing prompts, or only need a few emails. Pick Campeos if you launch often and want to skip the setup every time.",
      },
    ],
  },
  "launch-software-for-coaches": {
    faqs: [
      {
        q: "What is launch software for coaches?",
        a: "It's a tool that plans and writes your promos for you: the emails, texts, posts and ads, laid out on a timeline. It helps coaches run promos on a schedule instead of starting from a blank page each time.",
      },
      {
        q: "How many promos should a coach run each year?",
        a: "About four is a good rhythm for most coaches, one every season. Add a book-a-call week whenever your calendar is getting empty.",
      },
      {
        q: "How do I make AI copy sound like me?",
        a: "Give it a short voice guide: words you use, words you never use, and two or three emails you've written. Add phrases your clients said on calls. Then edit the first draft out loud.",
      },
    ],
  },
  "launch-software-for-course-creators": {
    faqs: [
      {
        q: "How do I launch an online course?",
        a: "Write a one-page course brief, gather words from students or your audience, pick a launch type (live class, open cart, or evergreen), plan each day, then write. Keep what sold for the next launch.",
      },
      {
        q: "Which launch type is best for a small list?",
        a: "With a small list, a live class or a short open-cart week with personal emails often works best. Bigger launches with long warm-ups make more sense once your list is larger.",
      },
      {
        q: "How often should I relaunch my course?",
        a: "Many course creators relaunch two to four times a year. Each time, start from your best subject lines and emails from the last launch instead of from zero.",
      },
    ],
  },
  "lead-magnet-email-sequence": {
    faqs: [
      {
        q: "What should the first email after a lead magnet say?",
        a: "Deliver the freebie right away with a clear link, say what it will help them do, and give one tip for using it. Keep it short.",
      },
      {
        q: "How many emails should a lead magnet sequence have?",
        a: "About seven works well: delivery, two quick wins, your story, your belief, the offer, and a last reminder. Fewer is fine if each email earns its place.",
      },
      {
        q: "When should I pitch after a freebie?",
        a: "After you've helped first. Most sequences make the offer in the second week, once the reader has had a quick win and knows who you are.",
      },
    ],
  },
  "welcome-email-sequence": {
    faqs: [
      {
        q: "What should a welcome email include?",
        a: "Say thanks, deliver anything you promised, tell them what to expect and how often, and ask one easy question they can reply to.",
      },
      {
        q: "How many welcome emails should I send?",
        a: "Five over the first week is a good start. Each one has one job, from the welcome to the next step.",
      },
      {
        q: "Should I sell in my welcome sequence?",
        a: "Gently, at the end. Show the next step, like a product or a call, in the last email, after you've helped and told your story.",
      },
    ],
  },
  "how-to-pre-sell-an-offer": {
    faqs: [
      {
        q: "What does it mean to pre-sell an offer?",
        a: "It means taking real orders for a course, program or product before it exists, so you know people will pay before you spend weeks building it.",
      },
      {
        q: "How many sales do I need before I build it?",
        a: "Pick your number before you start, the number that would make you happy to build it. If you don't reach it, refund everyone and thank them.",
      },
      {
        q: "Is pre-selling honest?",
        a: "Yes, when you're clear about it. Say it isn't built yet, say when it starts, and promise a full refund if it doesn't go ahead.",
      },
    ],
  },
  "hand-raiser-email": {
    faqs: [
      {
        q: "What is a hand-raiser email?",
        a: "A short email that asks one question and makes replying the only step. It helps you find out who wants something before you build it or launch it.",
      },
      {
        q: "What should a hand-raiser email say?",
        a: "Who it's for, what it does, one specific detail, and one question. Leave out the price and the long explanation. You're asking, not selling.",
      },
      {
        q: "How many replies is a good result?",
        a: "Decide your number before you send, based on the size of your list. Then follow up personally with everyone who said yes.",
      },
    ],
  },
  "mothers-day-email-campaign": {
    faqs: [
      {
        q: "When is Mother's Day 2027?",
        a: "In the US, Mother's Day 2027 is Sunday, May 9. In the UK, Mothering Sunday 2027 is Sunday, March 7, so check where your buyers live.",
      },
      {
        q: "Can a coach or course creator run a Mother's Day sale?",
        a: "Yes. Frame your offer as a gift someone can buy for a mom, or as a treat a mom buys for herself. Make gifting easy, with a gift note or a simple way to send it.",
      },
      {
        q: "How do I keep Mother's Day emails kind?",
        a: "Mother's Day is hard for some people. Offer an easy opt-out from the campaign, keep the tone warm, and skip guilt-based lines.",
      },
    ],
  },
  "re-engagement-email-campaign": {
    faqs: [
      {
        q: "When is a subscriber inactive?",
        a: "A simple rule is no opens in 90 days, plus anyone who never opened at all. Most email tools can build that group in a few clicks.",
      },
      {
        q: "Should I delete subscribers who don't open?",
        a: "After a short re-engagement campaign, yes. People who haven't opened in months aren't buying, and they can make it harder for your emails to reach the people who would.",
      },
      {
        q: "How many re-engagement emails should I send?",
        a: "Three is enough: an honest check-in, your most useful thing, and a last call to stay. Then clean up the list.",
      },
    ],
  },
  "promo-calendar-2027": {
    faqs: [
      {
        q: "When is Black Friday 2027?",
        a: "Black Friday 2027 is Friday, November 26. Cyber Monday is Monday, November 29.",
      },
      {
        q: "How early should I plan a holiday promo?",
        a: "Start writing about three weeks before the sale date. That leaves time to warm up your list and fix anything before it goes out.",
      },
      {
        q: "Which months have no big shopping holidays?",
        a: "April and August have no big shopping holidays. They're good months for your own launches, because inboxes are quieter.",
      },
    ],
  },
  "valentines-day-email-campaign": {
    faqs: [
      {
        q: "Can I run a Valentine's Day sale for an online course or coaching?",
        a: "Yes. Angles that work include a gift for a partner, a self-love treat, or a \"love your business\" theme. Pick the one that fits your buyers.",
      },
      {
        q: "When should a Valentine's Day campaign start?",
        a: "A 7-day campaign that starts around February 8 and ends on February 14 works well. Start writing about three weeks before.",
      },
      {
        q: "Do I need to give a discount?",
        a: "No. A bonus, a gift version or a limited extra can work better than a discount and won't train your list to wait for sales.",
      },
    ],
  },
  "product-launch-email-sequence": {
    faqs: [
      {
        q: "How many emails are in a product launch sequence?",
        a: "A full 14-day launch often has 15 to 20 emails, plus texts and social posts. Smaller launches can use fewer. Every email should have one clear job.",
      },
      {
        q: "What is the warm-up in a launch?",
        a: "The few days before doors open. You tell your story, name the problem in your buyers' words and give a free win, so people are ready when the offer arrives.",
      },
      {
        q: "What should I send in the middle of a launch?",
        a: "Answer doubts one at a time, share a client story, and run an FAQ email. The middle is where fence-sitters decide.",
      },
    ],
  },
  "flash-sale-email-sequence": {
    faqs: [
      {
        q: "How long should a flash sale last?",
        a: "48 hours is the classic length. It's long enough for people to see it and short enough to feel urgent.",
      },
      {
        q: "How do I run a flash sale without training my list to wait for discounts?",
        a: "Give each sale a real reason, like a birthday or a milestone, run them rarely, and try bonuses instead of price cuts.",
      },
      {
        q: "How many emails should a flash sale have?",
        a: "Plan a heads-up email before it starts, an opening email, a reminder, and last-day emails before it ends. Texts and posts can back them up.",
      },
    ],
  },
  "webinar-email-sequence": {
    faqs: [
      {
        q: "How do I get people to sign up for a webinar?",
        a: "Promise a result, not a webinar. \"How to book 10 sales calls a week without cold DMs\" gets far more sign-ups than \"Join my free masterclass.\"",
      },
      {
        q: "How do I get people to show up to my webinar?",
        a: "Send reminders the day before, the morning of, and right before you go live. Give them a reason to come live, like a bonus or live Q&A.",
      },
      {
        q: "Should I offer a webinar replay?",
        a: "Yes, for a short time. Send the replay right after, then a few close emails with a real deadline for the offer.",
      },
    ],
  },
  "launch-email-subject-lines": {
    faqs: [
      {
        q: "What makes a good launch email subject line?",
        a: "It sounds like a person, says one thing, and gives a reason to open now. Words your buyers actually use beat clever phrases.",
      },
      {
        q: "How long should a subject line be?",
        a: "Short enough to read on a phone at a glance. Most good launch subject lines are a few words.",
      },
      {
        q: "How do I test subject lines?",
        a: "Send two versions to small parts of your list, keep the one with more opens or clicks, and save it in a winners file for next time.",
      },
    ],
  },
  "cart-close-email-sequence": {
    faqs: [
      {
        q: "What is a cart close email?",
        a: "An email sent in the final days or hours of a launch that reminds people the offer is ending and why. It's often the email that brings in the most sales.",
      },
      {
        q: "How many emails should I send on the last day of a launch?",
        a: "Two or three is common: a morning \"last day\" email, an evening \"closes tonight\" email, and sometimes a final text. Only send them if the deadline is real.",
      },
      {
        q: "How do I make a deadline feel real?",
        a: "Give the reason. \"Doors close Sunday because I run every call live and can only take 30 people\" is a deadline people believe.",
      },
    ],
  },
  "book-a-call-email-sequence": {
    faqs: [
      {
        q: "How do I get more people to book sales calls?",
        a: "Say who the call is for, what happens on it, what they'll walk away with and how many spots there are. Vague \"book a free call\" invites get ignored.",
      },
      {
        q: "How do I stop people fearing a pushy sales call?",
        a: "Send an email that names the fear and answers it plainly: what you'll cover, that you'll tell them if it's not a fit, and that there's no pressure.",
      },
      {
        q: "How often should I run a book-a-call campaign?",
        a: "Many coaches run one every month, or whenever their calendar starts to empty.",
      },
    ],
  },
  "low-ticket-offer-email-sequence": {
    faqs: [
      {
        q: "What is a low-ticket offer?",
        a: "A small, low-priced product, often $7 to $47, like a guide, template or mini-course. It solves one small problem fast.",
      },
      {
        q: "Why sell a low-ticket offer?",
        a: "It turns readers into buyers, and people who buy once are much more likely to buy again. It's a simple first step toward your main offer.",
      },
      {
        q: "When should I offer my main product after a low-ticket sale?",
        a: "After buyers have used the small offer and had a win. Collect their proof, then show the next step.",
      },
    ],
  },
  "black-friday-email-sequence": {
    faqs: [
      {
        q: "When should I start Black Friday emails?",
        a: "Warm up your list in early to mid November, then open your sale a few days before Black Friday with early access for your list.",
      },
      {
        q: "Do I have to give a discount on Black Friday?",
        a: "No. A bundle or a bonus can work as well as a discount and protects your price.",
      },
      {
        q: "When should a Black Friday sale end?",
        a: "Many small businesses end at midnight on Cyber Monday, November 29 in 2027. Whatever you pick, make the deadline real.",
      },
    ],
  },
  "win-back-email-sequence": {
    faqs: [
      {
        q: "What is a win-back email?",
        a: "An email to a past customer who stopped buying or cancelled, asking how they're doing and giving them a real reason to come back.",
      },
      {
        q: "How many win-back emails should I send?",
        a: "Four is enough: a check-in, a reason to return, a deadline, and a goodbye.",
      },
      {
        q: "Should I give a discount to win customers back?",
        a: "Sometimes, but a new feature, a bonus or a fix for the reason they left often works better than a price cut.",
      },
    ],
  },
  "why-ai-email-copy-sounds-generic": {
    faqs: [
      {
        q: "Why does ChatGPT email copy sound generic?",
        a: "Because it's working from a thin prompt. Without your offer details, your buyers' words, your past winners and your voice rules, it falls back on the most common phrasing.",
      },
      {
        q: "How do I make AI copy sound less like AI?",
        a: "Give it a full brief, real quotes from buyers, two or three emails that worked, and a short list of words to use and avoid. Then ask it to grade and rewrite its first draft.",
      },
      {
        q: "Can AI write good sales emails?",
        a: "Yes, with good inputs. The difference between generic and good AI copy is almost always the brief and examples it's given.",
      },
    ],
  },
};

export function getAnswers(slug: string): PostAnswers | undefined {
  return POST_ANSWERS[slug];
}
