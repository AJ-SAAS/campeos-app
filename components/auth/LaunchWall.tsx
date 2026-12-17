"use client";

// The right side of the sign-up page: a slowly moving wall of finished
// launch pieces (emails, ads, texts, posts, each with its platform icon),
// Eos talking on top and a "12 of 19 written" counter at the bottom. It
// keeps the sales page's promise ("Eos reads your site and builds your
// launch") going while they sign up. Modeled on PushyCMO's sign-up wall.
//
// The copy on the cards is general launch copy, so it fits any offer. Only
// the website label changes. Purely decorative: hidden from screen readers
// except Eos's line. Styles: .cob-wall* in components/onboarding/onboarding.css.
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";

type Kind = "email" | "sms" | "instagram" | "facebook" | "fbad" | "tiktok" | "linkedin" | "youtube" | "threads";

const ICON: Record<Kind, string | null> = {
  email: "/brand/email.png",
  sms: null,
  instagram: "/brand/instagram.png",
  facebook: "/brand/facebook.png",
  fbad: "/brand/facebook.png",
  tiktok: "/brand/tiktok.png",
  linkedin: "/brand/linkedin.png",
  youtube: "/brand/youtube.png",
  threads: "/brand/threads.png",
};
const LABEL: Record<Kind, string> = {
  email: "Email",
  sms: "Text message",
  instagram: "Instagram",
  facebook: "Facebook post",
  fbad: "Facebook ad",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  threads: "Threads",
};

type Card = { k: Kind; text: string; tag: string };

const COLS: Card[][] = [
  [
    { k: "email", text: "Subject: Doors open Monday", tag: "Day 1 · written" },
    { k: "instagram", text: "Before vs. after. Same 20 minutes a day.", tag: "Day 2 · ready to post" },
    { k: "fbad", text: "Still thinking about it? Here's what changed for Sarah.", tag: "Day 3 · ready" },
    { k: "sms", text: "Last call. Cart closes tonight at 9pm.", tag: "Day 7 · written" },
    { k: "tiktok", text: "3 mistakes I made before I found this", tag: "Day 4 · video idea" },
  ],
  [
    { k: "email", text: "Subject: You asked, so here it is", tag: "Day 2 · written" },
    { k: "linkedin", text: "What 30 days of this did for my clients", tag: "Day 3 · ready" },
    { k: "facebook", text: "Doors close Friday. Here's who it's for.", tag: "Day 5 · ready" },
    { k: "sms", text: "Quick one: your spot is still open.", tag: "Day 6 · written" },
    { k: "youtube", text: "Watch me use it, start to finish", tag: "Day 2 · video idea" },
  ],
  [
    { k: "email", text: "Subject: The 3 questions everyone asks", tag: "Day 4 · written" },
    { k: "instagram", text: "Story poll: what's stopping you?", tag: "Day 4 · ready" },
    { k: "threads", text: "Small wins add up. Here's day one.", tag: "Day 1 · ready" },
    { k: "email", text: "Subject: Last chance (really)", tag: "Day 7 · written" },
    { k: "fbad", text: "Made for busy people. Start in 10 minutes.", tag: "Day 6 · ready" },
  ],
];

const TOTAL = 19;
const SEGS = 10;

function SmsIcon() {
  return (
    <span className="cob-wall-sms" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v11H9l-5 4zM8 10h8M8 13h5" /></svg>
    </span>
  );
}

function WallCard({ c, site }: { c: Card; site: string }) {
  const icon = ICON[c.k];
  return (
    <div className="cob-wall-card">
      <div className="cob-wall-top">
        {icon ? <img src={icon} alt="" width={20} height={20} /> : <SmsIcon />}
        <span>{LABEL[c.k]}</span>
        {site && <span className="cob-wall-site">{site}</span>}
      </div>
      <div className="cob-wall-text">{c.text}</div>
      <span className="cob-wall-tag">{c.tag}</span>
    </div>
  );
}

export function LaunchWall({ site, mode }: { site: string; mode: "signup" | "signin" }) {
  const [done, setDone] = useState(12);
  const [line, setLine] = useState(0);
  useEffect(() => {
    const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    if (mq && mq.matches) {
      setDone(TOTAL);
      return;
    }
    // Counts up to "all written", holds, then starts again.
    const t = setInterval(() => setDone((d) => (d >= TOTAL + 3 ? 9 : d + 1)), 1300);
    const l = setInterval(() => setLine((n) => n + 1), 4200);
    return () => {
      clearInterval(t);
      clearInterval(l);
    };
  }, []);
  const shown = Math.min(done, TOTAL);
  const lit = Math.round((shown / TOTAL) * SEGS);

  // Eos sounds in charge: it's already on the job, and all they do is
  // hit send. Three short lines that take turns, like a teammate checking in.
  const lines =
    mode === "signin"
      ? ["Welcome back. Your launch is right where you left it.", "I kept everything ready. Pick up where you stopped."]
      : site
        ? [
            `Got it. I'm on ${site} now.`,
            "Your buyers already told me what works. I'm writing from that.",
            "Emails, ads, texts, posts. Handled. You just hit send.",
          ]
        : [
            "Leave the marketing to me.",
            "Every email, ad, text and post. Handled.",
            "You run the business. I'll run the launch. You just hit send.",
          ];
  const say = lines[line % lines.length];

  return (
    <div className="cob-wall">
      <div className="cob-wall-stage" aria-hidden="true">
        {COLS.map((col, i) => (
          <div key={i} className={`cob-wall-col c${i}`}>
            <div className="cob-wall-track">
              {[...col, ...col].map((c, j) => (
                <WallCard key={j} c={c} site={site} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="cob-wall-fade" aria-hidden="true" />

      <div className="cob-wall-say">
        <img src="/eos/eos.webp" alt="" width={72} height={72} className="cob-bob" />
        <p key={say} className="cob-wall-line">{say}</p>
      </div>

      <div className="cob-wall-count" aria-hidden="true">
        <div className="cob-wall-segs">
          {Array.from({ length: SEGS }).map((_, i) => (
            <span key={i} className={i < lit ? "on" : ""} />
          ))}
        </div>
        <span>{shown >= TOTAL ? "All 19 written \u2713" : `${shown} of ${TOTAL} written`}</span>
      </div>
    </div>
  );
}
