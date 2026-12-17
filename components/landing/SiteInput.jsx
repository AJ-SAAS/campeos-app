'use client';

// The hero's "paste your website" field. While it's empty and not in use,
// the placeholder types out example sites (a course, a shop, a link in bio)
// so people see what to put there, and a light sweeps around the box now and
// then. It stops the moment they click in or type, and with reduced motion
// it's a plain field with a fixed placeholder.

import React, { useEffect, useRef, useState } from 'react';

const EXAMPLES = ['yourwebsite.com', 'bloomyoga.com', 'stan.store/yourname', 'yourshop.myshopify.com', 'kajabi.com/your-course', 'linktr.ee/yourname'];

export default function SiteInput() {
  const [ph, setPh] = useState(EXAMPLES[0]);
  const [busy, setBusy] = useState(false); // focused or typed in: stop typing
  const busyRef = useRef(false);
  busyRef.current = busy;

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let ex = 0;
    let i = EXAMPLES[0].length;
    let deleting = false;
    let timer;
    const tick = () => {
      if (busyRef.current) {
        timer = setTimeout(tick, 400);
        return;
      }
      const word = EXAMPLES[ex];
      if (deleting) {
        i -= 1;
        setPh(word.slice(0, i) || ' ');
        if (i <= 0) {
          deleting = false;
          ex = (ex + 1) % EXAMPLES.length;
          timer = setTimeout(tick, 280);
          return;
        }
        timer = setTimeout(tick, 32);
      } else {
        const next = EXAMPLES[ex];
        i += 1;
        setPh(next.slice(0, i));
        if (i >= next.length) {
          deleting = true;
          timer = setTimeout(tick, 1700);
          return;
        }
        timer = setTimeout(tick, 75);
      }
    };
    timer = setTimeout(() => { deleting = true; tick(); }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <input
      id="cps-site-in"
      name="site"
      type="text"
      inputMode="url"
      autoComplete="url"
      autoCapitalize="off"
      spellCheck="false"
      placeholder={busy ? 'yourwebsite.com' : `${ph}|`}
      onFocus={() => setBusy(true)}
      onBlur={(e) => setBusy(!!e.target.value)}
      onChange={() => setBusy(true)}
    />
  );
}
