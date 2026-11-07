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

export interface BlogPost {
  slug: string;
  title: string;
  // One or two sentences — used as the <meta description>, the OG/Twitter
  // description, and the listing page's teaser. Written to make someone
  // searching the title's topic want to click, not as a summary of the post.
  description: string;
  publishedAt: string; // ISO date, e.g. "2026-11-07"
  pillar?: boolean;
  readMinutes: number;
}

export const PILLAR_SLUG = "launch-email-sequence";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "launch-email-sequence",
    title: "The 9-Email Launch Sequence for Any Product Launch",
    description:
      "A full 9-email sequence for a product launch, in order, with what each email's job is and when to send it. Copy the structure, swap in your offer.",
    publishedAt: "2026-11-07",
    pillar: true,
    readMinutes: 11,
  },
  {
    slug: "flash-sale-email-sequence",
    title: "The 7-Email Flash Sale Sequence (With a Black Friday Example)",
    description:
      "Seven emails, exact send times, built around one deadline. The flash-sale version of a launch sequence, with a Black Friday example you can copy.",
    publishedAt: "2026-11-07",
    readMinutes: 8,
  },
  {
    slug: "webinar-reminder-emails",
    title: "The 6 Webinar Reminder Emails That Actually Fill the Room",
    description:
      "Six reminder emails, from the day you open registration to the minute the webinar starts, and what changes in each one as the date gets closer.",
    publishedAt: "2026-11-07",
    readMinutes: 9,
  },
  {
    slug: "subject-line-formula",
    title: "The 3-Line Formula Behind Every Subject Line Worth Opening",
    description:
      "Most subject-line advice is a list of tricks. Here's the actual structure underneath the ones that work, in three parts, with real before/afters.",
    publishedAt: "2026-11-07",
    readMinutes: 6,
  },
  {
    slug: "last-chance-email-timing",
    title: "Why 'Last Chance' Emails Work Better in the Final 4 Hours",
    description:
      "The deadline email is the highest-converting email in most sequences, and most people send it at the wrong time. Here's the timing that actually works.",
    publishedAt: "2026-11-07",
    readMinutes: 6,
  },
  {
    slug: "sales-call-to-campaign-copy",
    title: "How to Turn One Sales Call Into a Week of Marketing Copy",
    description:
      "A sales call is full of the exact words your buyers use to describe their problem. Here's how to pull that out and turn it into real campaign copy.",
    publishedAt: "2026-11-07",
    readMinutes: 7,
  },
  {
    slug: "email-text-ad-differences",
    title: "Email vs. Text vs. Ad: Same Offer, Three Different Jobs",
    description:
      "The same launch, written three different ways on purpose. What changes between an email, a text message, and an ad for the exact same offer.",
    publishedAt: "2026-11-07",
    readMinutes: 7,
  },
  {
    slug: "14-day-launch-calendar",
    title: "A Simple 14-Day Send Calendar for Your Next Launch",
    description:
      "A day-by-day send calendar for a two-week launch: what goes out, on which channel, and why the gaps between sends are there on purpose.",
    publishedAt: "2026-11-07",
    readMinutes: 6,
  },
  {
    slug: "email-openers-that-work",
    title: "5 Email Openers That Actually Stop the Scroll",
    description:
      "The first line decides if the rest gets read. Five openers that work, with real examples, and the one opener that quietly kills more emails than any other.",
    publishedAt: "2026-11-07",
    readMinutes: 6,
  },
  {
    slug: "ai-copywriting-tools-what-they-get-wrong",
    title: "What AI Copywriting Tools Get Wrong About Marketing Copy",
    description:
      "AI can write a sentence. It can't decide what the campaign needs to say on day 6 versus day 1. Where these tools actually help, and where they fall apart.",
    publishedAt: "2026-11-07",
    readMinutes: 8,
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
