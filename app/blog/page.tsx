import type { Metadata } from "next";
import Link from "next/link";
import { getFeeders, getPillar } from "@/lib/blog/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Email sequences, send calendars, and copy frameworks for product launches, flash sales, and webinars.",
  alternates: { canonical: "/blog" },
};

function PostCard({ post, big }: { post: ReturnType<typeof getPillar>; big?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex flex-col gap-2 p-5 sm:p-6 border border-line rounded-2xl hover:border-clay/40 transition-colors"
    >
      <h2
        className={
          big
            ? "font-serif font-medium tracking-tight leading-tight text-[26px] sm:text-[30px]"
            : "font-serif font-medium tracking-tight leading-tight text-[20px]"
        }
      >
        {post.title}
      </h2>
      <p className="text-[15px] text-muted leading-relaxed">{post.description}</p>
      <div className="text-xs text-faint mt-1">{post.readMinutes} min read</div>
    </Link>
  );
}

export default function BlogIndexPage() {
  const pillar = getPillar();
  const feeders = getFeeders();

  return (
    <div className="min-h-screen bg-paper text-slate font-body">
      <div className="px-6 py-5">
        <Link href="/" className="inline-flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- local /public asset */}
          <img src="/logo-lockup.png" alt="Campeos" className="h-7 w-auto object-contain" />
        </Link>
      </div>

      <div className="max-w-[760px] mx-auto px-6 py-10 flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <h1 className="font-serif text-[34px] sm:text-[42px] leading-[1.05] font-medium tracking-tight">
            Launch copy that works, laid out
          </h1>
          <p className="text-[17px] text-muted leading-relaxed max-w-[560px]">
            Real sequences, real send times, and the copy frameworks behind them — for webinars, flash sales, and
            product launches.
          </p>
        </div>

        <PostCard post={pillar} big />

        <div className="flex flex-col gap-4">
          {feeders.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
