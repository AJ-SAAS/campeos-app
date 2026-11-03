"use client";

import { useEffect, useState } from "react";
import { Mascot } from "@/components/mascot/Mascot";
import type { OrbMood } from "@/lib/mascot/orb";
import { AGENT_NAME } from "@/lib/brand";
import { LEVER_KEYS, LEVER_META } from "@/lib/sharpen/types";

// The No-Brainer's wait (about 20 seconds while the AI reads the offer).
// Eos talks you through what it's doing, the 8 levers light up one by
// one, and you can spin or poke Eos to pass the time. It's honest: the
// lines say what's really happening, never a fake result.

const LINES: { say: string; mood: OrbMood }[] = [
  { say: "Hi! I'm reading your offer now.", mood: "happy" },
  { say: "Checking the 5 things every buyer weighs.", mood: "thinking" },
  { say: "Writing ideas for the big result they want.", mood: "thinking" },
  { say: "Looking for proof people will trust.", mood: "thinking" },
  { say: "Finding ways to get them a win, fast.", mood: "wink" },
  { say: "Making it easier for your buyers.", mood: "thinking" },
  { say: "Thinking up a guarantee they'll love.", mood: "love" },
  { say: "Picking the strongest ideas for you.", mood: "thinking" },
  { say: "Almost there. Good offers take a second!", mood: "happy" },
];
const LINE_MS = 2600;
// If the AI takes longer than usual, Eos keeps talking instead of
// sitting on "Almost there" forever.
const EXTRA: { say: string; mood: OrbMood }[] = [
  { say: "Still writing. It's worth it, promise.", mood: "wink" },
  { say: "Making sure every idea fits your offer.", mood: "thinking" },
  { say: "Double-checking nothing is made up.", mood: "thinking" },
];
const EXTRA_MS = 3500;

export function SharpenLoader({ offerName }: { offerName?: string }) {
  const [elapsed, setElapsed] = useState(0);
  const [pokes, setPokes] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const t = setInterval(() => setElapsed(Date.now() - start), 200);
    return () => clearInterval(t);
  }, []);

  const mainEnd = LINES.length * LINE_MS;
  const lineIdx =
    elapsed < mainEnd
      ? Math.floor(elapsed / LINE_MS)
      : LINES.length + (Math.floor((elapsed - mainEnd) / EXTRA_MS) % EXTRA.length);
  const line = lineIdx < LINES.length ? LINES[lineIdx] : EXTRA[lineIdx - LINES.length];
  // Levers light up one at a time after the first couple of lines.
  const lit = Math.max(0, Math.min(LEVER_KEYS.length, Math.floor((elapsed - 3000) / 2000) + 1));
  // Eases toward 92% and waits there: it never claims to be done early.
  const progress = Math.round(92 * (1 - Math.exp(-elapsed / 9000)));

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 py-10 sm:py-14 flex flex-col items-center text-center gap-6">
      <button
        type="button"
        onClick={() => setPokes((p) => p + 1)}
        aria-label={`${AGENT_NAME}. Tap to make it hop.`}
        className="rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-clay/30"
      >
        <Mascot size={180} mood={pokes > 0 && pokes % 5 === 0 ? "love" : line.mood} hopKey={lineIdx + pokes * 100} interactive bubble={false} label={AGENT_NAME} />
      </button>

      {/* speech bubble */}
      <div className="relative -mt-2 px-5 py-3.5 rounded-2xl bg-white border border-white shadow-[0_12px_40px_-20px_rgba(91,33,182,.35)] min-h-[56px] flex items-center justify-center">
        <span aria-hidden="true" className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-white" />
        <p key={lineIdx} aria-live="polite" className="relative text-[17px] font-semibold text-slate motion-safe:animate-[nb-fade-up_.4s_ease-out]">
          {line.say}
        </p>
      </div>

      {offerName && (
        <div className="text-sm text-muted">
          Making <span className="font-semibold text-slate">{offerName}</span> a no-brainer
        </div>
      )}

      {/* the 8 levers light up as Eos gets to them */}
      <div className="flex flex-wrap justify-center gap-2 max-w-md">
        {LEVER_KEYS.map((k, i) => {
          const done = i < lit;
          return (
            <span
              key={k}
              className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[13px] font-bold transition-all duration-500 ${
                done ? "bg-white text-slate shadow-sm scale-100" : "bg-white/50 text-faint scale-95"
              }`}
            >
              <span className={`w-2 h-2 rounded-full transition-colors duration-500 ${done ? "bg-gradient-to-r from-clay to-pink" : "bg-line"}`} />
              {LEVER_META[k].name}
            </span>
          );
        })}
      </div>

      <div className="w-full max-w-sm">
        <div className="h-2 rounded-full bg-[#EFE9F8] overflow-hidden">
          <div className="h-2 rounded-full bg-gradient-to-r from-clay to-pink transition-[width] duration-200 ease-linear" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-3 text-[13px] text-faint">
          {pokes === 0 ? `Tap ${AGENT_NAME} to make it hop. Drag to spin it.` : pokes < 5 ? `${AGENT_NAME} likes that.` : `${pokes} pokes! ${AGENT_NAME} is having fun.`}
        </div>
      </div>
    </div>
  );
}
