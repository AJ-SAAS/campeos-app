'use client';

// Three sales page sections built around Eos in five "uniforms":
//   EosTeam - one Eos, five jobs (cards that take turns "working")
//   EosFlow - what goes in, what comes out (a live diagram)
//   EosMath - what a team costs vs Eos (a receipt that ticks itself off)
// Each one loops a small demo only while it is on screen, the tab is
// visible and the person has not asked for reduced motion. With reduced
// motion, each shows its finished state. Styles: .cps-eos-* in landing.css.
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useRef, useState } from 'react';

const IMG = {
  detective: '/eos/detective.webp',
  doctor: '/eos/offer-doctor.webp',
  planner: '/eos/launch-planner.webp',
  writer: '/eos/copywriter.webp',
  coach: '/eos/coach.webp',
  eos: '/eos/eos.webp',
};

// Steps through 0..count-1 every `ms` while the element is on screen.
// Returns [ref, step]. With reduced motion, sits on `doneStep`.
function useLoop(count, ms, doneStep) {
  const ref = useRef(null);
  const [step, setStep] = useState(doneStep);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return undefined;
    const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    let visible = false;
    let timer = null;
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => {
      if (timer || (mq && mq.matches) || document.hidden || !visible) return;
      timer = setInterval(() => setStep((s) => (s + 1) % count), ms);
    };
    const sync = () => {
      if (mq && mq.matches) { stop(); setStep(doneStep); return; }
      if (visible && !document.hidden) start(); else stop();
    };
    const io = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([e]) => {
        const was = visible;
        visible = e.isIntersecting;
        if (visible && !was && !(mq && mq.matches)) setStep(0);
        sync();
      }, { threshold: 0.2 });
    if (io) io.observe(el); else { visible = true; sync(); }
    document.addEventListener('visibilitychange', sync);
    if (mq && mq.addEventListener) mq.addEventListener('change', sync);
    return () => {
      stop();
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      if (mq && mq.removeEventListener) mq.removeEventListener('change', sync);
    };
  }, [count, ms, doneStep]);
  return [ref, step];
}

function Arrow({ color = '#7C3AED', size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" style={{ flex: 'none' }}>
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Tick({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" style={{ flex: 'none' }}>
      <rect x="1" y="1" width="14" height="14" rx="4" fill="#22C55E" />
      <path d="M4.5 8.2l2.2 2.2 4.8-4.8" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------------------------------------------------------------- team */

const TEAM = [
  { num: 'EOS 01', img: IMG.detective, name: 'The Detective', job: 'finds what sells', tint: '#E7EEFF', tag: '#1E3A8A', jobInk: '#1D4ED8', tilt: -1.4, points: ['Reads your website and your reviews.', 'Pulls out the exact words your buyers use.'], never: 'guesses what your buyers want.', today: '12 hooks · 6 reviews' },
  { num: 'EOS 02', img: IMG.doctor, name: 'The Offer Doctor', job: 'fixes your offer', tint: '#E2F6EC', tag: '#065F46', jobInk: '#047857', tilt: 1, points: ['Finds the weak spots in your offer.', 'Adds the right bonuses so no feels silly.'], never: 'tells you to just drop your price.', today: '3 fixes · your offer' },
  { num: 'EOS 03', img: IMG.planner, name: 'The Launch Planner', job: 'plans every day', tint: '#FFF0D6', tag: '#7C2D12', jobInk: '#B45309', tilt: -0.7, points: ['Maps your whole promo, day by day.', 'Picks what goes where. Email, posts, ads.'], never: 'calls one email a launch.', today: '7-day launch · 3 channels' },
  { num: 'EOS 04', img: IMG.writer, name: 'The Copywriter', job: 'writes it all', tint: '#EEE6FF', tag: '#4C1D95', jobInk: '#6D28D9', tilt: 1.2, points: ['Writes every email, post, ad and text.', 'In your voice. You on your best day.'], never: 'sounds like a robot.', today: '19 pieces · ready to copy' },
  { num: 'EOS 05', img: IMG.coach, name: 'The Coach', job: 'keeps you going', tint: '#17131F', tag: '#C9C2D6', jobInk: '#F9A8D4', dark: true, tilt: -1, points: ['Hands you a short to-do list every morning.', 'Ten minutes. Done before your coffee gets cold.'], never: 'lets a quiet week slide.', today: 'today · 3 quick moves' },
];

export function EosTeam() {
  // -1 = nobody working (reduced motion): every card shows its result.
  const [ref, active] = useLoop(TEAM.length, 2800, -1);
  const now = active >= 0 ? TEAM[active].name : 'All five';
  return (
    <section id="team" ref={ref} className="cps-sec cps-eos-team" style={{ maxWidth: '1280px', margin: '0 auto', padding: '140px 24px 0' }}>
      <div style={{ textAlign: 'center' }}>
        <div className="cps-eos-eyebrow"><span className="cps-eos-live" />Who builds your campaign</div>
        <h2 className="cps-h2">One Eos. Five jobs.<br /><span className="cps-g">Your whole marketing team.</span></h2>
        <p className="cps-sub">Eos puts on the right hat for each job. You never manage a team. You open Campeos and the work is done.</p>
        <p className="cps-eos-now" aria-live="polite">Now working: <b>{now}</b></p>
      </div>
      <div className="cps-eos-cards">
        {TEAM.map((c, i) => {
          const on = i === active;
          return (
            <article key={c.name} className={`cps-eos-card ${on ? 'is-on' : ''}`} style={{ '--tilt': `${c.tilt}deg` }}>
              <img className="cps-eos-orb" src={c.img} alt={`Eos as ${c.name}`} width="150" height="150" loading="lazy" style={{ animationDelay: `${i * -0.8}s` }} />
              <div className="cps-eos-head" style={{ background: c.tint }}>
                <div className="cps-eos-num" style={{ color: c.tag }}>{c.num}</div>
                <h3 style={{ color: c.dark ? '#FFFFFF' : '#17131F' }}>{c.name}</h3>
                <div className="cps-eos-job" style={{ color: c.jobInk }}>{c.job}</div>
              </div>
              <div className="cps-eos-body">
                {c.points.map((p) => (
                  <div key={p} className="cps-eos-pt"><Arrow /><span>{p}</span></div>
                ))}
                <p className="cps-eos-never"><span>NEVER</span>{c.never}</p>
                <div className="cps-eos-foot">
                  {on ? (
                    <>
                      <div className="cps-eos-mono" style={{ color: '#6D28D9' }}>working<span className="cps-eos-dots"><i>.</i><i>.</i><i>.</i></span></div>
                      <div className="cps-eos-bar"><div /></div>
                    </>
                  ) : (
                    <>
                      <div className="cps-eos-mono">ready for you today</div>
                      <div className="cps-eos-done"><Tick />{c.today}</div>
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- flow */

const FLOW_IN = [
  { name: 'Your website', sub: 'what you sell, and to who', chip: 'bloomyoga.com', icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3' },
  { name: 'Your reviews', sub: 'what buyers loved', chip: '6 found', icon: 'M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8L3.5 9.7l5.9-.9z' },
  { name: 'Emails that sold', sub: 'what worked before', chip: '1 pasted', icon: 'M3 6h18v12H3zM3 7l9 6 9-6' },
];
const FLOW_OUT = [
  { name: 'Emails', line: 'Subject: 20 minutes. That\u2019s it.', bg: '#7C3AED', ink: '#FFFFFF', icon: 'M3 6h18v12H3zM3 7l9 6 9-6' },
  { name: 'Social posts', line: 'Before kids vs. now. Same mat.', bg: '#1F3B2E', ink: '#A7F3D0', icon: 'M4 4h16v16H4zM4 15l5-5 4 4 3-3 4 4M15 8.5h.01' },
  { name: 'Ads', line: 'Built from your 5-star reviews', bg: '#EC4899', ink: '#FFFFFF', icon: 'M3 10v4h3l6 4V6L6 10zM16 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11' },
  { name: 'Texts', line: 'Doors close tonight at 9pm.', bg: '#F4EFFF', ink: '#17131F', icon: 'M4 5h16v11H9l-5 4zM8 10h8M8 13h5' },
  { name: 'Daily sprint', line: '3 quick moves before 10am', bg: '#F59E0B', ink: '#17131F', icon: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10' },
];
const FLOW_SAY = ['Reading your page', 'Reading your reviews', 'Reading what sold', 'Finding your best lines', 'Planning 7 days', 'Writing your emails', 'Writing your posts', 'Writing your ads', 'Writing your texts', 'Making your sprint'];
// Card centres on the 1000 x 560 drawing the lines use (see .cps-eos-grid).
const IN_Y = [52, 280, 508];
const OUT_Y = [44, 162, 280, 398, 516];

export function EosFlow() {
  const [ref, s] = useLoop(13, 850, 10);
  const status = s >= 10 ? 'Your launch is ready \u2713' : `${FLOW_SAY[s]}\u2026`;
  return (
    <section ref={ref} className="cps-sec" style={{ padding: '140px 16px 0' }}>
      <div className="cps-eos-flow">
        <div className="cps-eos-flowhead">
          <div>
            <div className="cps-eos-eyebrow" style={{ color: '#A79CC0', justifyContent: 'flex-start' }}><span className="cps-eos-live" style={{ background: '#A855F7', boxShadow: '0 0 0 4px rgba(168,85,247,.25)' }} />Reads · plans · writes</div>
            <h2 className="cps-h2" style={{ color: '#FFFFFF' }}>Give Eos your page.<br /><span className="cps-eos-gl">Get your whole launch.</span></h2>
          </div>
          <p>Paste your website. Add a few reviews or an email that sold. Eos reads it all and builds the full campaign, day by day. Nothing gets sent until you say so.</p>
        </div>

        <div className="cps-eos-grid">
          <svg className="cps-eos-lines" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
            {IN_Y.map((y, i) => {
              const d = `M330 ${y} C 380 ${y}, 380 280, 420 280`;
              return (
                <g key={`i${i}`}>
                  <path d={d} className="cps-eos-wire" />
                  <path d={d} className="cps-eos-flowdots" stroke="#C084FC" style={{ opacity: s >= i ? 1 : 0.12 }} />
                </g>
              );
            })}
            {OUT_Y.map((y, i) => {
              const d = `M580 280 C 620 280, 620 ${y}, 670 ${y}`;
              return (
                <g key={`o${i}`}>
                  <path d={d} className="cps-eos-wire" />
                  <path d={d} className="cps-eos-flowdots" stroke="#F472B6" style={{ opacity: s >= 5 + i ? 1 : 0.1 }} />
                </g>
              );
            })}
          </svg>

          <div className="cps-eos-col cps-eos-ins">
            {FLOW_IN.map((n, i) => {
              const on = s >= i;
              return (
                <div key={n.name} className={`cps-eos-in ${on ? 'is-on' : ''}`}>
                  <div className="cps-eos-ico"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#E9DDFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={n.icon} /></svg></div>
                  <div style={{ flex: '1', minWidth: '0' }}>
                    <div className="cps-eos-nname">{n.name}</div>
                    <div className="cps-eos-nsub">{n.sub}</div>
                  </div>
                  <span className="cps-eos-chip">{n.chip}</span>
                </div>
              );
            })}
          </div>

          <div className="cps-eos-core">
            <div className="cps-eos-halo" style={{ opacity: s >= 3 && s < 10 ? 1 : 0.7 }} />
            <svg className="cps-eos-ring" viewBox="0 0 236 236" aria-hidden="true"><circle cx="118" cy="118" r="112" fill="none" stroke="#C4B5FD" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="2 10" /></svg>
            <img className="cps-eos-float" src={IMG.eos} alt="Eos" width="220" height="220" loading="lazy" />
            <div className="cps-eos-status" aria-live="polite">{status}</div>
          </div>

          <div className="cps-eos-col cps-eos-outs">
            {FLOW_OUT.map((n, i) => {
              const on = s >= 5 + i;
              return (
                <div key={n.name} className={`cps-eos-out ${on ? 'is-on' : ''}`}>
                  <div className="cps-eos-oico" style={{ background: n.bg }}><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke={n.ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={n.icon} /></svg></div>
                  <div style={{ flex: '1', minWidth: '0' }}>
                    <div className="cps-eos-nname">{n.name}{on && <span className="cps-eos-ready">ready</span>}</div>
                    <div className="cps-eos-line">{n.line}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="cps-eos-soon"><span>soon</span>Connect Mailchimp, Kit and Klaviyo · see what sold</div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- math */

// Low end of typical 2026 US rates (MarketerHire, GoFractional, NewMedia).
const MATH = [
  { need: 'Finding what makes buyers buy, and fixing your offer', hire: 'Marketing consultant', cost: 'from $3,000/mo', imgs: [IMG.detective, IMG.doctor], eos: 'Detective + Offer Doctor', out: 'your proof found, your offer fixed' },
  { need: 'Planning your promo, day by day', hire: 'Marketing strategist', cost: 'from $4,600/mo', imgs: [IMG.planner], eos: 'The Launch Planner', out: 'every day mapped, every channel' },
  { need: 'Writing every email, ad and text', hire: 'Copywriter', cost: 'from $2,000/mo', imgs: [IMG.writer], eos: 'The Copywriter', out: 'in your voice, ready to copy' },
  { need: 'Posting on social, week after week', hire: 'Social media manager', cost: 'from $1,000/mo', imgs: [IMG.writer], eos: 'Your social posts', out: 'written for every channel' },
  { need: 'Actually doing it every single day', hire: 'Hours of your time', cost: 'every morning, forever', imgs: [IMG.coach], eos: 'The Coach', out: 'a 10-minute list each morning' },
];

export function EosMath() {
  const [ref, step] = useLoop(9, 1100, 7);
  const done = Math.min(step, MATH.length);
  return (
    <section ref={ref} className="cps-sec" style={{ padding: '140px 16px 0' }}>
      <div className="cps-eos-mathdark">
      <div className="cps-eos-mathhead">
        <div>
          <div className="cps-eos-eyebrow" style={{ justifyContent: 'flex-start' }}>The math</div>
          <h2 className="cps-h2">A marketing team costs $10,600+ a month.<br /><span className="cps-g">Eos costs $39.</span></h2>
        </div>
        <div className="cps-eos-say">
          <img src={IMG.writer} alt="" width="84" height="84" loading="lazy" />
          <p>Same work. No meetings. No &ldquo;just checking in&rdquo; emails.</p>
        </div>
      </div>

      <div className="cps-eos-math">
        <div className="cps-eos-table">
          <div className="cps-eos-th"><span>What needs doing</span><span>Hiring it out</span></div>
          {MATH.map((r, i) => (
            <div key={r.need} className={`cps-eos-tr ${i === step ? 'is-on' : ''}`}>
              <div className="cps-eos-need">{r.need}</div>
              <div><div className="cps-eos-hire">{r.hire}</div><div className="cps-eos-cost">{r.cost}</div></div>
            </div>
          ))}
          <div className="cps-eos-total">
            <div className="cps-eos-need" style={{ fontSize: '20px' }}>Total, per month</div>
            <div>
              <div className="cps-eos-strike">$10,600+<i /></div>
              <div className="cps-eos-cost" style={{ fontWeight: 400, color: '#6B6577' }}>4 hires + your hours</div>
            </div>
          </div>
          <p className="cps-eos-src">Low end of typical 2026 US freelance and fractional rates. Sources: MarketerHire, GoFractional, NewMedia.</p>
        </div>

        <div className="cps-eos-receipt">
          <div className="cps-eos-rhead">
            <img src="/campeos-logo-full.png" alt="Campeos" style={{ height: '22px', width: 'auto' }} />
            <span>{done}/5 done</span>
          </div>
          {MATH.map((r, i) => {
            const checked = i < step;
            return (
              <div key={r.eos + i} className={`cps-eos-rr ${i === step ? 'is-on' : ''}`}>
                <div className="cps-eos-rimgs">
                  {r.imgs.map((src, k) => <img key={src} src={src} alt="" width="56" height="56" loading="lazy" style={k ? { width: '46px', height: '46px', margin: '10px 0 0 -30px' } : null} />)}
                </div>
                <div style={{ flex: '1', minWidth: '0' }}>
                  <div className="cps-eos-reos">{r.eos}</div>
                  <div className="cps-eos-rout">{r.out}</div>
                </div>
                {checked
                  ? <svg className="cps-eos-pop" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#22C55E" /><path d="M7.5 13.4l3.6 3.6 7.4-7.6" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  : <span className="cps-eos-todo" />}
              </div>
            );
          })}
          <div className="cps-eos-price">
            <div>
              <div className="cps-eos-big">$39<span>/mo</span></div>
              <div className="cps-eos-pnote">Pro $99/mo · 7 days free</div>
            </div>
            <a href="/auth?signup" className="cps-eos-pbtn">Start for $0 <Arrow color="#17131F" size={14} /></a>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
