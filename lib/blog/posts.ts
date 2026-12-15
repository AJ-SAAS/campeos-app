// The blog's one source of truth for what posts exist and their
// metadata — read by the listing page, the [slug] page (for
// generateMetadata/generateStaticParams), and the sitemap. The actual
// body of each post lives in app/blog/content/<slug>.tsx as a plain
// server component (see BlogPostLayout for the shared chrome); this
// file never holds body copy, just what's needed to list and link to
// a post without importing its (much heavier) content.
//
// `pillar: true` marks the one flagship post every feeder post links
// back to — see PILLAR_SLUG below, used by feeder posts' "part of a
// series" link so there's exactly one place that string is defined.
//
// Each post here maps to one real Campeos campaign template (see
// lib/templates/*.ts) — the `description` fields double as each
// page's meta description, lifted out of the "SEO setup" block each
// post was drafted with rather than shown on the live page.

export interface BlogPost {
  slug: string;
  title: string;
  // Short 2-3 word label for tight spaces (the footer's Blog column) where
  // the full SEO title ("Product Launch Email Sequence: 9 Emails +
  // Templates") would be too long to list alongside nine others.
  shortTitle: string;
  // One or two sentences — used as the <meta description>, the OG/Twitter
  // description, and the listing page's teaser. Written to make someone
  // searching the title's topic want to click, not as a summary of the post.
  description: string;
  publishedAt: string; // ISO date, e.g. "2026-11-07"
  pillar?: boolean;
  readMinutes: number;
}

export const PILLAR_SLUG = "launch-playbook";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "launch-playbook",
    title: "The Launch Playbook: How to Get Dangerously Good at Launches",
    shortTitle: "Launch Playbook",
    description:
      "The 7-part system behind launches that sell: an offer brief, your buyers' own words, a winners file, a day-by-day timeline and a simple way to test it. Templates included.",
    publishedAt: "2026-12-12",
    pillar: true,
    readMinutes: 15,
  },
  {
    slug: "best-ai-tools-for-launch-campaigns",
    title: "Best AI Tools for Launch Campaigns in 2027 (Honest Picks for Coaches and Course Creators)",
    shortTitle: "Best AI Launch Tools",
    description:
      "The 5 jobs every launch needs and the AI tool that fits each one: ChatGPT, Claude, Jasper, Copy.ai, your email tool and Campeos. Honest picks, including when not to use ours.",
    publishedAt: "2026-12-15",
    readMinutes: 10,
  },
  {
    slug: "campeos-vs-chatgpt",
    title: "Campeos vs ChatGPT for Launch Campaigns: An Honest Comparison",
    shortTitle: "Campeos vs ChatGPT",
    description:
      "Why not just use ChatGPT for your launch? A fair side-by-side, a free setup that makes ChatGPT great at launches, and when each tool is the better pick.",
    publishedAt: "2026-12-15",
    readMinutes: 8,
  },
  {
    slug: "launch-software-for-coaches",
    title: "Launch Software for Coaches: Plan and Write Every Promo in One Evening",
    shortTitle: "For Coaches",
    description:
      "How coaches can run promos that fill their calendar: an offer brief, words from sales calls, four promos a year, a voice guide and a book-a-call week. Templates included.",
    publishedAt: "2026-12-15",
    readMinutes: 8,
  },
  {
    slug: "launch-software-for-course-creators",
    title: "Launch Software for Course Creators: Sell Your Course Without Starting From Zero",
    shortTitle: "For Course Creators",
    description:
      "How to launch a course: a one-page course brief, your students' words, the right launch type for your list, a day-by-day timeline and a relaunch rhythm.",
    publishedAt: "2026-12-15",
    readMinutes: 8,
  },
  {
    slug: "lead-magnet-email-sequence",
    title: "Lead Magnet Email Sequence: 7 Emails That Turn Free Sign-Ups Into Buyers",
    shortTitle: "Lead Magnet",
    description:
      "What to send after someone downloads your freebie: the delivery email, two quick wins, your story, your belief and the offer. A 7-email plan with templates.",
    publishedAt: "2026-12-15",
    readMinutes: 8,
  },
  {
    slug: "welcome-email-sequence",
    title: "Welcome Email Sequence: The First 5 Emails Every New Subscriber Should Get",
    shortTitle: "Welcome Sequence",
    description:
      "The first week of emails for new subscribers: a real welcome, a quick win, your story, what you believe and the next step. A 5-email plan with templates.",
    publishedAt: "2026-12-15",
    readMinutes: 7,
  },
  {
    slug: "how-to-pre-sell-an-offer",
    title: "How to Pre-Sell a Course or Offer Before You Build It (MVP Launch)",
    shortTitle: "Pre-Sell",
    description:
      "Sell your next course or program before you build it: a hand-raiser, a simple outline, a founding price, a one-week pre-sell and an honest refund promise.",
    publishedAt: "2026-12-15",
    readMinutes: 7,
  },
  {
    slug: "hand-raiser-email",
    title: "Hand-Raiser Email: Find Out If People Want It Before You Build It",
    shortTitle: "Hand-Raiser",
    description:
      "One email, one question: how to ask your list if they want something before you make or launch it, how to count the replies, and what to send next.",
    publishedAt: "2026-12-15",
    readMinutes: 6,
  },
  {
    slug: "mothers-day-email-campaign",
    title: "Mother's Day Email Campaign: A 7-Day Sale for Online Businesses (2027)",
    shortTitle: "Mother's Day",
    description:
      "Run a Mother's Day sale when you don't sell flowers. Two angles (a gift for her, a treat for mom), the May 3 to 9, 2027 plan and kind copy that sells.",
    publishedAt: "2026-12-15",
    readMinutes: 8,
  },
  {
    slug: "re-engagement-email-campaign",
    title: "Re-Engagement Email Campaign: Wake Up Your Quiet Subscribers",
    shortTitle: "Re-Engagement",
    description:
      "Wake up subscribers who stopped opening: an honest check-in, your most useful email, a last call and a clean-up. A smaller list that reads beats a big one that doesn't.",
    publishedAt: "2026-12-15",
    readMinutes: 7,
  },
  {
    slug: "promo-calendar-2027",
    title: "2027 Promo Calendar: Every Sale Date and When to Start Writing",
    shortTitle: "2027 Promo Calendar",
    description:
      "Every big sale date of 2027, from Valentine's Day to Black Friday (November 26), with the day to start writing each promo and which campaign to run.",
    publishedAt: "2026-12-15",
    readMinutes: 4,
  },
  {
    slug: "valentines-day-email-campaign",
    title: "Valentine's Day Email Campaign: A 7-Day Sale for Coaches and Creators",
    shortTitle: "Valentine's Day",
    description:
      "How to run a Valentine's Day sale when you don't sell flowers or chocolate. Pick an angle, give a reason to buy that isn't a discount, and copy the 7-day plan.",
    publishedAt: "2026-12-12",
    readMinutes: 14,
  },
  {
    slug: "product-launch-email-sequence",
    title: "Product Launch Email Sequence: The Full 14-Day Plan",
    shortTitle: "Product Launch",
    description:
      "Every email, text and post for a product launch, day by day: a 5-day warm-up, open cart, the messy middle and a close with a real deadline. Templates included.",
    publishedAt: "2026-12-12",
    readMinutes: 13,
  },
  {
    slug: "flash-sale-email-sequence",
    title: "Flash Sale Email Sequence: How to Run a 48-Hour Sale",
    shortTitle: "Flash Sale",
    description:
      "Run a 48-hour flash sale without training your list to wait for discounts. A real reason, a heads-up email, the full 48-hour timeline and templates to copy.",
    publishedAt: "2026-12-12",
    readMinutes: 12,
  },
  {
    slug: "webinar-email-sequence",
    title: "Webinar Email Sequence: How to Run a Launch That Fills Seats and Sells",
    shortTitle: "Webinar",
    description:
      "The full webinar launch week: invites that get sign-ups, reminders that get people to show up, a pitch that feels like help, and a replay and close. Templates included.",
    publishedAt: "2026-12-12",
    readMinutes: 13,
  },
  {
    slug: "launch-email-subject-lines",
    title: "Launch Email Subject Lines: 40 Examples by Stage (and How to Write Your Own)",
    shortTitle: "Subject Lines",
    description:
      "40 launch subject lines for every stage, from warm-up to doors closed, plus 5 rules, a testing prompt and a winners file so every launch starts ahead.",
    publishedAt: "2026-12-15",
    readMinutes: 7,
  },
  {
    slug: "cart-close-email-sequence",
    title: "Cart Close Email Sequence: The Last 72 Hours of Any Launch",
    shortTitle: "Cart Close",
    description:
      "What to send in the last 72 hours of a launch: a real reason for the deadline, one email for each kind of fence-sitter, and the exact last-day emails to copy.",
    publishedAt: "2026-12-12",
    readMinutes: 12,
  },
  {
    slug: "book-a-call-email-sequence",
    title: "Book a Call Email Sequence: How to Fill Your Calendar With the Right People",
    shortTitle: "Book a Call",
    description:
      "A one-week campaign that gets the right people to book sales calls: a clear invite, the 'Is this a sales call?' email, reminders and the follow-up. Templates included.",
    publishedAt: "2026-12-15",
    readMinutes: 8,
  },
  {
    slug: "low-ticket-offer-email-sequence",
    title: "Low-Ticket Offer Email Sequence: Sell the Small Offer, Then the Big One",
    shortTitle: "Low-Ticket Offer",
    description:
      "Sell a $7 to $47 offer with a short sale sequence, get buyers to use it, collect proof, then move them to your main offer. Templates for every email.",
    publishedAt: "2026-12-15",
    readMinutes: 8,
  },
  {
    slug: "black-friday-email-sequence",
    title: "Black Friday Email Sequence: The Full 2027 Plan for Small Online Businesses",
    shortTitle: "Black Friday",
    description:
      "Black Friday 2027 is November 26. A day-by-day plan from mid-November to Cyber Monday: warm-up, early access, a bundle or bonus, weekend doubt emails and a real deadline.",
    publishedAt: "2026-12-15",
    readMinutes: 8,
  },
  {
    slug: "win-back-email-sequence",
    title: "Win-Back Email Campaign: How to Bring Past Customers Back",
    shortTitle: "Win-Back",
    description:
      "Bring past customers back with 4 short emails: an honest check-in, a real reason to return, a deadline and a polite goodbye. Templates and a yearly rhythm.",
    publishedAt: "2026-12-15",
    readMinutes: 7,
  },
  {
    slug: "why-ai-email-copy-sounds-generic",
    title: "Why AI Email Copy Sounds Generic (and the 5 Fixes)",
    shortTitle: "AI Email Copy",
    description:
      "AI copy sounds generic because of what it's given: a thin brief, no buyer words, no past winners, no grading and no voice rules. Here's each fix, with a before and after.",
    publishedAt: "2026-12-15",
    readMinutes: 7,
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getPillar(): BlogPost {
  const pillar = BLOG_POSTS.find((p) => p.slug === PILLAR_SLUG);
  if (!pillar) throw new Error("No pillar post defined in BLOG_POSTS");
  return pillar;
}

export function getFeeders(): BlogPost[] {
  return BLOG_POSTS.filter((p) => !p.pillar);
}
