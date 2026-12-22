import { BLOG_POSTS, PILLAR_SLUG } from "@/lib/blog/posts";

// campeos.com/llms.txt: a plain summary of what Campeos is and its best
// pages, in the llms.txt format, so AI assistants can understand the site
// quickly. The guide list is built from BLOG_POSTS, so new posts show up
// here on their own.
export const dynamic = "force-static";

const SITE = "https://campeos.com";

export function GET() {
  const pillar = BLOG_POSTS.find((p) => p.slug === PILLAR_SLUG);
  const guides = BLOG_POSTS.filter((p) => p.slug !== PILLAR_SLUG);

  const lines = [
    "# Campeos",
    "",
    "> Campeos is AI launch campaign software for coaches, course creators and people who sell digital or high-ticket offers. Pick a campaign, like a webinar launch, flash sale, cart close or Black Friday sale, and Campeos writes every email, text, social post and ad, laid out on one day-by-day timeline.",
    "",
    "Key facts:",
    "",
    "- What it does: plans and writes whole launch and promo campaigns. Users copy the finished campaign into the email and social tools they already use. Campeos does not send email itself.",
    "- 27 campaign types built in, including webinar launch, product launch, flash sale, cart close, Black Friday, Valentine's Day, Mother's Day, book a call, lead magnet, welcome, win-back, re-engagement, hand-raiser and pre-sell.",
    "- It scans the user's sales page to learn the offer, uses notes from sales calls and testimonials (buyer insights), and keeps a file of winning lines so each launch builds on the last one.",
    "- Daily Reps: one guided hour of marketing a day.",
    "- Pricing: 7-day free trial, then Starter at $39/month or Pro at $99/month ($33 or $83 a month billed yearly).",
    "- Made by Campeos Solutions LTD (United Kingdom). Founder: Ajay Sharma, who runs a done-for-you launch business for coaches and creators.",
    "- Platform: web app.",
    "",
    "## Main pages",
    "",
    `- [Home](${SITE}/): what Campeos does and who it's for`,
    `- [Pricing](${SITE}/pricing): plans and the free trial`,
    `- [Demo](${SITE}/demo): a video walkthrough of the app`,
    `- [About](${SITE}/about): the founder and why Campeos exists`,
    "",
    "## Guides",
    "",
    ...(pillar ? [`- [${pillar.title}](${SITE}/blog/${pillar.slug}): ${pillar.description}`] : []),
    ...guides.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
