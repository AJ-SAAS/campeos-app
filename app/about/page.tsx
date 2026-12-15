import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://campeos.com";

const DESCRIPTION =
  "Campeos is built by Ajay Sharma, who runs a done-for-you launch business. Every campaign type in Campeos comes from launches he has run for real clients.";

export const metadata: Metadata = {
  title: "About Campeos",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
};

// Who is behind Campeos, for buyers and for Google/AI search (an About
// page with a real founder is a trust signal). Keep every claim here
// true and checkable: same facts as the homepage, nothing invented.
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/about`,
  description: DESCRIPTION,
  mainEntity: {
    "@type": "Person",
    name: "Ajay Sharma",
    url: "https://ajaysharma.co",
    jobTitle: "Founder",
    worksFor: { "@type": "Organization", name: "Campeos", url: SITE_URL },
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper text-slate font-body">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />

      <div className="px-6 py-5 flex items-center justify-between max-w-[960px] mx-auto">
        <Link href="/" className="inline-flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- local /public asset */}
          <img src="/logo-lockup.png" alt="Campeos" className="h-7 w-auto object-contain" />
        </Link>
        <Link href="/blog" className="text-sm font-semibold text-muted">
          Blog
        </Link>
      </div>

      <main className="max-w-[720px] mx-auto px-6 pt-6 pb-20 flex flex-col gap-10 text-[17px] leading-[1.7]">
        <div className="flex flex-col gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[.12em] text-clay font-bold">About Campeos</p>
          <h1 className="font-serif text-[36px] sm:text-[46px] leading-[1.05] font-medium tracking-tight">
            Built by someone who runs launches for a living
          </h1>
        </div>

        <section className="flex flex-col gap-4">
          <p>
            {"Hi, I'm Ajay Sharma. I built Campeos."}
          </p>
          <p>
            {
              "I run a done-for-you launch business. I plan and write launches for coaches, creators and online businesses: the emails, the texts, the ads, the posts and the funnels behind them."
            }
          </p>
          <p>
            {
              "Every campaign type in Campeos comes from launches I've run for real clients. Black Friday, webinar launches, cart closes, flash sales, win-backs. If it's in the app, I've written it by hand first."
            }
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-serif text-[28px] leading-[1.15] font-medium">Why I built it</h2>
          <p>
            {
              "Every launch I ran started the same way: a blank page the night before. The best subject lines from last time were lost in old docs. ChatGPT helped, but it forgot everything between chats, so I explained the offer again every single time."
            }
          </p>
          <p>
            {
              "So I built the tool I wanted. Campeos keeps your offer, your buyers' own words and the lines that already sold. Then it writes the whole launch on one day-by-day timeline, and every launch makes the next one easier."
            }
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-serif text-[28px] leading-[1.15] font-medium">What a client says</h2>
          <blockquote className="rounded-2xl border border-line bg-white p-6 flex flex-col gap-3">
            <p className="text-[18px]">
              {
                "“Everything you said that you were going to deliver on, you over-delivered on. I have multiple streams of income, just like you promised me I would.”"
              }
            </p>
            <footer className="text-[15px] text-muted">
              {"Olivia Alexa, founder of Attraction Secrets, 434K on YouTube. Client for 2 years."}
            </footer>
          </blockquote>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-serif text-[28px] leading-[1.15] font-medium">What we believe</h2>
          <ul className="flex flex-col gap-3">
            <li>
              <strong>{"Plain words sell."}</strong>
              {" Short lines that sound like a person beat clever copy."}
            </li>
            <li>
              <strong>{"Your buyers already wrote your best ads."}</strong>
              {" The words they use on sales calls are the words that sell."}
            </li>
            <li>
              <strong>{"Never start from zero."}</strong>
              {" Keep what worked, and build the next launch on top of it."}
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-serif text-[28px] leading-[1.15] font-medium">Talk to me</h2>
          <p>
            {"Questions, ideas or a launch you're stuck on? Email "}
            <a href="mailto:ajay@campeos.com" className="text-clay font-bold underline">
              ajay@campeos.com
            </a>
            {". I answer myself."}
          </p>
          <p className="text-[15px] text-muted">
            {"Campeos is made by Campeos Solutions LTD, a company registered in the United Kingdom. More from me at "}
            <a href="https://ajaysharma.co" className="underline">
              ajaysharma.co
            </a>
            {" and on "}
            <a href="https://www.youtube.com/@TryCampeos" className="underline">
              YouTube
            </a>
            {"."}
          </p>
        </section>

        <div className="flex flex-wrap gap-3">
          <a href="/auth?signup" className="inline-flex items-center rounded-full bg-slate px-5 py-3 text-[15px] font-bold text-white">
            Start a 7-day trial for $0
          </a>
          <Link href="/demo" className="inline-flex items-center rounded-full border border-line px-5 py-3 text-[15px] font-bold">
            Watch the demo
          </Link>
        </div>
      </main>
    </div>
  );
}
