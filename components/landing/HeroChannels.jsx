// Platform icons floating on both sides of the hero, joined to the
// website box by dotted lines with little dots flowing in. Says "every
// channel" without a word (like PushyCMO's and Postiz's heroes).
// Decoration only: hidden from screen readers and on narrower screens.
/* eslint-disable @next/next/no-img-element */

import React from 'react';

// Our own app-style tiles for the two channels without a brand logo file.
const EMAIL = (
  <svg width="44" height="44" viewBox="0 0 44 44"><defs><linearGradient id="hchE" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5B8CFF" /><stop offset="1" stopColor="#3B1FD1" /></linearGradient></defs><rect width="44" height="44" rx="12" fill="url(#hchE)" /><rect x="9" y="13" width="26" height="18" rx="4" fill="#FFFFFF" /><path d="M10.5 15.5l11.5 8.5 11.5-8.5" fill="none" stroke="#3B1FD1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const SMS = (
  <svg width="44" height="44" viewBox="0 0 44 44"><defs><linearGradient id="hchS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5CF777" /><stop offset="1" stopColor="#0BBE2A" /></linearGradient></defs><rect width="44" height="44" rx="12" fill="url(#hchS)" /><path d="M22 11c-7.2 0-13 4.6-13 10.2 0 3.2 1.9 6 4.8 7.9-.3 1.9-1.3 3.6-2.6 4.8 2.7-.1 5.2-1.1 7-2.6 1.2.3 2.5.4 3.8.4 7.2 0 13-4.6 13-10.3S29.2 11 22 11z" fill="#FFFFFF" /></svg>
);

// s: a little bigger or smaller than the rest, so the row doesn't look stamped out.
// x, y: the icon's centre, in % of the hero. The lines use the same numbers
// on a 1000 x 1000 drawing that is stretched to the hero's size.
const LEFT = [
  { x: 13, y: 22, svg: EMAIL, label: 'Email', s: 1.12 },
  { x: 5, y: 44, img: '/brand/instagram.png', label: 'Instagram', s: 0.92 },
  { x: 9, y: 68, img: '/brand/facebook.png', label: 'Facebook', s: 1.05 },
  { x: 15, y: 92, svg: SMS, label: 'Text messages', s: 0.9 },
];
const RIGHT = [
  { x: 87, y: 22, img: '/brand/youtube.png', label: 'YouTube', s: 1.1 },
  { x: 95, y: 44, img: '/brand/tiktok.png', label: 'TikTok', s: 0.92 },
  { x: 91, y: 68, img: '/brand/linkedin.png', label: 'LinkedIn', s: 1.0 },
  { x: 85, y: 92, img: '/brand/threads.png', label: 'Threads', s: 1.04 },
];
// Where the lines end: just outside the website box.
const IN_L = { x: 228, y: 772 };
const IN_R = { x: 772, y: 772 };

function wire(icon, to, right) {
  const x = icon.x * 10 + (right ? -36 : 36);
  const y = icon.y * 10;
  const mx = (x + to.x) / 2;
  return `M${x} ${y} C ${mx} ${y}, ${mx} ${to.y}, ${to.x} ${to.y}`;
}

export default function HeroChannels() {
  const all = [...LEFT.map((i) => ({ ...i, right: false })), ...RIGHT.map((i) => ({ ...i, right: true }))];
  return (
    <div className="cps-hch" aria-hidden="true">
      <svg className="cps-hch-lines" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        {all.map((i, k) => {
          const d = wire(i, i.right ? IN_R : IN_L, i.right);
          return (
            <g key={k}>
              <path d={d} className="cps-hch-wire" />
              <path d={d} className="cps-hch-dot" style={{ animationDelay: `${k * -0.45}s` }} />
              <path d={d} className="cps-hch-dot b" style={{ animationDelay: `${k * -0.45 - 1.3}s` }} />
            </g>
          );
        })}
      </svg>
      {all.map((i, k) => (
        <span key={i.label} className="cps-hch-pos" style={{ left: `${i.x}%`, top: `${i.y}%`, animationDelay: `${0.15 + k * 0.07}s` }}>
          <span className="cps-hch-ico" style={{ "--s": i.s, animationDelay: `${k * -0.7}s, ${k * 0.55}s` }}>
            {i.svg ? i.svg : <img src={i.img} alt="" width="40" height="40" />}
          </span>
        </span>
      ))}
    </div>
  );
}
