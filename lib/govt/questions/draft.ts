// The seeded dice, number formats, and the step from a draft to a finished
// question. The same seed always makes the same paper, which is how a
// finished mock can be shown again without storing its questions.

import type { Chart, Figure, Question } from './types';

/** Mulberry32: small, fast, good enough for dealing questions. */
export class Dice {
  private s: number;
  constructor(seed: number) { this.s = (seed ^ 0x9e3779b9) >>> 0; }
  next(): number {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  /** Whole number from a to b, both included */
  int(a: number, b: number): number { return a + Math.floor(this.next() * (b - a + 1)); }
  /** From a to b in steps */
  step(a: number, b: number, by: number): number { return a + by * this.int(0, Math.floor((b - a) / by)); }
  chance(p: number): boolean { return this.next() < p; }
  pick<T>(xs: readonly T[]): T { return xs[Math.floor(this.next() * xs.length)]; }
  shuffle<T>(xs: readonly T[]): T[] {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) { const j = this.int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  sample<T>(xs: readonly T[], n: number): T[] { return this.shuffle(xs).slice(0, n); }
}

export interface Ctx {
  r: Dice;
  /** How many options the paper prints */
  options: 4 | 5;
  level: 1 | 2 | 3;
}

export interface Draft {
  text: string;
  lines?: string[];
  table?: string[][];
  chart?: Chart;
  figures?: Figure[];
  right: string;
  wrong: string[];
  /** The options keep this order (statement codes, "x > y" …); `right` is one of them */
  fixed?: string[];
  /** Drawn options: index 0 is the right one, before shuffling */
  drawn?: Figure[];
  why: string;
  /** The topic, when it is not the one that was asked for */
  topic?: string;
}

export type Gen = (c: Ctx) => Draft;
/** Several questions on one stem */
export interface SetDraft { title?: string; text?: string; lines?: string[]; table?: string[][]; chart?: Chart; items: Draft[] }
export type SetGen = (c: Ctx, n: number) => SetDraft;

export const NONE = 'None of these';

/** Options are dealt here, so no generator can lean towards one letter. */
export function finish(d: Draft, topic: string, c: Ctx, stem?: number): Question {
  const base = { topic: d.topic ?? topic, text: d.text, lines: d.lines, table: d.table, figures: d.figures, why: d.why, stem };
  if (d.drawn) {
    const order = c.r.shuffle(d.drawn.map((_, i) => i));
    return clean({ ...base, options: order.map((_, i) => 'ABCDE'[i]), optionFigures: order.map(i => d.drawn![i]), answer: order.indexOf(0) });
  }
  if (d.fixed) return clean({ ...base, options: d.fixed, answer: d.fixed.indexOf(d.right) });
  const wrong = [...new Set(d.wrong)].filter(w => w !== d.right).slice(0, c.options - 1);
  if (wrong.length < c.options - 1 && !wrong.includes(NONE) && d.right !== NONE) wrong.push(NONE);
  const options = c.r.shuffle([d.right, ...wrong].filter(o => o !== NONE));
  if (wrong.includes(NONE)) options.push(NONE);
  return clean({ ...base, options, answer: options.indexOf(d.right) });
}
function clean(q: Question): Question {
  // "1 hours" → "1 hour"
  q.options = q.options.map(o => o.replace(/^1 (second|minute|hour|day|week|month|year)s$/, '1 $1'));
  for (const k of Object.keys(q) as (keyof Question)[]) if (q[k] === undefined) delete q[k];
  return q;
}

// ── Numbers ──
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;
export const round = (x: number, d = 2): number => Math.round((x + Number.EPSILON) * 10 ** d) / 10 ** d;
/** 12500 → 12,500 (Indian grouping), 7.5 → 7.5 */
export const n = (x: number): string => round(x).toLocaleString('en-IN', { maximumFractionDigits: 2 }).replace('-', '−');
export const rs = (x: number): string => `₹${n(x)}`;
/** Fraction in lowest terms; whole and mixed numbers are written as such: 7 1/2 */
export function frac(a: number, b: number, mixed = true): string {
  const g = gcd(a, b) || 1; let p = a / g, q = b / g;
  if (q < 0) { p = -p; q = -q; }
  if (q === 1) return n(p);
  if (mixed && Math.abs(p) > q) return `${p < 0 ? '−' : ''}${Math.floor(Math.abs(p) / q)} ${Math.abs(p) % q}/${q}`;
  return `${p < 0 ? '−' : ''}${Math.abs(p)}/${q}`;
}
export const pctOf = (x: number): string => `${n(x)}%`;
const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺', x: 'ˣ', n: 'ⁿ' };
export const sup = (x: number | string): string => [...String(x)].map(ch => SUP[ch] ?? ch).join('');
/**
 * Wrong options for a number: first the answers that common mistakes give,
 * then close values. All positive unless the right one is not.
 */
export function wrongs(c: Ctx, right: number, mistakes: number[], show: (x: number) => string = n, by?: number): string[] {
  const out: string[] = [];
  const seen = new Set([show(right)]);
  const add = (x: number) => { if (!Number.isFinite(x) || (right > 0 && x <= 0)) return; const s = show(x); if (!seen.has(s)) { seen.add(s); out.push(s); } };
  mistakes.forEach(add);
  const whole = Number.isInteger(right);
  const unit = by ?? (whole ? (right >= 1000 ? 10 ** (String(Math.round(right)).length - 2) : right >= 200 ? 10 : right >= 40 ? 5 : right >= 12 ? 2 : 1) : Math.max(0.5, round(right / 10, 1)));
  for (let k = 1; out.length < 6 && k < 40; k++) { const s = c.r.chance(0.5) ? 1 : -1; add(right + s * k * unit); add(right - s * k * unit); }
  return out;
}
/** A draft whose answer is a number. */
export const numeric = (c: Ctx, text: string, right: number, mistakes: number[], why: string, show?: (x: number) => string, by?: number): Draft =>
  ({ text, right: (show ?? n)(right), wrong: wrongs(c, right, mistakes, show, by), why });

/** Keep dealing until the numbers come out clean. */
export function until<T>(make: () => T | null | undefined | false, tries = 4000): T {
  for (let i = 0; i < tries; i++) { const x = make(); if (x) return x; }
  throw new Error('A question generator found no clean numbers');
}

export const NAMES = ['Aman', 'Riya', 'Kabir', 'Meena', 'Suresh', 'Farah', 'Vikas', 'Neha', 'Imran', 'Pooja', 'Arjun', 'Sana', 'Rohit', 'Kavita', 'Deepak', 'Tara'];
export const CAPS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
