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

export const PILLAR_SLUG = "product-launch-email-sequence";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "product-launch-email-sequence",
    title: "Product Launch Email Sequence: 9 Emails + Templates",
    shortTitle: "Product Launch",
    description:
      "Copy the 9 emails that fill a launch, with a day-by-day send plan and plug-in templates for courses, webinars, programs and digital products.",
    publishedAt: "2026-11-07",
    pillar: true,
    readMinutes: 8,
  },
  {
    slug: "flash-sale-email-sequence",
    title: "Flash Sale Email Sequence: 6 Emails for 48 Hours",
    shortTitle: "Flash Sale",
    description:
      "A simple 6-email flash sale sequence with send times and copy-and-paste templates. Warm up, open the sale, then close it with a real deadline.",
    publishedAt: "2026-11-07",
    readMinutes: 6,
  },
  {
    slug: "webinar-email-sequence",
    title: "Webinar Email Sequence: Invite, Reminder, Replay",
    shortTitle: "Webinar",
    description:
      "Every email a webinar needs: invites, confirmation, reminders, replay and sales follow-up. Send times and templates you can copy today.",
    publishedAt: "2026-11-07",
    readMinutes: 8,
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
    title: "Cart Close Email Sequence: 5 Emails + Timing",
    shortTitle: "Cart Close",
    description:
      "What to send in the last 72 hours of a cart. Five cart close emails with exact timing, subject lines and templates you can copy.",
    publishedAt: "2026-11-07",
    readMinutes: 6,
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
