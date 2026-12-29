// Turns the fact tables, statement sets and plain questions of a topic into
// exam questions: pairs, matching lists, "how many are correct" and so on.

import type { FactTable, StatementSet } from '../facts/types';
import { fill } from '../facts/words';
import { mcqsOf, statementsOf, tablesOf } from '../facts';
import type { Ctx, Draft, Gen } from './draft';

const fits = (t: FactTable, a: string, b: string) => t.rows.some(r => r[0] === a && r[1] === b);
/** Rows whose two sides are all different, and where no crossed pair is true as well */
function clear(c: Ctx, t: FactTable, k: number): [string, string][] | null {
  const out: [string, string][] = [];
  for (const r of c.r.shuffle(t.rows)) {
    if (out.every(o => o[0] !== r[0] && o[1] !== r[1] && !fits(t, o[0], r[1]) && !fits(t, r[0], o[1]))) out.push(r);
    if (out.length === k) return out;
  }
  return null;
}
const pair = (r: readonly string[]) => `${r[0]} – ${r[1]}`;

const ask = (t: FactTable): Gen => c => {
  const side = t.back && (!t.ask || c.r.chance(0.45)) ? 1 : 0, row = c.r.pick(t.rows), x = row[side], right = row[1 - side];
  const wrong = t.rows.map(r => r[1 - side]).filter(v => v !== right && !(side ? fits(t, v, x) : fits(t, x, v)));
  return { text: fill(side ? t.back! : t.ask!, x), right, wrong: c.r.shuffle([...new Set(wrong)]), why: `${row[0]}: ${row[1]}.` };
};
const which = (t: FactTable): Gen => c => {
  const rows = clear(c, t, c.options)!, odd = c.r.chance(0.5);
  if (odd) { const [a, b, ...rest] = rows, bad = [a[0], b[1]]; return { text: 'Which pair is **not** matched correctly?', right: pair(bad), wrong: [pair(b), ...rest.map(pair)].filter(p => p !== pair(bad)).slice(0, c.options - 1), why: `${a[0]} goes with ${a[1]}. ${b[1]} goes with ${b[0]}.` }; }
  const [good, ...rest] = rows; return { text: 'Which pair is matched correctly?', right: pair(good), wrong: rest.map((r, i) => pair([r[0], rest[(i + 1) % rest.length][1]])), why: `${pair(good)} is right. The others should be: ${rest.map(pair).join('; ')}.` };
};
const howMany = (t: FactTable): Gen => c => {
  const k = c.options === 5 ? 4 : 3, rows = clear(c, t, k)!, moved = c.r.pick(k === 4 ? [0, 2, 3, 4] : [0, 2, 3]), shown = rows.map((r, i) => (i < moved ? [r[0], rows[(i + 1) % moved][1]] : r)), mix = c.r.shuffle(shown), good = k - moved;
  const names = k === 4 ? ['None', 'Only one', 'Only two', 'Only three', 'All four'] : ['Only one', 'Only two', 'All three', 'None'], right = k === 4 ? names[good] : good ? names[good - 1] : 'None';
  return { text: 'How many of these pairs are matched correctly?', table: [t.heads, ...mix], right, wrong: [], fixed: names, why: `The right pairs are: ${rows.map(pair).join('; ')}.` };
};
const lists = (t: FactTable): Gen => c => {
  const rows = clear(c, t, 4)!, order = c.r.shuffle([0, 1, 2, 3]), code = (o: number[]) => 'ABCD'.split('').map((l, i) => `${l}-${o.indexOf(i) + 1}`).join(', ');
  const right = code(order), wrong = new Set<string>();
  while (wrong.size < 4) { const w = code(c.r.shuffle([0, 1, 2, 3])); if (w !== right) wrong.add(w); }
  return { text: 'Match the two lists and choose the right code.', table: [t.heads, ...rows.map((r, i) => [`${'ABCD'[i]}. ${r[0]}`, `${i + 1}. ${rows[order[i]][1]}`])], right, wrong: [...wrong], why: `${rows.map(pair).join('; ')}.` };
};

const fixes = (xs: StatementSet['items']) => { const bad = xs.map((x, i) => (x[1] === true ? '' : `Statement ${i + 1} is wrong. ${x[1]}`)).filter(Boolean); return bad.length ? bad.join('\n') : 'Every statement is correct.'; };
const numbered = (xs: StatementSet['items']) => xs.map((x, i) => `${i + 1}. ${x[0]}`);
const both = (s: StatementSet): Gen => c => {
  if (c.options === 5) return codes(s)(c);
  const xs = c.r.sample(s.items, 2), [a, b] = xs.map(x => x[1] === true), opts = ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'];
  return { text: `Consider these statements about ${s.about}. Which of them is or are correct?`, lines: numbered(xs), right: opts[a && b ? 2 : a ? 0 : b ? 1 : 3], wrong: [], fixed: opts, why: fixes(xs) };
};
const codes = (s: StatementSet): Gen => c => {
  let xs = c.r.sample(s.items, 3);
  for (let i = 0; i < 20 && xs.every(x => x[1] !== true); i++) xs = c.r.sample(s.items, 3);
  const all = [[1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]], name = (k: number[]) => (k.length === 3 ? '1, 2 and 3' : `${k.join(' and ')} only`), good = [1, 2, 3].filter(i => xs[i - 1][1] === true);
  if (!good.length) return count(s)(c);
  const near = c.r.shuffle(all.filter(k => name(k) !== name(good))).slice(0, c.options - 1), opts = all.filter(k => name(k) === name(good) || near.includes(k)).map(name);
  return { text: `Consider these statements about ${s.about}. Which of them are correct?`, lines: numbered(xs), right: name(good), wrong: [], fixed: opts, why: fixes(xs) };
};
const count = (s: StatementSet): Gen => c => {
  const k = c.options === 5 && s.items.length > 3 ? 4 : 3, xs = c.r.sample(s.items, k), good = xs.filter(x => x[1] === true).length;
  const names = k === 4 ? ['None', 'Only one', 'Only two', 'Only three', 'All four'] : ['Only one', 'Only two', 'All three', 'None'];
  return { text: `Consider these statements about ${s.about}. How many of them are correct?`, lines: numbered(xs), right: k === 4 ? names[good] : good ? names[good - 1] : 'None', wrong: [], fixed: names, why: fixes(xs) };
};
const oneOf = (s: StatementSet): Gen => c => {
  const T = s.items.filter(x => x[1] === true), F = s.items.filter(x => x[1] !== true), need = c.options - 1;
  const can = [T.length >= need && F.length > 0, F.length >= need && T.length > 0], odd = can[0] && can[1] ? c.r.chance(0.6) : can[0];
  const [x] = c.r.sample(odd ? F : T, 1), wrong = c.r.sample(odd ? T : F, need);
  return { text: odd ? `Which statement about ${s.about} is **not** correct?` : `Which statement about ${s.about} is correct?`, right: x[0], wrong: wrong.map(w => w[0]), why: odd ? String(x[1]) : wrong.map(w => w[1]).join('\n') } satisfies Draft;
};

/** The makers of a topic. Hard papers lean on statements, easy ones on plain questions. */
export function factGens(topic: string, level: 1 | 2 | 3, options: 4 | 5): Gen[] {
  const T = tablesOf(topic), S = statementsOf(topic), Q = mcqsOf(topic);
  const probe = (t: FactTable, k: number) => { const L = new Set(t.rows.map(r => r[0])).size, R = new Set(t.rows.map(r => r[1])).size; return t.rows.length >= k + 2 && L >= k + 1 && R >= k + 1; };
  const wide = T.filter(t => probe(t, options)), four = T.filter(t => probe(t, 4));
  const from = <X,>(xs: X[], make: (x: X) => Gen): Gen[] => (xs.length ? [c => make(c.r.pick(xs))(c)] : []);
  const plain = from(Q, q => c => ({ text: q.q, right: q.a, wrong: c.r.shuffle(q.wrong), why: q.why ?? `${q.a}.` }));
  const asked = T.filter(t => t.ask || t.back), quick = from(asked, ask), oneTrue = from(S.filter(s => s.items.filter(x => x[1] === true).length >= options - 1 && s.items.some(x => x[1] !== true) || s.items.filter(x => x[1] !== true).length >= options - 1 && s.items.some(x => x[1] === true)), oneOf);
  if (level === 1) return [...plain, ...plain, ...quick, ...quick, ...quick, ...from(wide, which)];
  if (level === 2) return [...plain, ...plain, ...quick, ...quick, ...from(wide, which), ...from(S, both), ...from(four, lists), ...oneTrue];
  return [...from(S, both), ...from(S.filter(s => s.items.length > 3), codes), ...from(S.filter(s => s.items.length > 3), count), ...from(four, howMany), ...from(four, lists), ...plain, ...quick, ...oneTrue];
}
