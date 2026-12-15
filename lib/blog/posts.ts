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
    title: "Launch Email Subject Lines: 42 Examples to Copy",
    shortTitle: "Subject Lines",
    description:
      "42 launch email subject lines for every stage: teaser, open cart, proof, objections and last chance. Plus simple rules for writing your own.",
    publishedAt: "2026-11-07",
    readMinutes: 5,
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
    title: "Book a Call Email Sequence: Templates That Fill Calendars",
    shortTitle: "Book a Call",
    description:
      "Get more booked calls and more people who show up. Invite, confirmation, reminder and no-show templates for coaches, agencies and high-ticket sellers.",
    publishedAt: "2026-11-07",
    readMinutes: 8,
  },
  {
    slug: "low-ticket-offer-email-sequence",
    title: "Low Ticket Offer Email Sequence: 6 Emails + Templates",
    shortTitle: "Low Ticket Offer",
    description:
      "Sell an ebook, template pack or mini-course with 6 emails. Includes copy-and-paste templates for the pitch, reminder, last chance and buyer upsell.",
    publishedAt: "2026-11-07",
    readMinutes: 7,
  },
  {
    slug: "black-friday-email-sequence",
    title: "Black Friday Email Sequence: 10 Emails + Subject Lines",
    shortTitle: "Black Friday",
    description:
      "A 10-email Black Friday and Cyber Monday plan with send dates, subject lines and copy-and-paste templates. Built for online offers and digital products.",
    publishedAt: "2026-11-07",
    readMinutes: 8,
  },
  {
    slug: "win-back-email-sequence",
    title: "Win-Back Email Sequence: 5 Emails to Re-Engage",
    shortTitle: "Win-Back",
    description:
      "Bring cold customers and quiet subscribers back with a 5-email win-back sequence. Subject lines, templates and a simple clean-up step at the end.",
    publishedAt: "2026-11-07",
    readMinutes: 7,
  },
  {
    slug: "why-ai-email-copy-sounds-generic",
    title: "Why AI Email Copy Sounds Generic (and How to Fix It)",
    shortTitle: "AI Email Copy",
    description:
      "AI email copy often sounds flat and robotic. Here is why, and 7 simple fixes that make your launch and sales emails sound like a real person.",
    publishedAt: "2026-11-07",
    readMinutes: 6,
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
