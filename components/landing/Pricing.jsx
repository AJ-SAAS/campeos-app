'use client';

// Pricing, modeled on Postiz's pricing page: a search-friendly headline
// ("Campeos Pricing: ... from $39/month", the lowest price first so there's
// no price shock), a line on what every plan includes, a monthly/yearly
// switch, and Pro as the one bright purple card. Used on the sales page
// (theme "light", <h2>) and on /pricing (theme "dark", <h1>). The compare
// table and FAQ below are plain markup, so search engines read them.
// Data: ./pricingData.js. Styles: .cps-pr* in ./landing.css.

import React, { useState } from 'react';
import PlanChannels from './PlanChannels';
import { COMPARE, PRICES, PRICING_FAQS, PRO_FEATURES, STARTER_FEATURES } from './pricingData';
import './landing.css';

function Tick() {
  return (
    <span className="cps-pr-tick" aria-hidden="true">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
    </span>
  );
}

function Features({ items }) {
  return items.map(([bold, rest]) => (
    <li key={bold + rest}><Tick /><span>{bold && <b>{bold}</b>}{rest}</span></li>
  ));
}

export function PricingPlans({ theme = 'light', h1 = false }) {
  const [bill, setBill] = useState('m');
  const yearly = bill === 'y';
  const H = h1 ? 'h1' : 'h2';
  const s = PRICES.starter;
  const p = PRICES.pro;
  return (
    <div className={`cps-pr cps-pr-${theme}`}>
      <H className="cps-pr-h">
        Campeos{' '}
        <span className="cps-pr-circle">
          Pricing:
          <svg viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true">
            <path d="M200 14 C 150 0, 40 4, 14 30 C -6 52, 40 80, 112 80 C 178 80, 214 62, 208 36 C 204 22, 180 12, 150 9" fill="none" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength="1" />
          </svg>
        </span>
        <br />
        Your whole launch, written.
        <br />
        <span className="cps-pr-from">From ${s.monthly}/month</span>
      </H>
      <p className="cps-pr-sub">
        Every plan includes all 8 channels, so every email, text, ad and post is written for you. Start with a 7-day free trial. $0 today.
      </p>

      <div className="cps-pr-toggle" role="group" aria-label="Billing period">
        <button type="button" aria-pressed={!yearly} className={!yearly ? 'on' : ''} onClick={() => setBill('m')}>Monthly</button>
        <button type="button" aria-pressed={yearly} className={yearly ? 'on' : ''} onClick={() => setBill('y')}>
          Yearly <span className="cps-pr-save">Save up to ${p.yearlySaving}</span>
        </button>
      </div>

      <div className="cps-pr-cards">
        <div className="cps-pr-card cps-pr-starter">
          <div className="cps-pr-name">Starter</div>
          <div className="cps-pr-price"><span>${yearly ? s.yearlyPerMonth : s.monthly}</span> /month</div>
          <div className="cps-pr-tag">{yearly ? `Billed yearly at $${s.yearly}. Save $${s.yearlySaving} a year.` : 'For your first launches. Less than a coffee a day.'}</div>
          <a href="/auth?plan=starter" className="cps-pr-btn">Start a 7-day trial for $0</a>
          <div className="cps-pr-after">7 days free, then {yearly ? `$${s.yearly}/yr` : `$${s.monthly}/mo`}. Cancel anytime.</div>
          <PlanChannels dark={theme === 'dark'} />
          <ul className="cps-pr-list">
            <li className="cps-pr-lead">Everything you need to launch:</li>
            <Features items={STARTER_FEATURES} />
          </ul>
        </div>

        <div className="cps-pr-card cps-pr-pro">
          <svg className="cps-pr-swoosh" width="54" height="26" viewBox="0 0 54 26" aria-hidden="true"><path d="M2 6c14 0 30 4 42 14M6 14c10 1 20 4 28 10" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="2.4" strokeLinecap="round" /></svg>
          <div className="cps-pr-name">Pro <span className="cps-pr-badge">Best value</span></div>
          <div className="cps-pr-price"><span>${yearly ? p.yearlyPerMonth : p.monthly}</span> /month</div>
          <div className="cps-pr-tag">{yearly ? `Billed yearly at $${p.yearly}. Save $${p.yearlySaving} a year.` : 'For people who launch all year. Less than lunch a day.'}</div>
          <a href="/auth?plan=pro" className="cps-pr-btn">Start a 7-day trial for $0</a>
          <div className="cps-pr-after">7 days free, then {yearly ? `$${p.yearly}/yr` : `$${p.monthly}/mo`}. Cancel anytime.</div>
          <PlanChannels dark />
          <ul className="cps-pr-list">
            <li className="cps-pr-lead">Everything in Starter, plus:</li>
            <Features items={PRO_FEATURES} />
          </ul>
        </div>
      </div>

      <div className="cps-pr-ajay">
        <span className="cps-pr-av">AS</span>
        <div>
          <div className="cps-pr-ajay-t">Support straight from Ajay, the person who built it.</div>
          <div className="cps-pr-ajay-s">I run a done-for-you launch business. Every campaign type comes from launches I ran for real clients. No bots, no ticket queue.</div>
        </div>
      </div>
      <div className="cps-pr-found"><b>FOUNDING MEMBERS</b><span>Join in the first 100: <b>your price never goes up</b>, and you get the Sales Campaign Vault (16 ready-made campaigns) free.</span></div>
      <p className="cps-pr-note"><b>Every channel, every plan.</b> Some tools charge per platform. With Campeos, all 8 are in from day one.</p>
      <p className="cps-pr-note"><b>No credits. No math.</b> Every email, text, ad and post in each campaign is included. Campeos never takes a cut of your sales.</p>
    </div>
  );
}

function Cell({ v }) {
  if (v === true) return <span className="cps-pr-yes" aria-label="Included"><Tick /></span>;
  if (v === false) return <span className="cps-pr-no" aria-label="Not included">–</span>;
  return v;
}

export function PricingCompare() {
  return (
    <section className="cps-pr-compare" aria-labelledby="compare-h">
      <h2 id="compare-h" className="cps-pr-h2">Compare the plans</h2>
      <div className="cps-pr-tablewrap">
        <table>
          <thead>
            <tr><th scope="col"><span className="cps-pr-sr">Feature</span></th><th scope="col">Starter<small>${PRICES.starter.monthly}/mo</small></th><th scope="col" className="pro">Pro<small>${PRICES.pro.monthly}/mo</small></th></tr>
          </thead>
          <tbody>
            {COMPARE.map(([what, a, b]) => (
              <tr key={what}><th scope="row">{what}</th><td><Cell v={a} /></td><td className="pro"><Cell v={b} /></td></tr>
            ))}
          </tbody>
          <tfoot>
            <tr><td /><td><a href="/auth?plan=starter" className="cps-pr-tbtn">Start for $0</a></td><td className="pro"><a href="/auth?plan=pro" className="cps-pr-tbtn on">Start for $0</a></td></tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}

export function PricingFaq() {
  return (
    <section className="cps-pr-faq" aria-labelledby="pfaq-h">
      <h2 id="pfaq-h" className="cps-pr-h2">Pricing questions</h2>
      <div className="cps-pr-faqlist">
        {PRICING_FAQS.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
