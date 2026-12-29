// The solver behind every seating and puzzle. A hidden arrangement is dealt
// first. True clues about it are then added until exactly one arrangement is
// left, and clues that turn out not to be needed are dropped again.

import { until, type Ctx } from './draft';

/** Something true about one item (b = −1) or about two. Items take places 0 … n − 1. */
export interface Clue {
  a: number;
  b: number;
  text: string;
  /** Clues of a kind can be limited, so that a puzzle does not give itself away */
  kind: string;
  weight: number;
  /** For each place of a: the places of b that fit, as bits. And the other way round. */
  to: number[];
  back: number[];
}

export function clue(n: number, a: number, b: number, ok: (x: number, y: number) => boolean, text: string, kind: string, weight: number): Clue {
  const bits = (f: (y: number) => boolean) => { let m = 0; for (let y = 0; y < n; y++) if (f(y)) m |= 1 << y; return m; };
  const places = Array.from({ length: n }, (_, i) => i);
  return { a, b, text, kind, weight, to: b < 0 ? [bits(x => ok(x, 0))] : places.map(x => bits(y => ok(x, y))), back: b < 0 ? [] : places.map(y => bits(x => ok(x, y))) };
}

/** How many arrangements fit, counted up to two. Items with the same group number cannot share a place. */
export function solutions(n: number, group: number[], clues: Clue[]): number {
  const start = group.map(() => (1 << n) - 1), pairs = clues.filter(c => c.b >= 0);
  for (const c of clues) if (c.b < 0) start[c.a] &= c.to[0];

  const settle = (d: number[]): boolean => {
    for (let again = true; again;) {
      again = false;
      for (let v = 0; v < d.length; v++) {
        if (!d[v]) return false;
        if (d[v] & (d[v] - 1)) continue;
        for (let w = 0; w < d.length; w++) if (w !== v && group[w] === group[v] && d[w] & d[v]) { d[w] &= ~d[v]; if (!d[w]) return false; again = true; }
      }
      for (const c of pairs) {
        let A = 0, B = 0;
        for (let x = 0; x < n; x++) { if (d[c.a] & (1 << x) && c.to[x] & d[c.b]) A |= 1 << x; if (d[c.b] & (1 << x) && c.back[x] & d[c.a]) B |= 1 << x; }
        if (!A || !B) return false;
        if (A !== d[c.a] || B !== d[c.b]) { d[c.a] = A; d[c.b] = B; again = true; }
      }
    }
    return true;
  };
  const size = (m: number) => { let k = 0; for (; m; m &= m - 1) k++; return k; };
  const search = (d: number[], limit: number): number => {
    if (!settle(d)) return 0;
    let v = -1, best = 99;
    for (let i = 0; i < d.length; i++) { const s = size(d[i]); if (s > 1 && s < best) { best = s; v = i; } }
    if (v < 0) return 1;
    let found = 0;
    for (let x = 0; x < n && found < limit; x++) if (d[v] & (1 << x)) { const next = [...d]; next[v] = 1 << x; found += search(next, limit - found); }
    return found;
  };
  return search(start, 2);
}

/** A short set of clues with one solution, in an order that reads well. */
export function chooseClues(c: Ctx, n: number, group: number[], pool: Clue[], most: number, limits: Record<string, number> = {}, given: Clue[] = []): Clue[] {
  const picked = until(() => {
    const deck = pool.map(q => ({ q, k: -Math.log(1 - c.r.next()) / q.weight })).sort((x, y) => x.k - y.k).map(x => x.q);
    let use: Clue[] = [], done = false;
    const seen = new Set<string>(), count: Record<string, number> = {};
    for (const q of deck) {
      const key = q.b < 0 ? `${q.a}` : [q.a, q.b].sort().join('-');
      if (seen.has(key) || (count[q.kind] ?? 0) >= (limits[q.kind] ?? 99)) continue;
      seen.add(key); count[q.kind] = (count[q.kind] ?? 0) + 1; use.push(q);
      if (use.length > most * 2) break;
      if (use.length >= Math.min(4, most) && solutions(n, group, [...given, ...use]) === 1) { done = true; break; }
    }
    if (!done) return null;
    for (const q of c.r.shuffle(use)) { const less = use.filter(x => x !== q); if (solutions(n, group, [...given, ...less]) === 1) use = less; }
    return use.length <= most && use;
  }, 400);
  // Each clue should pick up a name the reader has just met
  const rest = [...picked], out: Clue[] = [], met = new Set<number>();
  while (rest.length) {
    let i = rest.findIndex(q => out.length ? met.has(q.a) || met.has(q.b) : q.b < 0);
    if (i < 0) i = 0;
    const [q] = rest.splice(i, 1); out.push(q); met.add(q.a); if (q.b >= 0) met.add(q.b);
  }
  return out;
}
