'use client';

// The hero's "See how it works" video, in a pop-up over the page. Plays the
// sales video with sound (they clicked, so the browser allows it), with the
// normal controls. Closes on the X, Esc, or a click outside. Focus goes to
// the close button and comes back to the button that opened it.
/* eslint-disable jsx-a11y/media-has-caption -- captions are burned into the video */

import React, { useEffect, useRef } from 'react';

export default function VideoPopup({ onClose }) {
  const closeRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    const v = videoRef.current;
    if (v) {
      const p = v.play();
      // If the browser still blocks sound, start muted rather than not at all.
      if (p && p.catch) p.catch(() => { v.muted = true; v.play().catch(() => {}); });
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      if (opener && opener.focus) opener.focus();
    };
  }, [onClose]);

  const small = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 760px)').matches;

  return (
    <div className="cps-vpop" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="See how Campeos works" className="cps-vpop-box" onClick={(e) => e.stopPropagation()}>
        <div className="cps-vpop-top">
          <div>
            <div className="cps-vpop-kick">See how it works</div>
            <div className="cps-vpop-title">Your whole launch, written by Eos</div>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close the video" className="cps-vpop-x">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <div className="cps-vpop-frame">
          <video
            ref={videoRef}
            src={small ? '/videos/campeos-vsl-720.mp4' : '/videos/campeos-vsl.mp4'}
            poster="/videos/campeos-vsl-poster.jpg"
            controls
            playsInline
            preload="auto"
          />
        </div>
        <div className="cps-vpop-foot">
          <a href="/auth?signup" className="cps-btn cps-dark">Start a 7-day trial for $0<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          <span>7 days free · Cancel anytime</span>
        </div>
      </div>
    </div>
  );
}
