// Reasoning questions with a single answer. Where more than one rule could
// fit, the generator checks the other rules too and throws the question away
// if they lead anywhere else.

import type { Figure } from './types';
import { CAPS, NAMES, gcd, n, numeric, until, wrongs, type Ctx, type Draft, type Gen } from './draft';
import { series } from './maths-arithmetic';
import { sufficient } from './maths-advanced';
import { CODE_WORDS, GROUPS, LONG_WORDS, NEAR_WORDS, NONSENSE, PHOTO, RELATIONS, SHORT_WORDS, THINGS, TINY_WORDS, VENN, VENN_WHY } from './reasoning-words';

const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const pos = (ch: string) => AZ.indexOf(ch) + 1;
const at = (p: number) => AZ[(((p - 1) % 26) + 26) % 26];
const shift = (w: string, k: number | ((i: number) => number)) => [...w].map((ch, i) => at(pos(ch) + (typeof k === 'number' ? k : k(i)))).join('');
const rev = (w: string) => [...w].reverse().join('');
const th = (k: number) => `${k}${k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] ?? 'th'}`;
/** Letter groups near the right one: one letter moved a little */
const nearLetters = (c: Ctx, right: string, extra: string[] = []): string[] => {
  const out = new Set(extra.filter(w => w !== right));
  while (out.size < 6) { const i = c.r.int(0, right.length - 1); const w = right.slice(0, i) + at(pos(right[i]) + c.r.pick([-2, -1, 1, 2])) + right.slice(i + 1); if (w !== right) out.add(w); }
  return [...out];
};
/** A wrong value for each option, away from every value another reading would give */
const apart = (c: Ctx, right: number, avoid: number[], unit?: number) => { const bad = new Set(avoid.filter(x => x !== right).map(n)); return wrongs(c, right, [], n, unit).filter(w => !bad.has(w)); };

// ── Number rules, for analogies and grids ──
const ONE: [string, (x: number) => number][] = [
  ['square', x => x * x], ['square plus 1', x => x * x + 1], ['square minus 1', x => x * x - 1], ['cube', x => x ** 3], ['cube plus 1', x => x ** 3 + 1], ['cube minus 1', x => x ** 3 - 1],
  ['x² + x', x => x * x + x], ['x² − x', x => x * x - x], ['x³ − x', x => x ** 3 - x], ['x³ + x', x => x ** 3 + x], ['2x² ', x => 2 * x * x], ['3x + 2', x => 3 * x + 2], ['4x − 1', x => 4 * x - 1], ['5x', x => 5 * x], ['7x', x => 7 * x], ['x² + 2x', x => x * x + 2 * x], ['6x', x => 6 * x], ['8x', x => 8 * x], ['9x', x => 9 * x], ['x + 11', x => x + 11],
];
const TWO: [string, (a: number, b: number) => number][] = [
  ['a × b', (a, b) => a * b], ['a × b + a', (a, b) => a * b + a], ['a × b + b', (a, b) => a * b + b], ['a × b − b', (a, b) => a * b - b], ['a² + b²', (a, b) => a * a + b * b], ['a² − b', (a, b) => a * a - b], ['a² + b', (a, b) => a * a + b],
  ['(a + b) × 2', (a, b) => (a + b) * 2], ['(a + b) × 3', (a, b) => (a + b) * 3], ['(a − b)²', (a, b) => (a - b) ** 2], ['a × b + a + b', (a, b) => a * b + a + b], ['a² − b²', (a, b) => a * a - b * b], ['2a + 3b', (a, b) => 2 * a + 3 * b], ['3a + 2b', (a, b) => 3 * a + 2 * b], ['a × b × 2', (a, b) => a * b * 2], ['a + b²', (a, b) => a + b * b], ['a + b', (a, b) => a + b], ['a × b + 1', (a, b) => a * b + 1], ['a × b − 1', (a, b) => a * b - 1],
];

// ── Statements about classes, checked on every possible world ──
type Quant = 'All' | 'Some' | 'No' | 'SomeNot';
interface Claim { q: Quant; a: number; b: number; maybe?: boolean }
const say = (x: Claim, w: string[]): string => x.maybe ? `All ${w[x.a]} being ${w[x.b]} is a possibility.` : x.q === 'All' ? `All ${w[x.a]} are ${w[x.b]}.` : x.q === 'No' ? `No ${w[x.a]} are ${w[x.b]}.` : x.q === 'Some' ? `Some ${w[x.a]} are ${w[x.b]}.` : `Some ${w[x.a]} are not ${w[x.b]}.`;
/** `world`: bit r is set when region r (a set of classes) has members */
const holds = (x: Claim, world: number, regions: number): boolean => {
  const A = 1 << x.a, B = 1 << x.b;
  for (let r = 1; r < regions; r++) {
    if (!(world & (1 << r)) || !(r & A)) continue;
    if (x.q === 'All' && !(r & B)) return false;
    if (x.q === 'No' && r & B) return false;
    if (x.q === 'Some' && r & B) return true;
    if (x.q === 'SomeNot' && !(r & B)) return true;
  }
  return x.q === 'All' || x.q === 'No';
};
function worlds(claims: Claim[], classes: number): number[] {
  const regions = 1 << classes, out: number[] = [];
  for (let w = 2; w < 2 ** regions; w += 2) {
    let all = true;
    for (let k = 0; k < classes && all; k++) { let some = false; for (let r = 1; r < regions && !some; r++) some = !!(w & (1 << r)) && !!(r & (1 << k)); all = some; }
    if (all && claims.every(x => holds(x, w, regions))) out.push(w);
  }
  return out;
}
const FOLLOW = ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows', 'Either I or II follows'];

function syllogism(c: Ctx): Draft {
  const { r } = c, classes = c.level === 1 || c.options === 4 ? 3 : r.chance(0.35) ? 4 : 3;
  return until(() => {
    const w = r.sample(THINGS, classes), quant = (): Quant => r.pick<Quant>(['All', 'All', 'Some', 'Some', 'No', ...(c.level === 3 ? ['SomeNot' as const] : [])]);
    const st: Claim[] = Array.from({ length: classes - 1 }, (_, i) => { const flip = r.chance(0.4); return { q: quant(), a: flip ? i + 1 : i, b: flip ? i : i + 1 }; });
    const W = worlds(st, classes);
    if (!W.length) return null;
    const regions = 1 << classes;
    const conc = (): Claim => { const far = r.chance(0.65); const [a, b] = far ? r.shuffle([0, classes - 1]) : r.sample([...Array(classes).keys()], 2); const maybe = c.level === 3 && r.chance(0.2); return { q: maybe ? 'All' : r.pick<Quant>(['Some', 'Some', 'All', 'No', ...(c.level > 1 ? ['SomeNot' as const] : [])]), a, b, ...(maybe ? { maybe } : {}) }; };
    const [x, y] = [conc(), conc()], text = [say(x, w), say(y, w)], given = st.map(s => say(s, w));
    if (text[0] === text[1] || text.some(t => given.includes(t))) return null;
    const ok = (z: Claim) => (z.maybe ? W.some(m => holds(z, m, regions)) && !W.every(m => holds(z, m, regions)) : W.every(m => holds(z, m, regions)));
    // A "possibility" that is already certain is worded badly: leave it out
    if ([x, y].some(z => z.maybe && W.every(m => holds(z, m, regions)))) return null;
    const [i, j] = [ok(x), ok(y)];
    const either = !i && !j && !x.maybe && !y.maybe && W.every(m => holds(x, m, regions) || holds(y, m, regions));
    if (either && c.options === 4) return null;
    const k = i && j ? 2 : i ? 0 : j ? 1 : either ? 4 : 3;
    if (k === 3 && r.chance(0.6)) return null;
    const why = [x, y].map((z, m) => `${m ? 'II' : 'I'}: ${ok(z) ? (z.maybe ? 'nothing in the statements stops it, so it is possible' : 'true in every diagram the statements allow') : z.maybe ? 'the statements rule it out' : 'you can draw a diagram where it is false'}.`).join('\n') + (either ? '\nBut the two cover every case between them, so one of them must be true.' : '');
    return { text: 'Take the statements as true, even if they sound odd. Which conclusions follow?', lines: [...given.map((s, m) => `Statement ${m + 1}: ${s}`), `I. ${text[0]}`, `II. ${text[1]}`], right: FOLLOW[k], wrong: [], fixed: FOLLOW.slice(0, c.options), why };
  });
}

// ── Inequalities, checked on every order ──
type Sign = '>' | '<' | '≥' | '≤' | '=';
const test: Record<Sign, (a: number, b: number) => boolean> = { '>': (a, b) => a > b, '<': (a, b) => a < b, '≥': (a, b) => a >= b, '≤': (a, b) => a <= b, '=': (a, b) => a === b };
function inequality(c: Ctx, coded: boolean): Draft {
  const { r } = c, size = c.level === 1 ? 4 : 5;
  const code = coded ? r.sample(['@', '#', '$', '%', '&', '©', '*'], 5) : [];
  const signs: Sign[] = ['>', '<', '≥', '≤', '='];
  const words: Record<Sign, string> = { '>': 'is greater than', '<': 'is smaller than', '≥': 'is not smaller than', '≤': 'is not greater than', '=': 'is equal to' };
  const show = (a: string, s: Sign, b: string) => `${a} ${coded ? code[signs.indexOf(s)] : s} ${b}`;
  return until(() => {
    const L = r.sample(['A', 'B', 'D', 'E', 'G', 'H', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'V'], size), up = r.chance(0.5);
    const rel: Sign[] = Array.from({ length: size - 1 }, () => r.chance(0.72) ? r.pick(up ? ['>', '≥', '='] as Sign[] : ['<', '≤', '='] as Sign[]) : r.pick(signs));
    const orders: number[][] = [];
    const go = (v: number[]) => { if (v.length === size) { orders.push(v); return; } for (let x = 1; x <= size; x++) if (!v.length || test[rel[v.length - 1]](v[v.length - 1], x)) go([...v, x]); };
    go([]);
    const conc = () => { const [a, b] = r.sample([...Array(size).keys()], 2); return { a, b, s: r.pick(['>', '<', '≥', '≤', '='] as Sign[]) }; };
    const [x, y] = [conc(), conc()];
    if ([x, y].some(z => Math.abs(z.a - z.b) < 2) || (x.a === y.a && x.b === y.b && x.s === y.s)) return null;
    const ok = (z: typeof x) => orders.every(o => test[z.s](o[z.a], o[z.b])), i = ok(x), j = ok(y);
    const either = !i && !j && orders.every(o => test[x.s](o[x.a], o[x.b]) || test[y.s](o[y.a], o[y.b]));
    if (either && c.options === 4) return null;
    const k = i && j ? 2 : i ? 0 : j ? 1 : either ? 4 : 3;
    if (k === 3 && r.chance(0.55)) return null;
    const chain = L.map((l, m) => (m ? `${rel[m - 1]} ${l}` : l)).join(' ');
    const lines = coded ? [...signs.map((s, m) => `P ${code[m]} Q means P ${words[s]} Q.`), `Statement: ${rel.map((s, m) => show(L[m], s, L[m + 1])).join(', ')}`] : [`Statement: ${chain}`];
    return {
      text: coded ? 'The signs mean what is given below. If the statement is true, which conclusions are true?' : 'If the statement is true, which conclusions are true?',
      lines: [...lines, `I. ${show(L[x.a], x.s, L[x.b])}`, `II. ${show(L[y.a], y.s, L[y.b])}`],
      right: FOLLOW[k].replace(/follows?/, m => (m === 'follow' ? 'are true' : 'is true')), wrong: [], fixed: FOLLOW.slice(0, c.options).map(f => f.replace(/follows?/, m => (m === 'follow' ? 'are true' : 'is true'))),
      why: `${coded ? `In plain signs: ${chain}.\n` : ''}${[x, y].map((z, m) => `${m ? 'II' : 'I'}: ${L[z.a]} ${z.s} ${L[z.b]} is ${ok(z) ? 'certain' : 'not certain'}.`).join(' ')}${either ? '\nBut one of the two must be true in every case.' : ''}\nA chain can be read only while its signs point the same way.`,
    };
  });
}

// ── Families ──
interface Person { name: string; male: boolean; father?: Person; mother?: Person; spouse?: Person; kids: Person[] }
function family(c: Ctx): Person[] {
  const names = c.r.sample('ABCDEFGHJKLMNPQRSTUVWXYZ'.split(''), 12); let k = 0;
  const born = (male: boolean): Person => ({ name: names[k++], male, kids: [] });
  const wed = (a: Person, b: Person) => { a.spouse = b; b.spouse = a; };
  const child = (f: Person, m: Person, male: boolean) => { const x = born(male); x.father = f; x.mother = m; f.kids.push(x); m.kids.push(x); return x; };
  const [g, h] = [born(true), born(false)]; wed(g, h);
  const [s, d] = [child(g, h, true), child(g, h, false)], t = child(g, h, c.r.chance(0.5));
  const sw = born(false), dh = born(true); wed(s, sw); wed(d, dh);
  const kids = [child(s, sw, true), child(s, sw, false), child(dh, d, c.r.chance(0.5))];
  return [g, h, s, d, t, sw, dh, ...kids];
}
const sibs = (x: Person) => (x.father ? x.father.kids.filter(k => k !== x) : []);
const parents = (x: Person) => [x.father, x.mother].filter((p): p is Person => !!p);
/** x is the … of y */
function relation(x: Person, y: Person): string | null {
  const m = x.male, pick = (a: string, b: string) => (m ? a : b);
  if (x.spouse === y) return pick('Husband', 'Wife');
  if (x.kids.includes(y)) return pick('Father', 'Mother');
  if (y.kids.includes(x)) return pick('Son', 'Daughter');
  if (sibs(y).includes(x)) return pick('Brother', 'Sister');
  if (parents(y).some(p => parents(p).includes(x))) return pick('Grandfather', 'Grandmother');
  if (parents(x).some(p => parents(p).includes(y))) return pick('Grandson', 'Granddaughter');
  if (parents(y).some(p => sibs(p).includes(x) || sibs(p).some(s => s.spouse === x))) return pick('Uncle', 'Aunt');
  if (sibs(y).some(s => s.kids.includes(x)) || (y.spouse && sibs(y.spouse).some(s => s.kids.includes(x)))) return pick('Nephew', 'Niece');
  if (parents(x).some(p => parents(y).some(q => sibs(p).includes(q)))) return 'Cousin';
  if (y.spouse && parents(y.spouse).includes(x)) return pick('Father-in-law', 'Mother-in-law');
  if (x.spouse && parents(x.spouse).includes(y)) return pick('Son-in-law', 'Daughter-in-law');
  if ((y.spouse && sibs(y.spouse).includes(x)) || sibs(y).some(s => s.spouse === x)) return pick('Brother-in-law', 'Sister-in-law');
  return null;
}
const KIN = ['Father', 'Mother', 'Brother', 'Sister', 'Uncle', 'Aunt', 'Son', 'Daughter', 'Grandfather', 'Grandmother', 'Grandson', 'Granddaughter', 'Nephew', 'Niece', 'Cousin', 'Father-in-law', 'Mother-in-law', 'Brother-in-law', 'Sister-in-law', 'Son-in-law', 'Daughter-in-law'];
const CLOSE = ['Husband', 'Wife', 'Father', 'Mother', 'Son', 'Daughter', 'Brother', 'Sister'];
const nearKin = (c: Ctx, right: string) => { const male = /father|brother|uncle|son|nephew|husband/i.test(right) && !/^(Grandmother|Mother)/.test(right); const same = KIN.filter(k => k !== right && (k === 'Cousin' || /^(Father|Brother|Uncle|Son|Grandfather|Grandson|Nephew)/.test(k) === male)); return c.r.sample(same, 5); };
/** A path of close relations through the family, each step read as "p is the … of q" */
function chain(c: Ctx, steps: number): { path: Person[]; right: string } {
  return until(() => {
    const all = family(c), path = [c.r.pick(all)];
    while (path.length <= steps) { const x = path[path.length - 1]; const next = all.filter(y => !path.includes(y) && CLOSE.includes(relation(x, y) ?? '')); if (!next.length) return null; path.push(c.r.pick(next)); }
    const right = relation(path[0], path[path.length - 1]);
    return right && !CLOSE.includes(right) ? { path, right } : c.r.chance(0.12) && right ? { path, right } : null;
  });
}

// ── Directions ──
const DIRS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const STEP: Record<number, [number, number]> = { 0: [0, 1], 2: [1, 0], 4: [0, -1], 6: [-1, 0] };

// ── Cubes ──
type Faces = [string, string, string, string, string, string]; // top, bottom, front, back, right, left
const TURN = (f: Faces): Faces[] => { const [t, b, fr, bk, r, l] = f; return [[fr, bk, b, t, r, l], [t, b, r, l, bk, fr], [l, r, fr, bk, t, b]]; };
const spins = (f: Faces): Faces[] => { const seen = new Map<string, Faces>([[f.join(), f]]); const q = [f]; while (q.length) for (const g of TURN(q.pop()!)) if (!seen.has(g.join())) { seen.set(g.join(), g); q.push(g); } return [...seen.values()]; };
export const cube = (top: string, front: string, right: string): Figure => ({
  w: 100, h: 100,
  shapes: [
    { k: 'line', pts: [[8, 36], [64, 36], [64, 92], [8, 92]], close: true },
    { k: 'line', pts: [[8, 36], [34, 10], [90, 10], [64, 36]], close: true },
    { k: 'line', pts: [[64, 36], [90, 10], [90, 66], [64, 92]], close: true },
    { k: 'text', at: [49, 23], s: top, size: 20 }, { k: 'text', at: [36, 65], s: front, size: 26 }, { k: 'text', at: [77, 51], s: right, size: 20 },
  ],
});

// ── Circles for the Venn options ──
const circle = (x: number, y: number, r: number) => ({ k: 'dot' as const, at: [x, y] as [number, number], r });
const VENN_FIG: Record<string, Figure> = {
  nested: { shapes: [circle(50, 50, 46), circle(50, 56, 31), circle(50, 62, 16)] },
  pairIn: { shapes: [circle(50, 50, 47), circle(29, 50, 17), circle(71, 50, 17)] },
  overlapIn: { shapes: [circle(50, 50, 47), circle(38, 50, 20), circle(62, 50, 20)] },
  overlapSep: { shapes: [circle(28, 34, 23), circle(58, 34, 23), circle(66, 80, 17)] },
  inSep: { shapes: [circle(34, 40, 32), circle(34, 48, 15), circle(80, 78, 17)] },
  allSep: { shapes: [circle(24, 28, 20), circle(76, 28, 20), circle(50, 76, 20)] },
  allOverlap: { shapes: [circle(36, 36, 27), circle(64, 36, 27), circle(50, 62, 27)] },
  inOverlap: { shapes: [circle(38, 50, 35), circle(42, 50, 16), circle(68, 50, 27)] },
  bridge: { shapes: [circle(20, 50, 19), circle(50, 50, 20), circle(80, 50, 19)] },
};

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const calc = (xs: number[], ops: string[]): number => {
  const v = [...xs], o = [...ops];
  for (let i = 0; i < o.length;) if (o[i] === '×' || o[i] === '÷') { v.splice(i, 2, o[i] === '×' ? v[i] * v[i + 1] : v[i] / v[i + 1]); o.splice(i, 1); } else i++;
  return v.slice(1).reduce((a, x, i) => (o[i] === '+' ? a + x : a - x), v[0]);
};
const eq = (xs: number[], ops: string[]) => xs.map((x, i) => (i ? `${ops[i - 1]} ${x}` : x)).join(' ');

export const REASONING: Record<string, Gen[]> = {
  'r-analogy': [
    c => { const R = c.r.pick(RELATIONS), [p, q] = c.r.sample(R.pairs, 2), flip = c.r.chance(0.25), v = flip ? 0 : 1; const right = q[v]; return { text: `${p[1 - v]} : ${p[v]} :: ${q[1 - v]} : ?`, right, wrong: c.r.shuffle(R.pairs.filter(x => x !== q && x !== p).map(x => x[v])), why: `The pair is ${R.name}. ${q[1 - v]} goes with ${right}.` }; },
    c => { const R = c.r.pick(RELATIONS), [p, ...o] = c.r.sample(R.pairs, c.options + 1); const mixed = o.slice(1).map((x, i) => `${x[0]} : ${o[(i + 1) % (o.length - 1) + 1][1]}`); return { text: `Which pair has the same relation as ${p[0]} : ${p[1]}?`, right: `${o[0][0]} : ${o[0][1]}`, wrong: mixed, why: `The relation is ${R.name}. Only ${o[0][0]} : ${o[0][1]} has it.` }; },
    c => until(() => {
      const [name, f] = c.r.pick(ONE), [a, b] = [c.r.int(3, 13), c.r.int(3, 13)];
      if (a === b || f(b) > 2500) return null;
      const other = ONE.filter(([, g]) => g(a) === f(a)).map(([, g]) => g(b));
      return { text: `${a} : ${f(a)} :: ${b} : ?`, right: n(f(b)), wrong: apart(c, f(b), other), why: `Rule: ${name.trim()}. ${a} gives ${f(a)}, so ${b} gives ${n(f(b))}.` };
    }),
    c => until(() => {
      const [name, f] = c.r.pick(TWO), set = () => { const a = c.r.int(3, 15), b = c.r.int(2, 12); return a !== b ? [a, b, f(a, b)] : null; };
      const xs = [set(), set(), set()];
      if (xs.some(x => !x || x[2] <= 0) || new Set(xs.map(x => x!.join())).size < 3) return null;
      const [p, q, s] = xs as number[][], fits = TWO.filter(([, g]) => g(p[0], p[1]) === p[2] && g(q[0], q[1]) === q[2]);
      const sh = (x: number[]) => `(${x.join(', ')})`, bad = new Set<string>();
      for (let i = 0; bad.size < 5 && i < 200; i++) { const a = c.r.int(3, 15), b = c.r.int(2, 12), v = f(a, b) + c.r.pick([-6, -4, -3, -2, 2, 3, 4, 5, 7]); if (a !== b && v > 0 && !fits.some(([, g]) => g(a, b) === v)) bad.add(sh([a, b, v])); }
      return bad.size === 5 && { text: `Which set has the same relation as ${sh(p)} and ${sh(q)}?`, right: sh(s), wrong: [...bad], why: `Call the numbers a, b and c. Here c = ${name}.\n${p[0]}, ${p[1]} give ${p[2]}; ${s[0]}, ${s[1]} give ${s[2]}.` };
    }),
    c => { const G = c.r.pick(GROUPS), o = c.r.pick(G.odd); return { text: 'Three of these four are alike in some way. Which is the odd one out?'.replace('Three of these four', c.options === 5 ? 'All but one of these' : 'Three of these four'), right: o, wrong: c.r.sample(G.items, Math.min(G.items.length, c.options - 1)), why: `The others are ${G.is}. ${o} is not.` }; },
    c => { const k = c.r.int(2, 4), base = Array.from({ length: 6 }, () => c.r.int(1, 26 - 3 * k)), right = (b: number, j: number) => at(b) + at(b + k) + at(b + 2 * k + j); const uniq = [...new Set(base)].slice(0, c.options); if (uniq.length < c.options) uniq.push(...[2, 5, 9, 11, 13].filter(x => !uniq.includes(x)).slice(0, c.options - uniq.length)); const odd = right(uniq[0], c.r.pick([-1, 1])); return { text: 'Which letter group is the odd one out?', right: odd, wrong: uniq.slice(1).map(b => right(b, 0)), why: `In the others each letter is ${k} places after the one before (${right(uniq[1], 0)}: ${pos(right(uniq[1], 0)[0])}, ${pos(right(uniq[1], 0)[0]) + k}, ${pos(right(uniq[1], 0)[0]) + 2 * k}). ${odd} breaks this.` }; },
    c => { const k = c.r.pick([1, 2, 3, -1, -2]), w = shift('A', c.r.int(0, 15)), step = c.r.int(1, 3), g = (b: string) => Array.from({ length: 4 }, (_, i) => at(pos(b) + i * step)).join(''), a = g(w), b = g(at(pos(w) + c.r.int(4, 9))), right = shift(b, k); return { text: `${a} : ${shift(a, k)} :: ${b} : ?`, right, wrong: nearLetters(c, right, [shift(b, -k), rev(right)]), why: `Every letter moves ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} ${k > 0 ? 'forward' : 'back'}.` }; },
  ],

  'r-series': [
    c => { const s = series(c, c.level), i = s.xs.length - 1; return numeric(c, `What comes in place of the question mark?\n${s.xs.map((x, k) => (k === i ? '?' : n(x))).join(', ')}`, s.xs[i], [s.xs[i] + 2, s.xs[i] - (s.xs[1] - s.xs[0])], s.why, n, Math.max(1, Math.round(Math.abs(s.xs[i]) / 25))); },
    c => {
      const k = [0, 1, 2].map(() => c.r.pick([-3, -2, -1, 1, 2, 3, 4])), s = [c.r.int(1, 26), c.r.int(1, 26), c.r.int(1, 26)], g = (i: number) => s.map((p, j) => at(p + i * k[j])).join(''), right = g(4);
      return { text: `What comes next?\n${[0, 1, 2, 3].map(g).join(', ')}, ?`, right, wrong: nearLetters(c, right, [g(5)]), why: `Read letter by letter. First letters move by ${n(k[0])}, second by ${n(k[1])}, third by ${n(k[2])}.` };
    },
    c => {
      // a, d, h, m …: the gap itself grows
      const s = c.r.int(1, 10), d = c.r.int(1, 3), e = c.r.pick([1, 1, 2]), xs = [s]; for (let i = 0; i < 5; i++) xs.push(xs[i] + d + i * e);
      const right = at(xs[5]);
      return { text: `What comes next?\n${xs.slice(0, 5).map(at).join(', ')}, ?`, right, wrong: [1, -1, 2, -2, 3].map(j => at(xs[5] + j)), why: `The gaps are ${d}, ${d + e}, ${d + 2 * e}, ${d + 3 * e}, and then ${d + 4 * e}.` };
    },
    c => until(() => {
      const len = c.r.pick([3, 4, 5]), unit = Array.from({ length: len }, () => c.r.pick(['a', 'b', 'c'])).join('');
      if (new Set(unit).size < 2) return null;
      const reps = len === 3 ? 4 : 3, full = unit.repeat(reps), gaps = c.r.sample([...full].map((_, i) => i), len === 3 ? 4 : 5).sort((a, b) => a - b);
      const fill = (o: string) => { let j = 0; return [...full].map((ch, i) => (gaps.includes(i) ? o[j++] : ch)).join(''); };
      const periodic = (t: string) => [2, 3, 4, 5, 6].some(p => t.length % p === 0 && t.length / p >= 2 && t === t.slice(0, p).repeat(t.length / p));
      const right = gaps.map(i => full[i]).join('');
      const bad = new Set<string>();
      for (let i = 0; i < 80 && bad.size < 5; i++) { const o = [...right].map(ch => (c.r.chance(0.35) ? c.r.pick(['a', 'b', 'c']) : ch)).join(''); if (o !== right && !periodic(fill(o))) bad.add(o); }
      return bad.size === 5 && { text: `Which letters, put in the blanks in order, complete the series?\n${[...full].map((ch, i) => (gaps.includes(i) ? '_' : ch)).join(' ')}`, right, wrong: [...bad], why: `The block “${unit}” repeats: ${Array(reps).fill(unit).join(' / ')}.` };
    }),
    c => { const p = c.r.int(1, 12), q = c.r.int(1, 3), a = c.r.int(3, 12), d = c.r.int(2, 6), g = (i: number) => `${at(p + i * q)}${a + i * d}${at(26 - p - i * q)}`; const right = g(4); return { text: `What comes next?\n${[0, 1, 2, 3].map(g).join(', ')}, ?`, right, wrong: [`${at(p + 4 * q)}${a + 4 * d + 1}${at(26 - p - 4 * q)}`, `${at(p + 4 * q + 1)}${a + 4 * d}${at(26 - p - 4 * q)}`, `${at(p + 4 * q)}${a + 4 * d}${at(26 - p - 4 * q - 1)}`, g(5)], why: `The first letter goes forward by ${q}, the number goes up by ${d}, and the last letter goes back by ${q}.` }; },
    c => { const s = series(c, c.level), i = c.r.int(2, s.xs.length - 2); return numeric(c, `Find the missing number.\n${s.xs.map((x, k) => (k === i ? '?' : n(x))).join(', ')}`, s.xs[i], [s.xs[i] + 1, s.xs[i] - 2], s.why, n, Math.max(1, Math.round(Math.abs(s.xs[i]) / 25))); },
  ],

  'r-coding': [
    c => { const [w, v] = c.r.sample(CODE_WORDS, 2), k = c.r.pick([-3, -2, -1, 1, 2, 3]), right = shift(v, k); return { text: `In a code, ${w} is written as ${shift(w, k)}. How is ${v} written in that code?`, right, wrong: nearLetters(c, right, [shift(v, -k), rev(right)]), why: `Each letter moves ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} ${k > 0 ? 'forward' : 'back'}: ${w} → ${shift(w, k)}, so ${v} → ${right}.` }; },
    c => { const [w, v] = c.r.sample(CODE_WORDS, 2), f = (x: string) => [...x].map(ch => at(27 - pos(ch))).join(''), right = f(v); return { text: `In a code, ${w} is written as ${f(w)}. How is ${v} written in that code?`, right, wrong: nearLetters(c, right, [rev(right), shift(right, 1)]), why: 'Each letter is replaced by its opposite: A ↔ Z, B ↔ Y, C ↔ X. The two positions always add to 27.' }; },
    c => { const [w, v] = c.r.sample(CODE_WORDS, 2), k = c.r.pick([1, -1, 2]), f = (x: string) => shift(rev(x), k), right = f(v); return { text: `In a code, ${w} is written as ${f(w)}. How is ${v} written in that code?`, right, wrong: nearLetters(c, right, [shift(v, k), rev(v), rev(right)]), why: `Write the word backwards, then move each letter ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} ${k > 0 ? 'forward' : 'back'}: ${v} → ${rev(v)} → ${right}.` }; },
    c => { const alt = c.r.pick([[1, -1], [2, -1], [1, 2], [-1, 2]]), [w, v] = c.r.sample(CODE_WORDS, 2), f = (x: string) => shift(x, i => alt[i % 2]), right = f(v); return { text: `In a code, ${w} is written as ${f(w)}. How is ${v} written in that code?`, right, wrong: nearLetters(c, right, [shift(v, alt[0]), shift(v, i => alt[(i + 1) % 2])]), why: `The letters move by ${n(alt[0])} and ${n(alt[1])} in turns: ${v} → ${right}.` }; },
    c => {
      const [a, b, d] = c.r.sample(TINY_WORDS, 3), s = (w: string) => [...w].reduce((t, ch) => t + pos(ch), 0), kind = c.r.int(0, 2);
      const f = [(w: string) => s(w), (w: string) => s(w) + w.length, (w: string) => [...w].reduce((t, ch) => t + 27 - pos(ch), 0)][kind];
      return numeric(c, `If ${a} = ${f(a)} and ${b} = ${f(b)}, what is ${d}?`, f(d), [[s(d) + 3, s(d) - 3, 81 - s(d)], [s(d), s(d) + 6, s(d) * 3], [s(d), 81 - s(d) + 3, s(d) + 3]][kind], [`Add the places of the letters in the alphabet: ${[...d].map(ch => `${ch} = ${pos(ch)}`).join(', ')}.`, `Add the places of the letters, and then the number of letters: ${[...d].map(pos).join(' + ')} + ${d.length}.`, `Count each letter from the end (Z = 1): ${[...d].map(ch => `${ch} = ${27 - pos(ch)}`).join(', ')}.`][kind] + `\nTotal ${f(d)}.`, String, 1);
    },
    c => until(() => {
      const words = c.r.sample(['we', 'play', 'good', 'music', 'you', 'love', 'old', 'songs', 'they', 'sing', 'new', 'games', 'are', 'fun'], 7), code = new Map(words.map((w, i) => [w, c.r.sample(NONSENSE, 18)[i]]));
      if (new Set(code.values()).size < 7) return null;
      const S = [[0, 1, 2], [0, 3, 4], [1, 4, 5]].map(ix => ix.map(i => words[i]));
      const ask = c.r.pick([0, 1, 4]), w = words[ask], inn = S.map(s => s.includes(w));
      const sure = [...code.values()].filter(x => S.every((s, i) => s.some(v => code.get(v) === x) === inn[i]));
      return sure.length === 1 && { text: `In a code language, what is the code for “${w}”?`, lines: S.map(s => `“${s.join(' ')}” is written as “${c.r.shuffle(s.map(v => code.get(v)!)).join(' ')}”`), right: code.get(w)!, wrong: c.r.shuffle([...code.values()].filter(x => x !== code.get(w))), why: `“${w}” is in sentences ${inn.map((x, i) => (x ? i + 1 : 0)).filter(Boolean).join(' and ')}. The only code word common to them is “${code.get(w)}”.` };
    }),
    c => { const x = c.r.pick([{ q: 'What is the colour of a clear sky?', a: 'blue' }, { q: 'What is the colour of human blood?', a: 'red' }, { q: 'What is the colour of grass?', a: 'green' }, { q: 'What is the colour of milk?', a: 'white' }, { q: 'What is the colour of coal?', a: 'black' }]); const cols = c.r.shuffle(['blue', 'red', 'green', 'white', 'black', 'yellow']); const i = cols.indexOf(x.a), right = cols[(i + 1) % 6]; return { text: `If ${cols.map((k, j) => `${k} is called ${cols[(j + 1) % 6]}`).join(', ')}, then: ${x.q}`, right: cap(right), wrong: cols.filter(k => k !== right).map(cap).sort((p) => (p === cap(x.a) ? -1 : 0)), why: `The true colour is ${x.a}, and ${x.a} is called ${right}.` }; },
  ],

  'r-blood': [
    c => { const { path, right } = chain(c, c.level === 1 ? 2 : c.r.pick([2, 3])); const L = path.slice(0, -1).map((p, i) => `${p.name} is the ${relation(p, path[i + 1])!.toLowerCase()} of ${path[i + 1].name}.`); const [x, y] = [path[0], path[path.length - 1]]; return { text: `${L.join(' ')} How is ${x.name} related to ${y.name}?`, right, wrong: nearKin(c, right), why: `Draw the family step by step from ${y.name} back to ${x.name}.\n${x.name} is ${y.name}’s ${right.toLowerCase()}.` }; },
    c => { const { path, right } = chain(c, c.r.pick([2, 3])); const used = [...new Set([...path.slice(0, -1).map((p, i) => relation(p, path[i + 1])!), ...c.r.sample(CLOSE, 8)])].slice(0, 4), sym = ['+', '−', '×', '÷']; const [x, y] = [path[0], path[path.length - 1]]; return { text: `What does the expression below mean for ${x.name} and ${y.name}? How is ${x.name} related to ${y.name}?`, lines: [...used.map((u, i) => `P ${sym[i]} Q means P is the ${u.toLowerCase()} of Q.`), `**${path.map((p, i) => (i ? `${sym[used.indexOf(relation(path[i - 1], p)!)]} ${p.name}` : p.name)).join(' ')}**`], right, wrong: nearKin(c, right), why: path.slice(0, -1).map((p, i) => `${p.name} is the ${relation(p, path[i + 1])!.toLowerCase()} of ${path[i + 1].name}.`).join(' ') + `\nSo ${x.name} is ${y.name}’s ${right.toLowerCase()}.` }; },
    c => { const p = c.r.pick(PHOTO); return { text: p.q, right: p.a, wrong: nearKin(c, p.a), why: p.why }; },
  ],

  'r-direction': [
    c => {
      const who = c.r.pick(NAMES), { legs, x, y, d } = until(() => {
        let dir = c.r.pick([0, 2, 4, 6]), x = 0, y = 0; const legs: { dir: number; len: number; turn?: string }[] = [];
        for (let i = 0; i < c.r.int(3, 4); i++) { let turn: string | undefined; if (i) { const right = c.r.chance(0.5); dir = (dir + (right ? 2 : 6)) % 8; turn = right ? 'right' : 'left'; } const len = c.r.int(2, 20); legs.push({ dir, len, turn }); x += STEP[dir][0] * len; y += STEP[dir][1] * len; }
        const d = Math.hypot(x, y); return Number.isInteger(d) && d > 1 && x !== 0 && y !== 0 && { legs, x, y, d };
      }, 20000);
      const dirName = DIRS[y > 0 ? (x > 0 ? 1 : 7) : x > 0 ? 3 : 5], walk = `${who} walks ${legs[0].len} km ${DIRS[legs[0].dir]}` + legs.slice(1).map(l => `, turns ${l.turn} and walks ${l.len} km`).join('') + '.';
      if (c.r.chance(0.6)) return numeric(c, `${walk} How far is ${who} from the starting point?`, d, [Math.abs(x) + Math.abs(y), legs.reduce((s, l) => s + l.len, 0), d + 2, d - 1], `In all: ${Math.abs(x)} km ${x > 0 ? 'east' : 'west'} and ${Math.abs(y)} km ${y > 0 ? 'north' : 'south'}.\nDistance = √(${Math.abs(x)}² + ${Math.abs(y)}²) = ${d} km.`, v => `${v} km`, 1);
      return { text: `${walk} In which direction is ${who} from the starting point?`, right: cap(dirName), wrong: c.r.shuffle(DIRS.filter(q => q !== dirName).map(cap)), why: `In all: ${Math.abs(x)} km ${x > 0 ? 'east' : 'west'} and ${Math.abs(y)} km ${y > 0 ? 'north' : 'south'}, so ${dirName}.` };
    },
    c => {
      const am = c.r.chance(0.5), side = c.r.pick(['right', 'left', 'behind', 'in front']), sh = am ? 6 : 2; // shadow points west in the morning
      const face = side === 'in front' ? sh : side === 'behind' ? (sh + 4) % 8 : side === 'right' ? (sh + 6) % 8 : (sh + 2) % 8, who = c.r.pick(NAMES);
      return { text: `One ${am ? 'morning just after sunrise' : 'evening just before sunset'}, ${who} saw ${who === 'Riya' ? 'her' : 'the'} shadow fall exactly ${side === 'behind' ? 'behind' : side === 'in front' ? 'in front' : `to the ${side}`}. Which direction was ${who} facing?`, right: cap(DIRS[face]), wrong: [0, 2, 4, 6].filter(f => f !== face).map(f => cap(DIRS[f])).concat('North-east'), why: `In the ${am ? 'morning the sun is in the east, so shadows fall to the west' : 'evening the sun is in the west, so shadows fall to the east'}.\n${side === 'in front' ? 'The shadow is in front' : side === 'behind' ? 'The shadow is behind' : `The ${side} hand points ${DIRS[sh]}`}, so the face is towards the ${DIRS[face]}.` };
    },
    c => {
      const off = c.r.int(1, 7), t = c.r.pick([[1, 30], [3, 0], [4, 30], [6, 0], [7, 30], [9, 0], [10, 30]]), h = (t[0] * 60 + t[1]) / 90, dir = (off + h) % 8;
      return { text: `A clock is laid flat so that at 12 noon its minute hand points ${DIRS[off]}. In which direction does the hour hand point at ${t[0]}:${String(t[1]).padStart(2, '0')}?`, right: cap(DIRS[dir]), wrong: c.r.shuffle(DIRS.filter((_, i) => i !== dir).map(cap)), why: `“12” points ${DIRS[off]}. At ${t[0]}:${String(t[1]).padStart(2, '0')} the hour hand is ${h * 45}° further clockwise.\nThat is ${DIRS[dir]}.` };
    },
    c => {
      const s = c.r.pick([0, 1, 2, 3, 4, 5, 6, 7]), T = Array.from({ length: 3 }, () => ({ d: c.r.pick([45, 90, 135, 180]), cw: c.r.chance(0.5) })), e = (((s * 45 + T.reduce((a, t) => a + (t.cw ? t.d : -t.d), 0)) % 360) + 360) % 360 / 45;
      return { text: `${c.r.pick(NAMES)} faces ${DIRS[s]}, then turns ${T.map(t => `${t.d}° ${t.cw ? 'clockwise' : 'anticlockwise'}`).join(', then ')}. Which direction is it now?`, right: cap(DIRS[e]), wrong: c.r.shuffle(DIRS.filter((_, i) => i !== e).map(cap)), why: `Add the turns, clockwise as plus: ${T.map(t => (t.cw ? '+' : '−') + t.d).join(' ')} = ${n(T.reduce((a, t) => a + (t.cw ? t.d : -t.d), 0))}°.\nFrom ${DIRS[s]} that ends at ${DIRS[e]}.` };
    },
  ],

  'r-ranking': [
    c => { const T = c.r.int(25, 60), l = c.r.int(6, T - 6), rr = T - l + 1, who = c.r.pick(NAMES); return c.r.chance(0.5) ? numeric(c, `${who} is ${th(l)} from the top in a class of ${T}. What is the rank from the bottom?`, rr, [T - l, rr + 1, l, rr - 2], `Rank from the other end = total − rank + 1 = ${T} − ${l} + 1 = ${rr}.`, th, 1) : numeric(c, `In a row, ${who} is ${th(l)} from the left and ${th(rr)} from the right. How many people are in the row?`, T, [T + 1, T - 1, T + 2, l + rr + 1], `Total = left + right − 1 = ${l} + ${rr} − 1 = ${T}. The person was counted twice.`, String, 1); },
    c => { const a = c.r.int(6, 18), b = c.r.int(6, 18), a2 = a + c.r.int(3, 12), T = a2 + b - 1, [x, y] = c.r.sample(NAMES, 2), nb = b + a2 - a; return numeric(c, `In a row, ${x} is ${th(a)} from the left and ${y} is ${th(b)} from the right. When they change places, ${x} becomes ${th(a2)} from the left. How many people are in the row?`, T, [T + 1, T - 1, a + b, nb], `${x} now stands where ${y} was: ${th(a2)} from the left and ${th(b)} from the right.\nTotal = ${a2} + ${b} − 1 = ${T}.`, String, 1); },
    c => { const T = c.r.int(30, 60), a = c.r.int(5, 14), b = c.r.int(5, 14), mid = T - a - b, [x, y] = c.r.sample(NAMES, 2); return numeric(c, `In a row of ${T} people, ${x} is ${th(a)} from the left and ${y} is ${th(b)} from the right. How many people are between them?`, mid, [mid + 1, mid - 1, mid + 2, T - a], `Between = total − (${a} + ${b}) = ${T} − ${a + b} = ${mid}.`, String, 1); },
    c => until(() => {
      const who = c.r.sample(NAMES, 5), rank = c.r.shuffle([0, 1, 2, 3, 4]), word = c.r.pick([['taller', 'shorter', 'tallest', 'shortest'], ['older', 'younger', 'oldest', 'youngest'], ['heavier', 'lighter', 'heaviest', 'lightest']]);
      const pairs = c.r.shuffle([...Array(5).keys()].flatMap(i => [...Array(5).keys()].filter(j => rank[i] < rank[j]).map(j => [i, j]))), use: number[][] = [];
      const perms: number[][] = []; const go = (p: number[]) => { if (p.length === 5) { perms.push(p); return; } for (let k = 0; k < 5; k++) if (!p.includes(k)) go([...p, k]); }; go([]);
      let left = perms;
      for (const [i, j] of pairs) { const next = left.filter(p => p[i] < p[j]); if (next.length < left.length) { use.push([i, j]); left = next; } if (left.length === 1) break; }
      if (left.length !== 1 || use.length > 6) return null;
      const askAt = c.r.int(0, 4), q = [`the ${word[2]}`, `the second ${word[2]}`, 'exactly in the middle', `the second ${word[3]}`, `the ${word[3]}`][askAt], order = rank.map((_, k) => who[rank.indexOf(k)]);
      return { text: `${use.map(([i, j]) => (c.r.chance(0.5) ? `${who[i]} is ${word[0]} than ${who[j]}.` : `${who[j]} is ${word[1]} than ${who[i]}.`)).join(' ')} Who is ${q}?`, right: order[askAt], wrong: c.r.shuffle(order.filter((_, k) => k !== askAt)), why: `The order is ${order.join(' > ')}.` };
    }),
  ],

  'r-words': [
    c => { const W = c.r.pick(NEAR_WORDS), s = [...W].sort((a, b) => (a.toLowerCase() < b.toLowerCase() ? -1 : 1)), k = c.r.int(1, 5); return { text: `These words are put in dictionary order: ${c.r.shuffle(W).join(', ')}. Which one comes ${k === 5 ? 'last' : th(k)}?`, right: s[k - 1], wrong: c.r.shuffle(s.filter((_, i) => i !== k - 1)), why: `The order is ${s.join(', ')}.` }; },
    c => { const w = c.r.pick(CODE_WORDS.concat(['CREATE', 'FLOWER', 'NUMBER', 'ORANGE', 'PRINCE', 'STRONG', 'HISTORY', 'PICTURE'])); let k = 0; const hit: string[] = []; for (let i = 0; i < w.length; i++) for (let j = i + 1; j < w.length; j++) if (Math.abs(pos(w[i]) - pos(w[j])) === j - i) { k++; hit.push(`${w[i]}–${w[j]}`); } return { ...numeric(c, `How many pairs of letters in the word ${w} have as many letters between them in the word as in the alphabet? Count forward and backward.`, k, [k + 1, k + 2, k + 3, Math.max(0, k - 1)], k ? `The pairs are ${hit.join(', ')}.` : 'No pair fits. Check the gaps one by one, both ways.', x => (x === 0 ? 'None' : String(x)), 1) }; },
    c => until(() => {
      const L = c.r.pick(LONG_WORDS), miss = (w: string) => { const pool = [...L]; let k = 0; for (const ch of w) { const i = pool.indexOf(ch); if (i < 0) k++; else pool.splice(i, 1); } return k; };
      const can = SHORT_WORDS.filter(w => miss(w) === 0), not = SHORT_WORDS.filter(w => miss(w) === 1), neg = c.r.chance(0.6);
      if (can.length < (neg ? c.options - 1 : 1) || not.length < (neg ? 1 : c.options - 1)) return null;
      const right = c.r.pick(neg ? not : can), out = [...right].find((ch, i) => [...right].slice(0, i + 1).filter(x => x === ch).length > [...L].filter(x => x === ch).length);
      return { text: `Which word can${neg ? 'not' : ''} be made from the letters of ${L}? Use each letter only as often as it comes.`, right, wrong: c.r.sample(neg ? can : not, c.options - 1), why: neg ? `${right} needs ${[...L].includes(out!) ? `one more ${out} than ${L} has` : `the letter ${out}, which is not in ${L}`}.` : `All letters of ${right} are in ${L}. Each of the others needs a letter that is missing.` };
    }),
    c => { const w = c.r.pick(CODE_WORDS.concat(['CREATE', 'FLOWER', 'NUMBER', 'HISTORY', 'PICTURE', 'BEDROOM', 'CAPTAIN'])), s = [...w].sort(), same = s.filter((ch, i) => ch === w[i]).length; return numeric(c, `The letters of ${w} are put in alphabetical order. How many letters stay in the same place?`, same, [same + 1, same + 2, same + 3, Math.max(0, same - 1)], `${w} becomes ${s.join('')}. Compare place by place: ${same || 'no'} letter${same === 1 ? ' stays' : 's stay'}.`, x => (x === 0 ? 'None' : String(x)), 1); },
    c => { const a = c.r.int(8, 18), b = c.r.int(2, 7), fromR = c.r.chance(0.5), toR = c.r.chance(0.5), base = fromR ? 27 - a : a, p = base + (toR ? b : -b); return { text: `Which letter is ${th(b)} to the ${toR ? 'right' : 'left'} of the ${th(a)} letter from the ${fromR ? 'right' : 'left'} end of the English alphabet?`, right: at(p), wrong: [at(base + (toR ? -b : b)), at(p + 1), at(p - 1), at(p + 2)], why: `The ${th(a)} letter from the ${fromR ? 'right' : 'left'} is ${at(base)}. ${b} place${b > 1 ? 's' : ''} to the ${toR ? 'right' : 'left'} is ${at(p)}.` }; },
  ],

  'r-operations': [
    c => { const { map, xs, ops, v } = until(() => { const o = ['+', '−', '×', '÷'], m = c.r.shuffle(o); if (o.every((x, i) => x === m[i])) return null; const xs = [c.r.int(6, 40), c.r.int(2, 9), c.r.int(2, 12), c.r.int(2, 9), c.r.int(1, 15)], shown = c.r.shuffle(o), real = shown.map(x => m[o.indexOf(x)]), v = calc(xs, real); return Number.isInteger(v) && v >= 0 && v < 400 && { map: m, xs, ops: shown, v }; }); const o = ['+', '−', '×', '÷'], real = ops.map(x => map[o.indexOf(x)]), direct = calc(xs, ops); return numeric(c, `If ${o.map((x, i) => `“${x}” means “${map[i]}”`).join(', ')}, what is the value of ${eq(xs, ops)}?`, v, [Number.isInteger(direct) && direct >= 0 ? direct : v + 6, v + 4, v - 3], `Put the real signs in: ${eq(xs, real)}.\nDivide and multiply first: ${v}.`); },
    c => until(() => {
      const o = ['+', '−', '×', '÷'], xs = [c.r.int(4, 40), c.r.int(2, 9), c.r.int(2, 12), c.r.int(2, 9), c.r.int(1, 12)], shown = c.r.shuffle(o), pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([i, j]) => [o[i], o[j]]);
      const swap = ([p, q]: string[]) => shown.map(x => (x === p ? q : x === q ? p : x)), [good] = c.r.sample(pairs, 1), v = calc(xs, swap(good));
      if (!Number.isInteger(v) || v < 0 || v > 300 || calc(xs, shown) === v || pairs.filter(p => Math.abs(calc(xs, swap(p)) - v) < 1e-9).length !== 1) return null;
      const sh = ([p, q]: string[]) => `${p} and ${q}`;
      return { text: `Which two signs should change places to make this equation correct?\n${eq(xs, shown)} = ${v}`, right: sh(good), wrong: c.r.shuffle(pairs.filter(p => p !== good).map(sh)), why: `Change ${sh(good)}: ${eq(xs, swap(good))} = ${v}. No other change gives ${v}.` };
    }, 20000),
    c => until(() => {
      const [name, f] = c.r.pick(TWO), rows = Array.from({ length: 3 }, () => [c.r.int(3, 14), c.r.int(2, 11)]);
      if (rows.some(([a, b]) => a <= b || f(a, b) <= 0) || new Set(rows.map(String)).size < 3) return null;
      const v = rows.map(([a, b]) => f(a, b)), other = TWO.filter(([, g]) => g(rows[0][0], rows[0][1]) === v[0] && g(rows[1][0], rows[1][1]) === v[1]).map(([, g]) => g(rows[2][0], rows[2][1]));
      if (other.some(x => x !== v[2])) return null;
      return { text: 'The same rule works in every row. Which number comes in place of the question mark?', table: [['First', 'Second', 'Third'], ...rows.map(([a, b], i) => [String(a), String(b), i === 2 ? '?' : String(v[i])])], right: n(v[2]), wrong: wrongs(c, v[2], [rows[2][0] * rows[2][1], v[2] + rows[2][1]].filter(x => x !== v[2])), why: `Third = ${name}, where a is the first number and b the second.\n${rows.map(([a, b], i) => `${a}, ${b} → ${v[i]}`).join('; ')}.` };
    }),
  ],

  'r-venn': [
    c => { const V = c.r.pick(VENN), s = c.r.pick(V.sets), other = c.r.sample(VENN.filter(x => x.kind !== V.kind), 4).slice(0, c.options - 1); return { text: `Which drawing shows the relation between ${s[0]}, ${s[1]} and ${s[2]}?`, right: 'A', wrong: [], drawn: [VENN_FIG[V.kind], ...other.map(x => VENN_FIG[x.kind])], why: VENN_WHY[V.kind] }; },
    c => { const [a, b, both, none] = [c.r.int(20, 70), c.r.int(20, 70), c.r.int(5, 18), c.r.int(3, 20)], T = a + b + both + none, k = c.r.int(0, 2), A = a + both, B = b + both; const [x, y] = c.r.pick([['tea', 'coffee'], ['cricket', 'football'], ['Hindi', 'English'], ['The Hindu', 'The Times']]); return k === 0 ? numeric(c, `In a group of ${T} people, ${A} like ${x}, ${B} like ${y} and ${both} like both. How many like neither?`, none, [none + both, T - A - B > 0 ? T - A - B : none + 3, both, none + 5], `At least one = ${A} + ${B} − ${both} = ${a + b + both}. Neither = ${T} − ${a + b + both} = ${none}.`) : k === 1 ? numeric(c, `In a group of ${T} people, ${A} like ${x}, ${B} like ${y} and ${none} like neither. How many like both?`, both, [none, both + none, both + 4, both - 3], `At least one = ${T} − ${none} = ${T - none}. Both = ${A} + ${B} − ${T - none} = ${both}.`) : numeric(c, `${A} people like ${x}, ${B} like ${y} and ${both} like both. How many like only one of the two?`, a + b, [a + b + both, A + B, a, b], `Only ${x}: ${A} − ${both} = ${a}. Only ${y}: ${B} − ${both} = ${b}. Together ${a + b}.`); },
    c => { const g = Array.from({ length: 7 }, () => c.r.int(3, 20)), [A, B, C, AB, BC, CA, all] = g, S = [A + AB + CA + all, B + AB + BC + all, C + BC + CA + all], T = g.reduce((x, y) => x + y), k = c.r.int(0, 2); const lines = [`Maths: ${S[0]}, Physics: ${S[1]}, Chemistry: ${S[2]}`, `Maths and Physics: ${AB + all}, Physics and Chemistry: ${BC + all}, Maths and Chemistry: ${CA + all}`, `All three: ${all}`], v = [T, A + B + C, AB + BC + CA][k]; return { ...numeric(c, `The lines show how many students passed in each subject. How many passed in ${['at least one subject', 'exactly one subject', 'exactly two subjects'][k]}?`, v, [T, A + B + C, AB + BC + CA, AB + BC + CA + 3 * all, T + all].filter(x => x !== v), [`Add the three, take away the pairs, add all three back: ${S.join(' + ')} − ${AB + all} − ${BC + all} − ${CA + all} + ${all} = ${T}.`, `Only maths ${A}, only physics ${B}, only chemistry ${C}. Together ${A + B + C}.`, `Each pair without the ones in all three: ${AB} + ${BC} + ${CA} = ${AB + BC + CA}.`][k]), lines }; },
  ],

  'r-syllogism': [syllogism],
  'r-inequality': [c => inequality(c, false), c => inequality(c, c.options === 5 && c.level > 1)],

  'r-calendar': [
    c => { const d = c.r.int(0, 6), k = c.r.int(25, 400), back = c.r.chance(0.4), e = (((d + (back ? -k : k)) % 7) + 7) % 7; return { text: `If today is ${DAYS[d]}, what day ${back ? `was it ${k} days ago` : `will it be after ${k} days`}?`, right: DAYS[e], wrong: c.r.shuffle(DAYS.filter((_, i) => i !== e)), why: `${k} ÷ 7 leaves ${k % 7}. Count ${k % 7} day${k % 7 === 1 ? '' : 's'} ${back ? 'back' : 'on'} from ${DAYS[d]}.` }; },
    c => { const y = c.r.int(1950, 2035), m = c.r.int(0, 11), d = c.r.int(1, 28), e = new Date(y, m, d).getDay(); return { text: `What day of the week ${y < 2026 ? 'was' : 'is'} ${d} ${MONTHS[m]} ${y}?`, right: DAYS[e], wrong: c.r.shuffle(DAYS.filter((_, i) => i !== e)), why: `Odd days: count the years before ${y}, the months before ${MONTHS[m]}, and the date.\nCode method: century code + year + leap years + month code + date, then divide by 7. It comes to ${DAYS[e]}.` }; },
    c => { const y = c.r.int(2001, 2030), m = c.r.int(0, 10), d1 = c.r.int(1, 28), m2 = c.r.int(m + 1, 11), d2 = c.r.int(1, 28), a = new Date(y, m, d1), b = new Date(y, m2, d2), gap = Math.round((b.getTime() - a.getTime()) / 864e5); return { text: `If ${d1} ${MONTHS[m]} ${y} is a ${DAYS[a.getDay()]}, what day is ${d2} ${MONTHS[m2]} ${y}?`, right: DAYS[b.getDay()], wrong: c.r.shuffle(DAYS.filter((_, i) => i !== b.getDay())), why: `There are ${gap} days between them. ${gap} ÷ 7 leaves ${gap % 7}, so move ${gap % 7} day${gap % 7 === 1 ? '' : 's'} on from ${DAYS[a.getDay()]}.` }; },
    c => { const y = c.r.int(1996, 2030), leap = (x: number) => (x % 4 === 0 && x % 100 !== 0) || x % 400 === 0, same = (a: number, b: number) => leap(a) === leap(b) && new Date(a, 0, 1).getDay() === new Date(b, 0, 1).getDay(); let z = y + 1; while (!same(y, z)) z++; return numeric(c, `Which is the next year with the same calendar as ${y}?`, z, [y + 6, y + 7, y + 11, y + 5, y + 28].filter(x => x !== z), `Add the odd days year by year (1 for a plain year, 2 for a leap year) until they come to a multiple of 7, and the kind of year matches.\nThat is ${z}.`, String, 1); },
    c => { const h = c.r.int(1, 12), m = c.r.step(0, 55, 5), raw = Math.abs(30 * h - 5.5 * m) % 360, a = Math.min(raw, 360 - raw); return numeric(c, `What is the angle between the hands of a clock at ${h}:${String(m).padStart(2, '0')}?`, a, [Math.abs(30 * h - 6 * m) % 360, 180 - a > 0 ? 180 - a : a + 15, a + 7.5, a + 10].filter(x => x !== a), `Angle = |30h − 5½m| = |${30 * h} − ${n(5.5 * m)}| = ${n(Math.abs(30 * h - 5.5 * m))}°${raw !== a || Math.abs(30 * h - 5.5 * m) >= 360 ? `, and the smaller angle is ${n(a)}°` : ''}.`, x => `${n(x)}°`, 7.5); },
    c => { const f = c.r.pick([[22, 'How many times in a day are the hands of a clock on top of each other?', 'They meet 11 times in 12 hours, so 22 times in 24.', [24, 23, 20, 44]], [44, 'How many times in a day are the hands of a clock at right angles?', '22 times in 12 hours, so 44 times in 24.', [48, 22, 24, 40]], [22, 'How many times in a day do the hands of a clock point in opposite directions?', '11 times in 12 hours, so 22 times in 24.', [24, 12, 44, 23]]] as [number, string, string, number[]][]); return numeric(c, f[1], f[0], f[3], f[2]); },
    c => { const l = c.r.pick([2, 3, 4, 5, 6]), fast = c.r.chance(0.5), h = c.r.int(4, 11), off = l * h, start = 8 * 60, real = start + h * 60, shown = real + (fast ? off : -off), cl = (x: number) => `${Math.floor(x / 60) % 12 || 12}:${String(x % 60).padStart(2, '0')} ${Math.floor(x / 60) % 24 >= 12 ? 'pm' : 'am'}`; return { text: `A watch ${fast ? 'gains' : 'loses'} ${l} minutes every hour. It was set right at 8:00 am. What will it show when the right time is ${cl(real)}?`, right: cl(shown), wrong: [cl(real + (fast ? -off : off)), cl(shown + l), cl(shown - l), cl(real + (fast ? off + 10 : -off - 10))], why: `${h} hours have passed, so it is ${off} minutes ${fast ? 'fast' : 'slow'}: ${cl(shown)}.` }; },
  ],

  'r-dice': [
    c => until(() => {
      const L = c.r.shuffle(['1', '2', '3', '4', '5', '6']) as Faces, all = spins(L), [u, v] = c.r.sample(all, 2);
      const see = (f: Faces) => [f[0], f[2], f[4]], [p, q] = [see(u), see(v)], common = p.filter(x => q.includes(x));
      if (common.length === 3 || common.length === 0) return null;
      // Every cube that could show both pictures
      const opp = (f: Faces, x: string) => f[[1, 0, 3, 2, 5, 4][f.indexOf(x)]];
      const cubes: Faces[] = []; const go = (f: string[]) => { if (f.length === 6) { if (f[0] === '1') cubes.push(f as Faces); return; } for (const x of ['1', '2', '3', '4', '5', '6']) if (!f.includes(x)) go([...f, x]); }; go([]);
      const fit = cubes.filter(k => { const s = spins(k).map(f => see(f).join()); return s.includes(p.join()) && s.includes(q.join()); });
      const ask = c.r.pick(['1', '2', '3', '4', '5', '6'].filter(x => new Set(fit.map(f => opp(f, x))).size === 1));
      if (!ask) return null;
      const right = opp(L, ask);
      return { text: `Two positions of the same dice are shown. Which number is opposite ${ask}?`, figures: [cube(p[0], p[1], p[2]), cube(q[0], q[1], q[2])], right, wrong: c.r.shuffle(['1', '2', '3', '4', '5', '6'].filter(x => x !== right && x !== ask)), why: `Numbers seen together can never be opposite. ${common.length === 1 ? `${common[0]} is seen in both. Go round the dice in the same direction from ${common[0]} in each picture: the numbers in the same place are opposite.` : `${common.join(' and ')} are seen in both, so the two remaining faces in the pictures are opposite each other.`}\nOpposite pairs: ${[[0, 1], [2, 3], [4, 5]].map(([i, j]) => `${L[i]}–${L[j]}`).join(', ')}.` };
    }),
    c => {
      const f = c.r.shuffle(['1', '2', '3', '4', '5', '6']), S = 24, sq = (x: number, y: number, s: string) => [{ k: 'line' as const, pts: [[x, y], [x + S, y], [x + S, y + S], [x, y + S]] as [number, number][], close: true }, { k: 'text' as const, at: [x + S / 2, y + S / 2] as [number, number], s, size: 15 }];
      const arm = c.r.int(0, 3), fig: Figure = { w: 72, h: 96, shapes: [0, 1, 2, 3].flatMap(i => sq(24, i * S, f[i])).concat(sq(0, arm * S, f[4]), sq(48, c.r.int(0, 3) * S, f[5])) };
      const opp: Record<string, string> = { [f[0]]: f[2], [f[2]]: f[0], [f[1]]: f[3], [f[3]]: f[1], [f[4]]: f[5], [f[5]]: f[4] }, ask = c.r.pick(f), right = opp[ask];
      return { text: `This sheet is folded into a dice. Which number will be opposite ${ask}?`, figures: [fig], right, wrong: c.r.shuffle(f.filter(x => x !== right && x !== ask)), why: `In a straight line of four, every second face is opposite: ${f[0]}–${f[2]} and ${f[1]}–${f[3]}. The two side flaps are opposite each other: ${f[4]}–${f[5]}.` };
    },
    c => { const k = c.r.int(3, 7), kind = c.r.int(0, 3), v = [8, 12 * (k - 2), 6 * (k - 2) ** 2, (k - 2) ** 3][kind], name = ['three faces painted', 'exactly two faces painted', 'exactly one face painted', 'no face painted'][kind], all = [8, 12 * (k - 2), 6 * (k - 2) ** 2, (k - 2) ** 3]; return numeric(c, `A cube painted on all sides is cut into ${k ** 3} equal small cubes. How many of them have ${name}?`, v, [...all.filter(x => x !== v), v + 4], `Each edge is cut into ${k} parts.\nThree faces: 8 corners. Two faces: 12(n − 2) = ${all[1]}. One face: 6(n − 2)² = ${all[2]}. None: (n − 2)³ = ${all[3]}.`); },
  ],

  'r-sufficiency': [
    c => { const [a, b] = c.r.sample(NAMES, 2), T = c.r.int(30, 50), k = c.r.int(8, 20); return sufficient(c, `What is ${a}’s rank from the top in the class?`, `${a} is ${th(k)} from the bottom.`, `There are ${T} students in the class, and ${b} is ${th(k - 3)} from the bottom.`, 4, `Rank from the top = total − rank from the bottom + 1 = ${T - k + 1}. The rank is in I and the total is in II.`); },
    c => { const [x, y, z] = c.r.sample(CAPS, 3); return sufficient(c, `How is ${x} related to ${y}?`, `${x} is the brother of ${z}.`, `${z} is the daughter of ${y}.`, 4, `II makes ${z} a child of ${y}. With I, ${x} is ${y}’s son. Neither says it alone.`); },
    c => { const [x, y, z] = c.r.sample(CAPS, 3); return sufficient(c, `In which direction is ${x} from ${y}?`, `${z} is north of ${y} and west of ${x}.`, `${y} is south-west of ${x}.`, 2, `I: from ${y} go north to ${z}, then east to ${x}, so ${x} is north-east. II says the same thing directly. Either is enough.`); },
    c => { const w = c.r.sample(NAMES, 4); return sufficient(c, `Who is the tallest among ${w.join(', ')}?`, `${w[0]} is taller than ${w[1]} and ${w[2]}.`, `${w[3]} is shorter than ${w[0]}.`, 4, `I leaves out ${w[3]}, and II covers only ${w[3]}. Together ${w[0]} is the tallest.`); },
    c => { const d = c.r.int(2, 6); return sufficient(c, 'On which day was the meeting held?', `It was held after ${DAYS[d - 1]} but before ${DAYS[(d + 1) % 7]} of the same week.`, `It was held ${d} day${d > 1 ? 's' : ''} after Sunday.`, 2, `I leaves only ${DAYS[d]}. II also gives ${DAYS[d]}. Either is enough.`); },
    c => { const w = c.r.sample(NAMES, 5); return sufficient(c, `Five friends sit in a row. Who sits in the middle?`, `${w[0]} sits at the left end and ${w[1]} at the right end.`, `${w[2]} sits next to ${w[0]}.`, 3, `The middle can still be ${w[3]} or ${w[4]}. Even both together are not enough.`); },
    c => { const [a, b, d] = c.r.sample(NONSENSE, 3); return sufficient(c, 'In a code language, what is the code for “rain”?', `“rain is good” is written as “${a} ${b} ${d}”.`, `“good food is” is written as “${d} ti ${b}”.`, 4, `“is” and “good” are common to both, and so are ${b} and ${d}. What is left in I is ${a}, the code for “rain”.`); },
    c => { const [a, b] = c.r.sample(NAMES, 2), k = c.r.int(3, 9); return sufficient(c, `How old is ${a}?`, `${a} is ${k} years older than ${b}.`, `${a} was born in ${2026 - 20 - k} and it is 2026 now, after the birthday.`, 1, `II gives the age directly: ${20 + k}. I needs ${b}’s age, which is not given.`); },
    c => { const w = c.r.sample(NAMES, 3); return sufficient(c, `Is ${w[0]} the uncle of ${w[1]}?`, `${w[0]} is the brother of ${w[1]}’s mother.`, `${w[2]} is the father of ${w[1]}, and ${w[0]} has no brother or sister other than ${w[2]}’s wife.`, 0, `I says it directly: a mother’s brother is an uncle. II does not say whether ${w[0]} is a man or a woman.`); },
    c => { const k = c.r.int(12, 25); return sufficient(c, `How many people are standing in the queue?`, `${c.r.pick(NAMES)} is ${th(k)} from the front.`, `There are ${k + 4} people behind the ${th(5)} person.`, 1, `II: ${5} + ${k + 4} = ${k + 9} people. I gives one position but nothing about the other side.`); },
  ],
};
