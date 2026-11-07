import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getPost } from "@/lib/blog/posts";
import { BlogPostLayout } from "@/components/blog/BlogPostLayout";

import LaunchEmailSequence from "@/app/blog/content/launch-email-sequence";
import FlashSaleEmailSequence from "@/app/blog/content/flash-sale-email-sequence";
import WebinarReminderEmails from "@/app/blog/content/webinar-reminder-emails";
import SubjectLineFormula from "@/app/blog/content/subject-line-formula";
import LastChanceEmailTiming from "@/app/blog/content/last-chance-email-timing";
import SalesCallToCampaignCopy from "@/app/blog/content/sales-call-to-campaign-copy";
import EmailTextAdDifferences from "@/app/blog/content/email-text-ad-differences";
import FourteenDayLaunchCalendar from "@/app/blog/content/14-day-launch-calendar";
import EmailOpenersThatWork from "@/app/blog/content/email-openers-that-work";
import AiCopywritingToolsWhatTheyGetWrong from "@/app/blog/content/ai-copywriting-tools-what-they-get-wrong";

// Every post's body is its own server component (plain JSX, no markdown
// pipeline — see components/blog/Prose.tsx), looked up here by slug.
// Next.js can't bundle a fully dynamic `import(variable)` correctly, so
// this static map (not a runtime import()) is the deliberate choice,
// even though it means a new post needs a line added here too.
const CONTENT: Record<string, React.ComponentType> = {
  "launch-email-sequence": LaunchEmailSequence,
  "flash-sale-email-sequence": FlashSaleEmailSequence,
  "webinar-reminder-emails": WebinarReminderEmails,
  "subject-line-formula": SubjectLineFormula,
  "last-chance-email-timing": LastChanceEmailTiming,
  "sales-call-to-campaign-copy": SalesCallToCampaignCopy,
  "email-text-ad-differences": EmailTextAdDifferences,
  "14-day-launch-calendar": FourteenDayLaunchCalendar,
  "email-openers-that-work": EmailOpenersThatWork,
  "ai-copywriting-tools-what-they-get-wrong": AiCopywritingToolsWhatTheyGetWrong,
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  const Content = CONTENT[params.slug];
  if (!post || !Content) notFound();

  return (
    <BlogPostLayout post={post}>
      <Content />
    </BlogPostLayout>
  );
}
