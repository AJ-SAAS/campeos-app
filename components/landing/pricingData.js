// One place for everything the pricing shows: the sales page's pricing
// section, the /pricing page (cards, compare table, FAQ and its search
// schema). Keep it true: the same limits as lib/plans.ts, /billing and
// the Stripe prices. Prices are US dollars.

export const PRICES = {
  starter: { monthly: 39, yearlyPerMonth: 33, yearly: 396, yearlySaving: 72 },
  pro: { monthly: 99, yearlyPerMonth: 83, yearly: 996, yearlySaving: 192 },
};

export const STARTER_FEATURES = [
  ['3 full campaigns', ' a month'],
  ['', 'Every email, text, ad and post in each one'],
  ['', 'All 27 campaign types, and new ones as they ship'],
  ['', 'We scan your website to learn your brand'],
  ['', '2 saved offers'],
  ['', 'The No-Brainer offer improver'],
  ['', 'Save up to 20 winners'],
  ['', 'Learn from 3 sales calls a month'],
  ['', '1 person'],
  ['', 'Email support'],
];

export const PRO_FEATURES = [
  ['Unlimited campaigns', ''],
  ['Unlimited offers', ''],
  ['Unlimited winners.', ' Eos learns from every one'],
  ['', 'Unlimited sales calls'],
  ['', 'Get new campaign types first'],
  ['', 'Your team, up to 5 people'],
  ['Priority support', ''],
  ['Ajay personally reviews your first launch', ''],
];

// [what, starter, pro]. true / false show a tick or a dash.
export const COMPARE = [
  ['Campaigns', '3 a month', 'Unlimited'],
  ['Channels (email, SMS, 6 social)', 'All 8', 'All 8'],
  ['Ads for Facebook and Instagram', true, true],
  ['Campaign types', 'All 27', 'All 27, new ones first'],
  ['Website scan for your brand', true, true],
  ['Saved offers', '2', 'Unlimited'],
  ['No-Brainer offer improver', true, true],
  ['Winners saved', 'Up to 20', 'Unlimited'],
  ['Sales calls Eos learns from', '3 a month', 'Unlimited'],
  ['Team members', '1 person', 'Up to 5'],
  ['Support', 'Email', 'Priority'],
  ['First launch reviewed by Ajay', false, true],
  ['Cut of your sales', 'Never', 'Never'],
  ['Free trial', '7 days', '7 days'],
];

// Plain-text answers: shown on the page and sent to Google as FAQ schema.
export const PRICING_FAQS = [
  ['How much does Campeos cost?', 'Campeos starts at $39 a month for Starter. Pro is $99 a month. Pay yearly and Starter is $33 a month ($396 a year) and Pro is $83 a month ($996 a year).'],
  ['Is there a free trial?', 'Yes. Both plans come with a 7-day free trial. You pay $0 today, and you can cancel anytime before the trial ends.'],
  ['Do I need a card to start the trial?', 'Yes, you add a card to start the trial, but you pay $0 today. If you cancel before the 7 days are up, you are never charged.'],
  ['What happens when my trial ends?', 'Your plan starts and your card is charged for the plan you picked. You can cancel or switch plans anytime before then from your billing page.'],
  ['Which channels does Campeos write for?', 'All 8 on every plan: email, SMS (text messages), Facebook, Instagram, TikTok, LinkedIn, Threads and YouTube, plus ads for Facebook and Instagram. There is no extra charge per channel.'],
  ['What is the difference between Starter and Pro?', 'Starter gives you 3 full campaigns a month, 2 saved offers and up to 20 saved winners, for 1 person. Pro is unlimited campaigns, offers, winners and sales calls, for a team of up to 5, with priority support, and Ajay reviews your first launch.'],
  ['Can I switch plans later?', 'Yes. You can move between Starter and Pro, or between monthly and yearly, anytime from your billing page.'],
  ['Is there a discount for paying yearly?', 'Yes. Yearly saves $72 a year on Starter and $192 a year on Pro.'],
  ['Does Campeos take a cut of my sales?', 'No. You pay one flat price. Campeos never takes a cut of your sales and there are no credits to count.'],
  ['Does Campeos send my emails or post for me?', 'No. Campeos writes and plans the whole campaign. You copy each piece into the tools you already use, so it works with any email tool and any ad account.'],
  ['Can I cancel anytime?', 'Yes. Cancel from your billing page in a couple of clicks. Your plan keeps working until the end of the period you paid for.'],
  ['Do you offer refunds?', 'We do not refund part of a month. If we ever close your account and you did not break our terms, we refund the part you did not use.'],
];
