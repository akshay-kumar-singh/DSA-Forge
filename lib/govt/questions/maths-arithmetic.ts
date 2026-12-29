// Maths, part one: numbers and arithmetic. Every generator picks its numbers
// so that the answer is clean, and takes its wrong options from the mistakes
// people make on that question.

import { frac, gcd, lcm, n, numeric, pctOf, round, rs, sup, until, wrongs, type Ctx, type Gen } from './draft';

const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const min = (x: number) => `${n(x)} minutes`;
const hrs = (x: number) => (Number.isInteger(x) ? `${x} hours` : `${frac(Math.round(x * 60), 60)} hours`);
const days = (a: number, b = 1) => `${frac(a, b)} days`;
const km = (x: number) => `${n(x)} km`;
const kmh = (x: number) => `${n(x)} km/h`;
const m = (x: number) => `${n(x)} m`;
const sec = (x: number) => `${n(x)} seconds`;
const years = (x: number) => `${n(x)} years`;
/** Wrong options for a fraction answer. */
export const fracWrong = (c: Ctx, a: number, b: number, more: [number, number][], show = (p: number, q: number) => frac(p, q)): string[] => {
  const right = show(a, b), out = new Set<string>();
  for (const [p, q] of more) if (p > 0 && q > 0) out.add(show(p, q));
  for (let k = 1; out.size < 7 && k < 30; k++) { out.add(show(a + k, b)); if (a - k > 0) out.add(show(a - k, b)); out.add(show(a, b + k)); }
  out.delete(right);
  return [...out];
};

export const ARITHMETIC: Record<string, Gen[]> = {
  'm-numbers': [
    c => {
      const d = c.r.pick([6, 8, 9, 11, 12, 15, 18, 36]);
      const good = d * c.r.int(Math.ceil(12000 / d), Math.floor(98000 / d));
      const bad = new Set<number>();
      while (bad.size < 4) { const x = good + c.r.pick([-1, 1]) * c.r.int(1, d - 1) + d * c.r.int(-40, 40); if (x % d !== 0) bad.add(x); }
      const rule: Record<number, string> = { 6: 'even and digit sum divisible by 3', 8: 'last three digits divisible by 8', 9: 'digit sum divisible by 9', 11: 'difference between the sums of alternate digits is 0 or a multiple of 11', 12: 'divisible by both 3 and 4', 15: 'ends in 0 or 5 and digit sum divisible by 3', 18: 'even and digit sum divisible by 9', 36: 'divisible by both 4 and 9' };
      return { text: `Which of these numbers is divisible by ${d}?`, right: String(good), wrong: [...bad].map(String), why: `Rule for ${d}: ${rule[d]}.\n${good} = ${d} × ${n(good / d)}. The others leave a remainder.` };
    },
    c => {
      const d = c.r.pick([9, 11]);
      return until(() => {
        const ds = Array.from({ length: 6 }, (_, i) => c.r.int(i ? 0 : 1, 9)), at = c.r.int(1, 4);
        const ok = Array.from({ length: 10 }, (_, x) => x).filter(x => Number(ds.map((v, i) => (i === at ? x : v)).join('')) % d === 0);
        if (ok.length !== 1) return null;
        const shown = ds.map((v, i) => (i === at ? '*' : v)).join('');
        const rest = ds.reduce((s, v, i) => s + (i === at ? 0 : v), 0);
        const why = d === 9 ? `For 9 the digit sum must be a multiple of 9. The other digits add to ${rest}, so * = ${ok[0]} makes it ${rest + ok[0]}.` : `For 11 the sums of alternate digits must differ by 0 or a multiple of 11. Only * = ${ok[0]} does that.`;
        return { text: `Which digit must replace * so that ${shown} is divisible by ${d}?`, right: String(ok[0]), wrong: c.r.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== ok[0]), 4).map(String), why };
      });
    },
    c => {
      const k = c.r.int(10, 30), kind = c.r.int(0, 3);
      const sum = [k * (k + 1) / 2, k * k, k * (k + 1), k * (k + 1) * (2 * k + 1) / 6][kind];
      const name = ['natural numbers', 'odd natural numbers', 'even natural numbers', ''][kind];
      const f = ['n(n + 1)/2', 'n²', 'n(n + 1)', 'n(n + 1)(2n + 1)/6'][kind];
      return numeric(c, kind === 3 ? `What is the value of 1² + 2² + 3² + … + ${k}²?` : `What is the sum of the first ${k} ${name}?`, sum, [k * (k + 1) / 2, k * k, k * (k + 1), k * (k - 1) / 2], `Use ${f} with n = ${k}: ${n(sum)}.`);
    },
    c => {
      const fs = until(() => {
        const xs = Array.from({ length: 5 }, () => { const q = c.r.int(5, 19); return [c.r.int(Math.ceil(q / 2), q - 1), q]; });
        const v = xs.map(([a, b]) => a / b).sort((a, b) => b - a);
        return xs.every(([a, b]) => gcd(a, b) === 1) && v.every((x, i) => i === 0 || v[i - 1] - x > 0.008) && xs;
      });
      const big = c.r.chance(0.5);
      const list = fs.slice(0, c.options).sort((a, b) => (a[0] / a[1] - b[0] / b[1]) * (big ? -1 : 1));
      return { text: `Which of these fractions is the ${big ? 'largest' : 'smallest'}?`, right: `${list[0][0]}/${list[0][1]}`, wrong: list.slice(1).map(([a, b]) => `${a}/${b}`), why: `As decimals: ${list.map(([a, b]) => `${a}/${b} = ${round(a / b, 3)}`).join(', ')}.\nShortcut: cross-multiply two at a time.` };
    },
    c => {
      const two = c.r.chance(0.6), x = two ? c.r.int(10, 98) : c.r.int(1, 8), d = two ? 99 : 9;
      const s = String(x).padStart(two ? 2 : 1, '0');
      return { text: `0.${s.repeat(two ? 3 : 4)}… written as a fraction is:`, right: frac(x, d), wrong: fracWrong(c, x, d, [[x, d + 1], [x, two ? 90 : 10], [x, two ? 100 : 90]]), why: `${two ? 'Two digits repeat, so divide them by 99' : 'One digit repeats, so divide it by 9'}: ${x}/${d}${gcd(x, d) > 1 ? ` = ${frac(x, d)}` : ''}.` };
    },
  ],

  'm-remainders': [
    c => {
      const a = c.r.int(12, 99), p = c.r.int(20, 99), b = c.r.int(12, 99), q = c.r.int(20, 99);
      const u = (x: number, k: number) => { let r = 1; for (let i = 0; i < ((k - 1) % 4) + 1; i++) r = (r * x) % 10; return r % 10; };
      const x = u(a, p), y = u(b, q), plus = c.r.chance(0.5), right = plus ? (x + y) % 10 : (x * y) % 10;
      return numeric(c, `What is the unit digit of ${a}${sup(p)} ${plus ? '+' : '×'} ${b}${sup(q)}?`, right, [], `Unit digits repeat after every 4 powers.\n${a}${sup(p)}: ${p} leaves ${p % 4} on division by 4, so its unit digit is ${x}. ${b}${sup(q)}: ${q} leaves ${q % 4}, unit digit ${y}.\n${x} ${plus ? '+' : '×'} ${y} ends in ${right}.`, String, 1);
    },
    c => {
      const d = c.r.int(6, 13), k = c.r.int(3, 9), D = d * k, r = c.r.int(d + 1, D - 1);
      return numeric(c, `A number leaves the remainder ${r} when divided by ${D}. What remainder will it leave when divided by ${d}?`, r % d, [r, d - (r % d), Math.floor(r / d)], `${D} is a multiple of ${d}, so only the old remainder matters: ${r} ÷ ${d} leaves ${r % d}.`, String, 1);
    },
    c => {
      const [a, b, e] = [c.r.int(2, 5), c.r.int(1, 3), c.r.int(1, 2)], N = 2 ** a * 3 ** b * 5 ** e, f = (a + 1) * (b + 1) * (e + 1);
      return numeric(c, `How many factors does ${n(N)} have in all?`, f, [f - 2, a * b * e, a + b + e, f / (a + 1) * a], `${n(N)} = 2${sup(a)} × 3${sup(b)} × 5${sup(e)}.\nAdd 1 to each power and multiply: ${a + 1} × ${b + 1} × ${e + 1} = ${f}.`);
    },
    c => {
      const k = c.r.int(30, 180), z = Math.floor(k / 5) + Math.floor(k / 25) + Math.floor(k / 125);
      return numeric(c, `How many zeros are there at the end of ${k}! ?`, z, [Math.floor(k / 5), Math.floor(k / 10), z + 1, z - 1], `Count the fives: ${k} ÷ 5 = ${Math.floor(k / 5)}, ÷ 25 = ${Math.floor(k / 25)}${k >= 125 ? `, ÷ 125 = ${Math.floor(k / 125)}` : ''}.\nTotal ${z}.`);
    },
    c => {
      const d = c.r.int(7, 17), minus = c.r.chance(0.5), k = c.r.int(1, 6), a = d * k + (minus ? -1 : 1), p = c.r.int(15, 80);
      const right = minus && p % 2 ? d - 1 : 1;
      return numeric(c, `What is the remainder when ${a}${sup(p)} is divided by ${d}?`, right, [d - right, 0, p % d, 2], `${a} leaves ${minus ? '−1' : '1'} on division by ${d}.\n(${minus ? '−1' : '1'})${sup(p)} = ${minus && p % 2 ? '−1, and −1 means a remainder of ' + (d - 1) : '1'}.`, String, 1);
    },
  ],

  'm-hcf-lcm': [
    c => {
      const { h, a, b } = until(() => { const h = c.r.int(4, 18), a = c.r.int(3, 13), b = c.r.int(3, 13); return a !== b && gcd(a, b) === 1 && { h, a, b }; });
      return numeric(c, `The HCF of two numbers is ${h} and their LCM is ${n(h * a * b)}. If one number is ${h * a}, what is the other?`, h * b, [h * a * b / a, a * b, h * (b + 1), h * a], `Product of the numbers = HCF × LCM.\nOther = ${h} × ${n(h * a * b)} ÷ ${h * a} = ${h * b}.`);
    },
    c => {
      const [a, b, d] = until(() => { const s = c.r.sample([4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24], 3).sort((x, y) => x - y); const L = lcm(lcm(s[0], s[1]), s[2]); return L >= 60 && L <= 360 && s; });
      const L = lcm(lcm(a, b), d), h = c.r.int(6, 10), t = h * 60 + L;
      const clock = (x: number) => `${Math.floor(x / 60) % 12 || 12}:${String(x % 60).padStart(2, '0')} ${x >= 720 ? 'pm' : 'am'}`;
      return { text: `Three bells ring every ${a}, ${b} and ${d} minutes. They ring together at ${h}:00 am. When will they next ring together?`, right: clock(t), wrong: wrongs(c, t, [h * 60 + L / 2, h * 60 + a + b + d, t + 60, t - 30], clock, 30), why: `LCM of ${a}, ${b} and ${d} is ${L}, so they ring together every ${L} minutes${L >= 60 ? `, which is ${frac(L, 60)} hours` : ''}.\n${h}:00 am + ${L} minutes = ${clock(t)}.` };
    },
    c => {
      const s = c.r.sample([6, 8, 9, 12, 15, 16, 18, 20, 24], 3).sort((x, y) => x - y), L = s.reduce(lcm), r = c.r.int(2, 5);
      return numeric(c, `What is the least number which leaves the remainder ${r} in each case when divided by ${s[0]}, ${s[1]} and ${s[2]}?`, L + r, [L - r, L, 2 * L + r, s[0] * s[1] + r], `LCM of ${s.join(', ')} is ${L}. Add the common remainder: ${L} + ${r} = ${L + r}.`);
    },
    c => {
      const { g, x, y, r1, r2 } = until(() => { const g = c.r.int(11, 40), p = c.r.int(3, 11), q = c.r.int(3, 11), r1 = c.r.int(2, 9), r2 = c.r.int(2, 9); return p !== q && gcd(p, q) === 1 && { g, x: g * p + r1, y: g * q + r2, r1, r2 }; });
      return numeric(c, `What is the greatest number that divides ${x} and ${y} and leaves the remainders ${r1} and ${r2}?`, g, [g + r1, g - 1, g * 2, Math.abs(x - y)], `Take the remainders away: ${x} − ${r1} = ${x - r1} and ${y} − ${r2} = ${y - r2}.\nHCF of ${x - r1} and ${y - r2} is ${g}.`);
    },
    c => {
      const fs = until(() => { const s = Array.from({ length: 3 }, () => [c.r.int(2, 12), c.r.int(3, 16)]); return s.every(([a, b]) => gcd(a, b) === 1 && a < b) && new Set(s.map(String)).size === 3 && gcd(gcd(s[0][0], s[1][0]), s[2][0]) > 1 && s; });
      const num = fs.map(f => f[0]), den = fs.map(f => f[1]), h = num.reduce(gcd), L = den.reduce(lcm);
      return { text: `What is the HCF of ${fs.map(([a, b]) => `${a}/${b}`).join(', ').replace(/, ([^,]*)$/, ' and $1')}?`, right: frac(h, L, false), wrong: fracWrong(c, h, L, [[num.reduce(lcm), den.reduce(gcd)], [h, den.reduce(gcd) || 1], [1, L]], (p, q) => frac(p, q, false)), why: `HCF of fractions = HCF of the tops ÷ LCM of the bottoms.\nHCF(${num.join(', ')}) = ${h}, LCM(${den.join(', ')}) = ${L}. Answer ${frac(h, L, false)}.` };
    },
  ],

  'm-simplify': [
    c => {
      const b = c.r.int(3, 12), k = c.r.int(4, 15), d = c.r.int(3, 9), e = c.r.int(12, 60), f = c.r.int(5, 40), A = b * k;
      const right = k * d + e - f;
      return numeric(c, `Find the value: ${A} ÷ ${b} × ${d} + ${e} − ${f}`, right, [round(A / (b * d) + e - f, 0), k * (d + e) - f, k * d + e + f, right - 10], `Divide first, from left to right: ${A} ÷ ${b} = ${k}. Then ${k} × ${d} = ${k * d}.\n${k * d} + ${e} − ${f} = ${right}.`);
    },
    c => {
      const a = c.r.int(12, 35), b = c.r.int(3, 12), d = c.r.int(4, 9), e = c.r.int(3, 9), right = a + b * d - e * e;
      if (right <= 0) return numeric(c, `Find the value: √${a * a} + ${b} × ${d}`, a + b * d, [(a + b) * d, a + b + d], `√${a * a} = ${a}, and ${b} × ${d} = ${b * d}.\nTotal ${a + b * d}.`);
      return numeric(c, `Find the value: √${n(a * a)} + ∛${n(b ** 3)} × ${d} − ${e}²`, right, [(a + b) * d - e * e, a + b * d - 2 * e, a + b + d - e * e, right + 10], `√${n(a * a)} = ${a}, ∛${n(b ** 3)} = ${b}, ${e}² = ${e * e}.\n${a} + ${b} × ${d} − ${e * e} = ${a} + ${b * d} − ${e * e} = ${right}.`);
    },
    c => {
      const p = c.r.pick([15, 24, 35, 45, 60, 65, 75, 85]), A = 20 * c.r.int(8, 45), q = c.r.pick([12.5, 20, 25, 37.5, 40, 62.5]), B = 80 * c.r.int(2, 12), x = p * A / 100, y = q * B / 100, minus = x > y + 5 && c.r.chance(0.4);
      return numeric(c, `${n(p)}% of ${A} ${minus ? '−' : '+'} ${n(q)}% of ${B} = ?`, minus ? x - y : x + y, [minus ? x + y : Math.abs(x - y), x + y + 10, (p + q) * (A + B) / 200], `${n(p)}% of ${A} = ${n(x)}. ${n(q)}% of ${B} = ${n(y)}.\n${n(x)} ${minus ? '−' : '+'} ${n(y)} = ${n(minus ? x - y : x + y)}.\nHandy: 12.5% is 1/8, 37.5% is 3/8, 62.5% is 5/8.`);
    },
    c => {
      const p = c.r.pick([20, 25, 40, 50, 60, 75]), A = 40 * c.r.int(5, 20), x = c.r.int(11, 24), y = c.r.int(6, 15), e = c.r.int(12, 30), right = p * A / 100 + x * y - e;
      const off = (v: number) => (v + c.r.pick([-0.03, 0.04, -0.02, 0.02, 0.01])).toFixed(2);
      return numeric(c, `What value should come close to the question mark?\n${off(p)}% of ${off(A)} + ${off(x)} × ${off(y)} − √${off(e * e)} = ?`, right, [right + 25, right - 25, right + 50, right - 50], `Round every number: ${p}% of ${A} + ${x} × ${y} − √${e * e}.\n${n(p * A / 100)} + ${x * y} − ${e} = ${n(right)}.`, n, 25);
    },
    c => {
      const p = c.r.pick([20, 25, 30, 35, 45, 60]), A = 20 * c.r.int(6, 25), y = p * A / 100, d = c.r.int(4, 15), x = c.r.int(6, 30), T = x + y;
      return numeric(c, `What should come in place of the question mark?\n? ÷ ${d} + ${p}% of ${A} = ${n(T)}`, x * d, [T * d, (T + y) * d, x, x * d + d], `${p}% of ${A} = ${n(y)}. So ? ÷ ${d} = ${n(T)} − ${n(y)} = ${x}.\n? = ${x} × ${d} = ${n(x * d)}.`);
    },
  ],

  'm-surds': [
    c => {
      const b = c.r.pick([2, 3, 5]), k = c.r.int(3, b === 5 ? 4 : 6), add = c.r.int(-3, 4) || 2, x = k - add;
      return numeric(c, `If ${b}${sup(`x${add > 0 ? '+' : '-'}${Math.abs(add)}`)} = ${n(b ** k)}, what is x?`, x, [k, k + add, x + 1, -x], `${n(b ** k)} = ${b}${sup(k)}. So x ${add > 0 ? '+' : '−'} ${Math.abs(add)} = ${k}, and x = ${n(x)}.`, n, 1);
    },
    c => {
      const k = c.r.int(4, 12), N = k * k;
      return numeric(c, `Find the value: 1/(√2 + 1) + 1/(√3 + √2) + 1/(√4 + √3) + … + 1/(√${N} + √${N - 1})`, k - 1, [k, k + 1, N - 1, N], `1/(√2 + 1) = √2 − 1, 1/(√3 + √2) = √3 − √2, and so on.\nEverything cancels except √${N} − 1 = ${k} − 1 = ${k - 1}.`, n, 1);
    },
    c => {
      const [p, q] = until(() => { const p = c.r.int(3, 13), q = c.r.int(2, 11); return p > q && Math.sqrt(p * q) % 1 !== 0 && ![4, 9].includes(p) && ![4, 9].includes(q) && [p, q]; });
      const show = (a: number, b: number, s: string) => `√${a} ${s} √${b}`;
      return { text: `What is the square root of ${p + q} + 2√${p * q}?`, right: show(p, q, '+'), wrong: [show(p, q, '−'), show(p + q, p * q, '+'), show(p + 1, q - 1, '+'), show(p + q, 2, '+')], why: `Find two numbers whose sum is ${p + q} and product is ${p * q}: they are ${p} and ${q}.\n(√${p} + √${q})² = ${p} + ${q} + 2√${p * q}.` };
    },
    c => {
      const k = c.r.int(3, 11), N = k * (k + 1), plus = c.r.chance(0.5), s = plus ? '+' : '−';
      return numeric(c, `Find the value of √(${N} ${s} √(${N} ${s} √(${N} ${s} …)))`, plus ? k + 1 : k, [plus ? k : k + 1, N, k + 2, k - 1], `Let the value be x. Then x² = ${N} ${s} x.\n${N} = ${k} × ${k + 1}, so x = ${plus ? k + 1 : k}: with + take the bigger factor, with − the smaller.`, n, 1);
    },
    c => {
      const list = until(() => { const s = [[c.r.int(2, 6), 2], [c.r.int(3, 14), 3], [c.r.int(5, 30), 4], [c.r.int(5, 60), 6], [c.r.int(7, 40), 5]].slice(0, c.options); const v = s.map(([a, k]) => a ** (1 / k)).sort((a, b) => b - a); return v.every((x, i) => i === 0 || v[i - 1] - x > 0.03) && s.every(([a, k]) => a ** (1 / k) % 1 !== 0) && s; });
      const sh = ([a, k]: number[]) => `${{ 2: '√', 3: '∛', 4: '⁴√', 5: '⁵√', 6: '⁶√' }[k]}${a}`;
      const sorted = [...list].sort((x, y) => y[0] ** (1 / y[1]) - x[0] ** (1 / x[1]));
      return { text: 'Which of these is the greatest?', right: sh(sorted[0]), wrong: sorted.slice(1).map(sh), why: `Raise all of them to the LCM of the root orders and compare. In decimals: ${sorted.map(s => `${sh(s)} ≈ ${round(s[0] ** (1 / s[1]), 2)}`).join(', ')}.` };
    },
  ],

  'm-percent': [
    c => {
      const a = c.r.step(10, 50, 5), b = c.r.step(10, 40, 5), net = a - b - a * b / 100;
      const show = (x: number) => (x === 0 ? 'No change' : `${n(Math.abs(x))}% ${x > 0 ? 'increase' : 'decrease'}`);
      return { text: `The price of a shirt is raised by ${a}% and then cut by ${b}%. What is the net change in the price?`, right: show(net), wrong: [show(a - b), show(-net || 1), show(a + b), show(net + 2), show(net - 3)].filter(s => s !== show(net)), why: `Net change = a + b + ab/100, with a = ${a} and b = −${b}.\n${a} − ${b} − ${n(a * b / 100)} = ${n(net)}, so ${show(net).toLowerCase()}.` };
    },
    c => {
      const w = c.r.int(52, 68), diff = 2 * w - 100, T = 100 * c.r.int(20, 160), V = diff * T / 100;
      return numeric(c, `In an election between two candidates, the winner got ${w}% of the valid votes and won by ${n(V)} votes. How many valid votes were there?`, T, [V * 100 / w, T * w / 100, T / 2, T * 2], `The loser got ${100 - w}%. The gap is ${w} − ${100 - w} = ${diff}%.\n${diff}% = ${n(V)}, so 100% = ${n(T)}.`);
    },
    c => {
      const x = c.r.pick([20, 25, 50, 60, 100 / 3, 12.5]), cut = 100 * x / (100 + x), up = c.r.chance(0.6);
      const sh = (v: number) => { const [a, b] = v % 1 === 0 ? [v, 1] : [Math.round(v * 3), 3]; return Math.abs(v * 3 - Math.round(v * 3)) < 1e-6 ? `${frac(a, b)}%` : `${frac(Math.round(v * 9), 9)}%`; };
      if (up) return { text: `The price of sugar goes up by ${sh(x)}. By how much must a family cut its use so that the bill stays the same?`, right: sh(cut), wrong: [sh(x), sh(x / 2), sh(cut + 5), sh(cut - 2 > 0 ? cut - 2 : cut + 3)], why: `Cut = x/(100 + x) × 100 = ${sh(x).replace('%', '')} out of ${frac(Math.round((100 + x) * 3), 3)} = ${sh(cut)}.` };
      const y = c.r.pick([10, 20, 25, 50]), rise = 100 * y / (100 - y);
      return { text: `A’s salary is ${y}% less than B’s. By what per cent is B’s salary more than A’s?`, right: sh(rise), wrong: [sh(y), sh(100 * y / (100 + y)), sh(y + 2), sh(rise + 5)], why: `Let B = 100, so A = ${100 - y}.\n${y} out of ${100 - y} = ${sh(rise)}.` };
    },
    c => {
      const { p, q, f, g, M } = until(() => { const p = c.r.step(20, 36, 2), q = p + c.r.step(6, 16, 2), M = 50 * c.r.int(6, 16), pass = c.r.step(p + 2, q - 2, 1) * M / 100; const f = pass - p * M / 100, g = q * M / 100 - pass; return Number.isInteger(pass) && f > 0 && g > 0 && { p, q, f, g, M }; });
      return numeric(c, `A student gets ${p}% marks and fails by ${n(f)}. Another gets ${q}% and has ${n(g)} more than the pass mark. What are the maximum marks?`, M, [M + 50, M - 50, (f + g) * 10, 100 * f / (q - p)], `The gap of ${q} − ${p} = ${q - p}% is ${n(f)} + ${n(g)} = ${n(f + g)} marks.\n100% = ${n(f + g)} × 100 ÷ ${q - p} = ${M}.`);
    },
    c => {
      const a = c.r.pick([5, 10, 20]), b = c.r.pick([5, 10, 20, 25]), P = 1000 * c.r.int(8, 60), right = P * (100 + a) * (100 + b) / 10000;
      return numeric(c, `The population of a town is ${n(P)}. It grows by ${a}% in the first year and ${b}% in the second. What will it be after two years?`, right, [P * (100 + a + b) / 100, P * (100 + a) / 100, right + P / 100], `${n(P)} × ${(100 + a) / 100} × ${(100 + b) / 100} = ${n(right)}.\nAdding ${a}% and ${b}% directly misses the growth on the growth.`);
    },
    c => {
      const s = c.r.pick([20, 25, 30, 40]), up = c.r.step(10, 30, 5), eup = c.r.step(5, 25, 5), I = 100, E = 100 - s, S2 = I * (1 + up / 100) - E * (1 + eup / 100), ch = (S2 - s) / s * 100;
      if (!Number.isInteger(round(ch, 4)) || ch <= 0) return numeric(c, `A man saves ${s}% of his income. If he spends ${rs(E * 200)} a month, what is his income?`, 20000, [E * 200 + s * 100, E * 250, 25000], `He spends ${E}% of his income. ${E}% = ${rs(E * 200)}, so 100% = ${rs(20000)}.`, rs);
      return numeric(c, `A man saves ${s}% of his income. His income rises by ${up}% and his spending by ${eup}%. By what per cent do his savings rise?`, ch, [up - eup, up + eup, up, ch / 2], `Let the income be 100: spending ${E}, savings ${s}.\nNow income ${100 + up}, spending ${n(E * (1 + eup / 100))}, savings ${n(S2)}.\nRise = ${n(S2 - s)} on ${s} = ${n(ch)}%.`, pctOf);
    },
  ],

  'm-ratio': [
    c => {
      const [a, b, p, q] = until(() => { const [a, b, p, q] = [c.r.int(2, 9), c.r.int(2, 9), c.r.int(2, 9), c.r.int(2, 9)]; return a !== b && p !== q && b !== p && gcd(a, b) === 1 && gcd(p, q) === 1 && [a, b, p, q]; });
      const red = (x: number, y: number, z: number) => { const g = gcd(gcd(x, y), z); return `${x / g} : ${y / g} : ${z / g}`; };
      return { text: `If A : B = ${a} : ${b} and B : C = ${p} : ${q}, what is A : B : C?`, right: red(a * p, b * p, b * q), wrong: [red(a, b, q), red(a * q, b * p, b * q), red(a * p, b * q, p * q), red(a * p, b * p, p * q)], why: `Make B the same in both: ${a} × ${p} : ${b} × ${p} and ${p} × ${b} : ${q} × ${b}.\nA : B : C = ${a * p} : ${b * p} : ${b * q}${gcd(gcd(a * p, b * p), b * q) > 1 ? ` = ${red(a * p, b * p, b * q)}` : ''}.` };
    },
    c => {
      const [x, y, z] = c.r.sample([2, 3, 4, 5, 6, 7, 8, 9], 3), u = 50 * c.r.int(3, 40), T = (x + y + z) * u;
      return numeric(c, `${rs(T)} is divided among A, B and C in the ratio ${x} : ${y} : ${z}. How much more does ${y > z ? 'B get than C' : 'C get than B'}?`, Math.abs(y - z) * u, [y * u, z * u, x * u, Math.abs(x - y) * u], `One part = ${rs(T)} ÷ ${x + y + z} = ${rs(u)}.\nThe difference is ${Math.abs(y - z)} part${Math.abs(y - z) > 1 ? 's' : ''} = ${rs(Math.abs(y - z) * u)}.`, rs);
    },
    c => {
      const [x, y, z] = [c.r.int(2, 7), c.r.int(2, 7), c.r.int(2, 6)], k = c.r.int(6, 30), V = k * (x + 2 * y + 5 * z);
      return numeric(c, `A bag has coins of ₹1, ₹2 and ₹5 in the ratio ${x} : ${y} : ${z}. Their total value is ${rs(V)}. How many ₹2 coins are there?`, k * y, [k * x, k * z, k * (x + y + z), k], `Values are in the ratio ${x} : ${2 * y} : ${5 * z}, which adds to ${x + 2 * y + 5 * z}.\nOne part = ${V} ÷ ${x + 2 * y + 5 * z} = ${k}. ₹2 coins = ${y} × ${k} = ${k * y}.`);
    },
    c => {
      const k = c.r.int(0, 2);
      if (k === 0) { const a = c.r.int(2, 9), b = c.r.int(2, 9), g = c.r.int(1, 3), x = g * a * a, y = g * b * b; return numeric(c, `What is the mean proportional between ${x} and ${y}?`, g * a * b, [(x + y) / 2, x * y, g * (a + b)], `Mean proportional = √(${x} × ${y}) = √${n(x * y)} = ${g * a * b}.`); }
      if (k === 1) { const [a, r] = [c.r.int(2, 6), c.r.int(2, 5)], g = c.r.int(1, 4), x = g * a * a, y = g * a * r; return numeric(c, `What is the third proportional to ${x} and ${y}?`, y * y / x, [x * y, y + (y - x), y * 2], `${x} : ${y} = ${y} : ?, so ? = ${y}² ÷ ${x} = ${n(y * y / x)}.`); }
      const [a, b, d] = until(() => { const [a, b, d] = [c.r.int(3, 12), c.r.int(4, 20), c.r.int(5, 24)]; return b * d % a === 0 && a !== b && [a, b, d]; });
      return numeric(c, `What is the fourth proportional to ${a}, ${b} and ${d}?`, b * d / a, [a * d / b, a * b / d, d + b - a], `${a} : ${b} = ${d} : ?, so ? = ${b} × ${d} ÷ ${a} = ${n(b * d / a)}.`);
    },
    c => {
      const { a, b, p, q, S, u } = until(() => { const [a, b, p, q] = [c.r.int(4, 9), c.r.int(3, 8), c.r.int(3, 8), c.r.int(2, 7)]; const det = b * p - a * q; const u = 1000 * c.r.int(2, 6); if (a <= b || p <= q || det <= 0) return null; const k = u * a, v = (a - b) * u / (p - q); const S = k - p * v; return Number.isInteger(v) && S > 0 && gcd(a, b) === 1 && gcd(p, q) === 1 && a / b !== p / q && { a, b, p, q, S, u }; });
      return numeric(c, `The incomes of A and B are in the ratio ${a} : ${b} and their expenses in the ratio ${p} : ${q}. Each saves ${rs(S)}. What is A’s income?`, a * u, [b * u, (a + b) * u, a * S / (p - q), a * u + S], `Let the incomes be ${a}x and ${b}x. Then (${a}x − ${S}) : (${b}x − ${S}) = ${p} : ${q}.\nSolving, x = ${n(u)}. A’s income = ${a} × ${n(u)} = ${rs(a * u)}.`, rs);
    },
  ],

  'm-ages': [
    c => {
      const [x, y] = c.r.sample([12, 15, 16, 18, 20, 24, 25, 30, 36, 40], 2).map(v => v * 1000), t = c.r.int(3, 9), A = x * 12, B = y * t, u = c.r.int(3, 12) * 100, g = gcd(A, B), P = (A + B) / g * u;
      return numeric(c, `A starts a business with ${rs(x)}. After ${12 - t} months B joins with ${rs(y)}. At the end of the year the profit is ${rs(P)}. What is B’s share?`, B / g * u, [A / g * u, P * y / (x + y), P / 2], `Capital × months: A = ${rs(x)} × 12, B = ${rs(y)} × ${t}. The ratio is ${A / g} : ${B / g}.\nB’s share = ${B / g}/${(A + B) / g} of ${rs(P)} = ${rs(B / g * u)}.`, rs);
    },
    c => {
      const { a, b, p, q, t, x } = until(() => { const [a, b] = [c.r.int(3, 9), c.r.int(2, 8)], t = c.r.int(3, 12), x = c.r.int(3, 9); if (a <= b || gcd(a, b) !== 1) return null; const p = a * x + t, q = b * x + t, g = gcd(p, q); return g > 1 && p / g <= 15 && { a, b, p: p / g, q: q / g, t, x }; });
      return numeric(c, `The ages of A and B are in the ratio ${a} : ${b}. After ${t} years the ratio will be ${p} : ${q}. How old is A now?`, a * x, [b * x, a * x + t, a * (x + 1), a * x - a], `Let the ages be ${a}x and ${b}x. (${a}x + ${t}) × ${q} = (${b}x + ${t}) × ${p}.\nx = ${x}, so A is ${a * x}.`, years);
    },
    c => {
      const { s, k, t, q } = until(() => { const s = c.r.int(4, 16), k = c.r.int(3, 7), t = c.r.int(4, 20), q = (k * s + t) / (s + t); return Number.isInteger(q) && q >= 2 && q < k && k * s <= 62 && k * s - s >= 20 && { s, k, t, q }; });
      return numeric(c, `A father is ${k} times as old as his son. After ${t} years he will be ${q === 2 ? 'twice' : `${q} times`} as old as his son. How old is the father now?`, k * s, [s, k * s + t, (k - 1) * s, k * (s + 1)], `Let the son be x. ${k}x + ${t} = ${q}(x + ${t}).\n${k - q}x = ${q * t - t}, so x = ${s}. The father is ${k * s}.`, years);
    },
    c => {
      const { a, b, sum, t } = until(() => { const a = c.r.int(20, 48), b = c.r.int(8, 30), t = c.r.int(3, 8); return a > b + 4 && (a - t) % (b - t) === 0 && (a - t) / (b - t) >= 2 && b > t + 2 && { a, b, sum: a + b, t }; });
      const k = (a - t) / (b - t);
      return numeric(c, `The sum of the ages of two people is ${sum}. ${t} years ago one was ${k === 2 ? 'twice' : `${k} times`} as old as the other. How old is the younger one now?`, b, [b - t, a, b + t, Math.round(sum / (k + 1))], `${t} years ago the ages added to ${sum} − ${2 * t} = ${sum - 2 * t}, in the ratio ${k} : 1.\nThe younger was ${b - t} then, so ${b} now.`, years);
    },
  ],

  'm-average': [
    c => {
      const k = c.r.int(8, 40), d = c.r.pick([0.5, 1, 1.5, 2, 2.5]), out = c.r.int(45, 70), right = out + k * d;
      return Number.isInteger(right) ? numeric(c, `The average weight of ${k} people rises by ${d} kg when a new person comes in place of one who weighs ${out} kg. How heavy is the new person?`, right, [out + d, out - k * d, out + k, right - d], `The total rises by ${k} × ${d} = ${n(k * d)} kg.\nNew person = ${out} + ${n(k * d)} = ${right} kg.`, x => `${n(x)} kg`)
        : numeric(c, `The average age of ${k} students is ${out - 30} years. When the teacher is counted too, it becomes ${out - 29} years. How old is the teacher?`, out - 30 + k + 1, [out - 30 + k, out - 29 + k + 1, out - 28], `The teacher brings the old average plus 1 for each of the ${k + 1} people: ${out - 30} + ${k + 1} = ${out - 29 + k}.`, years);
    },
    c => {
      const k = c.r.pick([10, 15, 20, 25, 30, 40, 50]), av = c.r.int(30, 60), d = c.r.pick([-2, -1, 1, 2]), wrong = c.r.int(20, 90), right = wrong + d * k;
      if (right < 5 || right > 150) return numeric(c, `The average of ${k} numbers is ${av}. If each number is multiplied by ${Math.abs(d) + 2}, what is the new average?`, av * (Math.abs(d) + 2), [av + Math.abs(d) + 2, av, av * k], `Multiplying every number multiplies the average: ${av} × ${Math.abs(d) + 2} = ${av * (Math.abs(d) + 2)}.`);
      return numeric(c, `The average of ${k} numbers was found to be ${av}. Later it was seen that ${right} had been written as ${wrong}. What is the correct average?`, av + d, [av - d, av + (right - wrong), av], `The total was ${d > 0 ? 'short' : 'over'} by ${Math.abs(right - wrong)}. Per number that is ${Math.abs(right - wrong)} ÷ ${k} = ${Math.abs(d)}.\nCorrect average = ${av} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${av + d}.`, n, 1);
    },
    c => {
      const inn = c.r.int(11, 25), up = c.r.int(1, 4), old = c.r.int(25, 55), score = old + up * inn;
      return numeric(c, `A batter scores ${score} runs in the ${inn}th innings and the average goes up by ${up}. What is the average after the ${inn}th innings?`, old + up, [old, old + 2 * up, score / inn, old + up + 1], `Let the new average be x, so the old one was x − ${up}.\n${inn - 1}(x − ${up}) + ${score} = ${inn}x, which gives x = ${score} − ${(inn - 1) * up} = ${old + up}.`, n, 1);
    },
    c => {
      const k = c.r.pick([5, 7, 9, 11]), odd = c.r.chance(0.5), mid = 2 * c.r.int(12, 45) + (odd ? 1 : 0);
      return numeric(c, `The average of ${k} consecutive ${odd ? 'odd' : 'even'} numbers is ${mid}. What is the largest of them?`, mid + k - 1, [mid + k, mid + (k - 1) / 2, mid + k + 1, mid - k + 1], `The average is the middle number. There are ${(k - 1) / 2} numbers after it, each 2 more.\n${mid} + 2 × ${(k - 1) / 2} = ${mid + k - 1}.`, n, 2);
    },
    c => {
      const { b, g, x, y, av } = until(() => { const b = c.r.int(10, 40), g = c.r.int(10, 40), x = c.r.int(40, 80), y = c.r.int(40, 80), av = (b * x + g * y) / (b + g); return x !== y && b !== g && Number.isInteger(av) && { b, g, x, y, av }; });
      return numeric(c, `In a class, ${b} boys have an average of ${x} marks and ${g} girls have an average of ${y}. What is the average of the class?`, av, [(x + y) / 2, av + 1, av - 1, av + 2], `Total marks = ${b} × ${x} + ${g} × ${y} = ${n(b * x + g * y)}, for ${b + g} students.\n${n(b * x + g * y)} ÷ ${b + g} = ${av}.`, n, 1);
    },
  ],

  'm-profit': [
    c => {
      const { m: mark, d, p } = until(() => { const m = c.r.step(20, 80, 5), d = c.r.step(5, 30, 5), p = m - d - m * d / 100; return p > 0 && { m, d, p }; });
      return numeric(c, `A shopkeeper marks an article ${mark}% above the cost price and gives a discount of ${d}%. What is the profit per cent?`, p, [mark - d, mark + d, p + 2, d], `Net = m − d − md/100 = ${mark} − ${d} − ${n(mark * d / 100)} = ${n(p)}%.\nCheck with cost 100: marked ${100 + mark}, sold at ${n((100 + mark) * (100 - d) / 100)}.`, pctOf);
    },
    c => {
      const w = c.r.pick([800, 900, 960, 750, 875, 950]), g = 1000 - w, right = [g, w] as const;
      return { text: `A dishonest dealer sells at cost price but uses a weight of ${w} g for 1 kg. What is his gain per cent?`, right: `${frac(g * 100, w)}%`, wrong: fracWrong(c, g * 100, w, [[g * 100, 1000], [g * 200, w], [g * 100, 1000 + g]]).map(s => `${s}%`), why: `He gains ${right[0]} g on every ${right[1]} g he gives.\nGain = ${g}/${w} × 100 = ${frac(g * 100, w)}%.` };
    },
    c => {
      const [x, y] = until(() => { const x = c.r.int(10, 40), y = c.r.int(8, 36); return x !== y && Number.isInteger(100 * Math.abs(x - y) / y) && Math.abs(x - y) / y < 0.8 && [x, y]; });
      const p = 100 * Math.abs(x - y) / y, word = x > y ? 'gain' : 'loss';
      const sh = (v: number, w = word) => `${n(v)}% ${w}`;
      return { text: `The cost price of ${x} articles is equal to the selling price of ${y} articles. What is the gain or loss per cent?`, right: sh(p), wrong: [sh(p, x > y ? 'loss' : 'gain'), sh(round(100 * Math.abs(x - y) / x)), sh(Math.abs(x - y)), sh(p + 5)], why: `Let each cost ₹1. ${y} articles cost ${rs(y)} and sell for ${rs(x)}.\n${word === 'gain' ? 'Gain' : 'Loss'} = ${Math.abs(x - y)} on ${y} = ${n(p)}%.` };
    },
    c => {
      const a = c.r.step(10, 40, 10), b = c.r.step(5, 30, 5), one = a + b - a * b / 100;
      return numeric(c, `Two discounts of ${a}% and ${b}%, one after the other, are equal to a single discount of:`, one, [a + b, a + b + a * b / 100, one - 2, (a + b) / 2], `Single discount = a + b − ab/100 = ${a} + ${b} − ${n(a * b / 100)} = ${n(one)}%.`, pctOf);
    },
    c => {
      const x = c.r.pick([5, 10, 15, 20, 25, 30]), l = x * x / 100;
      return { text: `A man sells two bikes at the same price. On one he gains ${x}% and on the other he loses ${x}%. On the whole he has:`, right: `a loss of ${n(l)}%`, wrong: ['no gain and no loss', `a gain of ${n(l)}%`, `a loss of ${n(2 * l)}%`, `a loss of ${n(x / 2)}%`].filter(s => s !== `a loss of ${n(l)}%`), why: `Same selling price with equal gain and loss per cent is always a loss of x²/100.\n${x}² ÷ 100 = ${n(l)}%.` };
    },
    c => {
      const b = c.r.int(2, 9), f = c.r.int(1, Math.max(1, b - 1));
      return { text: `“Buy ${b}, get ${f} free.” What discount per cent is this?`, right: `${frac(100 * f, b + f)}%`, wrong: fracWrong(c, 100 * f, b + f, [[100 * f, b], [100 * b, b + f]]).map(s => `${s}%`), why: `You get ${b + f} and pay for ${b}. Free part = ${f}/${b + f} = ${frac(100 * f, b + f)}%.` };
    },
    c => {
      const { l, g, C } = until(() => { const l = c.r.step(5, 20, 5), g = c.r.step(5, 25, 5), C = 100 * c.r.int(4, 40); return { l, g, C }; });
      const diff = (l + g) * C / 100;
      return numeric(c, `An article is sold at a loss of ${l}%. If it had been sold for ${rs(diff)} more, there would have been a gain of ${g}%. What is the cost price?`, C, [diff * 100 / g, diff * 100 / l, C + 100, C * (100 + g) / 100], `From ${l}% loss to ${g}% gain is ${l + g}% of the cost.\n${l + g}% = ${rs(diff)}, so the cost is ${rs(C)}.`, rs);
    },
  ],

  'm-si': [
    c => {
      const P = 500 * c.r.int(4, 40), R = c.r.int(4, 14), T = c.r.int(2, 6), S = P * R * T / 100, k = c.r.int(0, 2);
      if (k === 0) return numeric(c, `What is the simple interest on ${rs(P)} at ${R}% a year for ${T} years?`, S, [P * R / 100, P + S, P * R * (T + 1) / 100], `SI = P × R × T ÷ 100 = ${n(P)} × ${R} × ${T} ÷ 100 = ${rs(S)}.`, rs);
      if (k === 1) return numeric(c, `At what rate of simple interest will ${rs(P)} become ${rs(P + S)} in ${T} years?`, R, [R + 1, R - 1, R * T, R + 2], `Interest = ${rs(S)}. Rate = 100 × ${n(S)} ÷ (${n(P)} × ${T}) = ${R}%.`, pctOf);
      return numeric(c, `${rs(S)} is the simple interest on a sum for ${T} years at ${R}% a year. What is the sum?`, P, [P + S, P / 2, P + 500], `P = 100 × ${n(S)} ÷ (${R} × ${T}) = ${rs(P)}.`, rs);
    },
    c => {
      const { k, t, q } = until(() => { const k = c.r.int(2, 4), t = c.r.int(4, 12), q = c.r.int(k + 1, 9); return Number.isInteger((q - 1) * t / (k - 1)) && { k, t, q }; });
      const right = (q - 1) * t / (k - 1);
      return numeric(c, `At simple interest a sum becomes ${k === 2 ? 'double' : `${k} times`} in ${t} years. In how many years will it become ${q} times?`, right, [q * t / k, q * t, right + t], `Growing by ${k - 1} time${k > 2 ? 's' : ''} the sum takes ${t} years.\nGrowing by ${q - 1} times takes ${t} × ${q - 1}${k > 2 ? ` ÷ ${k - 1}` : ''} = ${n(right)} years.`, years);
    },
    c => {
      const P = 100 * c.r.int(20, 90), R = c.r.int(5, 14), a = c.r.int(2, 3), b = a + c.r.int(1, 3), A = P + P * R * a / 100, B = P + P * R * b / 100;
      return numeric(c, `At simple interest a sum becomes ${rs(A)} in ${a} years and ${rs(B)} in ${b} years. What is the sum?`, P, [A - (B - A), 2 * A - B, P + 200, P - 200], `Interest for ${b - a} year${b - a > 1 ? 's' : ''} = ${rs(B - A)}, so for 1 year ${rs(P * R / 100)}.\nSum = ${rs(A)} − ${a} × ${rs(P * R / 100)} = ${rs(P)}.`, rs);
    },
    c => {
      const { P, a, b, D } = until(() => { const P = 1000 * c.r.int(4, 20), a = c.r.int(4, 9), b = a + c.r.int(1, 4), T = c.r.int(2, 5); return { P, a, b, D: P * (b - a) * T / 100, T }; });
      const T = D * 100 / P / (b - a);
      return numeric(c, `The simple interest on a sum for ${T} years is ${rs(D)} more at ${b}% than at ${a}% a year. What is the sum?`, P, [D * 100 / T, P + 1000, P - 1000, D * 100 / (a * T)], `Extra interest = (${b} − ${a}) × ${T} = ${(b - a) * T}% of the sum.\n${(b - a) * T}% = ${rs(D)}, so the sum is ${rs(P)}.`, rs);
    },
  ],

  'm-ci': [
    c => {
      const R = c.r.pick([5, 10, 20]), P = (R === 5 ? 400 : 100) * c.r.int(10, 60), A = P * (100 + R) ** 2 / 10000;
      return numeric(c, `What is the compound interest on ${rs(P)} at ${R}% a year for 2 years, compounded yearly?`, A - P, [2 * P * R / 100, A, A - P + P * R / 100], `Amount = ${n(P)} × (${100 + R}/100)² = ${rs(A)}.\nInterest = ${rs(A)} − ${rs(P)} = ${rs(A - P)}.\nShortcut for 2 years: ${R} + ${R} + ${n(R * R / 100)} = ${n(2 * R + R * R / 100)}% of the sum.`, rs);
    },
    c => {
      const R = c.r.pick([4, 5, 6, 8, 10, 12, 15, 20]), P = 625 * c.r.int(4, 40), D = P * R * R / 10000;
      if (!Number.isInteger(D * 4)) { const p = 10000; return numeric(c, `On ${rs(p)} at ${R}% a year, how much more is compound interest than simple interest for 2 years?`, p * R * R / 10000, [p * R / 100, 2 * p * R / 100, p * R * R / 5000], `For 2 years the difference is P × (R/100)² = ${n(p)} × ${n(R * R / 10000)} = ${rs(R * R)}.`, rs); }
      return numeric(c, `For 2 years at ${R}% a year, compound interest on a sum is ${rs(D)} more than simple interest. What is the sum?`, P, [D * 100 / R, P * 2, P / 2, P + 625], `Difference for 2 years = P × (R/100)².\nP = ${n(D)} × 10,000 ÷ ${R * R} = ${rs(P)}.`, rs);
    },
    c => {
      const R = c.r.pick([10, 20, 8]), P = (R === 8 ? 625 : 400) * c.r.int(5, 40), h = R / 2, A = P * (100 + h) ** 2 / 10000;
      return numeric(c, `What will ${rs(P)} become in 1 year at ${R}% a year, compounded half-yearly?`, A, [P * (100 + R) / 100, P * (100 + R) ** 2 / 10000, A + P / 100], `Half-yearly means half the rate and twice the periods: ${h}% for 2 half-years.\n${n(P)} × (${100 + h}/100)² = ${rs(A)}.`, rs);
    },
    c => {
      const k = c.r.pick([2, 3, 4]), t = c.r.int(3, 8), e = c.r.int(2, 4), N = k ** e;
      return numeric(c, `At compound interest a sum becomes ${k === 2 ? 'double' : `${k} times`} in ${t} years. In how many years will it become ${N} times?`, e * t, [N * t / k, N * t, (N - 1) * t / (k - 1), (e + 1) * t], `${N} = ${k}${sup(e)}, so it takes ${e} such periods: ${e} × ${t} = ${e * t} years.\nIn simple interest the answer would be different.`, years);
    },
    c => {
      const R = c.r.pick([10, 20]), P = 1000 * c.r.int(12, 90), A = P * (100 - R) ** 2 / 10000;
      return numeric(c, `The value of a machine falls by ${R}% every year. It costs ${rs(P)} now. What will it be worth after 2 years?`, A, [P * (100 - 2 * R) / 100, P * (100 - R) / 100, P * (100 + R) ** 2 / 10000], `${n(P)} × (${(100 - R) / 100})² = ${rs(A)}. The second fall is on the smaller value.`, rs);
    },
    c => {
      const R = c.r.pick([5, 10, 20]), x = c.r.int(2, 12) * (R === 5 ? 441 : R === 10 ? 121 : 36) * 10, q = (100 + R) / 100, P = x / q + x / q / q;
      return numeric(c, `A loan is paid back in two equal yearly instalments of ${rs(x)}, at ${R}% compound interest. How much was borrowed?`, P, [2 * x, 2 * x / q, 2 * x * (100 - R) / 100, P + x / 10], `Bring each instalment back to today: ${rs(x)} ÷ ${q} = ${rs(x / q)} and ${rs(x)} ÷ ${q}² = ${rs(x / q / q)}.\nTotal ${rs(P)}.`, rs);
    },
  ],

  'm-mixture': [
    c => {
      const { a, b, m: mid } = until(() => { const a = c.r.int(20, 60), b = a + c.r.int(6, 40), m = c.r.int(a + 1, b - 1); const g = gcd(b - m, m - a); return (b - m) / g <= 9 && (m - a) / g <= 9 && b - m !== m - a && { a, b, m }; });
      const show = (x: number, y: number) => { const g = gcd(x, y); return `${x / g} : ${y / g}`; };
      return { text: `In what ratio must rice at ${rs(a)} a kg be mixed with rice at ${rs(b)} a kg so that the mixture is worth ${rs(mid)} a kg?`, right: show(b - mid, mid - a), wrong: [show(mid - a, b - mid), show(a, b), show(b - mid + 1, mid - a), show(b - mid, mid - a + 1), show(b - mid + 2, mid - a)], why: `Alligation: cheaper : dearer = (${b} − ${mid}) : (${mid} − ${a}) = ${b - mid} : ${mid - a}${gcd(b - mid, mid - a) > 1 ? ` = ${show(b - mid, mid - a)}` : ''}.` };
    },
    c => {
      const { V, x, k } = c.r.pick([{ V: 40, x: 4, k: 2 }, { V: 50, x: 5, k: 2 }, { V: 60, x: 6, k: 2 }, { V: 80, x: 8, k: 2 }, { V: 100, x: 10, k: 3 }, { V: 40, x: 8, k: 2 }, { V: 50, x: 10, k: 2 }, { V: 100, x: 20, k: 2 }, { V: 64, x: 16, k: 2 }, { V: 80, x: 20, k: 3 }]);
      const left = V * (1 - x / V) ** k;
      return numeric(c, `A vessel has ${V} litres of milk. ${x} litres are taken out and replaced with water. This is done ${k === 2 ? 'once more' : 'two more times'}. How much milk is left?`, round(left, 3), [V - k * x, V - x, V - (k + 1) * x, left + 1], `Milk left = ${V} × (1 − ${x}/${V})${sup(k)} = ${V} × (${frac(V - x, V)})${sup(k)} = ${n(left)} litres.`, v => `${n(v)} litres`);
    },
    c => {
      const { V, a, b, q, add } = until(() => { const a = c.r.int(3, 9), b = c.r.int(1, 4), u = c.r.int(3, 12); if (gcd(a, b) !== 1 || a <= b) return null; const V = (a + b) * u, milk = a * u, water = b * u, q = c.r.int(1, 3), add = milk / q - water; return Number.isInteger(add) && add > 0 && { V, a, b, q, add }; });
      return numeric(c, `${V} litres of a mixture has milk and water in the ratio ${a} : ${b}. How much water must be added to make the ratio ${q} : 1?`, add, [V * b / (a + b), add + 5, add * 2, V / (q + 1)], `Milk = ${V * a / (a + b)} litres, water = ${V * b / (a + b)} litres.\nFor ${q} : 1 the water must be ${n(V * a / (a + b) / q)}. Add ${n(add)} litres.`, v => `${n(v)} litres`);
    },
    c => {
      const { P, a, b, g, x } = until(() => { const P = 100 * c.r.int(10, 60), a = c.r.int(4, 10), b = c.r.int(11, 20), g = c.r.int(a + 1, b - 1), x = P * (b - g) / (b - a); return Number.isInteger(x) && { P, a, b, g, x }; });
      return numeric(c, `A trader has ${rs(P)} worth of goods. He sells one part at ${a}% profit and the rest at ${b}% profit, and gains ${g}% on the whole. What was the cost of the part sold at ${a}%?`, x, [P - x, P / 2, P * a / (a + b)], `Alligation: first : second = (${b} − ${g}) : (${g} − ${a}) = ${b - g} : ${g - a}.\nFirst part = ${rs(P)} × ${b - g}/${b - a} = ${rs(x)}.`, rs);
    },
  ],

  'm-work': [
    c => {
      const [a, b] = until(() => { const [a, b] = [c.r.int(6, 40), c.r.int(6, 40)]; const L = lcm(a, b), k = L / (L / a + L / b); return a !== b && Number.isInteger(k * 2) && L <= 360 && [a, b]; });
      const L = lcm(a, b), e = L / a + L / b;
      return { text: `A can do a piece of work in ${a} days and B in ${b} days. Working together, they will finish it in:`, right: days(L, e), wrong: fracWrong(c, L, e, [[a + b, 2], [Math.abs(a - b) || 1, 1], [L, e + 1]], (p, q) => days(p, q)), why: `Take the work as ${L} units (the LCM). A does ${L / a} a day and B does ${L / b}.\nTogether ${e} a day: ${L} ÷ ${e} = ${days(L, e)}.` };
    },
    c => {
      const { a, b, t, x } = until(() => { const [a, b] = [c.r.int(8, 40), c.r.int(8, 40)], t = c.r.int(2, 8), L = lcm(a, b), left = L - t * (L / a + L / b), x = left / (L / b); return a !== b && left > 0 && Number.isInteger(x) && x >= 2 && L <= 400 && { a, b, t, x }; });
      const L = lcm(a, b);
      return numeric(c, `A can do a work in ${a} days and B in ${b} days. They work together for ${t} days and then A leaves. In how many more days will B finish the rest?`, x, [x + t, b - t, x + 2, x - 1], `Work = ${L} units. A does ${L / a} a day, B ${L / b}.\nIn ${t} days they do ${t * (L / a + L / b)}, so ${L - t * (L / a + L / b)} are left.\nB needs ${L - t * (L / a + L / b)} ÷ ${L / b} = ${x} days.`, v => days(v));
    },
    c => {
      const { m1, d1, h1, m2, h2, x } = until(() => { const m1 = c.r.int(8, 40), d1 = c.r.int(6, 24), h1 = c.r.int(5, 9), m2 = c.r.int(8, 40), h2 = c.r.int(5, 10), x = m1 * d1 * h1 / (m2 * h2); return m1 !== m2 && h1 !== h2 && Number.isInteger(x) && x !== d1 && x > 2 && { m1, d1, h1, m2, h2, x }; });
      return numeric(c, `${m1} men working ${h1} hours a day finish a work in ${d1} days. In how many days will ${m2} men finish it, working ${h2} hours a day?`, x, [m1 * d1 / m2, m2 * d1 * h2 / (m1 * h1), x + 2, d1], `Men × days × hours stays the same: ${m1} × ${d1} × ${h1} = ${m2} × ? × ${h2}.\n? = ${n(m1 * d1 * h1)} ÷ ${m2 * h2} = ${x} days.`, v => days(v));
    },
    c => {
      const { k, d } = until(() => { const k = c.r.int(2, 4), d = (k - 1) * c.r.int(4, 15); return (k * d / (k - 1)) % (k + 1) === 0 && { k, d }; });
      const b = k * d / (k - 1), a = b / k, t = b / (k + 1);
      return numeric(c, `A works ${k === 2 ? 'twice' : `${k} times`} as fast as B and takes ${d} days less than B to finish a work. In how many days can they finish it together?`, t, [a, b, (a + b) / 2, t + 2], `If A takes x days, B takes ${k}x. ${k}x − x = ${d}, so x = ${a} and B takes ${b}.\nTogether they are ${k + 1} times as fast as B: ${b} ÷ ${k + 1} = ${t} days.`, v => days(v));
    },
    c => {
      const { a, b, C, W, t } = until(() => { const [a, b, t] = [c.r.int(6, 24), c.r.int(6, 24), c.r.int(3, 10)]; const L = lcm(lcm(a, b), t), ec = L / t - L / a - L / b; const T = L / t; const u = c.r.int(2, 9) * 50; return a !== b && ec > 0 && { a, b, C: ec * u, W: T * u, t }; });
      return numeric(c, `A can do a work in ${a} days and B in ${b} days. With C’s help they finish it in ${t} days and are paid ${rs(W)}. What is C’s share?`, C, [W / 3, W * t / a, W - C, W * t / b], `Wages follow the work done. In ${t} days A does ${frac(t, a)} and B does ${frac(t, b)} of the work.\nC does the rest: ${frac(C, W)}. Share = ${rs(C)}.`, rs);
    },
    c => {
      const { p, q, d, r, s, x } = until(() => { const [p, q, d, r, s] = [c.r.int(3, 12), c.r.int(4, 18), c.r.int(6, 20), c.r.int(2, 12), c.r.int(2, 18)]; const x = 1 / ((r / p + s / q) / d); return p < q && Number.isInteger(round(x, 6)) && x > 1 && x !== d && { p, q, d, r, s, x: Math.round(x) }; });
      return numeric(c, `${p} men or ${q} women can do a work in ${d} days. In how many days can ${r} men and ${s} women do it together?`, x, [d, x + 2, x - 1, x + 3], `${p} men = ${q} women, so 1 man = ${frac(q, p)} women.\n${r} men and ${s} women = ${frac(r * q + s * p, p)} women. Days = ${q} × ${d} ÷ ${frac(r * q + s * p, p)} = ${x}.`, v => days(v));
    },
  ],

  'm-pipes': [
    c => {
      const { a, b, e, x } = until(() => { const [a, b, e] = [c.r.int(6, 30), c.r.int(6, 30), c.r.int(8, 40)]; const L = lcm(lcm(a, b), e), net = L / a + L / b - L / e, x = L / net; return a !== b && net > 0 && Number.isInteger(x * 2) && x < 60 && L <= 720 && { a, b, e, x }; });
      const L = lcm(lcm(a, b), e);
      return numeric(c, `Two pipes can fill a tank in ${a} and ${b} hours, and a third can empty it in ${e} hours. If all three are opened together, the tank fills in:`, x, [L / (L / a + L / b), x + 2, x + 1, a + b - e], `Tank = ${L} units. In one hour: +${L / a} + ${L / b} − ${L / e} = ${L / a + L / b - L / e}.\n${L} ÷ ${L / a + L / b - L / e} = ${n(x)} hours.`, hrs);
    },
    c => {
      const { a, t, l } = until(() => { const a = c.r.int(4, 16), t = a + c.r.int(1, 6), l = a * t / (t - a); return Number.isInteger(l) && { a, t, l }; });
      return numeric(c, `A pipe fills a tank in ${a} hours. Because of a leak it takes ${t} hours. In how many hours will the leak alone empty the full tank?`, l, [t + a, t - a, a * t, l + a], `In one hour the leak takes out 1/${a} − 1/${t} = ${frac(t - a, a * t)} of the tank.\nSo it empties the tank in ${l} hours.`, hrs);
    },
    c => {
      const { a, b, T, x } = until(() => { const [a, b] = [c.r.int(12, 45), c.r.int(12, 45)], T = c.r.int(6, 24), x = a * (1 - T / b); return a !== b && T < b && Number.isInteger(x) && x > 1 && x < T && { a, b, T, x }; });
      return numeric(c, `Pipes A and B can fill a tank in ${a} and ${b} minutes. Both are opened together. After how many minutes should A be closed so that the tank is full in ${T} minutes?`, x, [T - x, x + 2, x - 1, T], `B runs for all ${T} minutes and fills ${frac(T, b)} of the tank.\nA must fill the other ${frac(b - T, b)}, which takes ${a} × ${frac(b - T, b)} = ${x} minutes.`, min);
    },
    c => {
      const { a, k } = until(() => { const k = c.r.int(2, 4), a = c.r.int(2, 9) * (k + 1); return { a, k }; });
      return numeric(c, `One pipe fills a tank ${k === 2 ? 'twice' : `${k} times`} as fast as another. Together they fill it in ${a / (k + 1)} minutes. How long will the slower pipe take alone?`, a, [a / k, a / (k + 1) * k, a + k, a * 2], `Together they work ${k + 1} times as fast as the slower one.\nSlower pipe alone: ${a / (k + 1)} × ${k + 1} = ${a} minutes.`, min);
    },
  ],

  'm-speed': [
    c => {
      const [a, b] = until(() => { const [a, b] = [c.r.step(20, 90, 2), c.r.step(20, 90, 2)]; return a !== b && Number.isInteger(2 * a * b / (a + b)) && [a, b]; });
      const v = 2 * a * b / (a + b);
      return numeric(c, `A car goes from P to Q at ${a} km/h and comes back at ${b} km/h. What is its average speed for the whole journey?`, v, [(a + b) / 2, v + 2, v - 2, Math.sqrt(a * b)], `The distance is the same both ways, so average speed = 2ab/(a + b).\n2 × ${a} × ${b} ÷ ${a + b} = ${v} km/h.\nIt is never the plain average, ${n((a + b) / 2)}.`, kmh);
    },
    c => {
      const { a, b, l, e, D } = until(() => { const a = c.r.int(8, 45), b = a + c.r.int(1, 15), l = c.r.step(5, 25, 5), e = c.r.step(0, 20, 5), D = a * b / (b - a) * (l + e) / 60; return Number.isInteger(D) && D >= 2 && D <= 150 && { a, b, l, e, D }; });
      return numeric(c, `${b <= 20 ? 'Cycling' : 'Driving'} at ${a} km/h, a man reaches his office ${l} minutes late. At ${b} km/h he is ${e ? `${e} minutes early` : 'on time'}. How far is the office?`, D, [D + 1, D * 2, (a + b) / 2 * (l + e) / 60, D + 3], `The two journeys differ by ${l + e} minutes.\nDistance = ${a} × ${b} ÷ (${b} − ${a}) × ${l + e}/60 = ${n(D)} km.`, km);
    },
    c => {
      const { p, q, late, T } = until(() => { const q = c.r.int(3, 9), p = c.r.int(2, q - 1), late = c.r.step(4, 30, 2), T = late * p / (q - p); return gcd(p, q) === 1 && Number.isInteger(T) && T >= 10 && T <= 150 && { p, q, late, T }; });
      return numeric(c, `Walking at ${p}/${q} of the usual speed, a man is ${late} minutes late. What is his usual time?`, T, [T + late, late * q / (q - p), late * p, T - 5], `At ${p}/${q} of the speed the time becomes ${q}/${p}.\nThe extra ${q - p}/${p} of the usual time is ${late} minutes, so the usual time is ${late} × ${p} ÷ ${q - p} = ${T} minutes.`, min);
    },
    c => {
      const { a, b, D, t } = until(() => { const a = c.r.int(20, 70), b = c.r.int(20, 70), t = c.r.int(2, 7); return a !== b && { a, b, t, D: (a + b) * t }; });
      return numeric(c, `Two cities are ${n(D)} km apart. Two buses start towards each other at the same time, at ${a} km/h and ${b} km/h. After how many hours will they meet?`, t, [D / Math.abs(a - b), t + 1, t - 1, D / Math.max(a, b)], `Towards each other the speeds add: ${a} + ${b} = ${a + b} km/h.\n${n(D)} ÷ ${a + b} = ${t} hours.`, hrs);
    },
    c => {
      const { p, t, lead, T } = until(() => { const t = c.r.int(6, 14), p = t + c.r.int(1, 6), lead = 50 * c.r.int(2, 16), T = lead / 1000 / (p - t) * 60; return Number.isInteger(round(T, 6)) && t * T % 3 === 0 && { p, t, lead, T: Math.round(T) }; });
      return numeric(c, `A thief is seen ${lead} m ahead of a policeman. The thief runs at ${t} km/h and the policeman at ${p} km/h. How far will the thief have run when he is caught?`, t * T / 60 * 1000, [p * T / 60 * 1000, lead * 2, t * T / 60 * 1000 + 100, lead], `The gap closes at ${p} − ${t} = ${p - t} km/h, so it takes ${n(T)} minutes.\nIn that time the thief runs ${t} × ${n(T)}/60 km = ${n(t * T / 60 * 1000)} m.`, m);
    },
  ],

  'm-trains': [
    c => {
      const v = 18 * c.r.int(2, 6), t = c.r.int(8, 30), L = v * 5 / 18 * t;
      return numeric(c, `A train running at ${v} km/h crosses a pole in ${t} seconds. How long is the train?`, L, [v * t, L / 2, L + 50, L + 20], `${v} km/h = ${v} × 5/18 = ${v * 5 / 18} m/s.\nLength = ${v * 5 / 18} × ${t} = ${n(L)} m.`, m);
    },
    c => {
      const v = 18 * c.r.int(2, 6), L = c.r.step(100, 300, 10), { P, t } = until(() => { const P = c.r.step(100, 500, 10), t = (L + P) / (v * 5 / 18); return Number.isInteger(t) && { P, t }; });
      return numeric(c, `A train ${L} m long runs at ${v} km/h. How long will it take to cross a platform ${P} m long?`, t, [P / (v * 5 / 18), L / (v * 5 / 18), t + 3, t - 2], `Speed = ${v * 5 / 18} m/s. It must cover its own length and the platform: ${L} + ${P} = ${L + P} m.\nTime = ${L + P} ÷ ${v * 5 / 18} = ${t} seconds.`, sec);
    },
    c => {
      const { a, b, x, y, t } = until(() => { const [a, b] = [c.r.step(36, 90, 6), c.r.step(36, 90, 6)], [x, y] = [c.r.step(100, 300, 10), c.r.step(100, 300, 10)], t = (x + y) / ((a + b) * 5 / 18); return Number.isInteger(t) && t >= 5 && { a, b, x, y, t }; });
      return numeric(c, `Two trains, ${x} m and ${y} m long, run towards each other at ${a} km/h and ${b} km/h. How long do they take to cross each other?`, t, [(x + y) / (Math.abs(a - b) * 5 / 18 || 1), t + 2, t - 1, t + 4], `Opposite directions, so the speeds add: ${a + b} km/h = ${n((a + b) * 5 / 18)} m/s.\nTime = (${x} + ${y}) ÷ ${n((a + b) * 5 / 18)} = ${t} seconds.`, sec);
    },
    c => {
      const s = c.r.int(2, 6), b = s + c.r.int(4, 16), u = b - s, d = b + s;
      return numeric(c, `A boat goes ${d} km downstream in 1 hour and ${u} km upstream in 1 hour. What is the speed of the stream?`, s, [b, 2 * s, s + 1, (d + u) / 4], `Stream = (downstream − upstream) ÷ 2 = (${d} − ${u}) ÷ 2 = ${s} km/h.\nThe boat in still water is half the sum, ${b} km/h.`, kmh);
    },
    c => {
      const { b, s, D, T } = until(() => { const b = c.r.int(6, 20), s = c.r.int(1, 5), D = c.r.int(10, 80), T = D / (b + s) + D / (b - s); return b > s + 1 && Number.isInteger(T) && T <= 16 && { b, s, D, T }; });
      return numeric(c, `A boat’s speed in still water is ${b} km/h and the stream flows at ${s} km/h. How long will it take to go ${D} km down the river and come back?`, T, [2 * D / b, T + 1, T - 1, T + 2], `Down at ${b + s} km/h: ${n(D / (b + s))} h. Up at ${b - s} km/h: ${n(D / (b - s))} h.\nTotal ${T} hours.`, hrs);
    },
    c => {
      const { R, x, y, z } = until(() => { const R = 1000, x = c.r.step(50, 200, 10), y = c.r.step(50, 200, 10), z = R - (R - x) * (R - y) / R; return Number.isInteger(z) && { R, x, y, z }; });
      return numeric(c, `In a 1 km race A beats B by ${x} m, and B beats C by ${y} m. By how much does A beat C?`, z, [x + y, Math.abs(x - y) || 20, z + 10, z - 10], `When A runs 1000 m, B runs ${R - x}. When B runs 1000, C runs ${R - y}.\nSo when B runs ${R - x}, C runs ${n((R - x) * (R - y) / R)}. A beats C by ${n(z)} m.`, m);
    },
    c => {
      const { a, b, L, t } = until(() => { const a = c.r.int(3, 9), b = c.r.int(2, 8), L = 50 * c.r.int(6, 24), same = c.r.chance(0.5), t = same ? L / Math.abs(a - b) : L / (a + b); return a > b && Number.isInteger(t) && { a, b, L, t: same ? t : -t }; });
      const same = t > 0, T = Math.abs(t);
      return numeric(c, `Two people run round a circular track of ${n(L)} m at ${a} m/s and ${b} m/s, starting together in ${same ? 'the same direction' : 'opposite directions'}. After how long will they first meet?`, T, [same ? L / (a + b) : L / (a - b), L / a, T + 20, T + 10], `${same ? `The faster one must gain a full round: ${a} − ${b} = ${a - b} m/s.` : `Their speeds add: ${a} + ${b} = ${a + b} m/s.`}\n${n(L)} ÷ ${same ? a - b : a + b} = ${n(T)} seconds.`, sec);
    },
  ],

  'm-series': [
    c => { const s = series(c, c.level); const at = c.r.int(s.xs.length - 2, s.xs.length - 1); return numeric(c, `What comes in place of the question mark?\n${s.xs.map((x, i) => (i === at ? '?' : n(x))).join(', ')}`, s.xs[at], [s.xs[at] + (s.xs[1] - s.xs[0]), s.xs[at] - 2, s.xs[at] + 4], s.why, n, Math.max(1, Math.round(Math.abs(s.xs[at]) / 25))); },
    c => { const s = series(c, c.level); const at = c.r.int(2, s.xs.length - 1); return numeric(c, `Find the missing number.\n${s.xs.map((x, i) => (i === at ? '?' : n(x))).join(', ')}`, s.xs[at], [s.xs[at] + 1, s.xs[at] - (s.xs[1] - s.xs[0])], s.why, n, Math.max(1, Math.round(Math.abs(s.xs[at]) / 25))); },
    c => {
      const s = series(c, c.level), at = c.r.int(2, s.xs.length - 2), xs = [...s.xs];
      const gap = Math.max(2, Math.round(Math.min(Math.abs(xs[at + 1] - xs[at]), Math.abs(xs[at] - xs[at - 1])) * 0.35));
      xs[at] += c.r.pick([-1, 1]) * gap;
      if (new Set(xs).size < xs.length) xs[at] = s.xs[at] + gap * 2 + 1;
      const wrong = c.r.shuffle(xs.filter((_, i) => i !== at)).slice(0, c.options - 1);
      return { text: `One number does not fit in this series. Which one?\n${xs.map(n).join(', ')}`, right: n(xs[at]), wrong: wrong.map(n), why: `${s.why}\nSo ${n(xs[at])} should have been ${n(s.xs[at])}.` };
    },
  ],

  'm-counting': [
    c => {
      const w = c.r.pick(['BANANA', 'APPLE', 'LEVEL', 'SCHOOL', 'LETTER', 'INDIA', 'COFFEE', 'BALLOON', 'MONDAY', 'TIGER', 'SUCCESS', 'MATHS']);
      const f = (k: number): number => (k < 2 ? 1 : k * f(k - 1)), counts = [...new Set(w)].map(ch => [...w].filter(x => x === ch).length), right = f(w.length) / counts.reduce((p, k) => p * f(k), 1);
      const rep = counts.filter(k => k > 1);
      return numeric(c, `In how many ways can the letters of the word ${w} be arranged?`, right, [f(w.length), right * 2, right / 2, f(w.length - 1)], `${w.length} letters give ${w.length}! = ${n(f(w.length))}.${rep.length ? ` Divide by ${rep.map(k => `${k}!`).join(' × ')} for the letters that repeat: ${n(right)}.` : ' No letter repeats, so that is the answer.'}`);
    },
    c => {
      const w = c.r.pick([{ w: 'MONDAY', v: 2 }, { w: 'TIGER', v: 2 }, { w: 'ORANGE', v: 3 }, { w: 'EDUCATION', v: 5 }, { w: 'DELHI', v: 2 }, { w: 'PENCIL', v: 2 }, { w: 'VOWEL', v: 2 }, { w: 'DAUGHTER', v: 3 }]);
      const f = (k: number): number => (k < 2 ? 1 : k * f(k - 1)), L = w.w.length, right = f(L - w.v + 1) * f(w.v);
      return numeric(c, `In how many ways can the letters of ${w.w} be arranged so that the vowels always stay together?`, right, [f(L), f(L - w.v + 1), f(L) - right, right / 2], `Tie the ${w.v} vowels into one block. Now there are ${L - w.v + 1} things: ${L - w.v + 1}! = ${n(f(L - w.v + 1))} ways.\nInside the block the vowels move in ${w.v}! = ${f(w.v)} ways. Total ${n(right)}.`);
    },
    c => {
      const C = (a: number, b: number) => { let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return Math.round(r); };
      const [M, W, x, y] = [c.r.int(4, 8), c.r.int(3, 6), c.r.int(2, 3), c.r.int(1, 2)], right = C(M, x) * C(W, y);
      return numeric(c, `A team of ${x} men and ${y} ${y > 1 ? 'women' : 'woman'} is to be chosen from ${M} men and ${W} women. In how many ways can this be done?`, right, [C(M + W, x + y), C(M, x) + C(W, y), right * 2, C(M, x)], `Men: ${M}C${x} = ${C(M, x)}. Women: ${W}C${y} = ${C(W, y)}.\nMultiply: ${n(right)}.`);
    },
    c => {
      const k = c.r.int(5, 8), f = (x: number): number => (x < 2 ? 1 : x * f(x - 1)), two = c.r.chance(0.5), right = two ? 2 * f(k - 2) : f(k - 1);
      return numeric(c, two ? `${k} people sit round a table. In how many ways can they sit if two of them always sit together?` : `In how many ways can ${k} people sit round a table?`, right, [f(k), f(k - 1), f(k - 2), 2 * f(k - 1)], two ? `Tie the two together: ${k - 1} things round a table = ${k - 2}! = ${n(f(k - 2))}.\nThe two can swap places: × 2 = ${n(right)}.` : `Round a table one place is fixed, so (${k} − 1)! = ${n(right)}.`);
    },
    c => {
      const k = c.r.int(8, 30), H = k * (k - 1) / 2, back = c.r.chance(0.4);
      return back ? numeric(c, `At a party everyone shook hands with everyone else once. There were ${H} handshakes. How many people were there?`, k, [k + 1, k - 1, 2 * k, k + 2], `n(n − 1)/2 = ${H}, so n(n − 1) = ${2 * H} = ${k} × ${k - 1}. n = ${k}.`, n, 1)
        : numeric(c, `${k} people meet and each shakes hands once with every other. How many handshakes are there?`, H, [k * (k - 1), k * (k + 1) / 2, H - k], `Choose 2 out of ${k}: ${k} × ${k - 1} ÷ 2 = ${H}.`);
    },
  ],

  'm-probability': [
    c => {
      const s = c.r.int(4, 10), ways = 6 - Math.abs(7 - s);
      return { text: `Two dice are thrown together. What is the probability that the sum is ${s}?`, right: frac(ways, 36), wrong: fracWrong(c, ways, 36, [[s, 36], [ways + 1, 36], [ways, 12], [1, 6], [1, 12]]), why: `There are 36 outcomes. A sum of ${s} comes in ${ways} ways.\nProbability = ${ways}/36${gcd(ways, 36) > 1 ? ` = ${frac(ways, 36)}` : ''}.` };
    },
    c => {
      const [a, b] = [c.r.int(3, 8), c.r.int(3, 8)], T = a + b, tot = T * (T - 1), same = c.r.chance(0.5), k = same ? a * (a - 1) + b * (b - 1) : tot - b * (b - 1);
      return { text: `A bag has ${a} red and ${b} black balls. Two are drawn at random. What is the probability that ${same ? 'both are of the same colour' : 'at least one is red'}?`, right: frac(k, tot), wrong: fracWrong(c, k, tot, [[tot - k, tot], [a, T], [a * (a - 1), tot]]), why: same ? `Same colour: ${a}C2 + ${b}C2 = ${a * (a - 1) / 2} + ${b * (b - 1) / 2}. All ways: ${T}C2 = ${tot / 2}.\nProbability = ${frac(k, tot)}.` : `“At least one” is 1 minus “none”. No red: ${b}C2/${T}C2 = ${frac(b * (b - 1), tot)}.\nAnswer = 1 − ${frac(b * (b - 1), tot)} = ${frac(k, tot)}.` };
    },
    c => {
      const x = c.r.pick([{ t: 'a king or a queen', k: 8 }, { t: 'a red card', k: 26 }, { t: 'a spade', k: 13 }, { t: 'a face card (king, queen or jack)', k: 12 }, { t: 'a black king', k: 2 }, { t: 'an ace', k: 4 }, { t: 'a red card or a king', k: 28 }, { t: 'a heart or a queen', k: 16 }]);
      return { text: `One card is drawn from a pack of 52. What is the probability that it is ${x.t}?`, right: frac(x.k, 52), wrong: fracWrong(c, x.k, 52, [[x.k + 2, 52], [x.k + 1, 52], [52 - x.k, 52], [x.k + 4, 52]]), why: `There are ${x.k} such cards out of 52.${/or/.test(x.t) && x.k === 28 ? ' (26 red cards and the 2 black kings.)' : x.k === 16 ? ' (13 hearts and the 3 other queens.)' : ''}\n${x.k}/52 = ${frac(x.k, 52)}.` };
    },
    c => {
      const k = c.r.int(2, 4), kind = c.r.int(0, 2), T = 2 ** k, ways = kind === 0 ? T - 1 : kind === 1 ? k : 1;
      const w = ['at least one head', 'exactly one head', 'all heads'][kind];
      return { text: `${k} coins are tossed together. What is the probability of getting ${w}?`, right: frac(ways, T), wrong: fracWrong(c, ways, T, [[1, k], [T - ways, T], [1, 2], [ways, T * 2]]), why: `${k} coins give 2${sup(k)} = ${T} outcomes. ${kind === 0 ? 'Only one of them has no head' : kind === 1 ? `The one head can be on any of the ${k} coins` : 'Only one of them is all heads'}.\nProbability = ${frac(ways, T)}.` };
    },
    c => {
      const [a, b] = until(() => { const a = c.r.int(2, 6), b = c.r.int(2, 6); return a !== b && [a, b]; }), k = a * b - (a - 1) * (b - 1);
      return { text: `The probabilities that A and B solve a problem are 1/${a} and 1/${b}. If both try, what is the probability that the problem is solved?`, right: frac(k, a * b), wrong: fracWrong(c, k, a * b, [[1, a * b], [a + b, a * b], [(a - 1) * (b - 1), a * b]]), why: `Find the chance that neither solves it: ${a - 1}/${a} × ${b - 1}/${b} = ${frac((a - 1) * (b - 1), a * b)}.\nSolved = 1 − that = ${frac(k, a * b)}.` };
    },
  ],

  'm-progressions': [
    c => { const a = c.r.int(2, 20), d = c.r.int(2, 9), k = c.r.int(10, 30), t = a + (k - 1) * d; return numeric(c, `What is the ${k}th term of ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, …?`, t, [a + k * d, t - d - 1, t + 2 * d], `First term ${a}, difference ${d}. Term n = a + (n − 1)d = ${a} + ${k - 1} × ${d} = ${t}.`); },
    c => { const a = c.r.int(2, 15), d = c.r.int(2, 6), k = c.r.int(10, 25), S = k * (2 * a + (k - 1) * d) / 2; return numeric(c, `What is the sum of the first ${k} terms of ${a}, ${a + d}, ${a + 2 * d}, …?`, S, [k * (2 * a + k * d) / 2, S - a, S * 2, S + d * 2], `Sum = n/2 × [2a + (n − 1)d] = ${k}/2 × [${2 * a} + ${(k - 1) * d}] = ${n(S)}.`); },
    c => { const q = c.r.int(2, 5), a = c.r.int(2, 12) * (q - 1), S = a * q / (q - 1); return numeric(c, `Find the sum to infinity: ${a} + ${frac(a, q)} + ${frac(a, q * q)} + …`, S, [a * q, a + a / q, S + 1, S * 2], `The ratio is 1/${q}. Sum = a/(1 − r) = ${a} ÷ ${frac(q - 1, q)} = ${n(S)}.`); },
    c => { const d = c.r.pick([3, 4, 6, 7, 8, 9, 11, 13]), lo = 100, hi = 999, f = Math.ceil(lo / d) * d, l = Math.floor(hi / d) * d, k = (l - f) / d + 1; return numeric(c, `How many three-digit numbers are divisible by ${d}?`, k, [Math.floor(999 / d), k - 1, k + 1, Math.floor(900 / d) + 2], `The first is ${f} and the last is ${l}.\nCount = (${l} − ${f}) ÷ ${d} + 1 = ${k}.`, n, 1); },
    c => { const a = c.r.int(2, 5), r = c.r.int(2, 3), k = c.r.int(5, 8), t = a * r ** (k - 1); return numeric(c, `What is the ${k}th term of ${a}, ${a * r}, ${a * r * r}, …?`, t, [t * r, t / r, a + (k - 1) * r, a * r * k], `Each term is ${r} times the one before. Term n = a × r^(n − 1) = ${a} × ${r}${sup(k - 1)} = ${n(t)}.`); },
  ],
};

/** A number series with one clear rule; harder rules at a higher level. */
export function series(c: Ctx, level: 1 | 2 | 3): { xs: number[]; why: string } {
  const { r } = c, len = level === 1 ? 6 : 7;
  const run = (a: number, next: (x: number, i: number) => number) => { const xs = [a]; while (xs.length < len) xs.push(next(xs[xs.length - 1], xs.length)); return xs; };
  const easy: (() => { xs: number[]; why: string })[] = [
    () => { const a = r.int(3, 30), d = r.int(4, 13), e = r.int(1, 6); return { xs: run(a, (x, i) => x + d + (i - 1) * e), why: `The differences grow by ${e}: +${d}, +${d + e}, +${d + 2 * e}, …` }; },
    () => { const k = r.int(2, 9), e = r.pick([-1, 1, 2, 0]); return { xs: Array.from({ length: len }, (_, i) => (k + i) ** 2 + e), why: `Squares of ${k}, ${k + 1}, ${k + 2}, …${e ? `, each ${e > 0 ? `plus ${e}` : `minus ${-e}`}` : ''}.` }; },
    () => { const a = r.int(2, 6), k = 2, e = r.int(1, 5); return { xs: run(a, x => x * k + e), why: `Each number is twice the one before, plus ${e}.` }; },
    () => { const a = r.int(200, 400), d = r.int(5, 14), e = r.int(2, 6); return { xs: run(a, (x, i) => x - d - (i - 1) * e), why: `The numbers fall by ${d}, ${d + e}, ${d + 2 * e}, …` }; },
  ];
  const mid: (() => { xs: number[]; why: string })[] = [
    () => { const a = r.int(4, 20); return { xs: run(a, (x, i) => x + i * i), why: 'The differences are squares: +1, +4, +9, +16, …' }; },
    () => { const a = r.int(5, 25), s = r.int(0, 3); return { xs: run(a, (x, i) => x + primes[s + i - 1]), why: `The differences are prime numbers: +${primes[s]}, +${primes[s + 1]}, +${primes[s + 2]}, …` }; },
    () => { const k = r.int(1, 4), e = r.pick([-1, 1, 0]); return { xs: Array.from({ length: len }, (_, i) => (k + i) ** 3 + e), why: `Cubes of ${k}, ${k + 1}, ${k + 2}, …${e ? `, each ${e > 0 ? 'plus' : 'minus'} 1` : ''}.` }; },
    () => { const a = r.int(5, 15), d = r.int(2, 7), b = r.int(40, 90), e = r.int(3, 9); return { xs: Array.from({ length: len }, (_, i) => (i % 2 ? b - e * ((i - 1) / 2) : a + d * (i / 2))), why: `Two series take turns: one goes up by ${d} from ${a}, the other goes down by ${e} from ${b}.` }; },
    () => { const a = r.int(2, 5), e = r.int(1, 3); return { xs: run(a, (x, i) => x * (i % 2 ? 2 : 3) - (i % 2 ? 0 : e)), why: `Multiply by 2, then multiply by 3 and take away ${e}, in turns.` }; },
    () => { const k = r.int(2, 7); return { xs: Array.from({ length: len }, (_, i) => (k + i) * (k + i + 1)), why: `${k} × ${k + 1}, ${k + 1} × ${k + 2}, ${k + 2} × ${k + 3}, …` }; },
  ];
  const hard: (() => { xs: number[]; why: string })[] = [
    () => { const a = r.int(2, 9), e = r.pick([1, -1]); return { xs: run(a, (x, i) => x * i + e * i).slice(0, 6), why: `×1 ${e > 0 ? '+' : '−'} 1, ×2 ${e > 0 ? '+' : '−'} 2, ×3 ${e > 0 ? '+' : '−'} 3, …` }; },
    () => { const a = 16 * r.int(2, 9); const ks = [0.5, 1, 1.5, 2, 2.5]; return { xs: run(a, (x, i) => x * ks[Math.min(i - 1, 4)]).slice(0, 6), why: '×0.5, ×1, ×1.5, ×2, ×2.5' }; },
    () => { const a = r.int(5, 40); return { xs: run(a, (x, i) => x + i ** 3).slice(0, 6), why: 'The differences are cubes: +1, +8, +27, +64, …' }; },
    () => { const a = r.int(3, 20), d = r.int(3, 8), e = r.int(2, 5); let g = d, h = e; return { xs: run(a, (x, i) => { if (i > 1) { g += h; h += e; } return x + g; }), why: `Take differences twice: the second differences are ${e}, ${2 * e}, ${3 * e}, …` }; },
    () => { const a = r.int(2, 6); return { xs: run(a, (x, i) => x * (i + 1) + (i + 1)).slice(0, 6), why: '×2 + 2, ×3 + 3, ×4 + 4, …' }; },
  ];
  const pool = level === 1 ? easy : level === 2 ? [...easy, ...mid] : [...mid, ...hard];
  return until(() => { const s = r.pick(pool)(); return new Set(s.xs).size === s.xs.length && s.xs.every(x => Number.isInteger(x) && x > 0 && x < 100000) && s; });
}
