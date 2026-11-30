'use client';

// Pictures of the app on the sales page, drawn to match the real screens:
// the dashboard (Today list, sales-date cards, agent beside it), the
// builder's sequence view (days, platform logos, status pills, on/off
// toggles, "3 messages" groups, the LIVE bar), the offer form and the
// agent. Plain DOM and the small logos in /public/brand, nothing heavy.
//
// The feature-card demos are driven by LandingPage's 700ms `tick`, which
// only runs while the features section is on screen. Reduced motion pins
// the tick at 17, so every demo below must look finished at tick 17.

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from 'react';
import { salesCalendar, upcomingSalesDates } from '@/lib/salesCalendar';

const INK = '#17131F';
const MUTED = '#5B5566';
const LINE = '#ECEAF0';
const GRAD = 'linear-gradient(90deg,#3B1FD1,#9B1FD6 55%,#E0109F)';
const GRAD_ICON = 'linear-gradient(135deg,#3B1FD1,#9B1FD6 55%,#FF00B8)';
const MONO = "'JetBrains Mono', monospace";

const STATUS = {
  Ready: { bg: '#DCFCE7', fg: '#166534' },
  'Needs input': { bg: '#FFEDD5', fg: '#9A3412' },
  'Not written': { bg: '#F2F1F5', fg: MUTED },
  'Writing...': { bg: '#F3EEFF', fg: '#5B21B6' },
  'Left out': { bg: '#F2F1F5', fg: '#8A8494' },
  Sent: { bg: '#F2F1F5', fg: MUTED },
};

export function Pill({ status }) {
  const s = STATUS[status] || STATUS['Not written'];
  return (
    <span style={{ flexShrink: 0, fontSize: '11px', fontWeight: 700, padding: '1px 7px', borderRadius: '999px', background: s.bg, color: s.fg, whiteSpace: 'nowrap' }}>
      {status}
    </span>
  );
}

export function Logo({ p, size = 16 }) {
  if (p === 'sms') {
    return (
      <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size, borderRadius: '5px', background: '#34C759' }}>
        <svg width={Math.round(size * 0.6)} height={Math.round(size * 0.6)} viewBox="0 0 24 24" fill="#FFFFFF"><path d="M12 4C7 4 3 7.4 3 11.5c0 2.2 1.1 4.1 2.9 5.5L5 20.5l4-2c.9.3 1.9.4 3 .4 5 0 9-3.4 9-7.5S17 4 12 4z" /></svg>
      </span>
    );
  }
  return <img src={`/brand/${p}.png`} alt="" width={size} height={size} loading="lazy" style={{ width: size, height: size, objectFit: 'contain', display: 'block' }} />;
}

/** Overlapping logos, like the app's LogoStack. */
export function Logos({ list, size = 16 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', paddingLeft: '8px', flexShrink: 0 }}>
      {list.map((p) => (
        <span key={p} style={{ marginLeft: '-8px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size + 14, height: size + 14, borderRadius: '10px', background: '#FFFFFF', border: '1.5px solid #FFFFFF', boxShadow: `0 0 0 1px ${LINE}` }}>
          <Logo p={p} size={size} />
        </span>
      ))}
    </span>
  );
}

function Toggle({ on }) {
  return (
    <span aria-hidden="true" style={{ flexShrink: 0, position: 'relative', width: '30px', height: '18px', borderRadius: '999px', background: on ? INK : '#DAD7E0', transition: 'background .25s' }}>
      <span style={{ position: 'absolute', top: '2px', left: on ? '14px' : '2px', width: '14px', height: '14px', borderRadius: '50%', background: '#FFFFFF', transition: 'left .25s' }} />
    </span>
  );
}

function Spark({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
      <path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" />
    </svg>
  );
}

function Window({ children, style }) {
  return (
    <div style={{ width: '100%', background: '#FFFFFF', border: '1px solid #E8E6EE', borderRadius: '20px', boxShadow: '0 24px 48px -34px rgba(23,19,31,.4)', overflow: 'hidden', textAlign: 'left', ...style }}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sales dates (replaces the old single countdown box)                 */
/* ------------------------------------------------------------------ */

/** now is undefined until the page mounts: keep the space, show nothing. */
export function SalesDates({ now }) {
  if (!now) return <div style={{ height: '112px', margin: '56px auto 0' }} />;
  const upcoming = upcomingSalesDates(now);
  const list = upcoming.length ? upcoming : salesCalendar(now).slice(0, 1);
  if (!list.length) return null;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${list.length > 1 ? 300 : 340}px, 1fr))`, gap: '14px', maxWidth: list.length > 1 ? '800px' : '440px', margin: '56px auto 0', textAlign: 'left' }}>
      {list.map((d) => {
        const hot = d.days <= 14;
        return (
          <a key={d.id} href="/auth?signup" className="cps-sd" style={{ display: 'flex', alignItems: 'center', gap: '18px', padding: '18px 20px', borderRadius: '20px', background: hot ? 'linear-gradient(135deg,#FFF8EF,#FFFFFF 60%)' : '#FFFFFF', border: `1.5px solid ${hot ? '#FDBA74' : '#E8E4F0'}`, boxShadow: hot ? '0 18px 36px -24px rgba(234,88,12,.45)' : 'none', textDecoration: 'none', color: INK }}>
            <span style={{ width: '84px', height: '84px', flexShrink: 0, borderRadius: '18px', background: hot ? 'linear-gradient(160deg,#FB923C,#EA580C)' : '#F8F8F8', border: hot ? '0' : `1px solid ${LINE}`, color: hot ? '#FFFFFF' : '#6D28D9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: hot ? '0 12px 22px -12px rgba(234,88,12,.7)' : 'none' }}>
              <span style={{ fontFamily: 'Newsreader, serif', fontWeight: 500, fontSize: '40px', lineHeight: 1, letterSpacing: '-.02em' }}>{d.days}</span>
              <span style={{ fontFamily: MONO, fontSize: '10px', fontWeight: 700, letterSpacing: '.1em', marginTop: '4px', opacity: 0.9 }}>{d.days === 1 ? 'DAY LEFT' : 'DAYS LEFT'}</span>
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontSize: '19px', fontWeight: 700, letterSpacing: '-.01em' }}>{d.name}</span>
              <span style={{ display: 'block', fontSize: '14px', color: hot ? '#C2410C' : MUTED, fontWeight: hot ? 600 : 400, marginTop: '3px' }}>
                {d.date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                {hot ? ' · time is running out' : ''}
              </span>
            </span>
            <span style={{ flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: '6px', height: '38px', padding: '0 14px', borderRadius: '11px', background: INK, color: '#FFFFFF', fontSize: '14px', fontWeight: 600 }}>
              Plan it
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </a>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero: the home dashboard                                            */
/* ------------------------------------------------------------------ */

const HERO_TODAY = [
  { time: '9:00 AM', logos: ['email'], title: "Black Friday starts Friday", sub: 'Email · Black Friday campaign', status: 'Sent' },
  { time: '12:00 PM', logos: ['sms'], title: 'Sale starts tomorrow', sub: 'Text message · Black Friday campaign', status: 'Ready' },
  { time: '5:00 PM', logos: ['instagram', 'facebook', 'tiktok'], title: 'Sale is live', sub: 'Social post · Black Friday campaign', swap: true },
  { time: '7:00 PM', logos: ['facebook'], title: 'Last chance ad', sub: 'Facebook ad · Black Friday campaign', status: 'Needs input' },
];

const NAV_ICON = {
  Home: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  Campaigns: <><circle cx="6" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="12" r="2" /><path d="M8 6h3a3 3 0 0 1 3 3v0a3 3 0 0 0 2 2.8M8 18h3a3 3 0 0 0 3-3v0a3 3 0 0 1 2-2.8" /></>,
  Offers: <><path d="M3 12V4h8l9 9-8 8z" /><circle cx="7.5" cy="8.5" r="1.3" /></>,
  'Winning copy': <><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M12 13v4M9 20h6" /></>,
  'Buyer insights': <><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" /></>,
};

function NavItem({ label, on }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '10px', background: on ? '#F4F3F6' : 'transparent', fontSize: '14px', fontWeight: 500, color: on ? INK : '#6B6577' }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{NAV_ICON[label]}</svg>
      {label}
    </div>
  );
}

function Row({ time, logos, title, sub, children, faded }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 18px', borderTop: '1px solid #F5F4F7', opacity: faded ? 0.55 : 1 }}>
      <span className="cps-hx-time" style={{ width: '58px', flexShrink: 0, fontFamily: MONO, fontSize: '11px', color: MUTED }}>{time}</span>
      <span className="cps-hx-logos" style={{ width: '74px', flexShrink: 0, display: 'flex' }}><Logos list={logos} size={15} /></span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: '14px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</span>
        <span style={{ display: 'block', fontSize: '12px', color: MUTED, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{sub}</span>
      </span>
      {children}
    </div>
  );
}

export function HeroApp({ now }) {
  const dates = now ? salesCalendar(now).slice(0, 2) : [];
  const day = now ? now.toLocaleDateString(undefined, { weekday: 'long' }).toUpperCase() : '';
  const dayShort = now ? `${now.toLocaleDateString(undefined, { weekday: 'short' })} ${now.getDate()}` : '';
  const hello = !now ? 'Good morning' : now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';
  return (
    <div className="cps-tilt" style={{ position: 'relative', maxWidth: '1080px', margin: '56px auto 0', animationDelay: '.35s' }}>
      <Window style={{ borderRadius: '22px', boxShadow: '0 60px 120px -60px rgba(59,31,209,.45), 0 24px 48px -34px rgba(23,19,31,.35)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '11px 16px', borderBottom: `1px solid ${LINE}`, background: '#FCFCFD' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E9E6EE' }} />
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E9E6EE' }} />
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E9E6EE' }} />
          <span style={{ flex: 1, textAlign: 'center', fontSize: '12px', color: '#8A8494' }}>campeos.com</span>
        </div>
        <div style={{ display: 'flex', minHeight: '440px' }}>
          {/* sidebar */}
          <div className="cps-hx-side" style={{ width: '190px', flexShrink: 0, borderRight: `1px solid ${LINE}`, padding: '18px 12px', flexDirection: 'column', gap: '2px' }}>
            <img src="/campeos-logo-full.png" alt="" style={{ height: '18px', width: 'auto', margin: '0 8px 18px', alignSelf: 'flex-start' }} />
            <NavItem label="Home" on />
            <NavItem label="Campaigns" />
            <NavItem label="Offers" />
            <NavItem label="Winning copy" />
            <NavItem label="Buyer insights" />
          </div>

          {/* main */}
          <div style={{ flex: 1, minWidth: 0, padding: '22px 22px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <div style={{ fontFamily: MONO, fontSize: '10px', letterSpacing: '.08em', color: MUTED, minHeight: '13px' }}>{day}</div>
              <div style={{ fontFamily: 'Newsreader, serif', fontWeight: 500, fontSize: '28px', letterSpacing: '-.02em', lineHeight: 1.1, marginTop: '2px' }}>{hello}, Sarah</div>
              <div style={{ fontSize: '13px', color: MUTED, marginTop: '4px' }}>3 posts go out today. 1 needs something from you.</div>
            </div>
            <div className="cps-hx-dates" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {(dates.length ? dates : [null, null]).map((sd, i) => [sd ? sd.name : '', sd ? String(sd.days) : '', i === 0 ? 'Continue' : 'Plan it', i !== 0, i]).map(([n, d, cta, dark, k]) => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '14px', background: '#F8F8F8', border: '1px solid #F0F0F0' }}>
                  <span style={{ width: '36px', height: '36px', flexShrink: 0, borderRadius: '10px', background: '#FFFFFF', border: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Newsreader, serif', fontSize: '16px' }}>{d}</span>
                  <span style={{ flex: 1, minWidth: 0, fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{n}</span>
                  <span style={{ flexShrink: 0, fontSize: '12px', fontWeight: 600, padding: '5px 10px', borderRadius: '8px', background: dark ? INK : '#FFFFFF', color: dark ? '#FFFFFF' : INK, border: dark ? 'none' : '1px solid #E3E1E8' }}>{cta}</span>
                </div>
              ))}
            </div>
            <div style={{ border: `1px solid ${LINE}`, borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 18px' }}>
                <span style={{ fontSize: '15px', fontWeight: 600 }}>Today</span>
                <span style={{ fontFamily: MONO, fontSize: '11px', color: MUTED }}>{dayShort}</span>
              </div>
              {HERO_TODAY.map((r) => (
                <Row key={r.title} {...r} faded={r.status === 'Sent'}>
                  {r.swap ? (
                    <span style={{ position: 'relative', display: 'inline-flex', justifyContent: 'flex-end', minWidth: '78px' }}>
                      <span className="cps-swapA" style={{ position: 'absolute', right: 0 }}><Pill status="Writing..." /></span>
                      <span className="cps-swapB"><Pill status="Ready" /></span>
                    </span>
                  ) : (
                    <Pill status={r.status} />
                  )}
                </Row>
              ))}
            </div>
          </div>

          {/* agent */}
          <div className="cps-hx-agent" style={{ width: '280px', flexShrink: 0, borderLeft: `1px solid ${LINE}`, flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '14px 16px', borderBottom: '1px solid #F0F0F0' }}>
              <span style={{ width: '26px', height: '26px', borderRadius: '8px', background: GRAD_ICON, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Spark size={12} /></span>
              <span style={{ flex: 1, fontSize: '14px', fontWeight: 600 }}>Agent</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 600, color: '#15803D' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E' }} />Online</span>
            </div>
            <div style={{ flex: 1, background: '#FAFAFA', padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ alignSelf: 'flex-end', maxWidth: '88%', padding: '9px 12px', borderRadius: '12px', background: INK, color: '#FFFFFF', fontSize: '13px', lineHeight: 1.45 }}>Fill in the last seats ad for me.</div>
              <div style={{ alignSelf: 'flex-start', maxWidth: '92%', padding: '9px 12px', borderRadius: '12px', background: '#FFFFFF', border: `1px solid ${LINE}`, fontSize: '13px', lineHeight: 1.45 }}>Done. I used your price and the Thursday 7 PM start. One thing left: add your seat count.</div>
            </div>
            <div style={{ padding: '10px 12px', borderTop: '1px solid #F0F0F0' }}>
              <div style={{ padding: '9px 12px', borderRadius: '10px', border: '1px solid #E3E1E8', fontSize: '12px', color: '#A39DAD' }}>Ask the agent...</div>
            </div>
          </div>
        </div>
      </Window>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Campaign timeline: the builder's sequence view                      */
/* ------------------------------------------------------------------ */

// Writing order: 0 Mon email, 1-3 Tue group, 4 Wed ad, 5 Fri email, 6 Sat email.
const GROUP = [
  { logos: ['instagram', 'facebook'], title: 'Class is tomorrow', meta: '10:00 AM · Social post', needs: false },
  { logos: ['sms'], title: 'Save your seat', meta: '12:00 PM · Text', needs: true },
  { logos: ['email'], title: '24 hours to go', meta: '6:00 PM · Email', needs: false },
];

function DayRail({ label, live }) {
  return (
    <span className="cps-tl-rail" style={{ width: '52px', flexShrink: 0, paddingTop: '14px', fontFamily: MONO, fontSize: '11px', fontWeight: 700, color: live ? '#9B1FD6' : INK, lineHeight: 1.3, whiteSpace: 'pre-line' }}>
      {label}
    </span>
  );
}

function StepCard({ logos, title, meta, status, on = true }) {
  return (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 14px', borderRadius: '14px', background: '#FFFFFF', border: `1px solid ${LINE}`, opacity: on ? 1 : 0.55, transition: 'opacity .25s' }}>
      <span className="cps-hx-logos" style={{ display: 'flex', flexShrink: 0 }}><Logos list={logos} size={15} /></span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textDecoration: on ? 'none' : 'line-through' }}>{title}</span>
          <span className="cps-hx-pill"><Pill status={on ? status : 'Left out'} /></span>
        </span>
        <span style={{ display: 'block', fontSize: '12px', color: MUTED, marginTop: '1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{meta}</span>
      </span>
      <Toggle on={on} />
    </div>
  );
}

export function TimelineMock({ tick }) {
  const T = (tick || 0) % 20;
  const ready = Math.max(0, Math.min(7, T - 3));
  const writing = T >= 3 && T < 10;
  const statusOf = (i, needs) => (ready > i ? (needs ? 'Needs input' : 'Ready') : writing && ready === i ? 'Writing...' : 'Not written');
  const open = T >= 11 && T < 16;
  const friOn = !(T >= 17);
  const total = friOn ? 7 : 6;
  const readyCount = Math.min(ready, total) - (ready >= 3 ? 1 : 0);
  const needsCount = ready >= 3 ? 1 : 0;

  return (
    <Window style={{ maxWidth: '600px' }}>
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid #F0F0F0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-.01em' }}>Masterclass Live</span>
          <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', background: ready >= 7 ? '#DCFCE7' : '#F2F1F5', color: ready >= 7 ? '#166534' : MUTED }}>{ready >= 7 ? 'Live' : 'Draft'}</span>
        </div>
        <div style={{ fontSize: '13px', color: MUTED, marginTop: '3px' }}>Webinar launch · Goes live Thu 7:00 PM · $997</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '12px', flexWrap: 'wrap' }}>
          <span style={{ flex: '1 1 160px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ flex: 1, height: '5px', borderRadius: '999px', background: '#F0EEF4', overflow: 'hidden' }}>
              <span style={{ display: 'block', height: '100%', width: `${(Math.max(0, readyCount) / total) * 100}%`, background: INK, borderRadius: '999px', transition: 'width .5s' }} />
            </span>
            <span style={{ fontFamily: MONO, fontSize: '11px', color: MUTED, whiteSpace: 'nowrap' }}>{Math.max(0, readyCount)} of {total} ready</span>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', height: '34px', padding: '0 14px', borderRadius: '10px', background: ready >= 7 ? INK : GRAD, color: '#FFFFFF', fontSize: '13px', fontWeight: 700, whiteSpace: 'nowrap' }}>
            {ready >= 7 ? 'Copy all' : writing ? 'Writing...' : 'Write 7 posts'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '6px', marginTop: '12px', flexWrap: 'wrap' }}>
          {[['email', 'Email'], ['sms', 'SMS'], ['facebook', 'Ads'], ['instagram', 'Social posts']].map(([p, n]) => (
            <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 10px 5px 6px', borderRadius: '999px', border: `1px solid ${LINE}`, background: '#FFFFFF', fontSize: '12px', fontWeight: 600 }}>
              <Logo p={p} size={14} />{n}
            </span>
          ))}
        </div>
      </div>

      <div className="cps-tl-list" style={{ padding: '6px 20px 18px', background: '#FCFCFD', display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '8px', alignContent: 'start', height: '486px', overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg,#000 82%,transparent)', maskImage: 'linear-gradient(180deg,#000 82%,transparent)' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <DayRail label={'MON\n3'} />
          <StepCard logos={['email']} title="You're invited" meta="9:00 AM · Email" status={statusOf(0)} />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <DayRail label={'TUE\n4'} />
          <div style={{ flex: 1, minWidth: 0, borderRadius: '14px', background: '#FFFFFF', border: `1px solid ${LINE}`, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 14px' }}>
              <span className="cps-hx-logos" style={{ display: 'flex', flexShrink: 0 }}><Logos list={['instagram', 'sms', 'email']} size={15} /></span>
              <span style={{ flex: 1, minWidth: 0, fontSize: '14px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                3 posts
                {ready >= 3 && <span className="cps-hx-pill" style={{ fontWeight: 600, color: '#9A3412', fontSize: '13px' }}> · 1 needs input</span>}
              </span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A39DAD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .25s' }}><path d="M6 9l6 6 6-6" /></svg>
            </div>
            {open && (
              <div className="cps-fu" style={{ borderTop: '1px solid #F0F0F0', background: '#FCFCFD' }}>
                {GROUP.map((g, i) => (
                  <div key={g.title} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', borderTop: i ? '1px solid #F2F1F5' : 'none' }}>
                    <Logos list={g.logos} size={13} />
                    <span style={{ flex: 1, minWidth: 0, fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{g.title}</span>
                    <span className="cps-hx-pill" style={{ fontSize: '11px', color: MUTED, fontFamily: MONO }}>{g.meta.split(' · ')[0]}</span>
                    <Pill status={statusOf(i + 1, g.needs)} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <DayRail label={'WED\n5'} />
          <StepCard logos={['facebook']} title="Last seats ad" meta="7:00 PM · Facebook ad" status={statusOf(4)} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '2px 0' }}>
          <span className="cps-tl-rail" style={{ width: '52px', flexShrink: 0 }} />
          <span style={{ fontFamily: MONO, fontSize: '11px', fontWeight: 700, color: '#FFFFFF', background: GRAD, padding: '3px 9px', borderRadius: '999px', whiteSpace: 'nowrap' }}>LIVE · THU 7 PM</span>
          <span style={{ flex: 1, height: '2px', borderRadius: '2px', background: GRAD }} />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <DayRail label={'FRI\n7'} />
          <StepCard logos={['email']} title="The replay is up" meta="9:00 AM · Email" status={statusOf(5)} on={friOn} />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <DayRail label={'SAT\n8'} />
          <StepCard logos={['email']} title="Doors close tonight" meta="8:00 PM · Email" status={statusOf(6)} />
        </div>
      </div>
    </Window>
  );
}

/* ------------------------------------------------------------------ */
/* Offers: the offer form                                              */
/* ------------------------------------------------------------------ */

function Field({ label, show, value, width }) {
  return (
    <>
      <div style={{ fontSize: '13px', fontWeight: 600, marginTop: '12px' }}>{label}</div>
      <div style={{ marginTop: '6px', minHeight: '40px', padding: '10px 12px', borderRadius: '10px', border: `1px solid ${show ? '#D8CCF5' : '#E3E1E8'}`, background: '#FFFFFF', fontSize: '14px', width: width || '100%', transition: 'border-color .3s' }}>
        {show && <span className="cps-type">{value}</span>}
      </div>
    </>
  );
}

export function OfferMock({ v }) {
  return (
    <Window style={{ maxWidth: '420px', padding: '20px' }}>
      <div style={{ fontSize: '17px', fontWeight: 700 }}>New offer</div>
      <Field label="Offer name" show={v.oN} value="10 Clients in 30 Days" />
      <div style={{ display: 'flex', gap: '10px' }}>
        <div style={{ flex: '0 0 120px' }}><Field label="Price" show={v.oP} value="$997" /></div>
        <div style={{ flex: 1, minWidth: 0 }}><Field label="Sign emails as" show={v.oP} value="Ajay" /></div>
      </div>
      <Field label="Who it's for" show={v.oW} value="Coaches stuck under $10K a month" />
      <Field label="What they get" show={v.oG} value="Done-for-you ads, or we keep working free" />
      <div style={{ fontSize: '13px', fontWeight: 600, marginTop: '12px' }}>Tone</div>
      <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
        {['Friendly', 'Bold', 'Calm'].map((t, i) => (
          <span key={t} style={{ padding: '6px 12px', borderRadius: '999px', fontSize: '13px', fontWeight: 600, background: i === 0 ? INK : '#FFFFFF', color: i === 0 ? '#FFFFFF' : INK, border: i === 0 ? `1px solid ${INK}` : '1px solid #E3E1E8' }}>{t}</span>
        ))}
      </div>
      <div style={{ marginTop: '16px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '14px', fontWeight: 700, color: '#FFFFFF', background: v.oT ? '#15803D' : INK, transform: v.oS ? 'scale(.97)' : 'none', transition: 'background .3s, transform .15s' }}>
        {v.oT ? (
          <span className="cps-pop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
            Offer saved
          </span>
        ) : 'Save offer'}
      </div>
      {v.oT && (
        <div className="cps-pop" style={{ marginTop: '12px', padding: '14px', borderRadius: '14px', background: '#F6F0FE', border: '1px solid #E4D6FA' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: INK }}>Make it a no-brainer</span>
            <span style={{ fontSize: '13px', fontWeight: 800, color: '#7C3AED' }}>Score 31 to 88</span>
          </div>
          {[['Result', 9, '#16A34A'], ['Proof', 8, '#38BDF8'], ['Speed', 6, '#F97316']].map(([n, val, c]) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
              <span style={{ width: '52px', fontSize: '12px', fontWeight: 600, color: MUTED }}>{n}</span>
              <div style={{ flex: 1, height: '6px', borderRadius: '999px', background: '#EADFFB', overflow: 'hidden' }}>
                <div style={{ width: `${val * 10}%`, height: '6px', borderRadius: '999px', background: c }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </Window>
  );
}

/* ------------------------------------------------------------------ */
/* The agent                                                           */
/* ------------------------------------------------------------------ */

function AgentBubble({ children, me }) {
  return (
    <div className="cps-fu" style={{ alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: '86%', padding: '10px 14px', borderRadius: '14px', background: me ? INK : '#FFFFFF', color: me ? '#FFFFFF' : INK, border: me ? 'none' : `1px solid ${LINE}`, fontSize: '14px', lineHeight: 1.5 }}>
      {children}
    </div>
  );
}

function Typing() {
  return (
    <div style={{ alignSelf: 'flex-start', padding: '10px 14px', borderRadius: '14px', background: '#FFFFFF', border: `1px solid ${LINE}`, fontSize: '14px', color: '#A39DAD', letterSpacing: '2px' }}>
      <span className="cps-dot">•</span><span className="cps-dot" style={{ animationDelay: '.2s' }}>•</span><span className="cps-dot" style={{ animationDelay: '.4s' }}>•</span>
    </div>
  );
}

export function AgentMock({ v }) {
  return (
    <div style={{ width: '100%', display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'stretch' }}>
      <div style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: MONO, fontSize: '12px', letterSpacing: '.08em', color: MUTED }}>TRY ASKING</div>
        <div style={{ display: 'grid', gap: '10px', marginTop: '14px' }}>
          {['Make the subject lines shorter', 'Add a last chance email', 'Rewrite it for 5th grade', 'Give me 3 new ad hooks'].map((c) => (
            <span key={c} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '13px 16px', borderRadius: '14px', border: '1px solid #E3E1E8', background: '#FFFFFF', fontSize: '16px', fontWeight: 600 }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: GRAD_ICON, flexShrink: 0 }} />
              {c}
            </span>
          ))}
        </div>
      </div>
      <Window style={{ flex: '1 1 380px', minWidth: 0, maxWidth: '460px', marginLeft: 'auto', borderRadius: '22px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '16px 18px', borderBottom: '1px solid #F0F0F0' }}>
          <span style={{ width: '30px', height: '30px', borderRadius: '9px', background: GRAD_ICON, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Spark /></span>
          <span style={{ flex: 1, fontSize: '16px', fontWeight: 600 }}>Agent</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, color: '#15803D' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E' }} />Online</span>
        </div>
        <div style={{ height: '268px', background: '#FAFAFA', padding: '18px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '10px', overflow: 'hidden' }}>
          {v.a1 && <AgentBubble me>Change the hook on the last seats ad.</AgentBubble>}
          {v.aD1 && <Typing />}
          {v.a2 && !v.a3 && <AgentBubble>Updating that now.</AgentBubble>}
          {v.aD2 && <Typing />}
          {v.a3 && <AgentBubble>Done. The ad now leads with the 30-day promise. The rest is the same.</AgentBubble>}
          {v.a4 && <AgentBubble me>Nice. Now make all the subject lines shorter.</AgentBubble>}
          {v.aD3 && <Typing />}
          {v.a5 && !v.a6 && <AgentBubble>On it. Shortening all 9 subject lines.</AgentBubble>}
          {v.aD4 && <Typing />}
          {v.a6 && <AgentBubble>Done. Every subject line is now 6 words or less.</AgentBubble>}
        </div>
        <div style={{ display: 'flex', gap: '8px', padding: '12px 14px', borderTop: '1px solid #F0F0F0' }}>
          <div style={{ flex: 1, padding: '11px 14px', borderRadius: '12px', border: '1px solid #E3E1E8', fontSize: '14px', color: '#A39DAD' }}>Tell the agent what to build or change...</div>
          <span style={{ width: '42px', height: '42px', flexShrink: 0, borderRadius: '12px', background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </span>
        </div>
      </Window>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Winner loop, phone version: the circle has no room under ~560px, so */
/* phones get the same 4 steps as a list, lit in the same rhythm.      */
/* ------------------------------------------------------------------ */

const LOOP = [
  ['01', 'Write', 'Every email, ad and post, written.', '0.00s'],
  ['02', 'Test', 'See which hooks and subject lines pull.', '-4.20s'],
  ['03', 'Save the winners', 'Keep what your buyers responded to.', '-2.80s'],
  ['04', 'Double down', 'Your next launch is built from it.', '-1.40s'],
];

export function WinnerLoopList() {
  return (
    <div className="cps-loop-m" style={{ gap: '8px', width: '100%' }}>
      {LOOP.map(([n, title, cap, delay]) => (
        <div key={n} style={{ position: 'relative', display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '14px 16px', borderRadius: '16px', background: '#FFFFFF', border: `1px solid ${LINE}`, overflow: 'hidden' }}>
          <span className="cps-nodeOn" aria-hidden="true" style={{ animationDelay: delay, position: 'absolute', inset: 0, background: '#FBF8FF', boxShadow: 'inset 3px 0 0 #9B1FD6' }} />
          <span style={{ position: 'relative', fontFamily: MONO, fontSize: '12px', color: '#9B1FD6', paddingTop: '2px' }}>{n}</span>
          <span style={{ position: 'relative', minWidth: 0 }}>
            <span style={{ display: 'block', fontSize: '16px', fontWeight: 600 }}>{title}</span>
            <span style={{ display: 'block', fontSize: '14px', color: MUTED, marginTop: '2px', lineHeight: 1.45 }}>{cap}</span>
          </span>
        </div>
      ))}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px', color: MUTED, paddingTop: '4px' }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9B1FD6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
        Then again, smarter each time
      </div>
    </div>
  );
}


/* ------------------------------------------------------------------ */
/* Checklist: each line types out, then its tick turns green           */
/* ------------------------------------------------------------------ */

function useInView(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

export function CheckList({ items }) {
  const ref = useRef(null);
  const seen = useInView(ref);
  const [done, setDone] = useState(0);
  const [chars, setChars] = useState(0);
  const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!seen || reduced) return;
    if (done >= items.length) return;
    const text = items[done];
    if (chars < text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 22);
      return () => clearTimeout(t);
    }
    // Finished typing this line: a beat for the tick, then the next one.
    const t = setTimeout(() => { setDone((d) => d + 1); setChars(0); }, 520);
    return () => clearTimeout(t);
  }, [seen, reduced, done, chars, items]);

  const allDone = reduced || done >= items.length;
  return (
    <div ref={ref} style={{ display: 'grid', gap: '14px', marginTop: '24px', minHeight: `${items.length * 36}px` }}>
      {items.map((text, i) => {
        const ticked = allDone || i < done;
        const typing = !allDone && i === done && seen;
        const waiting = !allDone && i > done;
        const shown = ticked ? text : typing ? text.slice(0, chars) : '';
        return (
          <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '17px', lineHeight: 1.4, color: INK, opacity: waiting ? 0.0 : 1, transition: 'opacity .3s' }}>
            <span className={ticked ? 'cps-tickpop' : ''} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', flexShrink: 0, marginTop: '1px', borderRadius: '50%', background: ticked ? 'linear-gradient(135deg,#16A34A,#22C55E)' : '#EDEAF3', color: '#FFFFFF', transition: 'background .3s' }}>
              {ticked && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>}
            </span>
            <span>
              {shown}
              {typing && <span className="cps-caret" aria-hidden="true" />}
            </span>
          </div>
        );
      })}
    </div>
  );
}


/* ------------------------------------------------------------------ */
/* Winners library: rows roll out one by one, each ends in a green tick */
/* ------------------------------------------------------------------ */

const WINNERS = [
  ['Ad hooks', 'that stop the scroll', 'Writing launch emails at midnight? Stop.'],
  ['Subject lines', 'that get opened', 'Ready to break your Black Friday sales record?'],
  ['Headlines', 'that get clicks', 'Your whole launch, written in one evening'],
  ['Buyer words', 'your audience uses', '\u201cI was staring at a blank page.\u201d'],
  ['Angles', 'your buyers care about', 'No more blank pages'],
  ['Deadlines', 'that make people act', 'Early access closes Friday at midnight'],
];

export function WinnersLibrary({ fast }) {
  const ref = useRef(null);
  const seen = useInView(ref);
  const [done, setDone] = useState(0);
  const [chars, setChars] = useState(0);
  const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!seen || reduced || done >= WINNERS.length) return;
    const text = WINNERS[done][2];
    if (chars < text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), fast ? 8 : 24);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setDone((d) => d + 1); setChars(0); }, fast ? 150 : 480);
    return () => clearTimeout(t);
  }, [seen, reduced, done, chars]);

  const allDone = reduced || done >= WINNERS.length;
  return (
    <div ref={ref} style={{ width: '100%', background: '#FFFFFF', border: `1px solid ${LINE}`, borderRadius: '20px', overflow: 'hidden', boxShadow: '0 24px 48px -34px rgba(23,19,31,.4)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', padding: '16px', borderBottom: '1px solid #ECEAF1' }}>
        <div style={{ fontWeight: 700, fontSize: '15px' }}>Your winners library</div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '999px', background: '#F3EEFF', color: '#5B21B6', fontSize: '12px', fontWeight: 700 }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E' }} />Training your agent
        </span>
      </div>
      {WINNERS.map(([label, sub, text], i) => {
        const ticked = allDone || i < done;
        const typing = !allDone && i === done && seen;
        const waiting = !allDone && i > done;
        const shown = ticked ? text : typing ? text.slice(0, chars) : '';
        return (
          <div key={label} className="cps-wrow" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '13px 16px', borderTop: i ? '1px solid #F0EEF4' : '0', opacity: waiting ? 0.35 : 1, transition: 'opacity .3s' }}>
            <div className="cps-wlabel" style={{ width: '132px', flexShrink: 0 }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: INK }}>{label}</div>
              <div style={{ fontSize: '12px', color: MUTED }}>{sub}</div>
            </div>
            <div className="cps-wtext" style={{ flex: 1, minWidth: 0, fontSize: '14px', fontWeight: 500, minHeight: '20px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {shown}
              {typing && <span className="cps-caret" aria-hidden="true" />}
            </div>
            <span className={ticked ? 'cps-tickpop cps-wtick' : 'cps-wtick'} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', flexShrink: 0, borderRadius: '50%', background: ticked ? 'linear-gradient(135deg,#16A34A,#22C55E)' : '#EDEAF3', color: '#FFFFFF', transition: 'background .3s' }}>
              {ticked && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Journey tabs: Write / Schedule / Improve, big animated icons        */
/* ------------------------------------------------------------------ */

const JOURNEY = [
  { id: 'tell', ms: 5600, label: 'Tell it', lead: 'Tell it what you sell.', text: 'Paste your page link and Campeos finds your hook, offer, price and testimonials.' },
  { id: 'write', ms: 5200, label: 'Write', lead: 'Your whole launch, written.', text: 'Every email, text, ad and post, in your voice, before you finish your coffee.' },
  { id: 'schedule', ms: 11500, label: 'Schedule', lead: 'Every post gets a day and a time.', text: 'One plan from the first teaser to the last call.' },
  { id: 'improve', ms: 6200, label: 'Improve', lead: 'Your next launch starts ahead.', text: 'Save what your buyers respond to and build the next launch from it.' },
];

function JourneyIcon({ id, active, size = 34 }) {
  const c = '#6D28D9';
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: c, strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (id === 'tell') {
    return (
      <svg {...common} className={active ? 'cps-jic cps-jic-write' : 'cps-jic'}>
        <path className="cps-jdraw" d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
        <path className="cps-jdraw" style={{ animationDelay: '.4s' }} d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 10 18.7l1-1" />
        <path className="cps-jspark" d="M19 15v4M17 17h4" />
      </svg>
    );
  }
  if (id === 'write') {
    return (
      <svg {...common} className={active ? 'cps-jic cps-jic-write' : 'cps-jic'}>
        <path className="cps-jdraw" d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z" />
        <path className="cps-jdraw" style={{ animationDelay: '.5s' }} d="M13.5 7.5l3 3" />
        <path className="cps-jspark" d="M19 14v4M17 16h4" />
      </svg>
    );
  }
  if (id === 'schedule') {
    return (
      <svg {...common} className={active ? 'cps-jic cps-jic-sched' : 'cps-jic'}>
        <circle cx="12" cy="12" r="8.5" />
        <path className="cps-jhand-m" d="M12 12V6.5" />
        <path className="cps-jhand-h" d="M12 12l3.5 2" />
      </svg>
    );
  }
  return (
    <svg {...common} className={active ? 'cps-jic cps-jic-imp' : 'cps-jic'}>
      <path className="cps-jbar" style={{ animationDelay: '0s' }} d="M6 20v-5" />
      <path className="cps-jbar" style={{ animationDelay: '.15s' }} d="M12 20v-9" />
      <path className="cps-jbar" style={{ animationDelay: '.3s' }} d="M18 20V6" />
      <path className="cps-jdraw" style={{ animationDelay: '.6s' }} d="M4 9l5-4 4 3 6-5" />
    </svg>
  );
}


/* ------------------------------------------------------------------ */
/* The journey: one full app window per step, like a product tour      */
/* ------------------------------------------------------------------ */

const prefersReduced = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** How many of the `times` (ms from mount) have passed. Starts finished for reduced motion. */
const SPEED = 0.6; // lower is faster

function useStage(times) {
  const [n, setN] = useState(() => (prefersReduced() ? times.length : 0));
  useEffect(() => {
    if (prefersReduced()) return;
    const ids = times.map((t, i) => setTimeout(() => setN(i + 1), t * SPEED));
    return () => ids.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return n;
}

/** `text` typed out after `start` ms. */
function useTyped(text, start, speed) {
  const [c, setC] = useState(() => (prefersReduced() ? text.length : 0));
  useEffect(() => {
    if (prefersReduced()) return;
    let id;
    const st = setTimeout(() => {
      id = setInterval(() => setC((x) => { if (x >= text.length) { clearInterval(id); return x; } return x + 1; }), speed * SPEED);
    }, start * SPEED);
    return () => { clearTimeout(st); clearInterval(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [text.slice(0, c), c < text.length];
}

function Tick({ size = 22, pop }) {
  return (
    <span className={pop ? 'cps-tickpop' : ''} style={{ display: 'inline-flex', width: `${size}px`, height: `${size}px`, flexShrink: 0, borderRadius: '50%', background: 'linear-gradient(135deg,#16A34A,#22C55E)', color: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
    </span>
  );
}

const FONT = "Inter, -apple-system, 'Segoe UI', sans-serif";

function AppWindow({ url, children }) {
  return (
    <Window style={{ borderRadius: '24px', border: '1px solid #ECEAF0', boxShadow: '0 50px 100px -50px rgba(23,19,31,.22), 0 20px 40px -32px rgba(23,19,31,.14)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', padding: '12px 18px', background: '#FFFFFF' }}>
        <span style={{ display: 'flex', gap: '7px' }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EDEBF1' }} />)}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '6px 16px', borderRadius: '999px', background: '#F6F5F8', fontFamily: MONO, fontSize: '12px', color: '#6B6577' }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
          {url}
        </span>
        <span />
      </div>
      <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', minHeight: '520px', borderTop: `1px solid ${LINE}`, fontFamily: FONT }}>{children}</div>
    </Window>
  );
}

function Side({ on }) {
  return (
    <div className="cps-hx-side" style={{ width: '210px', flexShrink: 0, borderRight: `1px solid ${LINE}`, padding: '20px 14px', flexDirection: 'column', gap: '3px' }}>
      <img src="/campeos-logo-full.png" alt="" style={{ height: '18px', width: 'auto', margin: '2px 10px 22px', alignSelf: 'flex-start' }} />
      {['Home', 'Campaigns', 'Offers', 'Winning copy', 'Buyer insights'].map((l) => <NavItem key={l} label={l} on={l === on} />)}
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 10px 2px', fontSize: '14px', fontWeight: 500 }}>
        <span style={{ width: '26px', height: '26px', borderRadius: '50%', background: GRAD_ICON, color: '#FFFFFF', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>S</span>
        Sarah
      </div>
    </div>
  );
}

function Btn({ children, dark, icon }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '7px 14px', borderRadius: '10px', border: dark ? '1px solid #17131F' : '1px solid #E6E3EC', background: dark ? INK : '#FFFFFF', color: dark ? '#FFFFFF' : INK, fontSize: '13px', fontWeight: 500, whiteSpace: 'nowrap' }}>{icon}{children}</span>
  );
}

/** The app's top bar: where you are, its status, and the main buttons. */
function AppHeader({ crumb, current, status, actions }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px clamp(16px, 2.2vw, 24px)', borderBottom: `1px solid ${LINE}`, flexWrap: 'wrap' }}>
      <span style={{ width: '24px', height: '24px', borderRadius: '8px', background: GRAD_ICON, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Spark size={12} /></span>
      <span style={{ fontSize: '14px', color: '#8A8494' }}>{crumb}</span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#B5B0BF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
      <span style={{ fontSize: '14px', fontWeight: 500 }}>{current}</span>
      <span className="cps-hx-pill" style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        {status && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '5px 11px', borderRadius: '999px', border: '1px solid #ECEAF0', fontSize: '12px', color: MUTED }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: status.color }} />{status.text}
          </span>
        )}
        {actions}
      </span>
    </div>
  );
}

function Main({ children }) {
  return <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column' }}>{children}</div>;
}

const Pad = ({ children, style }) => <div style={{ padding: 'clamp(16px, 2.2vw, 24px)', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px', ...style }}>{children}</div>;

const TOOL = [
  <path key="b" d="M7 5h6a3 3 0 0 1 0 6H7zM7 11h7a3 3 0 0 1 0 6H7z" />,
  <path key="i" d="M10 5h8M6 19h8M14 5l-4 14" />,
  <path key="h" d="M5 5v14M5 12h9M14 5v14" />,
  <path key="l" d="M9 7h11M9 12h11M9 17h11M4 7h.01M4 12h.01M4 17h.01" />,
  <g key="p"><rect x="4" y="5" width="16" height="14" rx="2" /><circle cx="9" cy="10" r="1.5" /><path d="M20 16l-5-5-8 8" /></g>,
];

/* 1. Tell it: a clean search bar. A link types in, a cursor clicks, a beam scans a mini page, and the finds fly into the brief. */
const SCAN_URL = 'campeos.com';
const SITE_H = 1650; // css px height of public/landing/scan-site.jpg when it is 1000px wide
// Where each find sits on the page picture: [left, top, width, height] as fractions.
const FINDS = [
  { label: 'Hook', value: 'Run a sold-out launch', box: [0.024, 0.0758, 0.952, 0.0781] },
  { label: 'Offer', value: 'Your whole launch, written for you', box: [0.2, 0.1648, 0.6, 0.0388] },
  { label: 'Testimonial', value: '\u201cYou over-delivered.\u201d', box: [0.3595, 0.2618, 0.2811, 0.027] },
  { label: 'Urgency', value: 'Live countdown to launch day', box: [0.1, 0.4448, 0.8, 0.0758] },
  { label: 'Pain', value: 'A blank page and a long night', box: [0.024, 0.7176, 0.466, 0.2297] },
  { label: 'Promise', value: 'Done in one evening', box: [0.51, 0.7176, 0.466, 0.2297] },
];
const BURST = [[-120, -46], [-84, -78], [-40, -92], [0, -100], [40, -92], [84, -78], [120, -46], [-62, -30], [62, -30], [0, -60]];

/** A real picture of a sales page that scrolls while a beam reads it and each find is outlined. */
function ScanSite({ f }) {
  const VIEW = 1.05; // viewport height as a share of its width
  const imgH = SITE_H / 1000; // image height as a share of its width
  const target = FINDS[Math.min(f, FINDS.length - 1)].box;
  const mid = target[1] + target[3] / 2;
  const shiftMax = (imgH - VIEW) / imgH;
  const shift = Math.max(0, Math.min(shiftMax, mid - (VIEW * 0.45) / imgH));
  const last = f > 0 ? FINDS[Math.min(f, FINDS.length) - 1].box : FINDS[0].box;
  const beamY = f > 0 ? last[1] + last[3] : FINDS[0].box[1] - 0.02;
  return (
    <div style={{ position: 'relative', flex: '1 1 290px', minWidth: 0, borderRadius: '16px', border: `1px solid ${LINE}`, background: '#FFFFFF', overflow: 'hidden', aspectRatio: `1 / ${VIEW}`, alignSelf: 'flex-start' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateY(${-shift * 100}%)`, transition: 'transform .9s cubic-bezier(.4,.1,.2,1)' }}>
        <div style={{ position: 'relative', width: '100%', aspectRatio: `1000 / ${SITE_H}` }}>
          <img src="/landing/scan-site.jpg" alt="" draggable="false" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', userSelect: 'none' }} />
          {FINDS.map((x, i) => {
            const hit = f > i;
            const [l, t, w, h] = x.box;
            return (
              <div key={x.label} style={{ position: 'absolute', left: `calc(${l * 100}% - 6px)`, top: `calc(${t * 100}% - 6px)`, width: `calc(${w * 100}% + 12px)`, height: `calc(${h * 100}% + 12px)`, borderRadius: '10px', background: hit ? 'rgba(155,31,214,.08)' : 'transparent', boxShadow: hit ? '0 0 0 2px #9B1FD6, 0 0 26px -2px rgba(155,31,214,.6)' : '0 0 0 2px transparent', transition: 'all .4s', pointerEvents: 'none' }}>
                <span className={hit ? 'cps-tickpop' : ''} style={{ position: 'absolute', right: '8px', top: '-11px', padding: '3px 9px', borderRadius: '999px', background: 'linear-gradient(135deg,#9B1FD6,#E0109F)', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, letterSpacing: '.05em', opacity: hit ? 1 : 0, transform: hit ? 'none' : 'scale(.6)', transition: 'opacity .25s, transform .25s' }}>{x.label.toUpperCase()}</span>
              </div>
            );
          })}
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, height: '90px', top: `${beamY * 100}%`, marginTop: '-90px', background: 'linear-gradient(180deg, rgba(155,31,214,0), rgba(155,31,214,.16) 70%, rgba(224,16,159,.32))', borderBottom: '2px solid #C026D3', boxShadow: '0 8px 24px 2px rgba(192,38,211,.5)', transition: 'top .9s cubic-bezier(.4,.1,.2,1), opacity .4s', opacity: f >= 6 ? 0 : 1, pointerEvents: 'none' }} />
        </div>
      </div>
    </div>
  );
}

function ScreenTell() {
  const [typed] = useTyped(SCAN_URL, 500, 45);
  // 1 cursor glides in, 2 click, 3 scan starts, 4 to 9 finds 1 to 6, 10 brief ready
  const n = useStage([1500, 2150, 2450, 3050, 3550, 4050, 4550, 5050, 5550, 6150]);
  const moved = n >= 1;
  const clicked = n === 2;
  const f = Math.max(0, Math.min(6, n - 3));
  const done = n >= 10;
  const stage = n >= 3;
  return (
    <AppWindow url="campeos.com">
      <div style={{ flex: '1 1 100%', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 'clamp(24px, 5vw, 48px) clamp(14px, 3vw, 32px) clamp(22px, 4vw, 36px)' }}>
        <div style={{ fontFamily: 'Newsreader, serif', fontWeight: 500, fontSize: 'clamp(28px, 3.4vw, 42px)', letterSpacing: '-.025em', lineHeight: 1.06, textAlign: 'center' }}>What&apos;s your website?</div>

        <div style={{ position: 'relative', width: '100%', maxWidth: '600px', marginTop: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', height: '60px', padding: '0 8px 0 18px', borderRadius: '16px', border: '1px solid #E6E3EC', background: '#FFFFFF', boxShadow: '0 12px 30px -22px rgba(23,19,31,.35)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8A8494" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <span style={{ flex: 1, minWidth: 0, fontFamily: MONO, fontSize: '15px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
              {typed}{typed.length < SCAN_URL.length && <span className="cps-caret" aria-hidden="true" />}
              {typed.length === 0 && <span style={{ color: '#B5B0BF' }}>Type your website...</span>}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', padding: '0 22px', height: '44px', borderRadius: '12px', background: INK, color: '#FFFFFF', fontSize: '15px', fontWeight: 500, transform: clicked ? 'scale(.93)' : 'none', transition: 'transform .15s' }}>Scan</span>
          </div>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{ position: 'absolute', right: '34px', top: '34px', pointerEvents: 'none', filter: 'drop-shadow(0 3px 5px rgba(23,19,31,.35))', opacity: moved && n < 4 ? 1 : 0, transform: moved ? (clicked ? 'translate(0,0) scale(.85)' : 'translate(0,0)') : 'translate(-170px, 120px)', transition: 'transform .9s cubic-bezier(.3,.7,.2,1), opacity .35s' }}>
            <path d="M5 3l14 8-6.2 1.8L10 19z" fill="#17131F" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </div>

        <div style={{ width: '100%', maxWidth: '860px', marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '16px', opacity: stage ? 1 : 0, transform: stage ? 'none' : 'translateY(12px)', transition: 'opacity .4s, transform .4s' }}>
          <ScanSite f={f} />

          <div className={done ? 'cps-glowcard' : ''} style={{ position: 'relative', flex: '1 1 290px', minWidth: 0, borderRadius: '16px', border: `1px solid ${done ? 'transparent' : LINE}`, background: '#FFFFFF', padding: '16px 16px 14px', transition: 'border-color .4s' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Your campaign brief</div>
              <span style={{ fontFamily: MONO, fontSize: '12px', color: done ? '#15803D' : '#9B1FD6', fontWeight: 700 }}>{f === 0 ? 'READING...' : `${f} OF 6 FOUND`}</span>
            </div>
            <div style={{ height: '4px', borderRadius: '999px', background: '#F0EEF4', marginTop: '10px', overflow: 'hidden' }}>
              <div style={{ height: '100%', borderRadius: '999px', background: 'linear-gradient(90deg,#9B1FD6,#E0109F)', width: `${(f / 6) * 100}%`, transition: 'width .5s cubic-bezier(.3,.7,.2,1)' }} />
            </div>
            <div style={{ marginTop: '6px' }}>
              {FINDS.map(({ label, value }, i) => {
                const on = f > i;
                return (
                  <div key={label} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '12px', height: '44px', padding: '0 4px', borderTop: i ? '1px solid #F5F4F7' : '0' }}>
                    {on ? (
                      <div key="on" className="cps-flash" style={{ position: 'absolute', inset: '2px -4px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 8px' }}>
                        <Tick size={20} pop />
                        <span style={{ width: '86px', flexShrink: 0, fontSize: '13px', color: '#8A8494' }}>{label}</span>
                        <span style={{ flex: 1, minWidth: 0, fontSize: '14px', fontWeight: 600, lineHeight: 1.3 }}>{value}</span>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}>
                        <span className="cps-skel" style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#F0EEF4', flexShrink: 0 }} />
                        <span className="cps-skel" style={{ width: '60px', height: '8px', borderRadius: '6px', background: '#F0EEF4' }} />
                        <span className="cps-skel" style={{ flex: 1, maxWidth: '150px', height: '8px', borderRadius: '6px', background: '#F0EEF4' }} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div style={{ position: 'relative', marginTop: '8px', height: '40px' }}>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', borderRadius: '12px', background: 'linear-gradient(135deg,#1E1458,#5B21B6 55%,#C026D3)', color: '#FFFFFF', fontSize: '14px', fontWeight: 600, opacity: done ? 1 : 0, transform: done ? 'none' : 'translateY(8px) scale(.97)', transition: 'opacity .4s, transform .4s' }}>
                <Spark size={14} /> Brief ready. Let&apos;s write your launch.
              </div>
              {done && (
                <span aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '50%' }}>
                  {BURST.map(([dx, dy], i) => (
                    <span key={i} className="cps-burst" style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, animationDelay: `${i * 30}ms`, background: i % 3 === 0 ? '#E0109F' : i % 3 === 1 ? '#9B1FD6' : '#F59E0B' }} />
                  ))}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

/* 2. Write: the builder. Messages write themselves, one after another. */
const WRITE_LINES = [
  'Hey there,',
  'Black Friday is the biggest sales day of your year. Most people spend it stuck writing emails.',
  "Not you. Campeos writes your whole Black Friday campaign in one evening. Every email, text and ad, timed and ready.",
];

function ScreenWrite() {
  const [subject, typing] = useTyped('Ready to break your Black Friday sales record?', 400, 45);
  const n = useStage([1700, 2500, 3300, 4000, 4300, 5600]);
  const written = 1 + (n >= 4 ? 1 : 0) + (n >= 6 ? 1 : 0);
  const rows = [
    { logos: ['email'], title: 'Ready to break your Black Friday sales record?', meta: 'Email · Day 1', status: n >= 4 ? 'Ready' : 'Writing...' },
    { logos: ['sms'], title: 'Early access is open', meta: 'Text · Day 3', status: n >= 6 ? 'Ready' : n >= 5 ? 'Writing...' : 'Not written' },
    { logos: ['instagram', 'facebook'], title: 'Watch a launch get written', meta: 'Social · Day 4', status: n >= 6 ? 'Writing...' : 'Not written' },
    { logos: ['facebook'], title: 'Black Friday is 8 days away', meta: 'Ad · Day 4', status: 'Not written' },
  ];
  const fieldRow = { display: 'flex', alignItems: 'center', gap: '16px', padding: '13px 18px', borderBottom: `1px solid ${LINE}`, fontSize: '14px' };
  return (
    <AppWindow url="campeos.com/builder">
      <Side on="Campaigns" />
      <Main>
        <AppHeader crumb="Campaigns" current="Black Friday campaign" status={{ color: '#9B1FD6', text: `${written} of 9 written` }} actions={<><Btn>Preview</Btn><Btn dark>Launch</Btn></>} />
        <Pad style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 230px', minWidth: 0, border: `1px solid ${LINE}`, borderRadius: '16px', overflow: 'hidden' }}>
            {rows.map((r, i) => (
              <div key={r.title} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 14px', borderTop: i ? `1px solid ${LINE}` : '0', background: i === 0 ? '#FAFAFB' : '#FFFFFF' }}>
                <Logos list={r.logos} size={15} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</span>
                  <span style={{ display: 'block', fontSize: '12px', color: '#8A8494' }}>{r.meta}</span>
                </span>
                <Pill status={r.status} />
              </div>
            ))}
          </div>
          <div style={{ flex: '2 1 330px', minWidth: 0, border: `1px solid ${LINE}`, borderRadius: '16px', overflow: 'hidden', background: '#FFFFFF' }}>
            <div style={fieldRow}><span style={{ width: '58px', color: '#8A8494' }}>Subject</span><span style={{ fontWeight: 500, minHeight: '20px' }}>{subject}{typing && <span className="cps-caret" aria-hidden="true" />}</span></div>
            <div style={fieldRow}><span style={{ width: '58px', color: '#8A8494' }}>Preview</span><span style={{ color: MUTED, opacity: n >= 1 ? 1 : 0, transition: 'opacity .4s' }}>Our Black Friday deal is live. See your first 3 posts free.</span></div>
            <div style={{ display: 'flex', gap: '20px', padding: '11px 18px', borderBottom: `1px solid ${LINE}`, color: '#8A8494' }}>
              {TOOL.map((t, i) => <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{t}</svg>)}
            </div>
            <div style={{ padding: '20px 22px 22px' }}>
              <div style={{ fontSize: '20px', fontWeight: 600, letterSpacing: '-.01em', opacity: n >= 1 ? 1 : 0, transition: 'opacity .4s' }}>Ready to break your Black Friday sales record?</div>
              {WRITE_LINES.map((l, i) => (
                <div key={l} style={{ fontSize: '14.5px', lineHeight: 1.6, color: '#3D3747', marginTop: '10px', opacity: n > i ? 1 : 0, transform: n > i ? 'none' : 'translateY(8px)', transition: 'opacity .45s, transform .45s' }}>{l}</div>
              ))}
              <div style={{ position: 'relative', marginTop: '16px', height: '118px', borderRadius: '14px', overflow: 'hidden', background: 'linear-gradient(120deg,#1E1458,#5B21B6 55%,#C026D3)', color: '#FFFFFF', padding: '18px 20px', opacity: n >= 4 ? 1 : 0, transform: n >= 4 ? 'none' : 'translateY(8px)', transition: 'opacity .5s, transform .5s' }}>
                <span aria-hidden="true" style={{ position: 'absolute', right: '-40px', top: '-50px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(255,255,255,.12)' }} />
                <span aria-hidden="true" style={{ position: 'absolute', right: '60px', bottom: '-60px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,.09)' }} />
                <div style={{ position: 'relative', fontFamily: MONO, fontSize: '11px', letterSpacing: '.12em', opacity: 0.85 }}>BLACK FRIDAY DEAL</div>
                <div style={{ position: 'relative', fontSize: '24px', fontWeight: 600, letterSpacing: '-.02em', marginTop: '6px' }}>Break your record</div>
                <div style={{ position: 'relative', display: 'inline-block', marginTop: '10px', padding: '6px 14px', borderRadius: '8px', background: '#FFFFFF', color: INK, fontSize: '13px', fontWeight: 600 }}>Get my campaign</div>
              </div>
            </div>
          </div>
        </Pad>
      </Main>
    </AppWindow>
  );
}

/* 3. Schedule: the whole Black Friday launch, 24 messages, scrolling past like a fast-forward. */
const PHASES = [
  { name: 'Warm-up', range: 'Nov 12 to 18', color: '#2563EB', bg: '#EAF1FF' },
  { name: 'Early access', range: 'Nov 19 to 25', color: '#9B1FD6', bg: '#F5EAFE' },
  { name: 'Sale days', range: 'Nov 26 to Dec 1', color: '#E0109F', bg: '#FFE9F6' },
];
// [days after Nov 12, day label, time, channels, kind, hook]
const MSGS = [
  [0, 'Thu 12', '9 AM', ['youtube'], 'YouTube video', "Writing Black Friday emails at midnight is a bad plan. Here's a better one."],
  [0, 'Thu 12', '12 PM', ['instagram'], 'Instagram post', "How many emails does a Black Friday launch really need? Let's count."],
  [2, 'Sat 14', '10 AM', ['email'], 'Email', "It's 11 PM and your launch emails aren't written. Sound familiar?"],
  [4, 'Mon 16', '11 AM', ['facebook'], 'Facebook post', 'Quick question. How many days before a launch do you start writing?'],
  [5, 'Tue 17', '9 AM', ['email'], 'Email', "Here's what I'd write first if I only had one evening."],
  [6, 'Wed 18', '6 PM', ['instagram'], 'Instagram reel', 'Watch a whole launch get written. Start to finish.'],
  [7, 'Thu 19', '9 AM', ['email'], 'Email', 'You were here first, so you go first.'],
  [7, 'Thu 19', '12 PM', ['sms'], 'Text message', "Hey, it's [YOUR NAME] from Campeos. Your early spot is ready."],
  [9, 'Sat 21', '10 AM', ['facebook'], 'Facebook ad', 'Black Friday is 6 days away. Is your launch written yet?'],
  [11, 'Mon 23', '9 AM', ['email'], 'Email', '[CUSTOMER NAME] sent me this after their last launch. I read it twice.'],
  [12, 'Tue 24', '7 PM', ['youtube'], 'YouTube live', "Bring your offer. We'll plan your launch live."],
  [13, 'Wed 25', '6 PM', ['email'], 'Email', "Tomorrow the doors open. Here's how to get ready."],
  [14, 'Thu 26', '8 PM', ['sms'], 'Text message', "It's open. Here's your early link."],
  [14, 'Thu 26', '8 PM', ['email'], 'Email', "You're in. Here's your deal."],
  [15, 'Fri 27', '9 AM', ['email'], 'Email', "Okay. It's live. (Deep breath.)", true],
  [15, 'Fri 27', '9 AM', ['instagram', 'facebook'], 'Social post', "It's live. Go get your coffee first.", true],
  [15, 'Fri 27', '6 PM', ['sms'], 'Text message', 'Your deal ends at midnight. Wanted you to know.', true],
  [16, 'Sat 28', '11 AM', ['facebook'], 'Facebook ad', "Still thinking about it? That's okay. Read this first."],
  [17, 'Sun 29', '7 PM', ['email'], 'Email', 'Three questions I keep getting asked.'],
  [18, 'Mon 30', '9 AM', ['email'], 'Email', 'Cyber Monday. One more day to get your launch written.'],
  [18, 'Mon 30', '6 PM', ['instagram'], 'Instagram story', '6 hours left. No pressure. Just a heads up.'],
  [19, 'Tue 1', '9 AM', ['email'], 'Email', "Last call. I'll keep it short."],
  [19, 'Tue 1', '4 PM', ['sms'], 'Text message', "8 hours left. You've got this."],
  [19, 'Tue 1', '8 PM', ['email'], 'Email', 'Thank you. Whatever you decided.'],
];
const phaseOf = (i) => (i < 6 ? 0 : i < 12 ? 1 : 2);
const ROW_H = 68;
const HEAD_H = 46;
// One flat list (phase headers and messages) with fixed heights so the scroll can be worked out exactly.
const FLAT = [];
(() => {
  let top = 0;
  MSGS.forEach((m, i) => {
    if (i === 0 || phaseOf(i) !== phaseOf(i - 1)) {
      FLAT.push({ kind: 'phase', phase: phaseOf(i), top, h: HEAD_H });
      top += HEAD_H;
    }
    FLAT.push({ kind: 'msg', i, m, top, h: ROW_H });
    top += ROW_H;
  });
})();

function HookText({ text }) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith('[') ? (
      <span key={i} style={{ padding: '0 6px', borderRadius: '6px', background: '#F3EEFF', color: '#5B21B6', fontFamily: MONO, fontSize: '12px', fontWeight: 600 }}>{part}</span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function ScreenSchedule() {
  const viewRef = useRef(null);
  const listRef = useRef(null);
  const [st, setSt] = useState(() => (prefersReduced() ? { count: MSGS.length, cur: MSGS.length - 1, done: true } : { count: 0, cur: 0, done: false }));

  useEffect(() => {
    if (prefersReduced()) {
      const v = viewRef.current, l = listRef.current;
      if (v && l) l.style.transform = `translateY(${-(l.scrollHeight - v.clientHeight)}px)`;
      return;
    }
    const DELAY = 500, DUR = 8400;
    let raf, t0;
    const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2) * 0.35 + p * 0.65;
    const tick = (t) => {
      if (!t0) t0 = t;
      const p = Math.max(0, Math.min(1, (t - t0 - DELAY) / DUR));
      const v = viewRef.current, l = listRef.current;
      if (!v || !l) return;
      const max = Math.max(0, l.scrollHeight - v.clientHeight);
      const y = ease(p) * max;
      l.style.transform = `translateY(${-y}px)`;
      const line = y + v.clientHeight * 0.74;
      let count = 0, cur = 0;
      for (const r of FLAT) {
        if (r.kind !== 'msg') continue;
        if (r.top + r.h / 2 <= line) count = r.i + 1;
        if (r.top + r.h / 2 <= y + v.clientHeight * 0.5) cur = r.i;
      }
      const done = p >= 1;
      if (done) count = MSGS.length;
      setSt((o) => (o.count === count && o.cur === cur && o.done === done ? o : { count, cur, done }));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const ph = phaseOf(st.cur);
  const day = MSGS[st.cur][0];
  const pct = (day / 19) * 100;
  return (
    <AppWindow url="campeos.com/campaigns">
      <Side on="Campaigns" />
      <Main>
        <AppHeader crumb="Campaigns" current="Black Friday campaign" status={{ color: '#22C55E', text: st.done ? 'Scheduled' : 'Scheduling...' }} actions={<><Btn>Edit times</Btn><Btn dark>Launch</Btn></>} />
        <Pad style={{ gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 12px', borderRadius: '999px', background: PHASES[ph].bg, color: PHASES[ph].color, fontSize: '13px', fontWeight: 600, transition: 'background .4s, color .4s' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'currentColor' }} />
              {PHASES[ph].name}
              <span style={{ fontWeight: 500, opacity: 0.7 }}>{PHASES[ph].range}</span>
            </span>
            <span style={{ fontFamily: MONO, fontSize: '12px', fontWeight: 700, color: st.done ? '#15803D' : '#9B1FD6', letterSpacing: '.04em' }}>{st.count} OF {MSGS.length} SCHEDULED</span>
          </div>

          <div aria-hidden="true" style={{ position: 'relative', height: '18px', margin: '2px 4px 0' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: '8px', height: '3px', borderRadius: '999px', background: '#F0EEF4' }} />
            <div style={{ position: 'absolute', left: 0, top: '8px', height: '3px', borderRadius: '999px', background: 'linear-gradient(90deg,#2563EB,#9B1FD6,#E0109F)', width: `${pct}%`, transition: 'width .5s' }} />
            {[7, 14].map((d) => <span key={d} style={{ position: 'absolute', left: `${(d / 19) * 100}%`, top: '5px', width: '1.5px', height: '9px', background: '#D8D4E0' }} />)}
            <span style={{ position: 'absolute', left: `${(15 / 19) * 100}%`, top: '0', transform: 'translateX(-50%)', fontFamily: MONO, fontSize: '9px', fontWeight: 700, letterSpacing: '.06em', color: '#E0109F' }}>BF</span>
            <span style={{ position: 'absolute', left: `${pct}%`, top: '3px', width: '13px', height: '13px', marginLeft: '-6.5px', borderRadius: '50%', background: GRAD_ICON, boxShadow: '0 0 0 4px rgba(155,31,214,.18), 0 0 14px rgba(224,16,159,.6)', transition: 'left .5s' }} />
          </div>

          <div ref={viewRef} style={{ position: 'relative', height: '336px', overflow: 'hidden', borderRadius: '14px', border: `1px solid ${LINE}`, background: '#FFFFFF' }}>
            <div ref={listRef} style={{ willChange: 'transform' }}>
              {FLAT.map((r) => {
                if (r.kind === 'phase') {
                  const P = PHASES[r.phase];
                  return (
                    <div key={`p${r.phase}`} style={{ height: `${r.h}px`, display: 'flex', alignItems: 'flex-end', padding: '0 16px 8px', gap: '8px', fontFamily: MONO, fontSize: '11px', fontWeight: 700, letterSpacing: '.08em', color: P.color }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: P.color, marginBottom: '3px' }} />
                      {P.name.toUpperCase()}
                      <span style={{ color: '#B5B0BF', fontWeight: 500 }}>{P.range.toUpperCase()}</span>
                    </div>
                  );
                }
                const [, dayLabel, time, chs, kind, hook, live] = r.m;
                const on = st.count > r.i;
                return (
                  <div key={r.i} style={{ height: `${r.h}px`, display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px', borderTop: '1px solid #F5F4F7', background: live ? (on ? 'linear-gradient(90deg,#FFF1FA,#FFFFFF 70%)' : '#FFFFFF') : '#FFFFFF', boxShadow: live && on ? 'inset 3px 0 0 #E0109F' : 'none', opacity: on ? 1 : 0.28, transform: on ? 'none' : 'translateY(10px)', transition: 'opacity .45s, transform .45s, background .4s' }}>
                    <div style={{ width: '50px', flexShrink: 0 }}>
                      <div style={{ fontFamily: MONO, fontSize: '11px', fontWeight: 700, color: live ? '#E0109F' : INK, whiteSpace: 'nowrap' }}>{dayLabel.toUpperCase()}</div>
                      <div style={{ fontFamily: MONO, fontSize: '11px', color: '#8A8494', marginTop: '2px' }}>{time}</div>
                    </div>
                    <Logos list={chs} size={15} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '14px', fontWeight: 600, lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}><HookText text={hook} /></div>
                      <div style={{ fontSize: '12px', color: '#8A8494', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {kind}
                        {live && <span style={{ padding: '1px 8px', borderRadius: '999px', background: 'linear-gradient(135deg,#9B1FD6,#E0109F)', color: '#FFFFFF', fontSize: '10px', fontWeight: 700, letterSpacing: '.06em' }}>LIVE</span>}
                      </div>
                    </div>
                    {on ? <Tick size={20} pop /> : <span style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1.5px solid #E6E3EC', flexShrink: 0 }} />}
                  </div>
                );
              })}
              <div style={{ height: '52px' }} />
            </div>
            <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '34px', background: 'linear-gradient(180deg,#FFFFFF,rgba(255,255,255,0))', pointerEvents: 'none' }} />
            <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '44px', background: 'linear-gradient(0deg,#FFFFFF,rgba(255,255,255,0))', pointerEvents: 'none' }} />
          </div>

          <div style={{ position: 'relative', height: '42px' }}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', borderRadius: '12px', background: 'linear-gradient(135deg,#1E1458,#5B21B6 55%,#C026D3)', color: '#FFFFFF', fontSize: '14px', fontWeight: 600, textAlign: 'center', padding: '0 12px', opacity: st.done ? 1 : 0, transform: st.done ? 'none' : 'translateY(8px) scale(.97)', transition: 'opacity .4s, transform .4s' }}>
              <Spark size={14} /> 24 posts scheduled. Each one has a day, a time and a hook.
            </div>
            {st.done && (
              <span aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '50%' }}>
                {BURST.map(([dx, dy], i) => (
                  <span key={i} className="cps-burst" style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, animationDelay: `${i * 30}ms`, background: i % 3 === 0 ? '#E0109F' : i % 3 === 1 ? '#9B1FD6' : '#F59E0B' }} />
                ))}
              </span>
            )}
          </div>
        </Pad>
      </Main>
    </AppWindow>
  );
}

/* 4. Improve: winners get saved, and the next launch starts from them. */
function ScreenImprove() {
  const n = useStage([5200, 6600]);
  return (
    <AppWindow url="campeos.com/winning-copy">
      <Side on="Winning copy" />
      <Main>
        <AppHeader crumb="Campeos" current="Winning copy" status={{ color: '#22C55E', text: 'Training your agent' }} actions={<Btn dark>Add a winner</Btn>} />
        <Pad>
          <WinnersLibrary fast />
          <div style={{ opacity: n >= 2 ? 1 : 0, transform: n >= 2 ? 'none' : 'translateY(8px)', transition: 'opacity .5s, transform .5s', display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderRadius: '14px', background: '#F8F8F9', border: `1px solid ${LINE}` }}>
            <span style={{ width: '26px', height: '26px', borderRadius: '8px', background: GRAD_ICON, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Spark size={12} /></span>
            <span style={{ fontSize: '14px', lineHeight: 1.45, color: MUTED }}><b style={{ color: INK, fontWeight: 600 }}>Your next launch starts here.</b> Campeos builds it from these winners.</span>
          </div>
        </Pad>
      </Main>
      <div role="status" style={{ position: 'absolute', right: '22px', top: '70px', maxWidth: '300px', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderRadius: '14px', background: '#17131F', color: '#FFFFFF', boxShadow: '0 20px 40px -20px rgba(23,19,31,.6)', opacity: n >= 1 ? 1 : 0, transform: n >= 1 ? 'none' : 'translateY(12px)', transition: 'opacity .4s, transform .4s' }}>
        <Tick pop={n >= 1} />
        <span style={{ fontSize: '13px', lineHeight: 1.4 }}><b style={{ fontWeight: 600 }}>Saved as a winner</b><br />&ldquo;Early access closes Friday at midnight&rdquo;</span>
      </div>
    </AppWindow>
  );
}

const SCREENS = { tell: ScreenTell, write: ScreenWrite, schedule: ScreenSchedule, improve: ScreenImprove };

// framed: the Distribb-style layout. The screen sits on the dusk backdrop
// and the step tabs go under it, like a product tour.
export function JourneyTabs({ framed = false } = {}) {
  const ref = useRef(null);
  const seen = useInView(ref);
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(false);

  // Rolls through the steps on its own until someone taps one.
  useEffect(() => {
    if (!seen || paused) return;
    const t = setTimeout(() => setTab((n) => (n + 1) % JOURNEY.length), JOURNEY[tab].ms || 5000);
    return () => clearTimeout(t);
  }, [seen, paused, tab]);

  const cur = JOURNEY[tab];
  const Screen = SCREENS[cur.id];
  const tabs = (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <div role="tablist" aria-label="How Campeos works" className="cps-jpill">
        {JOURNEY.map((j, i) => {
          const on = i === tab;
          return (
            <button
              key={j.id}
              role="tab"
              aria-selected={on}
              onClick={() => { setTab(i); setPaused(true); }}
              className={on ? 'cps-jt cps-jt-on' : 'cps-jt'}
            >
              <JourneyIcon id={j.id} active={on} size={19} />
              <span>{j.label}</span>
              {on && !paused && seen && <span className="cps-jprog" key={`p${tab}`} aria-hidden="true" style={{ animationDuration: `${j.ms || 5000}ms` }} />}
            </button>
          );
        })}
      </div>
    </div>
  );
  const caption = (
    <p key={`c${cur.id}`} className="cps-fu" style={{ maxWidth: '640px', margin: framed ? '18px auto 0' : '28px auto 0', textAlign: 'center', fontSize: framed ? '17px' : '18px', lineHeight: 1.55, color: '#8A8494' }}>
      <b style={{ color: INK, fontWeight: 500 }}>{cur.lead}</b> {cur.text}
    </p>
  );
  if (framed) {
    return (
      <div ref={ref}>
        <div className="cps-dusk cps-frame cps-reveal cps-in">
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div key={cur.id} className="cps-fu">
              <Screen />
            </div>
          </div>
        </div>
        <div style={{ marginTop: '24px' }}>{tabs}</div>
        {caption}
      </div>
    );
  }
  return (
    <div ref={ref} style={{ marginTop: '30px' }}>
      {tabs}
      <div className="cps-tilt" style={{ maxWidth: '1080px', margin: '24px auto 0', animationDelay: '.35s' }}>
        <div key={cur.id} className="cps-fu">
          <Screen />
        </div>
      </div>
      {caption}
    </div>
  );
}
