// Data interpretation: a table or a chart with up to five questions on it.

import { gcd, n, numeric, round, rs, until, type Ctx, type Draft, type SetDraft, type SetGen } from './draft';

const pc = (x: number) => `${n(x)}%`;
const ratio = (a: number, b: number) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
const ratioDraft = (c: Ctx, text: string, a: number, b: number, why: string): Draft => ({
  text, right: ratio(a, b), why,
  wrong: [ratio(b, a), ratio(a + gcd(a, b), b), ratio(a, b + gcd(a, b)), ratio(a + b, b), ratio(a + 2 * gcd(a, b), b)],
});
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

const PEOPLE = ['Asha', 'Bimal', 'Chetan', 'Divya', 'Eshan'];
const TOWNS = ['Patna', 'Gaya', 'Ranchi', 'Kochi', 'Indore'];
const YEARS = ['2020', '2021', '2022', '2023', '2024', '2025'];
const SHOPS = ['Store A', 'Store B', 'Store C', 'Store D', 'Store E'];

/** Two rows of numbers over the same labels, drawn as a table, bars or lines. */
const twoSeries: SetGen = (c, want) => {
  const { r } = c;
  const theme = r.pick([
    { title: 'Books sold by five shops', labels: SHOPS, a: 'Fiction', b: 'Textbooks', what: 'books' },
    { title: 'Students who took an exam in five towns', labels: TOWNS, a: 'Boys', b: 'Girls', what: 'students' },
    { title: 'Phones made and sold by a factory', labels: YEARS.slice(0, 5), a: 'Made', b: 'Sold', what: 'phones', unit: 'in hundreds' },
    { title: 'Visitors to a museum', labels: YEARS.slice(1, 6), a: 'Indian', b: 'Foreign', what: 'visitors', unit: 'in thousands' },
    { title: 'Tickets sold by five agents', labels: PEOPLE, a: 'Bus', b: 'Train', what: 'tickets' },
  ]);
  const big = !theme.unit, unit = big ? 20 : 5;
  const [A, B] = until(() => {
    const A = theme.labels.map(() => unit * r.int(big ? 8 : 6, big ? 30 : 24)), B = theme.labels.map((_, i) => (theme.b === 'Sold' ? Math.max(unit * 3, A[i] - unit * r.int(1, 4)) : unit * r.int(big ? 6 : 4, big ? 28 : 20)));
    return new Set(A).size === 5 && new Set(B).size === 5 && [A, B];
  });
  const kind = r.pick(['table', 'bar', 'line'] as const);
  const L = theme.labels, tot = A.map((x, i) => x + B[i]);
  const [i, j, k] = r.sample([0, 1, 2, 3, 4], 3);
  const byYear = /^20/.test(L[0]), at = (x: number) => (byYear ? `in ${L[x]}` : /Store|Asha|Bimal/.test(L.join()) ? `by ${L[x]}` : `in ${L[x]}`);
  const nameA = theme.a.toLowerCase(), nameB = theme.b.toLowerCase();
  const items: Draft[] = r.shuffle([
    () => ratioDraft(c, `What is the ratio of ${theme.a} ${at(i)} to ${theme.b} ${at(j)}?`, A[i], B[j], `${A[i]} : ${B[j]} = ${ratio(A[i], B[j])}.`),
    () => numeric(c, `What is the average of ${theme.a} over all five?`, sum(A) / 5, [sum(B) / 5, sum(A) / 4, sum(tot) / 10], `Total = ${A.join(' + ')} = ${n(sum(A))}. Divide by 5: ${n(sum(A) / 5)}.`),
    () => {
      const [x, y] = A[i] > A[j] ? [i, j] : [j, i];
      const v = (A[x] - A[y]) / A[y] * 100;
      return numeric(c, `${theme.a} ${at(x)} is about what per cent more than ${theme.a} ${at(y)}?`, Math.round(v), [Math.round((A[x] - A[y]) / A[x] * 100), Math.round(v) + 10, Math.round(v / 2)], `Difference = ${A[x]} − ${A[y]} = ${A[x] - A[y]}. On ${A[y]} that is ${n(round(v, 1))}%.\nDivide by the number that comes after “than”.`, pc, Math.max(3, Math.round(v / 8)));
    },
    () => numeric(c, `What is the difference between the total of ${theme.a} and the total of ${theme.b}?`, Math.abs(sum(A) - sum(B)), [Math.abs(sum(A) - sum(B)) + unit, Math.abs(sum(A) - sum(B)) + 2 * unit, Math.abs(sum(A) - sum(B)) + 3 * unit].concat(Math.abs(sum(A) - sum(B)) > unit ? [Math.abs(sum(A) - sum(B)) - unit] : []), `${theme.a}: ${n(sum(A))}. ${theme.b}: ${n(sum(B))}. Difference = ${n(Math.abs(sum(A) - sum(B)))}.`, n, unit),
    () => {
      const best = tot.indexOf(Math.max(...tot));
      if (tot.filter(x => x === tot[best]).length > 1) return ratioDraft(c, `What is the ratio of the total ${at(i)} to the total ${at(j)}?`, tot[i], tot[j], `${A[i]} + ${B[i]} = ${tot[i]} and ${A[j]} + ${B[j]} = ${tot[j]}. Ratio ${ratio(tot[i], tot[j])}.`);
      return { text: `Where is the total of ${nameA} and ${nameB} the highest?`, right: L[best], wrong: L.filter((_, x) => x !== best), why: `Totals: ${L.map((l, x) => `${l} ${tot[x]}`).join(', ')}.` };
    },
    () => { const p = A[k] / tot[k] * 100; return numeric(c, `${theme.a} is about what per cent of the total ${at(k)}?`, Math.round(p), [Math.round(B[k] / tot[k] * 100), Math.round(A[k] / B[k] * 100), Math.round(p) + 7], `${A[k]} out of ${A[k]} + ${B[k]} = ${tot[k]}. That is ${n(round(p, 1))}%.`, pc, 6); },
  ]).slice(0, want).map(f => f());
  const stem: SetDraft = kind === 'table' ? { text: `${theme.title}${theme.unit ? ` (${theme.unit})` : ''}.`, table: [['', theme.a, theme.b], ...L.map((l, x) => [l, String(A[x]), String(B[x])])], items }
    : { chart: { kind, title: theme.title, labels: L, series: [{ name: theme.a, values: A }, { name: theme.b, values: B }], unit: theme.unit }, items };
  return stem;
};

/** One pie: spending or votes, in per cent or in degrees. */
const pie: SetGen = (c, want) => {
  const { r } = c;
  const deg = r.chance(0.5), full = deg ? 360 : 100;
  const theme = r.pick([
    { title: 'How a family spends its monthly income', labels: ['Food', 'Rent', 'School', 'Travel', 'Savings'], total: 1800 * r.int(10, 40), money: true, whole: 'monthly income' },
    { title: 'Subjects chosen by the students of a college', labels: ['Arts', 'Science', 'Commerce', 'Law', 'Computers'], total: 360 * r.int(3, 12), money: false, whole: 'number of students' },
    { title: 'Land used for five crops in a district', labels: ['Rice', 'Wheat', 'Maize', 'Pulses', 'Oilseeds'], total: 720 * r.int(3, 15), money: false, whole: 'land, in hectares' },
  ]);
  const u = deg ? 18 : 5;
  const parts = until(() => { const v = Array.from({ length: 5 }, () => u * r.int(2, deg ? 7 : 7)); return sum(v) === full && new Set(v).size >= 4 && v; }, 50000);
  const show = theme.money ? rs : n, val = (x: number) => parts[x] / full * theme.total;
  const [i, j] = until(() => { const [a, b] = r.sample([0, 1, 2, 3, 4], 2); return parts[a] !== parts[b] && [a, b]; });
  const L = theme.labels, mark = deg ? '°' : '%';
  const items = r.shuffle<() => Draft>([
    () => numeric(c, `What is the ${theme.money ? 'amount for' : 'number for'} ${L[i]}?`, val(i), [val(j), val(i) + theme.total / 20, val(i) - theme.total / 20], `${L[i]} = ${parts[i]}${mark} of ${full}${mark}. ${parts[i]}/${full} × ${n(theme.total)} = ${show(val(i))}.`, show, theme.total / 20),
    () => ratioDraft(c, `What is the ratio of ${L[i]} to ${L[j]}?`, parts[i], parts[j], `The shares are enough: ${parts[i]} : ${parts[j]} = ${ratio(parts[i], parts[j])}.`),
    () => numeric(c, `How much more is ${parts[i] > parts[j] ? L[i] : L[j]} than ${parts[i] > parts[j] ? L[j] : L[i]}?`, Math.abs(val(i) - val(j)), [val(i), val(j), Math.abs(val(i) - val(j)) + theme.total / 20], `The gap is ${Math.abs(parts[i] - parts[j])}${mark}. ${Math.abs(parts[i] - parts[j])}/${full} × ${n(theme.total)} = ${show(Math.abs(val(i) - val(j)))}.`, show, theme.total / 40),
    () => deg ? numeric(c, `What per cent of the total is ${L[j]}?`, parts[j] / 3.6, [parts[j], parts[i] / 3.6, parts[j] / 3.6 + 5], `${parts[j]}° ÷ 360° × 100 = ${n(parts[j] / 3.6)}%. One per cent is 3.6°.`, pc, 5) : numeric(c, `What angle does ${L[j]} make at the centre of the pie?`, parts[j] * 3.6, [parts[j], parts[i] * 3.6, parts[j] * 3.6 + 18], `1% = 3.6°, so ${parts[j]}% = ${n(parts[j] * 3.6)}°.`, x => `${n(x)}°`, 18),
    () => numeric(c, `What is the total of ${L[i]} and ${L[j]} together?`, val(i) + val(j), [val(i) + val(j) + theme.total / 10, val(i) + val(j) - theme.total / 20, theme.total - val(i) - val(j)], `${parts[i]} + ${parts[j]} = ${parts[i] + parts[j]}${mark}. Of ${n(theme.total)} that is ${show(val(i) + val(j))}.`, show, theme.total / 20),
  ]).slice(0, want).map(f => f());
  return { text: `Total ${theme.whole}: ${show(theme.total)}.`, chart: { kind: 'pie', title: theme.title, labels: L, series: [{ name: 'Share', values: parts }], unit: deg ? 'in degrees' : 'in per cent' }, items };
};

/** A table with per cents inside it: the arithmetic comes on top of the reading. */
const mixedTable: SetGen = (c, want) => {
  const { r } = c;
  const rows = until(() => {
    const rows = ['P', 'Q', 'R', 'S', 'T'].map(name => { const total = 100 * r.int(4, 24), pass = 5 * r.int(8, 18), girls = r.pick([[1, 1], [2, 3], [3, 2], [1, 3], [3, 1], [1, 4], [4, 1], [3, 7], [7, 3]]); const passed = total * pass / 100, g = passed * girls[1] / (girls[0] + girls[1]); return Number.isInteger(g) && { name, total, pass, girls, passed, g, b: passed - g }; });
    return rows.every(Boolean) && (rows as Exclude<(typeof rows)[number], false>[]);
  }, 50000);
  const [i, j, k] = r.sample([0, 1, 2, 3, 4], 3), R = rows;
  const items = r.shuffle<() => Draft>([
    () => numeric(c, `How many boys passed from school ${R[i].name}?`, R[i].b, [R[i].g, R[i].passed, R[i].b + 20], `Passed = ${R[i].pass}% of ${n(R[i].total)} = ${n(R[i].passed)}. Boys are ${R[i].girls[0]} of ${R[i].girls[0] + R[i].girls[1]} parts = ${n(R[i].b)}.`),
    () => numeric(c, `How many students failed in schools ${R[i].name} and ${R[j].name} together?`, R[i].total - R[i].passed + R[j].total - R[j].passed, [R[i].passed + R[j].passed, R[i].total - R[i].passed, R[i].total + R[j].total - R[i].passed], `${R[i].name}: ${100 - R[i].pass}% of ${n(R[i].total)} = ${n(R[i].total - R[i].passed)}. ${R[j].name}: ${100 - R[j].pass}% of ${n(R[j].total)} = ${n(R[j].total - R[j].passed)}. Add them.`),
    () => ratioDraft(c, `What is the ratio of girls who passed from school ${R[j].name} to girls who passed from school ${R[k].name}?`, R[j].g, R[k].g, `${R[j].name}: ${n(R[j].g)} girls. ${R[k].name}: ${n(R[k].g)} girls. Ratio ${ratio(R[j].g, R[k].g)}.`),
    () => { const a = sum(R.map(x => x.passed)) / 5; return numeric(c, 'What is the average number of students who passed, per school?', a, [sum(R.map(x => x.total)) / 5, a + 30, a - 24], `Passed: ${R.map(x => n(x.passed)).join(' + ')} = ${n(a * 5)}. Divide by 5: ${n(a)}.`, n, 12); },
    () => { const p = R[k].b / R[k].total * 100; return numeric(c, `Boys who passed from school ${R[k].name} are what per cent of all its students?`, round(p), [round(R[k].g / R[k].total * 100), R[k].pass, round(p + 5)], `${n(R[k].b)} out of ${n(R[k].total)} = ${n(p)}%.\nShortcut: ${R[k].pass}% × ${R[k].girls[0]}/${R[k].girls[0] + R[k].girls[1]}.`, pc, 4); },
  ]).slice(0, want).map(f => f());
  return { text: 'Five schools sent students to an exam. The table shows how many went, how many per cent passed, and the ratio of boys to girls among those who passed.', table: [['School', 'Students', 'Passed', 'Boys : girls among passed'], ...R.map(x => [x.name, n(x.total), `${x.pass}%`, `${x.girls[0]} : ${x.girls[1]}`])], items };
};

/** A story in place of a chart, as Bank Mains likes it. */
const caselet: SetGen = (c, want) => {
  const { r } = c;
  const d = until(() => {
    const T = 100 * r.int(6, 20), men = 5 * r.int(9, 14), M = T * men / 100, W = T - M, mt = r.pick([20, 25, 30, 40, 50]), wt = r.pick([20, 25, 30, 40, 50, 60]), MT = M * mt / 100, WT = W * wt / 100, both = 5 * r.int(2, 8);
    const MC = (M - MT) * 0.5;
    return [MT, WT, MC].every(Number.isInteger) && MT !== WT && { T, men, M, W, mt, wt, MT, WT, both };
  });
  const mCoffee = (d.M - d.MT) / 2, mNone = mCoffee, wOther = d.W - d.WT;
  const items = r.shuffle<() => Draft>([
    () => numeric(c, 'How many women like tea?', d.WT, [d.MT, d.W, d.WT + 20], `Women = ${100 - d.men}% of ${n(d.T)} = ${n(d.W)}. ${d.wt}% of them = ${n(d.WT)}.`),
    () => ratioDraft(c, 'What is the ratio of men who like tea to women who like tea?', d.MT, d.WT, `Men: ${n(d.MT)}. Women: ${n(d.WT)}. Ratio ${ratio(d.MT, d.WT)}.`),
    () => numeric(c, 'How many people like tea in all?', d.MT + d.WT, [d.MT, d.T - d.MT - d.WT, d.MT + d.WT + 30], `${n(d.MT)} men and ${n(d.WT)} women: ${n(d.MT + d.WT)}.`),
    () => numeric(c, 'How many men like neither tea nor coffee?', mNone, [d.MT, d.M - d.MT, mNone + 15], `Men who do not like tea = ${n(d.M - d.MT)}. Half of them like coffee, so ${n(mNone)} like neither.`),
    () => numeric(c, 'Women who like coffee are what per cent of the whole office?', round(wOther / d.T * 100), [round(wOther / d.W * 100), round(d.WT / d.T * 100), round(mCoffee / d.T * 100)], `Women who like coffee = ${n(d.W)} − ${n(d.WT)} = ${n(wOther)}. Of ${n(d.T)} that is ${n(round(wOther / d.T * 100))}%.`, pc, 4),
  ]).slice(0, want).map(f => f());
  return { text: `There are ${n(d.T)} people in an office, and ${d.men}% of them are men. ${d.mt}% of the men like tea. Of the other men, half like coffee and the rest like neither. Among the women, ${d.wt}% like tea and all the others like coffee. Nobody likes both.`, items };
};

/** Two charts to be read together: a total per year and the share of one part. */
const missing: SetGen = (c, want) => {
  const { r } = c;
  const d = until(() => { const T = YEARS.slice(0, 5).map(() => 40 * r.int(5, 20)), P = T.map(() => 5 * r.int(5, 15)); const X = T.map((t, i) => t * P[i] / 100); return new Set(T).size === 5 && X.every(Number.isInteger) && new Set(X).size === 5 && { T, P, X }; });
  const [i, j, k] = r.sample([0, 1, 2, 3, 4], 3), Y = YEARS.slice(0, 5), O = d.T.map((t, x) => t - d.X[x]);
  const items = r.shuffle<() => Draft>([
    () => numeric(c, `How many cars were exported in ${Y[i]}?`, d.X[i], [O[i], d.X[i] + 20, d.X[j]], `${d.P[i]}% of ${d.T[i]} = ${n(d.X[i])}.`),
    () => numeric(c, `How many cars were sold in India in ${Y[j]}?`, O[j], [d.X[j], O[j] + 20, O[i]], `${100 - d.P[j]}% of ${d.T[j]} = ${n(O[j])}.`),
    () => ratioDraft(c, `What is the ratio of cars exported in ${Y[i]} to cars exported in ${Y[k]}?`, d.X[i], d.X[k], `${n(d.X[i])} : ${n(d.X[k])} = ${ratio(d.X[i], d.X[k])}.`),
    () => { const best = d.X.indexOf(Math.max(...d.X)); return { text: 'In which year were the most cars exported?', right: Y[best], wrong: Y.filter((_, x) => x !== best), why: `Exports: ${Y.map((y, x) => `${y}: ${n(d.X[x])}`).join(', ')}.` }; },
    () => { const v = sum(d.X) / 5; return numeric(c, 'What is the average number of cars exported in a year?', round(v), [round(sum(d.T) / 5), round(v + 12), round(v - 14)], `Exports add to ${n(sum(d.X))}. Divide by 5: ${n(v)}.`, n, 8); },
  ]).slice(0, want).map(f => f());
  return { text: 'The table gives the share of cars that were exported. The rest were sold in India.', table: [['Year', ...Y], ['Exported', ...d.P.map(p => `${p}%`)]], chart: { kind: 'bar', title: 'Cars made by a company', labels: Y, series: [{ name: 'Cars made', values: d.T }] }, items };
};

export const DATA_SETS: Record<string, SetGen[]> = {
  'm-di': [twoSeries, twoSeries, pie, mixedTable],
  'k-di': [mixedTable, caselet, missing, missing],
};
