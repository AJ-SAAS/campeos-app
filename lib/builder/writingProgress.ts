// Numbers for the "writing your campaign" banner. The percent is real:
// posts that have appeared out of posts that are going to be written.
// Posts locked behind a plan are never written, so they don't count.

/** How many posts this run is going to have written in the end. */
export function writingTarget(onCount: number, lockedCount: number): number {
  return Math.max(0, onCount - Math.max(0, lockedCount));
}

/** 0 to 100, whole number. */
export function writingPercent(written: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((written / target) * 100)));
}

// Before any post lands, the server researches the offer and plans the
// run for up to a minute with nothing to count, which read as stuck at
// 0%. So the banner starts at SETUP_START_PCT the moment writing starts
// and creeps up one point every SETUP_TICK_MS, to SETUP_MAX_PCT at most.
// Once posts land, the real percent fills the rest of the bar.
export const SETUP_START_PCT = 3;
export const SETUP_MAX_PCT = 12;
export const SETUP_TICK_MS = 4000;

/** The setup share after `ticks` timer ticks. */
export function setupPercent(ticks: number): number {
  return Math.min(SETUP_MAX_PCT, SETUP_START_PCT + Math.max(0, Math.floor(ticks)));
}

/** What the banner shows while writing: the setup share, plus the real
 * percent scaled into what's left. 0 real -> the setup share; 100 real ->
 * 100. Never lower than the setup share, so it never goes backwards. */
export function shownPercent(realPct: number, setupPct: number): number {
  const real = Math.min(100, Math.max(0, realPct));
  const setup = Math.min(100, Math.max(0, setupPct));
  return Math.round(setup + (real * (100 - setup)) / 100);
}
