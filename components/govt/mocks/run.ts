// A paper being sat right now. It lives in this browser only, so a refresh
// or a closed tab never loses it; the finished result goes to the cloud.

import { clocksOf, sittingOf, type Paper, type PaperRef } from '@/lib/govt/papers';

const KEY = 'dsa-forge-govt-run';

export interface Run {
  ref: PaperRef;
  /** The question bank it was made with */
  engine: number;
  /** Which clock is running (papers with timed sections have several) */
  clock: number;
  /** When the running clock ends, in ms; null while paused */
  endsAt: number | null;
  /** Seconds left on it, as of the last pause */
  left: number;
  at: number;
  /** One character per question: option index, "-" left */
  answers: string;
  marked: number[];
  seen: number[];
  /** Seconds spent, per section */
  spent: number[];
}

export function readRun(): Run | null {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Run | null;
    return r && r.ref && typeof r.answers === 'string' && sittingOf(r.ref) ? r : null;
  } catch { return null; }
}
export function writeRun(r: Run): void { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch { /* the paper still works until the tab closes */ } }
export function clearRun(): void { try { localStorage.removeItem(KEY); } catch { /* nothing to clear */ } }

export function newRun(ref: PaperRef, engine: number): Run {
  const p = sittingOf(ref) as Paper;
  const total = p.sections.reduce((n, s) => n + s.questions, 0);
  const first = clocksOf(p)[0].seconds;
  return { ref, engine, clock: 0, endsAt: Date.now() + first * 1000, left: first, at: 0, answers: '-'.repeat(total), marked: [], seen: [0], spent: p.sections.map(() => 0) };
}

export const newSeed = (): number => Math.floor(Math.random() * 2 ** 31);
export const secondsLeft = (r: Run, now = Date.now()): number => (r.endsAt == null ? r.left : Math.max(0, Math.round((r.endsAt - now) / 1000)));
/** 1:05:09 or 14:59 */
export const clockText = (s: number): string => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = String(Math.floor(s % 60)).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`;
};
