import Link from "next/link";
import type { BlogPost } from "@/lib/blog/posts";
import { getPillar, PILLAR_SLUG } from "@/lib/blog/posts";

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Shared chrome around every post's body: header, title block, and —
// the one piece every post in this series is required to end with —
// the free-value-to-product pivot. Keeping that CTA here instead of
// repeated in each content file means the wording stays identical
// across all 10 posts and only needs updating in one place.
export function BlogPostLayout({ post, children }: { post: BlogPost; children: React.ReactNode }) {
  const pillar = getPillar();
  const isPillar = post.slug === PILLAR_SLUG;

  return (
    <div className="min-h-screen bg-paper text-slate font-body">
      <div className="px-6 py-5 flex items-center justify-between max-w-[720px] mx-auto">
        <Link href="/" className="inline-flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- local /public asset */}
          <img src="/logo-lockup.png" alt="Campeos" className="h-7 w-auto object-contain" />
        </Link>
        <Link href="/blog" className="text-sm font-semibold text-muted">
          ← All posts
        </Link>
      </div>

      <article className="max-w-[720px] mx-auto px-6 py-8 sm:py-10">
        <div className="flex flex-col gap-3 mb-10">
          {!isPillar && (
            <Link
              href={`/blog/${pillar.slug}`}
              className="self-start text-xs font-mono uppercase tracking-wider text-clay font-bold"
            >
              Part of: {pillar.title}
            </Link>
          )}
          <h1 className="font-serif text-[32px] sm:text-[42px] leading-[1.08] font-medium tracking-tight">
            {post.title}
          </h1>
          <div className="text-sm text-faint">
            {formatDate(post.publishedAt)} · {post.readMinutes} min read
          </div>
        </div>

        <div>{children}</div>

        <div className="mt-14 rounded-2xl bg-gradient-to-br from-clay to-pink p-7 sm:p-8 text-white">
          <div className="font-serif text-[22px] sm:text-[26px] leading-tight font-medium tracking-tight mb-2">
            Or skip writing it yourself
          </div>
          <p className="text-white/90 text-[16px] leading-relaxed mb-5">
            Tell Campeos what you&apos;re launching — it writes a sequence like this one, already filled in with your
            offer, your price, and your audience, laid out on a timeline with send times picked for you.
          </p>
          <Link
            href="/auth?signup"
            className="inline-flex items-center justify-center h-11 px-5 rounded-[10px] bg-white text-clay text-[15px] font-bold"
          >
            Start a 7-day trial for $0
          </Link>
        </div>

        {!isPillar && (
          <div className="mt-8 pt-8 border-t border-line">
            <Link href={`/blog/${pillar.slug}`} className="text-sm font-bold text-clay">
              ← Back to the guide: {pillar.title}
            </Link>
          </div>
        )}
      </article>
    </div>
  );
}
