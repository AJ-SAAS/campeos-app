// "All 8 channels included" on each pricing card: the channels Campeos
// writes for (lib/onboarding/answers.ts PLATFORMS), as small app icons.
// `dark` is for the Pro card.
/* eslint-disable @next/next/no-img-element */

import React from 'react';

const TILE = 30;

const EMAIL = (
  <svg width={TILE} height={TILE} viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#4F46E5" /><rect x="6" y="9" width="18" height="12.5" rx="2.6" fill="#FFFFFF" /><path d="M7 10.6l8 5.8 8-5.8" fill="none" stroke="#4F46E5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const SMS = (
  <svg width={TILE} height={TILE} viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#16C33C" /><path d="M15 7.5c-5 0-9 3.2-9 7.1 0 2.2 1.3 4.2 3.3 5.5-.2 1.3-.9 2.5-1.8 3.3 1.9-.1 3.6-.8 4.9-1.8.8.2 1.7.3 2.6.3 5 0 9-3.2 9-7.2s-4-7.2-9-7.2z" fill="#FFFFFF" /></svg>
);

const CHANNELS = [
  { label: 'Email', svg: EMAIL },
  { label: 'SMS', svg: SMS },
  { label: 'Facebook', img: '/brand/facebook.png' },
  { label: 'Instagram', img: '/brand/instagram.png' },
  { label: 'TikTok', img: '/brand/tiktok.png' },
  { label: 'LinkedIn', img: '/brand/linkedin.png' },
  { label: 'Threads', img: '/brand/threads.png' },
  { label: 'YouTube', img: '/brand/youtube.png' },
];

export default function PlanChannels({ dark = false }) {
  return (
    <div className={`cps-planch ${dark ? 'is-dark' : ''}`}>
      <div className="cps-planch-top">
        <span className="cps-planch-title">All 8 channels included</span>
        <span className="cps-planch-chip">$0 per extra channel</span>
      </div>
      <ul className="cps-planch-row" aria-label="Channels Campeos writes for">
        {CHANNELS.map((c) => (
          <li key={c.label} title={c.label}>
            <span className="cps-planch-ico">
              {c.svg || <img src={c.img} alt="" width={22} height={22} />}
            </span>
            <span className="cps-planch-lab">{c.label}</span>
          </li>
        ))}
      </ul>
      <div className="cps-planch-note">Plus ads for Facebook and Instagram.</div>
    </div>
  );
}
