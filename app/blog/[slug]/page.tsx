import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getPost } from "@/lib/blog/posts";
import { BlogPostLayout } from "@/components/blog/BlogPostLayout";

import ProductLaunchEmailSequence from "@/app/blog/content/product-launch-email-sequence";
import FlashSaleEmailSequence from "@/app/blog/content/flash-sale-email-sequence";
import WebinarEmailSequence from "@/app/blog/content/webinar-email-sequence";
import LaunchEmailSubjectLines from "@/app/blog/content/launch-email-subject-lines";
import CartCloseEmailSequence from "@/app/blog/content/cart-close-email-sequence";
import BookACallEmailSequence from "@/app/blog/content/book-a-call-email-sequence";
import LowTicketOfferEmailSequence from "@/app/blog/content/low-ticket-offer-email-sequence";
import BlackFridayEmailSequence from "@/app/blog/content/black-friday-email-sequence";
import WinBackEmailSequence from "@/app/blog/content/win-back-email-sequence";
import WhyAiEmailCopySoundsGeneric from "@/app/blog/content/why-ai-email-copy-sounds-generic";
import LaunchPlaybook from "@/app/blog/content/launch-playbook";
import ValentinesDayEmailCampaign from "@/app/blog/content/valentines-day-email-campaign";
import PromoCalendar2027 from "@/app/blog/content/promo-calendar-2027";
import ReEngagementEmailCampaign from "@/app/blog/content/re-engagement-email-campaign";
import MothersDayEmailCampaign from "@/app/blog/content/mothers-day-email-campaign";
import HandRaiserEmail from "@/app/blog/content/hand-raiser-email";
import HowToPreSellAnOffer from "@/app/blog/content/how-to-pre-sell-an-offer";
import WelcomeEmailSequence from "@/app/blog/content/welcome-email-sequence";
import LeadMagnetEmailSequence from "@/app/blog/content/lead-magnet-email-sequence";
import LaunchSoftwareForCourseCreators from "@/app/blog/content/launch-software-for-course-creators";
import LaunchSoftwareForCoaches from "@/app/blog/content/launch-software-for-coaches";
import CampeosVsChatgpt from "@/app/blog/content/campeos-vs-chatgpt";
import BestAiToolsForLaunchCampaigns from "@/app/blog/content/best-ai-tools-for-launch-campaigns";

// Every post's body is its own server component (plain JSX, no markdown
// pipeline — see components/blog/Prose.tsx), looked up here by slug.
// Next.js can't bundle a fully dynamic `import(variable)` correctly, so
// this static map (not a runtime import()) is the deliberate choice,
// even though it means a new post needs a line added here too.
const CONTENT: Record<string, React.ComponentType> = {
  "product-launch-email-sequence": ProductLaunchEmailSequence,
  "flash-sale-email-sequence": FlashSaleEmailSequence,
  "webinar-email-sequence": WebinarEmailSequence,
  "launch-email-subject-lines": LaunchEmailSubjectLines,
  "cart-close-email-sequence": CartCloseEmailSequence,
  "book-a-call-email-sequence": BookACallEmailSequence,
  "low-ticket-offer-email-sequence": LowTicketOfferEmailSequence,
  "black-friday-email-sequence": BlackFridayEmailSequence,
  "win-back-email-sequence": WinBackEmailSequence,
  "why-ai-email-copy-sounds-generic": WhyAiEmailCopySoundsGeneric,
  "launch-playbook": LaunchPlaybook,
  "valentines-day-email-campaign": ValentinesDayEmailCampaign,
  "promo-calendar-2027": PromoCalendar2027,
  "re-engagement-email-campaign": ReEngagementEmailCampaign,
  "mothers-day-email-campaign": MothersDayEmailCampaign,
  "hand-raiser-email": HandRaiserEmail,
  "how-to-pre-sell-an-offer": HowToPreSellAnOffer,
  "welcome-email-sequence": WelcomeEmailSequence,
  "lead-magnet-email-sequence": LeadMagnetEmailSequence,
  "launch-software-for-course-creators": LaunchSoftwareForCourseCreators,
  "launch-software-for-coaches": LaunchSoftwareForCoaches,
  "campeos-vs-chatgpt": CampeosVsChatgpt,
  "best-ai-tools-for-launch-campaigns": BestAiToolsForLaunchCampaigns,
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
