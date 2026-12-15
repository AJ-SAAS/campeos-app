import type { Metadata } from "next";
import Link from "next/link";
import YouTubeEmbed from "@/components/YouTubeEmbed";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://campeos.com";

// The walkthrough video on the Campeos YouTube channel (@TryCampeos).
// UPLOAD_DATE must match the date shown on YouTube: Google uses it in
// video search results. Update both if you swap in a new video.
const VIDEO_ID = "ZNXcT7JQtwk";
const VIDEO_TITLE = "How to Get Customers SO Fast it Feels Like CHEATING (2027 walkthrough)";
const UPLOAD_DATE = "2026-12-15";

const DESCRIPTION =
  "A full walkthrough of Campeos. See how a sales page link becomes every email, text, ad and post for your launch, laid out on one day-by-day timeline.";

export const metadata: Metadata = {
  title: "Campeos Demo: Watch a Whole Launch Get Built",
  description: DESCRIPTION,
  alternates: { canonical: "/demo" },
  openGraph: {
    title: "Campeos Demo: Watch a Whole Launch Get Built",
    description: DESCRIPTION,
    url: "/demo",
    type: "video.other",
    images: [`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`],
  },
};

// VideoObject schema is what lets Google treat this page as the video's
// "watch page" (the homepage VSL can't be one, since the video isn't the
// main content there).
const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: VIDEO_TITLE,
  description: DESCRIPTION,
  thumbnailUrl: [
    `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
  ],
  uploadDate: UPLOAD_DATE,
  embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
  url: `${SITE_URL}/demo`,
  publisher: { "@type": "Organization", name: "Campeos", url: SITE_URL },
};

const FEATURES = [
  "Scans your sales page and finds your hook, offer, price and testimonials.",
  "Pulls your buyers' own words out of your sales calls.",
  "Lets you pick from 27 campaign types, from Black Friday to webinar launches.",
  "Writes every email, text, ad and post on one day-by-day timeline, with the best time to send each one.",
  "Keeps the lines that sold, so your next launch starts ahead instead of from zero.",
  "Lets you change anything by asking the agent in plain words.",
];

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-paper text-slate font-body">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />

      <div className="px-6 py-5 flex items-center justify-between max-w-[960px] mx-auto">
        <Link href="/" className="inline-flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- local /public asset */}
          <img src="/logo-lockup.png" alt="Campeos" className="h-7 w-auto object-contain" />
        </Link>
        <Link href="/blog" className="text-sm font-semibold text-muted">
          Blog
        </Link>
      </div>

      <main className="max-w-[880px] mx-auto px-6 pt-6 pb-20 flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[.12em] text-clay font-bold">Campeos demo</p>
          <h1 className="font-serif text-[36px] sm:text-[48px] leading-[1.05] font-medium tracking-tight">
            Watch Campeos build a whole launch
          </h1>
          <p className="text-[18px] leading-[1.6] text-muted max-w-[640px]">{DESCRIPTION}</p>
        </div>

        <YouTubeEmbed id={VIDEO_ID} title={VIDEO_TITLE} />

        <section className="flex flex-col gap-4">
          <h2 className="font-serif text-[26px] sm:text-[30px] leading-[1.15] font-medium">What Campeos does</h2>
          <ul className="flex flex-col gap-3 text-[16px] leading-[1.6]">
            {FEATURES.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="text-clay font-bold" aria-hidden="true">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-white p-6 sm:p-8 flex flex-col gap-4">
          <h2 className="font-serif text-[24px] sm:text-[28px] leading-[1.15] font-medium">Try it on your own offer</h2>
          <p className="text-[16px] leading-[1.6] text-muted">
            Paste your sales page link and see your first posts written tonight. Cancel anytime.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="/auth?signup" className="inline-flex items-center rounded-full bg-slate px-5 py-3 text-[15px] font-bold text-white">
              Start a 7-day trial for $0
            </a>
            <Link href="/blog/launch-playbook" className="inline-flex items-center rounded-full border border-line px-5 py-3 text-[15px] font-bold">
              Read the Launch Playbook
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
