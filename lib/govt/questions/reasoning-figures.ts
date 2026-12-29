// Drawn questions: mirror and water images, folded paper, turning figures,
// counting shapes, hidden figures and missing corners.

import { numeric, until, type Gen } from './draft';
import type { Figure, Shape } from './types';

type P = [number, number];
const line = (pts: P[], more: { close?: boolean; fill?: boolean; dash?: boolean } = {}): Shape => ({ k: 'line', pts, ...more });
const dot = (at: P, r = 5, fill = true): Shape => ({ k: 'dot', at, r, fill });
const box = (x = 0, y = 0, w = 100, h = 100, dash = false): Shape => line([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { close: true, dash });
const turn = ([x, y]: P, deg: number): P => { const t = (deg * Math.PI) / 180, dx = x - 50, dy = y - 50; return [50 + dx * Math.cos(t) - dy * Math.sin(t), 50 + dx * Math.sin(t) + dy * Math.cos(t)]; };

// Letters and digits that look different in every reflection
const ODD = 'FGJLPQR2457';
const text = (s: string, how: { mirror?: boolean; flip?: boolean } = {}): Figure => ({ w: 150, h: 60, shapes: [{ k: 'text', at: [75, 30], s, size: 34, ...how }] });

/** Handles for a figure that turns: none looks the same after a turn of less than 360° */
const ARROWS: Shape[][] = [
  [line([[50, 80], [50, 22]]), line([[38, 36], [50, 22], [62, 36]]), line([[50, 80], [64, 80]])],
  [line([[50, 78], [50, 24], [74, 24], [74, 42], [50, 42]])],
  [line([[36, 76], [36, 26], [68, 26]]), dot([68, 26], 6)],
  [line([[50, 20], [70, 72], [30, 72]], { close: true }), dot([70, 72], 6)],
];
const spun = (shape: Shape[], deg: number): Shape[] => shape.map(s => (s.k === 'line' ? { ...s, pts: s.pts.map(p => turn(p, deg)) } : s.k === 'dot' ? { ...s, at: turn(s.at, deg) } : s));
const EDGE: P[] = [[10, 10], [50, 10], [90, 10], [90, 50], [90, 90], [50, 90], [10, 90], [10, 50]];

// ── Hidden figures live on a board of 4 × 4 points ──
type Seg = string;
const seg = (a: P, b: P): Seg => [a, b].map(p => p.join()).sort().join('|');
const ends = (s: Seg) => s.split('|').map(p => p.split(',').map(Number) as P);
const shifted = (xs: Seg[], dx: number, dy: number): Seg[] => xs.map(s => { const [a, b] = ends(s); return seg([a[0] + dx, a[1] + dy], [b[0] + dx, b[1] + dy]); });
const hidden = (small: Seg[], big: Set<Seg>) => { for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) if (shifted(small, dx, dy).every(s => big.has(s))) return true; return false; };
const board = (xs: Seg[]): Figure => ({ shapes: xs.map(s => line(ends(s).map(([x, y]) => [5 + x * 30, 5 + y * 30] as P))) });
/** The same drawing in the middle of its box */
const centred = (xs: Seg[]): Figure => { const pts = xs.flatMap(ends), X = pts.map(p => p[0]), Y = pts.map(p => p[1]), ox = 50 - 15 * (Math.min(...X) + Math.max(...X)), oy = 50 - 15 * (Math.min(...Y) + Math.max(...Y)); return { shapes: xs.map(s => line(ends(s).map(([x, y]) => [ox + x * 30, oy + y * 30] as P))) }; };

const MOTIFS: Shape[][] = [
  [line([[8, 42], [42, 42], [42, 14]]), dot([18, 18], 6)],
  [line([[8, 8], [42, 24], [14, 42]])],
  [line([[10, 40], [10, 12], [38, 12], [24, 26]], { close: true, fill: true })],
  [line([[8, 24], [42, 10], [42, 38]], { close: true }), dot([14, 40], 5)],
  [line([[44, 8], [20, 8], [20, 32], [34, 32]]), dot([40, 42], 5)],
];
/** A corner motif, mirrored into the corner (qx, qy) of the square */
const corner = (m: Shape[], qx: number, qy: number): Shape[] => { const f = ([x, y]: P): P => [qx ? 100 - x : x, qy ? 100 - y : y]; return m.map(s => (s.k === 'line' ? { ...s, pts: s.pts.map(f) } : s.k === 'dot' ? { ...s, at: f(s.at) } : s)); };
/** A corner of the square, drawn large */
const zoomed = (m: Shape[], mx: boolean, my: boolean, quarter = false): Figure => { const f = ([x, y]: P): P => { let p: P = [x * 2, y * 2]; if (quarter) p = turn(p, 90); return [mx ? 100 - p[0] : p[0], my ? 100 - p[1] : p[1]]; }; return { shapes: [box(), ...m.map((s): Shape => (s.k === 'line' ? { ...s, pts: s.pts.map(f) } : s.k === 'dot' ? { ...s, at: f(s.at), r: s.r * 2 } : s))] }; };

export const FIGURES: Record<string, Gen[]> = {
  'r-figures': [
    c => {
      const s = c.r.sample([...ODD], c.r.int(3, 5)).join(''), back = [...s].reverse().join(''), water = c.r.chance(0.4);
      const right = text(s, water ? { flip: true } : { mirror: true });
      const wrong = water ? [text(s, { mirror: true }), text(back, { flip: true }), text(back), text(s)] : [text(back, { mirror: true }), text(back), text(s, { flip: true }), text(s)];
      return { text: water ? `Which one is the water image of ${s}? The water is below it.` : `Which one is the mirror image of ${s}? The mirror stands to its right.`, right: 'A', wrong: [], drawn: [right, ...wrong.slice(0, c.options - 1)], why: water ? 'In water, top and bottom change places. Left and right stay as they are.' : 'In a mirror at the side, left and right change places: the order of the letters turns round, and so does each letter. Top and bottom stay.' };
    },
    c => {
      // Fold right over left, then top over bottom. Punch the quarter that is left.
      const twice = c.r.chance(0.65), holes = until(() => { const h = Array.from({ length: twice ? c.r.int(1, 2) : 2 }, (): P => [c.r.pick([12, 25, 38]), twice ? c.r.pick([62, 75, 88]) : c.r.pick([15, 38, 62, 85])]); return new Set(h.map(String)).size === h.length && h; });
      const across = ([x, y]: P): P => [100 - x, y], down = ([x, y]: P): P => [x, 100 - y];
      const open = holes.flatMap(h => (twice ? [h, across(h), down(h), down(across(h))] : [h, across(h)]));
      const key = (xs: P[]) => xs.map(String).sort().join(' '), paper = (xs: P[]): Figure => ({ shapes: [box(), ...xs.map(h => dot(h))] });
      const mid = ([x, y]: P): P => [x < 50 ? 50 - x : 150 - x, y], midV = ([x, y]: P): P => [x, y < 50 ? 50 - y : 150 - y];
      const wrong: P[][] = [];
      for (const w of [open.map(mid), open.map(midV), open.map(p => mid(midV(p))), open.slice(0, -1), holes.flatMap(h => [h, down(h)]), open.map(([x, y]): P => [y, x]), [...open, [50, 50] as P], open.slice(1), holes, [...holes, [50, 50] as P]]) if (![open, ...wrong].some(o => key(o) === key(w))) wrong.push(w);
      const fig: Figure[] = twice
        ? [{ shapes: [box(), line([[50, 0], [50, 100]], { dash: true }), line([[80, 50], [30, 50]]), line([[38, 43], [30, 50], [38, 57]])] }, { shapes: [box(0, 0, 50, 100), box(50, 0, 50, 100, true), line([[0, 50], [50, 50]], { dash: true }), line([[25, 22], [25, 72]]), line([[18, 64], [25, 72], [32, 64]])] }, { shapes: [box(0, 50, 50, 50), box(0, 0, 100, 100, true), ...holes.map(h => dot(h))] }]
        : [{ shapes: [box(), line([[50, 0], [50, 100]], { dash: true }), line([[80, 50], [30, 50]]), line([[38, 43], [30, 50], [38, 57]])] }, { shapes: [box(0, 0, 50, 100), box(50, 0, 50, 100, true), ...holes.map(h => dot(h))] }];
      return { text: `A square paper is folded along the dashed line${twice ? 's' : ''} and then punched, as shown. How will it look when it is opened?`, figures: fig, right: 'A', wrong: [], drawn: [open, ...wrong].slice(0, c.options).map(paper), why: `Open the folds in the reverse order. Each fold line works like a mirror, so ${twice ? 'each hole becomes four: beside, above and across' : 'each hole gets a partner at the same height on the other side'}.` };
    },
    c => {
      const shape = c.r.pick(ARROWS), by = c.r.pick([45, 90, 135, -45, -90]), s0 = 45 * c.r.int(0, 7), step = c.r.pick([1, 2, 3, -1, -2]), d0 = c.r.int(0, 7);
      const fig = (i: number, deg = 0, dd = 0): Figure => ({ shapes: [box(), ...spun(shape, s0 + i * by + deg), dot(EDGE[(((d0 + i * step + dd) % 8) + 8) % 8], 4, false)] });
      const word = (k: number) => `${Math.abs(k)}° ${k > 0 ? 'clockwise' : 'anticlockwise'}`;
      return { text: 'Which figure comes next?', figures: [0, 1, 2, 3].map(i => fig(i)), right: 'A', wrong: [], drawn: [fig(4), fig(4, 90), fig(4, 0, step > 0 ? 1 : -1), fig(4, 180), fig(4, -90, 2)].slice(0, c.options), why: `Follow one thing at a time.\nThe figure turns ${word(by)} each time.\nThe small circle moves ${Math.abs(step)} place${Math.abs(step) > 1 ? 's' : ''} ${step > 0 ? 'clockwise' : 'anticlockwise'}. The places are the four corners and the middles of the sides.` };
    },
    c => {
      const rays = c.r.int(1, 4), cross = c.r.int(0, 2), n = rays + 1, layers = cross + 1, right = (n * (n + 1)) / 2 * layers, base = Array.from({ length: rays }, (_, i): P => [(100 * (i + 1)) / (rays + 1), 92]);
      const at = (y: number): [P, P] => { const t = (y - 6) / 86; return [[50 - 50 * t, y], [50 + 50 * t, y]]; };
      const fig: Figure = { shapes: [line([[50, 6], [100, 92], [0, 92]], { close: true }), ...base.map(p => line([[50, 6], p])), ...Array.from({ length: cross }, (_, i) => line(at(6 + (86 * (i + 1)) / (cross + 1))))] };
      return { ...numeric(c, 'How many triangles are there in the figure?', right, [n * layers, right + n, right - 1, right + layers, (n * (n + 1)) / 2], `Look at one row first: ${n} parts side by side make ${Array.from({ length: n }, (_, i) => n - i).join(' + ')} = ${(n * (n + 1)) / 2} triangles from the top corner.\nThere are ${layers} level${layers > 1 ? 's' : ''}, so ${(n * (n + 1)) / 2} × ${layers} = ${right}.`), figures: [fig] };
    },
    c => {
      const [w, h] = c.r.pick([[2, 2], [3, 3], [3, 2], [4, 2], [4, 3], [4, 4]]), squares = c.r.chance(0.6), g = 96 / Math.max(w, h), W = w * g, H = h * g;
      const sq = Array.from({ length: Math.min(w, h) }, (_, i) => (w - i) * (h - i)), nSq = sq.reduce((a, b) => a + b), nRect = ((w * (w + 1)) / 2) * ((h * (h + 1)) / 2);
      const fig: Figure = { w: W, h: H, shapes: [box(0, 0, W, H), ...Array.from({ length: w - 1 }, (_, i) => line([[g * (i + 1), 0], [g * (i + 1), H]])), ...Array.from({ length: h - 1 }, (_, i) => line([[0, g * (i + 1)], [W, g * (i + 1)]]))] };
      const d = squares ? numeric(c, 'How many squares are there in the figure?', nSq, [w * h, w * h + 1, nSq + 1, nRect], `Count by size: ${sq.map((x, i) => `${x} of ${i + 1} × ${i + 1}`).join(', ')}. Together ${nSq}.`) : numeric(c, 'How many rectangles are there in the figure? Squares count too.', nRect, [nSq, w * h, nRect - 1, nRect + w], `Choose 2 of the ${w + 1} upright lines and 2 of the ${h + 1} flat ones: ${(w * (w + 1)) / 2} × ${(h * (h + 1)) / 2} = ${nRect}.`);
      return { ...d, figures: [fig] };
    },
    c => {
      const [name, right, wrong, why] = c.r.pick([
        ['A', 8, [4, 6, 10, 12], 'Four small triangles, and four made of two small ones each.'],
        ['B', 16, [8, 12, 14, 20], 'Eight small ones, four made of two small ones along each side, and four halves of the square: 8 + 4 + 4 = 16.'],
        ['C', 13, [9, 10, 12, 16], 'Nine small ones, three made of four small ones, and the whole: 9 + 3 + 1 = 13.'],
      ] as [string, number, number[], string][]);
      const T = (x: number, y: number): P => [x * 100, 6 + y * 86.6], tri = [line([T(0.5, 0), T(1, 1), T(0, 1)], { close: true }), ...[1, 2].flatMap(i => { const t = i / 3; return [line([T(0.5 - t / 2, t), T(0.5 + t / 2, t)]), line([T(t, 1), T(0.5 + t / 2, t)]), line([T(1 - t, 1), T(0.5 - t / 2, t)])]; })];
      const fig: Figure = { shapes: name === 'C' ? tri : [box(), line([[0, 0], [100, 100]]), line([[100, 0], [0, 100]]), ...(name === 'B' ? [line([[50, 0], [50, 100]]), line([[0, 50], [100, 50]])] : [])] };
      return { ...numeric(c, 'How many triangles are there in the figure?', right, wrong, why), figures: [fig] };
    },
    c => until(() => {
      const near = ([x, y]: P): P[] => [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]].map(([a, b]): P => [x + a, y + b]).filter(([a, b]) => a >= 0 && a <= 3 && b >= 0 && b <= 3);
      const walk = (len: number): Seg[] => { let at: P = [c.r.int(0, 3), c.r.int(0, 3)]; const out = new Set<Seg>(); for (let i = 0; out.size < len && i < 40; i++) { const to = c.r.pick(near(at)); out.add(seg(at, to)); at = to; } return [...out]; };
      const small = walk(5), big = new Set([...small, ...walk(6), ...walk(5)]);
      if (small.length < 5 || big.size < 11 || big.size > 14) return null;
      const wrong: Seg[][] = [];
      for (let i = 0; i < 60 && wrong.length < c.options - 1; i++) { const w = walk(5); if (w.length === 5 && !hidden(w, big) && !wrong.some(o => hidden(o, new Set(w)))) wrong.push(w); }
      return wrong.length === c.options - 1 && { text: 'Which figure is hidden in this one? It must have the same size and must not be turned.', figures: [board([...big])], right: 'A', wrong: [], drawn: [small, ...wrong].map(centred), why: 'Pick one corner of each option, with its angle, and look for that corner in the big figure. In each wrong option at least one line is missing there.' };
    }),
    c => {
      const m = c.r.pick(MOTIFS), [qx, qy] = [c.r.int(0, 1), c.r.int(0, 1)], [mx, my] = [!!qx, !!qy];
      const full: Figure = { shapes: [box(), line([[50, 0], [50, 100]]), line([[0, 50], [100, 50]]), ...[0, 1].flatMap(x => [0, 1].flatMap(y => (x === qx && y === qy ? [] : corner(m, x, y)))), { k: 'text', at: [qx ? 75 : 25, qy ? 75 : 25], s: '?', size: 26 }] };
      return { text: 'Which piece completes the pattern?', figures: [full], right: 'A', wrong: [], drawn: [zoomed(m, mx, my), zoomed(m, !mx, my), zoomed(m, mx, !my), zoomed(m, !mx, !my), zoomed(m, mx, my, true)].slice(0, c.options), why: 'Each half of the pattern is the mirror image of the other half. Turn the piece next to the gap over the middle line, and you have the missing one.' };
    },
  ],
};
