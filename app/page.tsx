"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/firebase/AuthProvider";
import LandingPage from "@/components/landing/LandingPage";

// The homepage FAQ opens one answer at a time, so the answers aren't in the
// page's HTML until clicked. This FAQPage schema gives search engines and
// AI assistants the full questions and answers. Keep it in step with the
// FAQ in components/landing/LandingPage.jsx.
const HOME_FAQ = [
  {
    q: "Why not just use ChatGPT?",
    a: "You can. ChatGPT is great for one-off writing, and it can remember some things about you. But it won't plan your launch day by day, lay out every email, text, post and ad on a timeline, or keep a file of the lines that sold last time. Campeos does all of that, so every launch starts from your winners.",
  },
  {
    q: "Does Campeos send my emails or post my ads?",
    a: "No. Campeos builds the whole campaign for you. Then you copy each piece and paste it into the tools you already use. So it works with any email tool and any ad account.",
  },
  {
    q: "What campaign types can I build?",
    a: "All 27 are live now, including Black Friday, Cart Close, Product Launch, Book a Call, Win-Back and Audience Revival. Every plan gets every new type.",
  },
  {
    q: "Will it sound like me?",
    a: "You tell Campeos about your offer and the headlines that already worked. It writes from those. You can edit every word before you use it.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Every plan starts with 7 days free. You add a card to start, and you pay nothing today. Cancel before day 7 and you won't be charged. After that, plans start at $39 a month, and you can still cancel anytime.",
  },
  {
    q: "Can I get a refund?",
    a: "You can cancel anytime from your billing page. Your plan keeps working until the end of the month you paid for. We don't refund part of a month. If we ever close your account and you didn't break our terms, we'll refund the part you didn't use.",
  },
  {
    q: "Who is behind Campeos?",
    a: "Ajay Sharma built it. His UK company, Campeos Solutions LTD, runs it. Questions? Email ajay@ajaysharma.co.",
  },
];

const HOME_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// The marketing/sales page at campeos.com — the first-touch page for
// everyone who isn't signed in yet. The actual page is the hand-built,
// 1:1 drop-in LandingPage component (components/landing/) converted
// directly from the approved "Campeos sales page" Design mockup —
// copied in as-is, not rebuilt here. This file only keeps the
// sign-in gate: a signed-in user who lands on "/" (bookmark, back
// button, etc.) is bounced to /dashboard instead of seeing the pitch
// again.
export default function MarketingPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (authLoading || !user) return;
    router.replace("/dashboard");
  }, [authLoading, user, router]);

  // The page itself renders straight away, also while Firebase is still
  // checking who's signed in. That check only runs in the browser, so the
  // server's HTML used to be an empty div: search engines (Bing flagged a
  // missing <h1>) saw no content at all. Only a user we KNOW is signed in
  // gets the empty shell, for the instant before the redirect.
  if (!authLoading && user) {
    return <div className="min-h-screen bg-paper" />;
  }

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- static JSON-LD built from our own data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_SCHEMA).replace(/</g, "\\u003c") }}
      />
      <LandingPage />
    </>
  );
}
