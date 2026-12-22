import Link from "next/link";
import type { BlogPost } from "@/lib/blog/posts";
import { getPillar, PILLAR_SLUG } from "@/lib/blog/posts";
import { getAnswers } from "@/lib/blog/answers";

const SITE = "https://campeos.com";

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
  const answers = getAnswers(post.slug);
  const url = `${SITE}/blog/${post.slug}`;

  // Article + FAQPage schema, so search engines and AI answer engines can
  // read who wrote the guide, when, and the direct answers it gives.
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      mainEntityOfPage: url,
      url,
      author: { "@type": "Person", name: "Ajay Sharma", url: `${SITE}/about` },
      publisher: { "@type": "Organization", name: "Campeos", url: SITE },
    },
    ...(answers
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: answers.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-paper text-slate font-body">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- static JSON-LD built from our own data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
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

        {answers?.short && (
          <aside className="mb-10 rounded-xl border border-clay/20 bg-agentWash px-5 py-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-clay font-bold mb-1.5">
              The short version
            </div>
            <p className="text-[17px] leading-[1.6] text-slate font-semibold">{answers.short}</p>
          </aside>
        )}

        <div>{children}</div>

        {answers && (
          <section className="mt-14">
            <h2 className="font-serif text-[24px] sm:text-[28px] leading-tight font-medium tracking-tight text-slate mb-5">
              Questions people ask
            </h2>
            <div className="flex flex-col">
              {answers.faqs.map((f) => (
                <div key={f.q} className="py-4 border-t border-line first:border-t-0 first:pt-0">
                  <h3 className="font-display font-bold text-[17px] text-slate mb-1.5">{f.q}</h3>
                  <p className="text-[16px] leading-[1.65] text-slate/85">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 rounded-2xl bg-gradient-to-br from-clay to-pink p-7 sm:p-8 text-white">
          <div className="font-serif text-[22px] sm:text-[26px] leading-tight font-medium tracking-tight mb-2">
            Or skip writing it yourself
          </div>
          <p className="text-white/90 text-[16px] leading-relaxed mb-5">
            Tell Campeos what you&apos;re launching. It writes a campaign like this one, already filled in with your
            offer, your price and your audience, laid out on a timeline with send times picked for you.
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
