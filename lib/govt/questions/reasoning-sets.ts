// Seating, floors, boxes, days and matching puzzles, with up to five
// questions on each. The clues always leave exactly one arrangement.

import { numeric, until, type Ctx, type Draft, type SetDraft, type SetGen } from './draft';
import { chooseClues, clue, type Clue } from './one-solution';

const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'];
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : xs[0]);
const count = (x: number) => (x === 0 ? 'None' : cap(NUM[x] ?? String(x)));
const letters = (c: Ctx, n: number, from = 'ABCDEFGHJKLMNPQRSTUVW') => c.r.sample(from.split(''), n).sort();
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const mod = (x: number, n: number) => ((x % n) + n) % n;

/** One thing everybody has a different one of */
interface Trait {
  names: string[];
  who: (x: string) => string;
  has: (s: string, x: string) => string;
  not: (s: string, x: string) => string;
  /** Which one does s have? */
  which: (s: string) => string;
  /** "Each likes a different colour: …" */
  intro: string;
}
const TRAITS: Trait[] = [
  { names: ['red', 'blue', 'green', 'yellow', 'white', 'black', 'pink', 'brown'], who: x => `the one who likes ${x}`, has: (s, x) => `${s} likes ${x}`, not: (s, x) => `${s} does not like ${x}`, which: s => `Which colour does ${s} like?`, intro: 'Each likes a different colour' },
  { names: ['Patna', 'Delhi', 'Mumbai', 'Jaipur', 'Bhopal', 'Pune', 'Surat', 'Ranchi'], who: x => `the one from ${x}`, has: (s, x) => `${s} is from ${x}`, not: (s, x) => `${s} is not from ${x}`, which: s => `Which city is ${s} from?`, intro: 'Each is from a different city' },
  { names: ['Maths', 'Physics', 'Hindi', 'History', 'Biology', 'English', 'Music', 'Geography'], who: x => `the one who teaches ${x}`, has: (s, x) => `${s} teaches ${x}`, not: (s, x) => `${s} does not teach ${x}`, which: s => `Which subject does ${s} teach?`, intro: 'Each teaches a different subject' },
  { names: ['mango', 'apple', 'banana', 'guava', 'papaya', 'orange', 'litchi', 'grapes'], who: x => `the one who eats ${x}`, has: (s, x) => `${s} eats ${x}`, not: (s, x) => `${s} does not eat ${x}`, which: s => `Which fruit does ${s} eat?`, intro: 'Each eats a different fruit' },
  { names: ['doctor', 'lawyer', 'teacher', 'banker', 'engineer', 'singer', 'farmer', 'writer'], who: x => `the ${x}`, has: (s, x) => `${s} is the ${x}`, not: (s, x) => `${s} is not the ${x}`, which: s => `What is ${s}’s job?`, intro: 'Each has a different job' },
  { names: ['chess', 'cricket', 'hockey', 'tennis', 'football', 'kabaddi', 'carrom', 'golf'], who: x => `the one who plays ${x}`, has: (s, x) => `${s} plays ${x}`, not: (s, x) => `${s} does not play ${x}`, which: s => `Which game does ${s} play?`, intro: 'Each plays a different game' },
];

/** One true statement among false ones. */
const trueOne = (c: Ctx, truths: string[], lies: string[], why: string, text = 'Which statement is true?'): Draft | null => {
  const right = c.r.pick(truths), wrong = [...new Set(lies)].filter(x => !truths.includes(x));
  return truths.length && wrong.length >= 4 ? { text, right, wrong: c.r.sample(wrong, 4), why } : null;
};
const pairs = (c: Ctx, text: string, right: [string, string], names: string[], why: string): Draft => {
  const sh = (p: string[]) => [...p].sort().join(' and ');
  const wrong = new Set<string>();
  while (wrong.size < 5) { const w = c.r.chance(0.6) ? sh([c.r.pick(right), c.r.pick(names)]) : sh(c.r.sample(names, 2)); if (w !== sh(right) && new Set(w.split(' and ')).size === 2) wrong.add(w); }
  return { text, right: sh(right), wrong: [...wrong], why };
};
/** Deals the questions asked for, no two alike */
const deal = (c: Ctx, makers: (() => Draft | null)[], want: number): Draft[] => {
  const out: Draft[] = [], order = c.r.shuffle(makers);
  for (let i = 0; out.length < want && i < order.length * 6; i++) { const d = order[i % order.length](); if (d && !out.some(x => x.text === d.text && (x.right === d.right || !/^Which statement/.test(x.text)))) out.push(d); }
  return out;
};

// ── One row ──

const row = (mixed: boolean, withTrait = false): SetGen => (c, want) => {
  const { r } = c, n = withTrait ? 6 : mixed ? 7 : c.level === 1 ? 6 : r.pick([7, 8]);
  const people = letters(c, n), trait = withTrait ? r.pick(TRAITS) : null, things = trait ? r.sample(trait.names, n) : [];
  const names = [...people, ...things.map(x => trait!.who(x))], group = names.map((_, i) => (i < n ? 0 : 1));
  const pos = [...r.shuffle(range(n)), ...(trait ? r.shuffle(range(n)) : [])];
  const south = mixed ? r.sample(range(n), 3).sort((a, b) => a - b) : [], face = names.map((_, i) => (south.includes(i) ? -1 : 1));
  const place = (d: number) => `${Math.abs(d) === 1 ? 'just' : ORD[Math.abs(d)]} to the ${d > 0 ? 'right' : 'left'}`;
  const sits = (a: number, b: number, d: number) => `${cap(names[a])} sits ${place(d)} of ${names[b]}.`;

  const pool: Clue[] = [];
  names.forEach((_, a) => {
    const p = pos[a], end = p === 0 || p === n - 1;
    pool.push(end ? clue(n, a, -1, x => x === 0 || x === n - 1, `${cap(names[a])} sits at one of the ends.`, 'end', 2) : clue(n, a, -1, x => x !== 0 && x !== n - 1, `${cap(names[a])} does not sit at either end.`, 'end', 0.5));
    if (!mixed) { const left = p < n / 2, k = left ? p + 1 : n - p; pool.push(clue(n, a, -1, x => x === p, k === 1 ? `${cap(names[a])} sits at the ${left ? 'left' : 'right'} end.` : `${cap(names[a])} sits ${ORD[k]} from the ${left ? 'left' : 'right'} end.`, 'fixed', 1)); }
    names.forEach((_, b) => {
      if (a === b) return;
      const same = group[a] !== group[b] && pos[a] === pos[b], d = (pos[a] - pos[b]) * face[b], g = Math.abs(d);
      if (group[a] !== group[b]) { if (a < b) pool.push(same ? clue(n, a, b, (x, y) => x === y, `${trait!.has(names[a], things[b - n])}.`, 'link', 2) : clue(n, a, b, (x, y) => x !== y, `${trait!.not(names[a], things[b - n])}.`, 'not', 0.4)); if (same) return; }
      if (g <= 4) pool.push(clue(n, a, b, (x, y) => (x - y) * face[b] === d, sits(a, b, d), 'exact', 2));
      if (a < b) pool.push(g === 1 ? clue(n, a, b, (x, y) => Math.abs(x - y) === 1, `${cap(names[a])} sits next to ${names[b]}.`, 'next', 2) : clue(n, a, b, (x, y) => Math.abs(x - y) === g, `Exactly ${NUM[g - 1]} ${g === 2 ? 'person sits' : 'people sit'} between ${names[a]} and ${names[b]}.`, 'gap', 3));
      if (a < b && g > 1) pool.push(clue(n, a, b, (x, y) => Math.abs(x - y) > 1, `${cap(names[a])} does not sit next to ${names[b]}.`, 'not', 0.6));
    });
  });
  const clues = chooseClues(c, n, group, pool, withTrait ? 12 : 8, { fixed: 1, end: 2, not: 2, link: 3 });

  const at = (p: number) => people[pos.indexOf(p)], P = range(n), order = P.map(at), what = (p: number) => things[pos.slice(n).indexOf(p)];
  const why = `From left to right: ${P.map(p => at(p) + (trait ? ` (${what(p)})` : '') + (mixed ? (south.includes(pos.indexOf(p)) ? ' ↓' : ' ↑') : '')).join(', ')}.${mixed ? ' ↑ faces north and ↓ faces south.' : ''}`;
  const others = (x: string) => r.shuffle(people.filter(y => y !== x));
  const items = deal(c, [
    () => { const x = r.int(0, n - 1), k = r.pick([-3, -2, 2, 3, 1, -1]), p = pos[x] + k * face[x]; return p < 0 || p >= n ? null : { text: `Who sits ${place(k)} of ${people[x]}?`, right: at(p), wrong: others(at(p)).filter(y => y !== people[x]), why }; },
    () => { const [x, y] = r.sample(range(n), 2), g = Math.abs(pos[x] - pos[y]) - 1; return { ...numeric(c, `How many people sit between ${people[x]} and ${people[y]}?`, g, [g + 1, g + 2, Math.max(0, g - 1), g + 3], why, count, 1), wrong: range(n - 1).filter(k => k !== g).sort((p, q) => Math.abs(p - g) - Math.abs(q - g)).slice(0, 4).map(count) }; },
    () => pairs(c, 'Who sit at the two ends of the row?', [at(0), at(n - 1)], people, why),
    () => { const p = r.int(1, n - 2); return pairs(c, `Who are the neighbours of ${at(p)}?`, [at(p - 1), at(p + 1)], people.filter(x => x !== at(p)), why); },
    () => { const T: string[] = [], F: string[] = []; for (let i = 0; i < 60; i++) { const [a, b] = r.sample(range(n), 2), d = (pos[a] - pos[b]) * face[b], k = r.pick([-3, -2, -1, 1, 2, 3]); if (Math.abs(d) <= 3) T.push(sits(a, b, d)); if (k !== d) F.push(sits(a, b, k)); } return trueOne(c, T, F, why); },
    ...(mixed ? [] : [
      () => { const p = r.int(0, n - 1), left = r.chance(0.5), k = left ? p + 1 : n - p; return { text: k === 1 ? `Who sits at the ${left ? 'left' : 'right'} end?` : `Who sits ${ORD[k]} from the ${left ? 'left' : 'right'} end?`, right: at(p), wrong: others(at(p)), why }; },
      () => { const [x, y] = r.sample(range(n), 2), z = r.pick(range(n).filter(k => k !== x && k !== y)), s = [...order]; [s[pos[x]], s[pos[y]]] = [s[pos[y]], s[pos[x]]]; const k = r.pick([-1, 1]), a = s[s.indexOf(people[z]) + k]; return a ? { text: `If ${people[x]} and ${people[y]} change places, who sits just to the ${k > 0 ? 'right' : 'left'} of ${people[z]}?`, right: a, wrong: others(a).filter(q => q !== people[z]), why: `${why}\nAfter the change: ${s.join(', ')}.` } : null; },
    ]),
    ...(trait ? [
      () => { const p = r.int(0, n - 1); return { text: trait.which(at(p)), right: cap(what(p)), wrong: r.shuffle(things.filter(x => x !== what(p))).map(cap), why }; },
      () => { const p = r.int(0, n - 1), k = r.pick([-2, -1, 1, 2]); return p + k < 0 || p + k >= n ? null : { text: `Who sits ${place(k)} of ${trait.who(what(p))}?`, right: at(p + k), wrong: others(at(p + k)), why }; },
    ] : []),
  ], want);
  const dirs = mixed ? `${list(south.map(i => people[i]))} face south and the others face north.` : 'All of them face north.';
  return { text: `${cap(NUM[n] ?? String(n))} people, ${list(people)}, sit in a row, not in this order. ${dirs}${trait ? ` ${trait.intro}: ${list(r.shuffle(things))}.` : ''}`, lines: clues.map(q => q.text), items };
};

// ── Two rows that face each other ──

const twoRows: SetGen = (c, want) => {
  const { r } = c, n = c.level === 1 ? 4 : 5;
  // Seen from above, west to east. The first row faces south, the second north.
  const A = letters(c, n, 'ABCDEFGH'), B = letters(c, n, 'PQRSTUVW'), names = [...A, ...B], group = names.map((_, i) => (i < n ? 0 : 1)), pos = [...r.shuffle(range(n)), ...r.shuffle(range(n))];
  const face = (i: number) => (i < n ? -1 : 1), place = (d: number) => `${Math.abs(d) === 1 ? 'just' : ORD[Math.abs(d)]} to the ${d > 0 ? 'right' : 'left'}`;
  const pool: Clue[] = [];
  names.forEach((A1, a) => {
    if (pos[a] === 0 || pos[a] === n - 1) pool.push(clue(n, a, -1, x => x === 0 || x === n - 1, `${A1} sits at one of the ends of the row.`, 'end', 2));
    if (n % 2 && pos[a] === (n - 1) / 2) pool.push(clue(n, a, -1, x => x === (n - 1) / 2, `${A1} sits exactly in the middle of the row.`, 'fixed', 1));
    names.forEach((B1, b) => {
      if (a === b) return;
      const d = (pos[a] - pos[b]) * face(b), g = Math.abs(d);
      if (group[a] === group[b]) {
        if (g <= 3) pool.push(clue(n, a, b, (x, y) => (x - y) * face(b) === d, `${A1} sits ${place(d)} of ${B1}.`, 'exact', 2));
        if (a < b && g > 1) pool.push(clue(n, a, b, (x, y) => Math.abs(x - y) === g, `Exactly ${NUM[g - 1]} ${g === 2 ? 'person sits' : 'people sit'} between ${A1} and ${B1}.`, 'gap', 2));
      } else if (g === 0) { if (a < b) pool.push(clue(n, a, b, (x, y) => x === y, `${A1} faces ${B1}.`, 'facing', 1)); } else {
        if (g <= 3) pool.push(clue(n, a, b, (x, y) => (x - y) * face(b) === d, `The one who faces ${A1} sits ${place(d)} of ${B1}.`, 'across', 3));
        if (a < b) pool.push(g === 1 ? clue(n, a, b, (x, y) => Math.abs(x - y) === 1, `The one who faces ${A1} sits next to ${B1}.`, 'across', 2) : clue(n, a, b, (x, y) => x !== y, `${A1} does not face ${B1}.`, 'not', 0.5));
      }
    });
  });
  const clues = chooseClues(c, n, group, pool, 9, { facing: 1, fixed: 1, not: 1, end: 2 });
  const at = (g: number, p: number) => names[range(2 * n).find(i => group[i] === g && pos[i] === p)!];
  const why = `Seen from above, west to east.\nRow 1 (facing south): ${range(n).map(p => at(0, p)).join(', ')}.\nRow 2 (facing north): ${range(n).map(p => at(1, p)).join(', ')}.\nFor row 1, right is towards the west.`;
  const items = deal(c, [
    () => { const x = r.int(0, 2 * n - 1), a = at(1 - group[x], pos[x]); return { text: `Who faces ${names[x]}?`, right: a, wrong: r.shuffle((x < n ? B : A).filter(y => y !== a)).concat(r.shuffle((x < n ? A : B).filter(y => y !== names[x]))).slice(0, 4), why }; },
    () => { const x = r.int(0, 2 * n - 1), k = r.pick([-2, -1, 1, 2]), p = pos[x] + k * face(x); if (p < 0 || p >= n) return null; const a = at(group[x], p); return { text: `Who sits ${place(k)} of ${names[x]}?`, right: a, wrong: r.shuffle(names.filter(y => y !== a && y !== names[x])), why }; },
    () => { const x = r.int(0, 2 * n - 1), k = r.pick([-1, 1, 2, -2]), p = pos[x] + k * face(x); if (p < 0 || p >= n) return null; const a = at(1 - group[x], p); return { text: `Who faces the one who sits ${place(k)} of ${names[x]}?`, right: a, wrong: r.shuffle((x < n ? B : A).filter(y => y !== a)).concat(r.sample(x < n ? A : B, 2)).slice(0, 4), why }; },
    () => { const g = r.int(0, 1); return pairs(c, `Who sit at the ends of ${g ? 'the row that faces north' : 'the row that faces south'}?`, [at(g, 0), at(g, n - 1)], g ? B : A, why); },
    () => { const p = r.int(0, n - 1), T = [`${at(0, p)} faces ${at(1, p)}.`], F = range(12).map(() => r.sample(range(n), 2)).map(([x, y]) => `${at(0, x)} faces ${at(1, y)}.`); return trueOne(c, T, F, why); },
    () => { const g = r.int(0, 1), [x, y] = r.sample(range(n), 2), k = Math.abs(x - y) - 1; return { text: `How many people sit between ${at(g, x)} and ${at(g, y)}?`, right: count(k), wrong: range(n).filter(z => z !== k).map(count), why }; },
  ], want);
  return { text: `${cap(NUM[2 * n] ?? 'ten')} people sit in two rows of ${NUM[n]}, so that each faces one from the other row. ${list(A)} sit in row 1 and face south. ${list(B)} sit in row 2 and face north. The names are not in order.`, lines: clues.map(q => q.text), items };
};

// ── Around a table ──

const table = (kind: 'centre' | 'mixed' | 'square', withTrait = false): SetGen => (c, want) => {
  const { r } = c, n = withTrait ? 6 : kind === 'mixed' ? 7 : kind === 'centre' && c.level === 1 ? 6 : 8;
  const people = letters(c, n), trait = withTrait ? r.pick(TRAITS) : null, things = trait ? r.sample(trait.names, n) : [];
  const names = [...people, ...things.map(x => trait!.who(x))], group = names.map((_, i) => (i < n ? 0 : 1));
  const spin = (xs: number[]) => { const by = kind === 'square' ? xs[0] - (xs[0] % 2) : xs[0]; return xs.map(x => mod(x - by, n)); };
  const pos = spin([...r.shuffle(range(n)), ...(trait ? r.shuffle(range(n)) : [])]);
  const out = kind === 'mixed' ? r.sample(range(n), 3).sort((a, b) => a - b) : [];
  // Places run clockwise. Facing the centre, clockwise is to the left.
  const face = (b: number, y: number) => (kind === 'square' ? (y % 2 ? -1 : 1) : out.includes(b) ? -1 : 1);
  const steps = (b: number, x: number, y: number) => mod((x - y) * face(b, y), n);
  const place = (d: number) => { const k = Math.min(d, n - d), side = d <= n / 2 ? 'left' : 'right'; return `${k === 1 ? 'just' : ORD[k]} to the ${side}`; };
  const sits = (a: number, b: number, d: number) => (2 * d === n ? `${cap(names[a])} sits opposite ${names[b]}.` : `${cap(names[a])} sits ${place(d)} of ${names[b]}.`);

  const pool: Clue[] = [], first = clue(n, 0, -1, x => (kind === 'square' ? x < 2 : x === 0), '', 'first', 1);
  names.forEach((_, a) => {
    if (kind === 'square') pool.push(clue(n, a, -1, x => x % 2 === pos[a] % 2, pos[a] % 2 ? `${names[a]} sits in the middle of a side.` : `${names[a]} sits at a corner.`, 'corner', 1.5));
    names.forEach((_, b) => {
      if (a === b) return;
      const cross = group[a] !== group[b], same = pos[a] === pos[b];
      if (cross) { if (a < b) pool.push(same ? clue(n, a, b, (x, y) => x === y, `${trait!.has(names[a], things[b - n])}.`, 'link', 2) : clue(n, a, b, (x, y) => x !== y, `${trait!.not(names[a], things[b - n])}.`, 'not', 0.3)); if (same) return; }
      const d = steps(b, pos[a], pos[b]), half = 2 * d === n;
      if (!half || a < b) pool.push(clue(n, a, b, (x, y) => steps(b, x, y) === d, sits(a, b, d), half ? 'opposite' : 'exact', 2.5));
      const near = Math.min(d, n - d);
      if (a < b && near === 1) pool.push(clue(n, a, b, (x, y) => mod(x - y, n) === 1 || mod(y - x, n) === 1, `${cap(names[a])} sits next to ${names[b]}.`, 'next', 2));
      if (a < b && near > 1) pool.push(clue(n, a, b, (x, y) => mod(x - y, n) !== 1 && mod(y - x, n) !== 1, `${cap(names[a])} does not sit next to ${names[b]}.`, 'not', 0.8));
    });
  });
  const clues = chooseClues(c, n, group, pool, withTrait ? 12 : 8, { opposite: 2, not: 2, corner: 2, link: 3 }, [first]);

  const at = (p: number) => people[pos.indexOf(mod(p, n))], what = (p: number) => things[pos.slice(n).indexOf(mod(p, n))];
  const tag = (p: number) => (trait ? ` (${what(p)})` : kind === 'mixed' ? (out.includes(pos.indexOf(p)) ? ' (out)' : '') : kind === 'square' ? (p % 2 ? ' (side)' : ' (corner)') : '');
  const why = `Clockwise from ${at(0)}: ${range(n).map(p => at(p) + tag(p)).join(', ')}.\nFacing the centre, left is clockwise. Facing outside, left is anticlockwise.`;
  const seat = (x: number, d: number) => at(pos[x] + d * face(x, pos[x]));
  const others = (...not: string[]) => r.shuffle(people.filter(y => !not.includes(y)));
  const items = deal(c, [
    () => { const x = r.int(0, n - 1), d = r.pick(range(n).filter(k => k > 0 && Math.min(k, n - k) <= 3 && 2 * k !== n)), a = seat(x, d); return { text: `Who sits ${place(d)} of ${people[x]}?`, right: a, wrong: others(a, people[x]), why }; },
    () => { if (n % 2) return null; const x = r.int(0, n - 1), a = at(pos[x] + n / 2); return { text: `Who sits opposite ${people[x]}?`, right: a, wrong: others(a, people[x]), why }; },
    () => { const x = r.int(0, n - 1); return pairs(c, `Who are the neighbours of ${people[x]}?`, [at(pos[x] - 1), at(pos[x] + 1)], people.filter((_, i) => i !== x), why); },
    () => { const [x, y] = r.sample(range(n), 2), side = r.pick(['left', 'right']), d = mod((pos[y] - pos[x]) * face(x, pos[x]) * (side === 'left' ? 1 : -1), n) - 1; return { text: `How many people sit between ${people[x]} and ${people[y]}, counting from the ${side} of ${people[x]}?`, right: count(d), wrong: range(n - 1).filter(k => k !== d).sort((p, q) => Math.abs(p - d) - Math.abs(q - d)).slice(0, 4).map(count), why }; },
    () => { const T: string[] = [], F: string[] = []; for (let i = 0; i < 60; i++) { const [a, b] = r.sample(range(n), 2), d = steps(b, pos[a], pos[b]), k = r.int(1, n - 1); T.push(sits(a, b, d)); if (k !== d) F.push(sits(a, b, k)); } return trueOne(c, T, F, why); },
    () => { if (trait) return null; const x = r.int(0, n - 1), abc = [people[x], ...people.filter((_, i) => i !== x)], stay = abc.filter((q, i) => i > 0 && at(pos[x] + i) === q).length; return { text: `The people now sit in alphabetical order, clockwise, starting with ${people[x]}, who does not move. How many of the others keep their places?`, right: count(stay), wrong: range(6).filter(k => k !== stay).slice(0, 4).map(count), why: `${why}\nNew order, clockwise: ${abc.join(', ')}. Compare place by place.` }; },
    ...(trait ? [
      () => { const p = r.int(0, n - 1); return { text: trait.which(at(p)), right: cap(what(p)), wrong: r.shuffle(things.filter(x => x !== what(p))).map(cap), why }; },
      () => { const p = r.int(0, n - 1), d = r.pick([1, 2, n - 1, n - 2]), a = at(p + d); return { text: `Who sits ${place(d)} of ${trait.who(what(p))}?`, right: a, wrong: others(a), why }; },
      () => { const p = r.int(0, n - 1), a = what(p + n / 2); return { text: `What goes with the one who sits opposite ${at(p)}?`, right: cap(a), wrong: r.shuffle(things.filter(x => x !== a)).map(cap), why }; },
    ] : []),
    ...(kind === 'square' ? [() => { const corner = r.chance(0.5), a = at(corner ? 2 * r.int(0, 3) : 2 * r.int(0, 3) + 1), wrong = people.filter(y => pos[people.indexOf(y)] % 2 === (corner ? 1 : 0)); return { text: `Who sits ${corner ? 'at a corner' : 'in the middle of a side'}?`, right: a, wrong: r.shuffle(wrong), why }; }] : []),
  ], want);
  const dirs = kind === 'square' ? 'Four sit at the corners and face the centre. Four sit in the middle of the sides and face outside.' : kind === 'mixed' ? `${list(out.map(i => people[i]))} face outside and the others face the centre.` : 'All of them face the centre.';
  return { text: `${cap(NUM[n])} people, ${list(people)}, sit around a ${kind === 'square' ? 'square' : 'round'} table${kind === 'square' ? '' : ' at equal distances'}, not in this order. ${dirs}${trait ? ` ${trait.intro}: ${list(r.shuffle(things))}.` : ''}`, lines: clues.map(q => q.text), items };
};

// ── Floors, boxes, days, months: one line of places ──

interface Line {
  n: number;
  intro: (people: string) => string;
  /** "floor 3", "Monday" */
  slot: string[];
  on: (s: string, slot: string) => string;
  /** a comes straight after b in the order of the slots */
  just: (a: string, b: string) => string;
  off: (a: string, b: string, k: number) => string;
  gap: (a: string, b: string, k: number) => string;
  over: (a: string, b: string) => string;
  props?: { say: (s: string) => string; ok: (p: number) => boolean }[];
  askAt: (slot: string) => string;
  askJust: (x: string, after: boolean) => string;
  askGap: (a: string, b: string) => string;
  askOver: (x: string) => string;
  askSlot: (s: string) => string;
  /** Read out from the last place to the first (floors, boxes) */
  down?: boolean;
  box?: boolean;
}
const s = (k: number, one: string, many: string) => (k === 1 ? one : many);
const floors = (n: number): Line => ({
  n, down: true, slot: range(n).map(i => `floor ${i + 1}`),
  intro: p => `${cap(NUM[n])} people, ${p}, live on ${NUM[n]} floors of a building, one on each. The lowest is floor 1 and the top is floor ${n}.`,
  on: (x, f) => `${x} lives on ${f}`, just: (a, b) => `${a} lives just above ${b}`, off: (a, b, k) => `${a} lives ${NUM[k]} floors above ${b}`,
  gap: (a, b, k) => `Exactly ${NUM[k]} ${s(k, 'person lives', 'people live')} between ${a} and ${b}`, over: (a, b) => `${a} lives somewhere above ${b}`,
  props: [{ say: x => `${x} lives on an even-numbered floor`, ok: p => p % 2 === 1 }, { say: x => `${x} lives on an odd-numbered floor`, ok: p => p % 2 === 0 }],
  askAt: f => `Who lives on ${f}?`, askJust: (x, up) => `Who lives just ${up ? 'above' : 'below'} ${x}?`, askGap: (a, b) => `How many people live between ${a} and ${b}?`, askOver: x => `How many people live above ${x}?`, askSlot: x => `On which floor does ${x} live?`,
});
const boxes = (n: number): Line => ({
  n, down: true, box: true, slot: range(n).map(i => (i === 0 ? 'the bottom' : i === n - 1 ? 'the top' : `place ${i + 1} from the bottom`)),
  intro: p => `${cap(NUM[n])} boxes, ${p}, are kept one above the other in a stack.`,
  on: (x, f) => `${x} is at ${f}`, just: (a, b) => `${a} is just above ${b}`, off: (a, b, k) => `${a} is ${NUM[k]} places above ${b}`,
  gap: (a, b, k) => `Exactly ${NUM[k]} ${s(k, 'box is', 'boxes are')} kept between ${a} and ${b}`, over: (a, b) => `${a} is somewhere above ${b}`,
  askAt: f => `Which box is at ${f}?`, askJust: (x, up) => `Which box is just ${up ? 'above' : 'below'} ${x}?`, askGap: (a, b) => `How many boxes are between ${a} and ${b}?`, askOver: x => `How many boxes are above ${x}?`, askSlot: x => `Where is ${x}?`,
});
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const days = (n: number): Line => ({
  n, slot: WEEK.slice(0, n),
  intro: p => `${cap(NUM[n])} people, ${p}, have an interview on ${NUM[n]} days of one week, one on each day from Monday to ${WEEK[n - 1]}.`,
  on: (x, f) => `${x} has the interview on ${f}`, just: (a, b) => `${a} goes on the day just after ${b}`, off: (a, b, k) => `${a} goes ${NUM[k]} days after ${b}`,
  gap: (a, b, k) => `Exactly ${NUM[k]} ${s(k, 'person goes', 'people go')} between ${a} and ${b}`, over: (a, b) => `${a} goes on some day after ${b}`,
  askAt: f => `Who goes on ${f}?`, askJust: (x, up) => `Who goes just ${up ? 'after' : 'before'} ${x}?`, askGap: (a, b) => `How many people go between ${a} and ${b}?`, askOver: x => `How many people go after ${x}?`, askSlot: x => `On which day does ${x} go?`,
});
const MONTHS: [string, number][] = [['January', 31], ['March', 31], ['April', 30], ['June', 30], ['August', 31], ['September', 30], ['October', 31], ['November', 30]];
const months = (c: Ctx, n: number): Line => {
  const m = c.r.sample(range(8), n).sort((a, b) => a - b).map(i => MONTHS[i]);
  return {
    n, slot: m.map(x => x[0]),
    intro: p => `${cap(NUM[n])} people, ${p}, were born in the same year in ${NUM[n]} different months: ${list(m.map(x => x[0]))}. The one born in the earliest month is the oldest.`,
    on: (x, f) => `${x} was born in ${f}`, just: (a, b) => `${a} was born next after ${b}`, off: (a, b, k) => `Exactly ${NUM[k - 1]} ${s(k - 1, 'person was', 'people were')} born after ${b} and before ${a}`,
    gap: (a, b, k) => `Exactly ${NUM[k]} ${s(k, 'person was', 'people were')} born between ${a} and ${b}`, over: (a, b) => `${a} is younger than ${b}`,
    props: [{ say: x => `${x} was born in a month of 30 days`, ok: p => m[p][1] === 30 }, { say: x => `${x} was born in a month of 31 days`, ok: p => m[p][1] === 31 }],
    askAt: f => `Who was born in ${f}?`, askJust: (x, up) => `Who was born just ${up ? 'after' : 'before'} ${x}?`, askGap: (a, b) => `How many people were born between ${a} and ${b}?`, askOver: x => `How many people are younger than ${x}?`, askSlot: x => `In which month was ${x} born?`,
  };
};
const BOX_COLOURS: Trait = { names: TRAITS[0].names, who: x => `the ${x} box`, has: (a, x) => `${a} is ${x}`, not: (a, x) => `${a} is not ${x}`, which: a => `What colour is ${a}?`, intro: 'Each has a different colour' };

const line = (make: (c: Ctx) => Line, traits: number): SetGen => (c, want) => {
  const { r } = c, L = make(c), n = L.n, people = letters(c, n).map(x => (L.box ? `box ${x}` : x));
  const T = L.box ? (traits ? [BOX_COLOURS] : []) : r.sample(TRAITS, traits), things = T.map(t => r.sample(t.names, n));
  const names = [...people, ...T.flatMap((t, k) => things[k].map(t.who))], group = names.map((_, i) => Math.floor(i / n)), pos = names.flatMap((_, i) => (i % n ? [] : r.shuffle(range(n))));
  const thing = (i: number) => things[group[i] - 1][i % n], trait = (i: number) => T[group[i] - 1];
  const say = (x: string) => `${cap(x)}.`;

  const pool: Clue[] = [];
  names.forEach((A, a) => {
    pool.push(clue(n, a, -1, x => x === pos[a], say(L.on(A, L.slot[pos[a]])), 'fixed', 0.8));
    L.props?.forEach(p => { if (p.ok(pos[a])) pool.push(clue(n, a, -1, x => p.ok(x), say(p.say(A)), 'prop', 1)); });
    names.forEach((B, b) => {
      if (a === b) return;
      const d = pos[a] - pos[b];
      if (d === 0) { if (a < b) pool.push(clue(n, a, b, (x, y) => x === y, say(trait(b).has(A, thing(b))), 'link', 2)); return; }
      if (d === 1) pool.push(clue(n, a, b, (x, y) => x - y === 1, say(L.just(A, B)), 'exact', 2));
      if (d > 1 && d <= 4) pool.push(clue(n, a, b, (x, y) => x - y === d, say(L.off(A, B, d)), 'exact', 1.5));
      if (d > 0) pool.push(clue(n, a, b, (x, y) => x > y, say(L.over(A, B)), 'over', 0.5));
      if (a < b && Math.abs(d) > 1) pool.push(clue(n, a, b, (x, y) => Math.abs(x - y) === Math.abs(d), say(L.gap(A, B, Math.abs(d) - 1)), 'gap', 2.5));
      if (a < b && group[a] !== group[b]) pool.push(clue(n, a, b, (x, y) => x !== y, say(trait(b).not(A, thing(b))), 'not', 0.4));
    });
  });
  const clues = chooseClues(c, n, group, pool, [8, 11, 16][T.length], { fixed: 1 + (T.length > 1 ? 1 : 0), prop: 2, link: 1 + T.length, not: 2, over: 2 });

  const at = (g: number, p: number) => range(names.length).find(i => group[i] === g && pos[i] === p)!;
  const shown = L.down ? range(n).reverse() : range(n);
  const why = `${shown.map(p => `${cap(L.slot[p])}: ${names[at(0, p)]}${T.length ? ` (${T.map((_, k) => thing(at(k + 1, p))).join(', ')})` : ''}`).join(' · ')}.`;
  const rest = (right: string, xs: string[]) => r.shuffle(xs.filter(x => x !== right)).map(cap);
  const items = deal(c, [
    () => { const p = r.int(0, n - 1), a = names[at(0, p)]; return { text: L.askAt(L.slot[p]), right: cap(a), wrong: rest(a, people), why }; },
    () => { const p = r.int(0, n - 1), up = r.chance(0.5), q = p + (up ? 1 : -1); if (q < 0 || q >= n) return null; const x = names[at(T.length && r.chance(0.6) ? 1 : 0, p)], a = names[at(0, q)]; return { text: L.askJust(x, up), right: cap(a), wrong: rest(a, people.filter(y => y !== x)), why }; },
    () => { const [x, y] = r.sample(range(names.length), 2), k = Math.abs(pos[x] - pos[y]) - 1; return k < 0 ? null : { text: L.askGap(names[x], names[y]), right: count(k), wrong: range(n - 1).filter(z => z !== k).sort((p, q) => Math.abs(p - k) - Math.abs(q - k)).slice(0, 4).map(count), why }; },
    () => { const x = r.int(0, names.length - 1), k = n - 1 - pos[x]; return { text: L.askOver(names[x]), right: count(k), wrong: range(n).filter(z => z !== k).sort((p, q) => Math.abs(p - k) - Math.abs(q - k)).slice(0, 4).map(count), why }; },
    () => { const x = r.int(0, names.length - 1), a = L.slot[pos[x]]; return { text: L.askSlot(names[x]), right: cap(a), wrong: rest(a, L.slot), why }; },
    () => { const X: string[] = [], F: string[] = []; for (let i = 0; i < 80; i++) { const [a, b] = r.sample(range(names.length), 2), d = pos[a] - pos[b]; if (d === 0) { const [p, q] = a < b ? [a, b] : [b, a]; X.push(say(trait(q).has(names[p], thing(q)))); } else if (d === 1) X.push(say(L.just(names[a], names[b]))); else if (group[a] === group[b]) F.push(say(L.just(names[a], names[b]))); else { const [p, q] = a < b ? [a, b] : [b, a]; F.push(say(trait(q).has(names[p], thing(q)))); } } return trueOne(c, X, F, why); },
    ...T.flatMap((t, k) => [
      () => { const p = r.int(0, n - 1), a = thing(at(k + 1, p)), x = T.length > 1 && r.chance(0.4) ? names[at(2 - k, p)] : names[at(0, p)]; return { text: t.which(x), right: cap(a), wrong: rest(a, things[k]), why }; },
      () => { const p = r.int(0, n - 1), row = (q: number, g: number) => `${cap(names[at(0, q)])} – ${thing(at(k + 1, g))}`, wrong = range(10).map(() => r.sample(range(n), 2)).map(([x, y]) => row(x, y)); return { text: 'Which pair is right?', right: row(p, p), wrong: [...new Set(wrong)], why }; },
    ]),
  ], want);
  return { text: `${L.intro(list(people.map(x => x.replace('box ', ''))))}${T.map((t, k) => ` ${t.intro}: ${list(r.shuffle(things[k]))}.`).join('')} Nothing here is in order.`, lines: clues.map(q => q.text), items };
};

// ── A row with an unknown number of people (Bank Mains) ──

const unknownRow: SetGen = (c, want) => {
  const { r } = c, k = 6, names = letters(c, k);
  const N = r.int(16, 26), P = until(() => { const p = r.sample(range(N), k); return p.every((x, i) => i === 0 || (Math.abs(x - p[i - 1]) >= 2 && Math.abs(x - p[i - 1]) <= 8)) && p[0] >= 1 && p[0] <= 7 && N - p[k - 1] <= 8 && p[k - 1] < N - 1 && p; }, 60000);
  const th = (x: number) => ORD[x] ?? `${x}th`, step = (i: number) => { const d = P[i] - P[i - 1]; return r.chance(0.5) ? `${names[i]} sits ${th(Math.abs(d))} to the ${d > 0 ? 'right' : 'left'} of ${names[i - 1]}.` : `Exactly ${NUM[Math.abs(d) - 1]} ${Math.abs(d) === 2 ? 'person sits' : 'people sit'} between ${names[i - 1]} and ${names[i]}, and ${names[i]} is to the ${d > 0 ? 'right' : 'left'} of ${names[i - 1]}.`; };
  const lines = [`${names[0]} sits ${th(P[0] + 1)} from the left end.`, ...range(k - 1).map(i => step(i + 1)), `${names[k - 1]} sits ${th(N - P[k - 1])} from the right end.`];
  const order = range(k).sort((a, b) => P[a] - P[b]).map(i => names[i]), why = `Count from the left end: ${range(k).sort((a, b) => P[a] - P[b]).map(i => `${names[i]} ${P[i] + 1}`).join(', ')}. The last place is ${N}, so ${N} people sit in the row.`;
  const num = (x: number) => String(x);
  const items = deal(c, [
    () => numeric(c, 'How many people sit in the row?', N, [N + 1, N - 1, N + 2, N - 2], why, num, 1),
    () => { const [a, b] = r.sample(range(k), 2), g = Math.abs(P[a] - P[b]) - 1; return numeric(c, `How many people sit between ${names[a]} and ${names[b]}?`, g, [g + 1, g + 2, Math.max(1, g - 1), g + 3], why, num, 1); },
    () => { const p = r.int(1, k - 2); return { text: `Among the six named people, who sits nearest to ${order[p]} on the left?`, right: order[p - 1], wrong: r.shuffle(order.filter((_, i) => i !== p - 1 && i !== p)), why }; },
    () => { const a = r.int(1, k - 2), q = N - P[a]; return numeric(c, `What is ${names[a]}’s place from the right end?`, q, [q + 1, q - 1, P[a] + 1, q + 2], why, x => cap(th(x)).replace(/^(\d+)th$/, (_, d) => `${d}${Number(d) % 10 === 1 && Number(d) !== 11 ? 'st' : Number(d) % 10 === 2 && Number(d) !== 12 ? 'nd' : Number(d) % 10 === 3 && Number(d) !== 13 ? 'rd' : 'th'}`), 1); },
    () => { const a = r.int(0, k - 1); return numeric(c, `How many people sit to the right of ${names[a]}?`, N - 1 - P[a], [N - P[a], N - 2 - P[a], P[a], N + 1 - P[a]].filter(x => x !== N - 1 - P[a]), why, num, 1); },
    () => { const first = order[0]; return { text: 'Who among the named people sits nearest to the left end?', right: first, wrong: r.shuffle(order.slice(1)), why }; },
  ], want);
  return { text: 'Some people sit in a row, all facing north. Only six of them are named here.', lines, items };
};

// ── Input–output machine ──

const WORDS = ['apple', 'bridge', 'candle', 'desert', 'engine', 'forest', 'garden', 'hammer', 'island', 'jungle', 'kettle', 'ladder', 'market', 'needle', 'orange', 'pencil', 'quilt', 'river', 'silver', 'temple', 'umbrella', 'violin', 'window', 'yellow'];
const machine: SetGen = (c, want) => {
  const { r } = c, k = c.level === 3 ? 5 : 4, wordsUp = r.chance(0.5), numbersUp = r.chance(0.5), wordsLeft = r.chance(0.5), both = r.chance(0.5);
  const run = () => until(() => {
    const words = r.sample(WORDS, k), nums = r.sample(range(89).map(x => x + 11), k), start = r.shuffle([...words, ...nums.map(String)]);
    const W = [...words].sort(), N = [...nums].sort((a, b) => a - b).map(String); if (!wordsUp) W.reverse(); if (!numbersUp) N.reverse();
    const rows = [start], move = (xs: string[], x: string, left: boolean) => { const rest = xs.filter(y => y !== x); return left ? [x, ...rest] : [...rest, x]; };
    for (let i = 0; i < k; i++) { const a = move(rows[rows.length - 1], W[i], wordsLeft); if (both) rows.push(move(a, N[i], !wordsLeft)); else rows.push(a, move(a, N[i], !wordsLeft)); }
    return rows.every((x, i) => !i || x.join() !== rows[i - 1].join()) && rows;
  });
  const demo = run(), R = run(), last = R.length - 1, roman = ['Input', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'], name = (i: number) => (i ? `Step ${roman[i]}` : 'Input');
  const rule = `${both ? 'Each step moves one word and one number' : 'The steps move a word and a number in turns'}. The word that comes ${wordsUp ? 'first' : 'last'} in the dictionary goes to the ${wordsLeft ? 'left' : 'right'} end, and the ${numbersUp ? 'smallest' : 'largest'} number goes to the ${wordsLeft ? 'right' : 'left'} end. Then the next ones follow.`;
  const why = `${rule}\n${R.map((x, i) => `${name(i)}: ${x.join(' ')}`).join('\n')}`, S = () => r.int(1, last);
  const items = deal(c, [
    () => { const i = S(), p = r.int(1, 2 * k), left = r.chance(0.5), a = R[i][left ? p - 1 : 2 * k - p]; return { text: `Which element is ${ORD[p] ?? `${p}th`} from the ${left ? 'left' : 'right'} in ${name(i)}?`, right: a, wrong: r.shuffle(R[0].filter(x => x !== a)).slice(0, 4), why }; },
    () => { const i = S(); return { text: `Which step is this?\n${R[i].join(' ')}`, right: name(i), wrong: range(last + 2).slice(1).filter(j => j !== i).sort((a, b) => Math.abs(a - i) - Math.abs(b - i)).slice(0, 4).map(name), why }; },
    () => { const right = R[last].join(' '), other = new Set<string>([R[last - 1].join(' '), [...R[last]].reverse().join(' ')]); while (other.size < 5) { const x = [...R[last]], [a, b] = r.sample(range(2 * k), 2); [x[a], x[b]] = [x[b], x[a]]; if (x.join(' ') !== right) other.add(x.join(' ')); } return { text: 'What is the last step?', right, wrong: [...other], why }; },
    () => { const i = S(), [a, b] = r.sample(R[0], 2), g = Math.abs(R[i].indexOf(a) - R[i].indexOf(b)) - 1; return { text: `How many elements are between “${a}” and “${b}” in ${name(i)}?`, right: count(g), wrong: range(2 * k - 1).filter(x => x !== g).sort((x, y) => Math.abs(x - g) - Math.abs(y - g)).slice(0, 4).map(count), why }; },
    () => numeric(c, 'How many steps are needed to finish?', last, [last + 1, last - 1, last + 2, last - 2], why, x => String(x), 1),
    () => { const i = S(), p = r.int(1, 2 * k - 2), a = R[i][p]; return pairs(c, `Which two elements are next to “${a}” in ${name(i)}?`, [R[i][p - 1], R[i][p + 1]], R[0].filter(x => x !== a), why); },
  ], want);
  return { text: 'A machine arranges words and numbers step by step. Here is one input and its steps.', lines: demo.map((x, i) => `${name(i)}: ${x.join(' ')}`).concat(`**Now use the same rule on this input: ${R[0].join(' ')}**`), items } satisfies SetDraft;
};

export const SEATING: Record<string, SetGen[]> = {
  'r-linear': [row(false), twoRows, row(true)],
  'r-circular': [table('centre'), table('mixed'), table('square')],
  'r-puzzles': [
    line(c => floors(c.level === 1 ? 6 : 7), 0), line(c => boxes(c.r.pick([7, 8])), 0), line(() => days(7), 0), line(() => floors(5), 1), line(() => days(5), 1), line(c => months(c, 6), 1),
  ],
  'k-puzzles': [line(() => floors(6), 2), line(c => months(c, 6), 2), table('centre', true), line(() => days(6), 2), row(false, true), unknownRow, line(() => boxes(7), 1)],
  'k-machine': [machine],
};
