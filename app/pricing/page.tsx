import type { Metadata } from "next";
import Link from "next/link";
import { PricingCompare, PricingFaq, PricingPlans } from "@/components/landing/Pricing";
import { PRICES, PRICING_FAQS } from "@/components/landing/pricingData";

// The pricing page, built to rank for "Campeos pricing" (like
// postiz.com/pricing): the price in the title, the cards, a compare table,
// and pricing questions marked up as FAQ for search. Same plans and
// numbers as the sales page (components/landing/pricingData.js).

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://campeos.com";

const TITLE = `Campeos Pricing: AI launch campaigns from $${PRICES.starter.monthly}/month`;
const DESCRIPTION = `Campeos pricing: Starter $${PRICES.starter.monthly}/month, Pro $${PRICES.pro.monthly}/month. Every plan writes your email, SMS, ads and posts for all 8 channels. 7-day free trial, cancel anytime.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/pricing`, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const offer = (name: string, price: number) => ({
  "@type": "Offer",
  name,
  price: String(price),
  priceCurrency: "USD",
  url: `${SITE_URL}/pricing`,
  priceSpecification: { "@type": "UnitPriceSpecification", price: String(price), priceCurrency: "USD", unitText: "MONTH" },
});

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Campeos",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    offers: [offer("Starter", PRICES.starter.monthly), offer("Pro", PRICES.pro.monthly)],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export default function PricingPage() {
  return (
    <div className="cps-root">
      <div className="cps-prpage">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        <header className="cps-prnav">
          <Link href="/" aria-label="Campeos home">
            {/* eslint-disable-next-line @next/next/no-img-element -- local /public asset */}
            <img src="/campeos-logo-full.png" alt="Campeos" width={150} height={30} style={{ height: 30, width: "auto", filter: "brightness(0) invert(1)" }} />
          </Link>
          <nav aria-label="Main">
            <Link href="/#how" className="cps-prnav-hide">How it works</Link>
            <Link href="/#examples" className="cps-prnav-hide">Examples</Link>
            <Link href="/blog" className="cps-prnav-hide">Blog</Link>
            <Link href="/auth">Sign in</Link>
            <Link href="/auth?signup" className="cps-prnav-cta">Start free trial</Link>
          </nav>
        </header>

        <main>
          <section className="cps-prhero">
            <PricingPlans theme="dark" h1 />
          </section>
          <PricingCompare />
          <PricingFaq />

          <section className="cps-prend">
            <h2>Ready when you are.</h2>
            <p>Start your 7-day free trial. $0 today. Cancel anytime.</p>
            <Link href="/auth?signup" className="cps-prend-btn">Start a 7-day trial for $0</Link>
          </section>
        </main>

        <footer className="cps-prfoot">
          <span>© 2026 Campeos Solutions LTD, United Kingdom</span>
          <nav aria-label="Footer">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </footer>
      </div>
    </div>
  );
}
