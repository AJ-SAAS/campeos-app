'use client';

// Hero video sales letter.
// - Plays muted on a loop as soon as it can. The captions are burned into the
//   video, so it reads fine with no sound.
// - "Watch with sound" restarts it from the top with sound and normal controls.
// - Phones get the 720p file, everything else the 1080p one.
// - People who ask for reduced motion see the poster until they press play.
//
// Files live in public/videos/. Swap them for new cuts under the same names
// and nothing here needs to change.

import { useEffect, useRef, useState } from 'react';

type Props = {
  /** Label on the sound button, e.g. "2 min". */
  length?: string;
  /** Soft violet glow behind the frame. Off when the video already sits on a backdrop. */
  glow?: boolean;
};

const SRC_HD = '/videos/campeos-vsl.mp4';
const SRC_SD = '/videos/campeos-vsl-720.mp4';
const POSTER = '/videos/campeos-vsl-poster.jpg';

export default function HeroVideo({ length = '2 min', glow = true }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [withSound, setWithSound] = useState(false);
  // Keep the video hidden until it has a real frame to show, so a refresh
  // never flashes a black box. The poster image sits underneath until then.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (v.readyState >= 2) setReady(true);
    if (reduce) { setReady(true); return; }
    v.muted = true;
    // Autoplay can be blocked (Low Power Mode, data saver). The poster stays up then.
    v.play().catch(() => {});
  }, []);

  const playWithSound = () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = 0;
    v.loop = false;
    v.muted = false;
    v.controls = true;
    setWithSound(true);
    v.play().catch(() => {
      // If sound is refused, still play so the button never feels dead.
      v.muted = true;
      v.play().catch(() => {});
    });
  };

  return (
    <div style={{ position: 'relative' }}>
      {glow && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '8% 4% -6%',
            borderRadius: '40px',
            background: 'radial-gradient(60% 60% at 50% 50%, rgba(155,31,214,.45), rgba(224,16,159,.18) 55%, transparent 75%)',
            filter: 'blur(40px)',
            zIndex: 0,
          }}
        />
      )}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          aspectRatio: '16 / 9',
          borderRadius: 'clamp(16px, 2.4vw, 28px)',
          overflow: 'hidden',
          background: '#F3EFF9',
          border: '1px solid #ECE8F2',
          boxShadow: '0 24px 70px rgba(23,19,31,.12), 0 4px 14px rgba(23,19,31,.06)',
        }}
      >
        <img
          src={POSTER}
          alt=""
          aria-hidden="true"
          {...{ fetchpriority: 'high' }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <video
          ref={ref}
          poster={POSTER}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Campeos in 2 minutes"
          onLoadedData={() => setReady(true)}
          onPlaying={() => setReady(true)}
          style={{ position: 'absolute', inset: 0, display: 'block', width: '100%', height: '100%', objectFit: 'cover', opacity: ready ? 1 : 0, transition: 'opacity .35s ease' }}
        >
          <source src={SRC_SD} type="video/mp4" media="(max-width: 760px)" />
          <source src={SRC_HD} type="video/mp4" />
        </video>

        {!withSound && (
          <button
            type="button"
            onClick={playWithSound}
            style={{
              position: 'absolute',
              left: 'clamp(12px, 2vw, 24px)',
              bottom: 'clamp(12px, 2vw, 24px)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              minHeight: '44px',
              padding: '7px 16px 7px 7px',
              border: 0,
              borderRadius: '999px',
              background: '#FFFFFF',
              color: '#17131F',
              font: '500 14px Inter, sans-serif',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(0,0,0,.18)',
            }}
          >
            <span
              className="cps-ring"
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                background: 'linear-gradient(135deg,#3B1FD1,#E0109F)',
              }}
            >
              <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 1.5v9l7.5-4.5z" fill="#fff" />
              </svg>
            </span>
            Watch with sound <span style={{ color: '#8A8494' }}>{length}</span>
          </button>
        )}
      </div>
    </div>
  );
}
