// Maths, part two: algebra, geometry, mensuration, trigonometry, statistics
// and data sufficiency.

import { frac, gcd, n, numeric, round, rs, sup, until, type Ctx, type Draft, type Gen } from './draft';
import { fracWrong } from './maths-arithmetic';

const TRIPLES: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [9, 40, 41], [12, 16, 20], [20, 21, 29], [10, 24, 26], [15, 20, 25], [12, 35, 37]];
const cm = (x: number) => `${n(x)} cm`;
const cm2 = (x: number) => `${n(x)} cm²`;
const cm3 = (x: number) => `${n(x)} cm³`;
const deg = (x: number) => `${n(x)}°`;
const signed = (x: number, v = '') => `${x < 0 ? '−' : '+'} ${v && Math.abs(x) === 1 ? '' : Math.abs(x)}${v}`;
const m = (x: number) => `${n(x)} m`;
const plain = (right: string, wrong: string[], text: string, why: string): Draft => ({ text, right, wrong, why });
/** k√3 written neatly */
const surd = (k: number, r = 3) => (k === 1 ? `√${r}` : `${n(k)}√${r}`);

export const COMPARE = ['x > y', 'x < y', 'x ≥ y', 'x ≤ y', 'x = y, or no fixed relation'];

export const ADVANCED: Record<string, Gen[]> = {
  'm-algebra': [
    c => {
      const k = c.r.int(3, 9), p = c.r.int(2, 4), v = p === 2 ? k * k - 2 : p === 3 ? k ** 3 - 3 * k : (k * k - 2) ** 2 - 2;
      return numeric(c, `If x + 1/x = ${k}, what is the value of x${sup(p)} + 1/x${sup(p)}?`, v, [k ** p, k ** p - 2, k ** p + 3 * k, k ** p - k], p === 2 ? `Square both sides: x² + 1/x² = ${k}² − 2 = ${v}.` : p === 3 ? `x³ + 1/x³ = k³ − 3k = ${k ** 3} − ${3 * k} = ${v}.` : `x² + 1/x² = ${k}² − 2 = ${k * k - 2}. Square again and take away 2: ${n((k * k - 2) ** 2)} − 2 = ${n(v)}.`);
    },
    c => {
      const k = c.r.int(2, 8), v = k ** 3 + 3 * k;
      return numeric(c, `If x − 1/x = ${k}, what is the value of x³ − 1/x³?`, v, [k ** 3 - 3 * k, k ** 3, k ** 3 + 3, k * k + 2], `x³ − 1/x³ = k³ + 3k = ${k ** 3} + ${3 * k} = ${v}. With a minus sign the 3k is added.`);
    },
    c => {
      const a = c.r.int(2, 12), b = c.r.int(1, 9), s = a + b, p = a * b, cube = c.r.chance(0.5), v = cube ? a ** 3 + b ** 3 : a * a + b * b;
      return numeric(c, `If a + b = ${s} and ab = ${p}, what is the value of ${cube ? 'a³ + b³' : 'a² + b²'}?`, v, [cube ? s ** 3 : s * s, cube ? s ** 3 + 3 * p * s : s * s + 2 * p, cube ? s ** 3 - p * s : s * s - p], cube ? `a³ + b³ = (a + b)³ − 3ab(a + b) = ${n(s ** 3)} − ${n(3 * p * s)} = ${n(v)}.` : `a² + b² = (a + b)² − 2ab = ${s * s} − ${2 * p} = ${v}.`);
    },
    c => {
      const a = c.r.int(21, 98), v = 3 * a + 3;
      const E = v * ((1 + 1 + 4) / 2);
      return numeric(c, `Find the value of ${a}³ + ${a + 1}³ + ${a + 2}³ − 3 × ${a} × ${a + 1} × ${a + 2}.`, E, [v, 3 * v + 9, 2 * v, 9 * v], `a³ + b³ + c³ − 3abc = ½(a + b + c)[(a − b)² + (b − c)² + (c − a)²].\n= ½ × ${v} × (1 + 1 + 4) = ${n(E)}.`);
    },
    c => {
      const a = c.r.int(1, 3), h = c.r.int(1, 6), k = c.r.int(2, 20), b = -2 * a * h, d = a * h * h + k;
      return numeric(c, `What is the least value of ${a === 1 ? '' : a}x² ${signed(b, 'x')} + ${d}, if x is a real number?`, k, [d, k + a * h, d - h, k - 1], `Least value = c − b²/4a = ${d} − ${b * b}/${4 * a} = ${k}, reached at x = ${h}.`, n, 1);
    },
    c => {
      const p = c.r.int(3, 9), q = c.r.int(1, p - 1), a2 = p * p + q * q, ab = p * q;
      return numeric(c, `If a² + b² = ${a2} and ab = ${ab}, and a and b are positive, what is a + b?`, p + q, [p - q || 1, a2 - 2 * ab, p + q + 1, p + q - 1], `(a + b)² = a² + b² + 2ab = ${a2} + ${2 * ab} = ${(p + q) ** 2}.\na + b = ${p + q}.`, n, 1);
    },
  ],

  'm-equations': [
    c => {
      const { a, b, x, y, p, q } = until(() => { const [a, b, p, q, x, y] = [c.r.int(2, 7), c.r.int(2, 7), c.r.int(2, 7), c.r.int(2, 7), c.r.int(2, 12), c.r.int(1, 11)]; return a * q !== b * p && x !== y && { a, b, x, y, p, q }; });
      return numeric(c, `If ${a}x + ${b}y = ${a * x + b * y} and ${p}x − ${q}y = ${n(p * x - q * y)}, what is the value of x + y?`, x + y, [x, y, Math.abs(x - y), x + y + 1], `Make the y terms equal and add the equations: x = ${x}, y = ${y}.\nx + y = ${x + y}.`, n, 1);
    },
    c => {
      const roots = () => { const xs = [c.r.int(-9, 9), c.r.int(-9, 9)].map(v => v || 2); return xs.sort((a, b) => a - b); };
      const [x, y] = [roots(), roots()];
      const eq = (v: string, [r, s]: number[]) => { const b = -(r + s), d = r * s; return `${v}² ${b === 0 ? '' : signed(b, v) + ' '}${signed(d)} = 0`; };
      const rel = x[0] > y[1] ? 0 : x[1] < y[0] ? 1 : x[0] === y[1] && !(x[0] === x[1] && y[0] === y[1]) ? 2 : x[1] === y[0] && !(x[0] === x[1] && y[0] === y[1]) ? 3 : 4;
      const all = COMPARE;
      const opts = c.options === 5 ? all : rel === 4 ? [all[0], all[1], all[2], all[4]] : [all[rel], ...c.r.sample(all.filter((_, i) => i !== rel && i !== 4), 2), all[4]].sort((p, q) => all.indexOf(p) - all.indexOf(q));
      return { text: `Solve both equations and compare x and y.`, lines: [`I. ${eq('x', x)}`, `II. ${eq('y', y)}`], right: all[rel], wrong: [], fixed: opts, why: `I gives x = ${n(x[0])}, ${n(x[1])}. II gives y = ${n(y[0])}, ${n(y[1])}.\nCompare every x with every y: ${all[rel]}.` };
    },
    c => {
      const [r, s] = until(() => { const r = c.r.int(1, 9), s = c.r.int(1, 9); return r !== s && [r, s]; }), S = r + s, P = r * s, kind = c.r.int(0, 1);
      return kind ? numeric(c, `If α and β are the roots of x² − ${S}x + ${P} = 0, what is α² + β²?`, S * S - 2 * P, [S * S, S * S + 2 * P, S * S - P], `α + β = ${S} and αβ = ${P}.\nα² + β² = ${S}² − 2 × ${P} = ${S * S - 2 * P}.`)
        : { text: `If α and β are the roots of x² − ${S}x + ${P} = 0, what is 1/α + 1/β?`, right: frac(S, P), wrong: fracWrong(c, S, P, [[P, S], [1, P], [S, S + P]]), why: `1/α + 1/β = (α + β)/αβ = ${S}/${P}${gcd(S, P) > 1 ? ` = ${frac(S, P)}` : ''}.` };
    },
    c => {
      const [x, y] = [c.r.int(3, 24) * 50, c.r.int(2, 12) * 25], [a, b, p, q] = until(() => { const v = [c.r.int(2, 6), c.r.int(2, 9), c.r.int(2, 6), c.r.int(2, 9)]; return v[0] * v[3] !== v[1] * v[2] && v; });
      return numeric(c, `${a} tables and ${b} chairs cost ${rs(a * x + b * y)}. ${p} tables and ${q} chairs cost ${rs(p * x + q * y)}. What is the cost of one table?`, x, [y, x + y, x + 50, x - 25], `${a}t + ${b}c = ${n(a * x + b * y)} and ${p}t + ${q}c = ${n(p * x + q * y)}.\nSolving, t = ${rs(x)} and c = ${rs(y)}.`, rs);
    },
    c => {
      const a = c.r.int(1, 4), t = c.r.int(2, 9), k = a * t * t, b = 2 * a * t;
      return numeric(c, `For what value of k are the roots of ${a === 1 ? '' : a}x² − ${b}x + k = 0 equal?`, k, [b, b * b, 2 * k, k + a], `Equal roots need b² = 4ac: ${b * b} = 4 × ${a} × k.\nk = ${k}.`);
    },
  ],

  'm-triangles': [
    c => {
      const [x, y] = [c.r.int(35, 75), c.r.int(35, 75)], z = 180 - x - y;
      return numeric(c, `In triangle ABC, side BC is extended to D. If angle ACD = ${180 - z}° and angle A = ${x}°, what is angle B?`, y, [z, x, 180 - x - y + 10, y + 10], `The exterior angle equals the sum of the two far inside angles.\n${180 - z}° = ${x}° + B, so B = ${y}°.`, deg);
    },
    c => {
      const [a, b, h] = c.r.pick(TRIPLES), k = c.r.chance(0.5) ? 1 : 2, A = a * k, B = b * k, H = h * k;
      return numeric(c, `A ladder ${H} m long reaches a window ${B} m above the ground. How far is its foot from the wall?`, A, [H - B, Math.round(Math.sqrt(H * H + B * B)), A + 1, A + 2], `Pythagoras: ${H}² − ${B}² = ${n(H * H)} − ${n(B * B)} = ${n(A * A)} = ${A}².\nLearn the sets: 3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29.`, m);
    },
    c => {
      const a = c.r.int(5, 14), b = c.r.int(3, a), cnt = 2 * b - 1;
      return numeric(c, `Two sides of a triangle are ${a} cm and ${b} cm. How many whole-number values can the third side take?`, cnt, [cnt + 1, cnt + 2, a - b, a + b], `The third side must be more than ${a} − ${b} = ${a - b} and less than ${a} + ${b} = ${a + b}.\nFrom ${a - b + 1} to ${a + b - 1}: ${cnt} values. Shortcut: 2 × smaller side − 1.`, n, 1);
    },
    c => {
      const A = c.r.step(30, 110, 2), out = c.r.chance(0.4), v = out ? 90 - A / 2 : 90 + A / 2;
      return numeric(c, `In triangle ABC the ${out ? 'outer' : 'inner'} bisectors of angles B and C meet at O. If angle A = ${A}°, what is angle BOC?`, v, [out ? 90 + A / 2 : 90 - A / 2, 180 - A, A / 2, 180 - A / 2], `For ${out ? 'outer' : 'inner'} bisectors, angle BOC = 90° ${out ? '−' : '+'} A/2 = 90° ${out ? '−' : '+'} ${n(A / 2)}° = ${n(v)}°.`, deg);
    },
    c => {
      const { a, p, b, q, x } = until(() => { const a = c.r.int(2, 5), b = c.r.int(2, 5), x = c.r.int(12, 35), t = a * x + c.r.int(5, 30), q = 180 - t - b * x; return t < 170 && Math.abs(q) <= 40 && q !== 0 && { a, p: t - a * x, b, q, x }; });
      return numeric(c, `Two parallel lines are cut by another line. The two inside angles on the same side are (${a}x + ${p})° and (${b}x ${signed(q)})°. What is x?`, x, [round((q - p) / (a - b || 1), 0), x + 5, x - 3, x + 2], `Inside angles on the same side add to 180°.\n${a + b}x ${signed(p + q)} = 180, so x = ${x}.`, n, 3);
    },
    c => {
      const [p, q, r] = until(() => { const t = [c.r.int(1, 6), c.r.int(2, 7), c.r.int(2, 9)]; return 180 % (t[0] + t[1] + t[2]) === 0 && new Set(t).size === 3 && t; }), u = 180 / (p + q + r), big = Math.max(p, q, r) * u;
      return numeric(c, `The angles of a triangle are in the ratio ${p} : ${q} : ${r}. What is the largest angle?`, big, [Math.min(p, q, r) * u, u, 180 - big, big + 10], `One part = 180° ÷ ${p + q + r} = ${u}°.\nLargest = ${Math.max(p, q, r)} × ${u}° = ${big}°.`, deg);
    },
  ],

  'm-centres': [
    c => {
      const [a, b] = until(() => { const a = c.r.int(2, 9), b = c.r.int(2, 9); return a !== b && gcd(a, b) === 1 && [a, b]; }), k = c.r.int(2, 6);
      return numeric(c, `Two similar triangles have areas ${a * a * k} cm² and ${b * b * k} cm². A side of the first is ${a * 2} cm. What is the matching side of the second?`, b * 2, [b * b, round(a * 2 * b * b / (a * a)), b * 2 + 1, a + b], `Areas are in the ratio of the squares of the sides: ${a * a} : ${b * b}, so sides are ${a} : ${b}.\nSide = ${a * 2} × ${b}/${a} = ${b * 2} cm.`, cm);
    },
    c => {
      const k = c.r.int(3, 15), kind = c.r.chance(0.5);
      return numeric(c, `G is the centroid of triangle ABC and AD is a median. If ${kind ? `AD = ${3 * k} cm, what is AG` : `AG = ${2 * k} cm, what is GD`}?`, kind ? 2 * k : k, [kind ? k : 2 * k, kind ? round(1.5 * k) : 3 * k, kind ? 3 * k : round(k / 2), k + 1], `The centroid cuts each median in the ratio 2 : 1 from the corner.\n${kind ? `AG = 2/3 of ${3 * k} = ${2 * k}` : `GD = half of ${2 * k} = ${k}`} cm.`, cm);
    },
    c => {
      const [a, b, h] = c.r.pick(TRIPLES), inn = c.r.chance(0.6);
      return numeric(c, `The sides of a right triangle are ${a} cm, ${b} cm and ${h} cm. What is the radius of its ${inn ? 'incircle' : 'circumcircle'}?`, inn ? (a + b - h) / 2 : h / 2, [inn ? h / 2 : (a + b - h) / 2, (a + b + h) / 2, h, (a + b - h) / 2 + 1], inn ? `In a right triangle, inradius = (a + b − c)/2 = (${a} + ${b} − ${h})/2 = ${(a + b - h) / 2} cm.` : `In a right triangle the circumradius is half the longest side: ${h}/2 = ${n(h / 2)} cm.`, cm);
    },
    c => {
      const { x, y, g, k } = until(() => { const x = c.r.int(2, 6), y = c.r.int(2, 6), g = c.r.int(2, 5), k = c.r.int(1, g - 1); return x !== y && gcd(x, y) === 1 && (x + y) * k > Math.abs(x - y) * g && { x, y, g, k }; });
      return numeric(c, `In triangle ABC, AB = ${x * g} cm, AC = ${y * g} cm and BC = ${(x + y) * k} cm. The bisector of angle A meets BC at D. What is BD?`, x * k, [y * k, (x + y) * k / 2, x * k + 1, (x + y) * k - 1], `The bisector divides the opposite side in the ratio of the other two: BD : DC = ${x} : ${y}.\nBD = ${(x + y) * k} × ${x}/${x + y} = ${x * k} cm.`, cm, 1);
    },
    c => {
      const { d, e, x, y } = until(() => { const d = c.r.int(2, 9), e = c.r.int(2, 9), k = c.r.int(2, 5); const x = d * k; return d !== e && { d, e, x, y: e * k }; });
      return numeric(c, `In triangle ABC, DE is parallel to BC, with D on AB and E on AC. If AD = ${d} cm, DB = ${e} cm and AE = ${x} cm, what is EC?`, y, [x, x + e - d || 1, d + e, y + 2], `A line parallel to a side cuts the other two in the same ratio: ${d} : ${e} = ${x} : EC.\nEC = ${y} cm.`, cm);
    },
    c => {
      const k = c.r.int(2, 9), kind = c.r.int(0, 2), a = 2 * k * 3;
      const right = kind === 0 ? surd(k) : kind === 1 ? surd(2 * k) : surd(3 * k);
      const name = ['inradius', 'circumradius', 'height'][kind];
      return plain(right, [surd(k), surd(2 * k), surd(3 * k), cm(3 * k).replace(' cm', ''), surd(6 * k)].filter(s => s !== right), `An equilateral triangle has a side of ${a} cm. What is its ${name}, in cm?`, `Height = (√3/2) × side = ${surd(3 * k)}. The centre divides it 2 : 1.\nCircumradius = ${surd(2 * k)}, inradius = ${surd(k)}.`);
    },
  ],

  'm-circles': [
    c => {
      const x = c.r.step(20, 80, 1), kind = c.r.chance(0.5);
      return numeric(c, kind ? `An arc makes an angle of ${2 * x}° at the centre of a circle. What angle does it make at a point on the rest of the circle?` : `Points A, B and C lie on a circle with centre O. If angle ACB = ${x}°, what is angle AOB?`, kind ? x : 2 * x, [kind ? 2 * x : x, 180 - x, 90 - x, 180 - 2 * x], `The angle at the centre is twice the angle at the circle.\n${kind ? `${2 * x}° ÷ 2 = ${x}°` : `2 × ${x}° = ${2 * x}°`}.`, deg);
    },
    c => {
      const [a, b, h] = c.r.pick(TRIPLES);
      return numeric(c, `A chord is ${a} cm away from the centre of a circle of radius ${h} cm. How long is the chord?`, 2 * b, [b, 2 * a, h + a, 2 * h - a], `The line from the centre cuts the chord in half at 90°.\nHalf chord = √(${h}² − ${a}²) = ${b}. Chord = ${2 * b} cm.`, cm);
    },
    c => {
      const { t, a, b } = until(() => { const t = c.r.int(4, 20), a = c.r.int(2, t - 1); return t * t % a === 0 && t * t / a <= 60 && { t, a, b: t * t / a }; });
      return numeric(c, `From a point P outside a circle, a tangent PT and a line PAB cutting the circle at A and B are drawn. If PA = ${a} cm and PB = ${b} cm, how long is PT?`, t, [(a + b) / 2, b - a, t + 1, a * b], `PT² = PA × PB = ${a} × ${b} = ${t * t}.\nPT = ${t} cm.`, cm, 1);
    },
    c => {
      const { r1, r2, d, L, dir } = until(() => { const dir = c.r.chance(0.6), r1 = c.r.int(3, 14), r2 = c.r.int(2, 9), d = c.r.int(10, 41), L = Math.sqrt(d * d - (dir ? r1 - r2 : r1 + r2) ** 2); return r1 > r2 && d > r1 + r2 && Number.isInteger(L) && { r1, r2, d, L, dir }; });
      return numeric(c, `Two circles have radii ${r1} cm and ${r2} cm, and their centres are ${d} cm apart. How long is a ${dir ? 'direct' : 'transverse'} common tangent?`, L, [d - r1 - r2, round(Math.sqrt(d * d - (dir ? r1 + r2 : r1 - r2) ** 2)), L + 1, L - 2], `${dir ? 'Direct' : 'Transverse'} common tangent = √(d² − (r₁ ${dir ? '−' : '+'} r₂)²) = √(${d * d} − ${(dir ? r1 - r2 : r1 + r2) ** 2}) = ${L} cm.`, cm);
    },
    c => {
      const x = c.r.int(50, 130);
      return numeric(c, `ABCD is a cyclic quadrilateral. If angle A = ${x}°, what is angle C?`, 180 - x, [x, 90, 360 - x, 180 - x + 10], `Opposite angles of a cyclic quadrilateral add to 180°.\nC = 180° − ${x}° = ${180 - x}°.`, deg);
    },
    c => {
      const { a, b, p, q } = until(() => { const a = c.r.int(2, 12), b = c.r.int(2, 12), p = c.r.int(2, 14), q = a * b / p; return Number.isInteger(q) && p !== a && p !== b && { a, b, p, q }; });
      return numeric(c, `Two chords AB and CD of a circle cut each other at P inside it. If PA = ${a} cm, PB = ${b} cm and PC = ${p} cm, how long is PD?`, q, [Math.abs(a + b - p) || 5, p, q + 1, q + 2], `PA × PB = PC × PD.\n${a} × ${b} = ${p} × PD, so PD = ${q} cm.`, cm, 1);
    },
  ],

  'm-polygons': [
    c => {
      const s = c.r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24]), i = 180 - 360 / s, kind = c.r.chance(0.5);
      return kind ? numeric(c, `Each inside angle of a regular polygon is ${n(i)}°. How many sides does it have?`, s, [s + 1, s - 1, s + 2, s * 2], `Outside angle = 180° − ${n(i)}° = ${n(360 / s)}°. Sides = 360 ÷ ${n(360 / s)} = ${s}.`, n, 1)
        : numeric(c, `What is each inside angle of a regular polygon of ${s} sides?`, i, [360 / s, i + 10, i - 12, 180 - i + 90], `Outside angle = 360° ÷ ${s} = ${n(360 / s)}°. Inside angle = 180° − ${n(360 / s)}° = ${n(i)}°.`, deg);
    },
    c => {
      const s = c.r.int(6, 16), d = s * (s - 3) / 2, kind = c.r.chance(0.6);
      return kind ? numeric(c, `How many diagonals does a polygon of ${s} sides have?`, d, [s * (s - 1) / 2, s * (s - 3), s * (s - 2) / 2, d + s], `Diagonals = n(n − 3)/2 = ${s} × ${s - 3} ÷ 2 = ${d}.`) : numeric(c, `A polygon has ${d} diagonals. How many sides does it have?`, s, [s + 1, s - 1, s + 2, s - 2], `n(n − 3)/2 = ${d}, so n(n − 3) = ${2 * d} = ${s} × ${s - 3}. n = ${s}.`, n, 1);
    },
    c => {
      const [a, b, h] = c.r.pick(TRIPLES), kind = c.r.int(0, 2), v = [4 * h, 2 * a * b, h][kind], show = [cm, cm2, cm][kind];
      return numeric(c, `The diagonals of a rhombus are ${2 * a} cm and ${2 * b} cm. What is its ${['perimeter', 'area', 'side'][kind]}?`, v, [4 * (a + b), 4 * a * b, a + b, h * 2].filter(x => x !== v), `The diagonals cut each other in half at 90°, so side = √(${a}² + ${b}²) = ${h} cm.${['\nPerimeter = 4 × ' + h + ' = ' + 4 * h + ' cm.', `\nArea = half the product of the diagonals = ½ × ${2 * a} × ${2 * b} = ${2 * a * b} cm².`, ''][kind]}`, show);
    },
    c => {
      const { p, q, s } = until(() => { const p = c.r.int(2, 9), q = c.r.int(1, 2), s = 2 * (p + q) / q; return gcd(p, q) === 1 && Number.isInteger(s) && s >= 5 && { p, q, s }; });
      return numeric(c, `In a regular polygon the inside and outside angles are in the ratio ${p} : ${q}. How many sides does it have?`, s, [p + q, s + 2, s - 1, 2 * p], `Inside + outside = 180°, so outside = 180° × ${q}/${p + q} = ${n(180 * q / (p + q))}°.\nSides = 360 ÷ ${n(180 * q / (p + q))} = ${s}.`, n, 1);
    },
    c => {
      const { a, b, h } = until(() => { const a = c.r.int(6, 30), b = c.r.int(4, 25), h = c.r.int(4, 20); return a > b && (a + b) * h % 2 === 0 && { a, b, h }; });
      return numeric(c, `The parallel sides of a trapezium are ${a} cm and ${b} cm, and they are ${h} cm apart. What is its area?`, (a + b) * h / 2, [(a + b) * h, a * b, a * h, b * h], `Area = ½ × (sum of the parallel sides) × height = ½ × ${a + b} × ${h} = ${(a + b) * h / 2} cm².`, cm2);
    },
  ],

  'm-coordinate': [
    c => {
      const [a, b, h] = c.r.pick(TRIPLES.slice(0, 9)), x = c.r.int(-5, 6), y = c.r.int(-5, 6), sx = c.r.pick([1, -1]), sy = c.r.pick([1, -1]);
      const pt = (p: number, q: number) => `(${n(p)}, ${n(q)})`;
      return numeric(c, `What is the distance between the points ${pt(x, y)} and ${pt(x + sx * a, y + sy * b)}?`, h, [a + b, Math.abs(a - b) || 1, h + 1, h - 1], `Differences are ${a} and ${b}. Distance = √(${a}² + ${b}²) = ${h}.`, n, 1);
    },
    c => {
      const { x1, y1, x2, y2 } = until(() => { const [x1, y1, x2, y2] = [c.r.int(-6, 6), c.r.int(-6, 6), c.r.int(-6, 9), c.r.int(-6, 9)]; return x1 !== x2 && y1 !== y2 && { x1, y1, x2, y2 }; });
      const dy = y2 - y1, dx = x2 - x1, sh = (p: number, q: number) => (p * q < 0 ? '−' : '') + frac(Math.abs(p), Math.abs(q), false);
      return plain(sh(dy, dx), [sh(dx, dy), sh(-dy, dx), sh(-dx, dy), sh(dy + 1, dx), sh(dy, dx + (dx === -1 ? 2 : 1))], `What is the slope of the line through (${n(x1)}, ${n(y1)}) and (${n(x2)}, ${n(y2)})?`, `Slope = change in y ÷ change in x = (${n(dy)}) ÷ (${n(dx)}) = ${sh(dy, dx)}.`);
    },
    c => {
      const [p, q] = [c.r.int(1, 4), c.r.int(1, 4)], k = c.r.int(1, 3), x1 = c.r.int(-6, 6), y1 = c.r.int(-6, 6), dx = c.r.int(-3, 3), dy = c.r.int(-3, 3) || 1, X = x1 + p * k * dx, Y = y1 + p * k * dy, x2 = x1 + (p + q) * k * dx, y2 = y1 + (p + q) * k * dy;
      const pt = (a: number, b: number) => `(${n(a)}, ${n(b)})`;
      return plain(pt(X, Y), [pt(x1 + q * k * dx, y1 + q * k * dy), pt((x1 + x2) / 2, (y1 + y2) / 2), pt(X + 1, Y), pt(X, Y - 1), pt(Y, X)], `Which point divides the line from ${pt(x1, y1)} to ${pt(x2, y2)} in the ratio ${p} : ${q}?`, `x = (${p} × ${n(x2)} + ${q} × ${n(x1)}) ÷ ${p + q} = ${n(X)}, y = (${p} × ${n(y2)} + ${q} × ${n(y1)}) ÷ ${p + q} = ${n(Y)}.`);
    },
    c => {
      const { a, b, k } = until(() => { const a = c.r.int(2, 9), b = c.r.int(2, 9), t = c.r.int(1, 3); return gcd(a, b) === 1 && (a * b * t * t) % 2 === 0 && { a, b, k: a * b * t }; });
      const area = k / a * (k / b) / 2;
      return numeric(c, `What is the area of the triangle made by the line ${a}x + ${b}y = ${k} and the two axes?`, area, [area * 2, k, k / a + k / b, area + 2], `The line cuts the x-axis at ${k / a} and the y-axis at ${k / b}.\nArea = ½ × ${k / a} × ${k / b} = ${n(area)} square units.`, n);
    },
    c => {
      const { P, A } = until(() => { const P = Array.from({ length: 3 }, () => [c.r.int(-5, 7), c.r.int(-5, 7)]); const A = Math.abs(P[0][0] * (P[1][1] - P[2][1]) + P[1][0] * (P[2][1] - P[0][1]) + P[2][0] * (P[0][1] - P[1][1])) / 2; return A >= 3 && Number.isInteger(A) && { P, A }; });
      return numeric(c, `What is the area of the triangle with corners ${P.map(p => `(${n(p[0])}, ${n(p[1])})`).join(', ')}?`, A, [2 * A, A + 1, A - 1, A + 3], `Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)| = ½ × ${2 * A} = ${A} square units.`, n, 1);
    },
  ],

  'm-area': [
    c => {
      const l = c.r.int(20, 60), b = c.r.int(12, l - 4), w = c.r.int(2, 4), out = c.r.chance(0.6), A = out ? (l + 2 * w) * (b + 2 * w) - l * b : l * b - (l - 2 * w) * (b - 2 * w);
      return numeric(c, `A park is ${l} m by ${b} m. A path ${w} m wide runs all round it on the ${out ? 'outside' : 'inside'}. What is the area of the path?`, A, [out ? (l + w) * (b + w) - l * b : l * b - (l - w) * (b - w), 2 * w * (l + b), A + 10, 2 * (l + b)], `${out ? `Outer rectangle: ${l + 2 * w} × ${b + 2 * w} = ${n((l + 2 * w) * (b + 2 * w))}. Take away ${n(l * b)}` : `Inner rectangle: ${l - 2 * w} × ${b - 2 * w} = ${n((l - 2 * w) * (b - 2 * w))}. Take it away from ${n(l * b)}`}.\nPath = ${n(A)} m². The width counts on both sides.`, x => `${n(x)} m²`);
    },
    c => {
      const r = c.r.pick([7, 14, 21, 28, 35, 42]), k = c.r.int(5, 50) * 10, D = 2 * 22 / 7 * r * k / 100;
      return numeric(c, `A wheel has a radius of ${r} cm. How far does it go in ${k} turns? (π = 22/7)`, D, [D / 2, D * 2, r * k / 100, D + 10], `One turn = 2πr = 2 × 22/7 × ${r} = ${n(44 * r / 7)} cm.\n${k} turns = ${n(44 * r / 7 * k)} cm = ${n(D)} m.`, m);
    },
    c => {
      const T = c.r.pick([[13, 14, 15, 84], [5, 12, 13, 30], [9, 10, 17, 36], [7, 15, 20, 42], [10, 13, 13, 60], [8, 15, 17, 60], [13, 20, 21, 126], [17, 25, 28, 210], [11, 13, 20, 66], [15, 28, 41, 126], [10, 17, 21, 84]]), s = (T[0] + T[1] + T[2]) / 2;
      return numeric(c, `The sides of a triangle are ${T[0]} cm, ${T[1]} cm and ${T[2]} cm. What is its area?`, T[3], [T[0] * T[1] / 2, T[1] * T[2] / 2, T[3] + 6, T[3] - 6], `Heron: s = ${s}. Area = √(${s} × ${s - T[0]} × ${s - T[1]} × ${s - T[2]}) = √${n(T[3] ** 2)} = ${T[3]} cm².`, cm2);
    },
    c => {
      const a = c.r.step(10, 50, 10), b = c.r.pick([-30, -20, -10, 10, 20, 30, 40]), net = a + b + a * b / 100, sh = (x: number) => (x === 0 ? 'No change' : `${n(Math.abs(x))}% ${x > 0 ? 'increase' : 'decrease'}`);
      return plain(sh(net), [sh(a + b), sh(net + 2), sh(-net || 4), sh(net - 5), sh(a)], `The length of a rectangle is increased by ${a}% and its breadth is ${b > 0 ? 'increased' : 'decreased'} by ${Math.abs(b)}%. What happens to the area?`, `Net change = a + b + ab/100 = ${a} ${signed(b)} ${signed(a * b / 100)} = ${n(net)}%.`);
    },
    c => {
      const { r, t } = until(() => { const r = c.r.pick([7, 14, 21, 28, 42]), t = c.r.pick([30, 45, 60, 72, 90, 120, 180]); return Number.isInteger(22 * r * r * t / 7 / 360 * 2) && { r, t }; });
      const A = 22 / 7 * r * r * t / 360;
      return numeric(c, `A sector of a circle of radius ${r} cm has an angle of ${t}°. What is its area? (π = 22/7)`, round(A), [round(44 / 7 * r * t / 360), round(A * 2), round(22 / 7 * r * r), round(A / 2)], `Area = θ/360 × πr² = ${t}/360 × 22/7 × ${r}² = ${n(A)} cm².`, cm2);
    },
    c => {
      const s = c.r.int(8, 40), kind = c.r.chance(0.5);
      return kind ? numeric(c, `The diagonal of a square is ${s}√2 cm. What is its area?`, s * s, [2 * s * s, s * s / 2, 4 * s, s * s + s], `Side = diagonal ÷ √2 = ${s} cm. Area = ${s}² = ${s * s} cm².\nOr: half the square of the diagonal.`, cm2)
        : numeric(c, `The perimeter of a rectangle is ${2 * (s + 6 + s)} cm and it is 6 cm longer than it is wide. What is its area?`, s * (s + 6), [(s + 3) ** 2, s * s, 2 * s * (s + 6), s * (s + 6) + 12], `Length + breadth = ${2 * s + 6}, difference 6. So ${s + 6} and ${s}.\nArea = ${s + 6} × ${s} = ${n(s * (s + 6))} cm².`, cm2);
    },
  ],

  'm-volume': [
    c => {
      const [a, b, h, d] = c.r.pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15], [8, 9, 12, 17]]), k = c.r.int(1, 3), [high, wide, long] = [a, b, h].map(x => x * k);
      return numeric(c, `A hall is ${long} m long, ${wide} m wide and ${high} m high. How long is the longest rod that fits in it?`, d * k, [(a + b + h) * k, (d + 1) * k, long, (d - 1) * k], `The longest rod is the diagonal: √(l² + b² + h²) = √(${long ** 2} + ${wide ** 2} + ${high ** 2}) = ${d * k} m.`, m, 1);
    },
    c => {
      const [p, q, x, y] = until(() => { const v = [c.r.int(2, 5), c.r.int(2, 5), c.r.int(2, 7), c.r.int(2, 7)]; return v[0] !== v[1] && v[2] !== v[3] && v; }), show = (a: number, b: number) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
      return plain(show(p * p * x, q * q * y), [show(p * x, q * y), show(p * p * y, q * q * x), show(p * x * x, q * y * y), show(p * p, q * q), show(x, y)], `The radii of two cylinders are in the ratio ${p} : ${q} and their heights in the ratio ${x} : ${y}. What is the ratio of their volumes?`, `Volume goes with r²h: ${p}² × ${x} : ${q}² × ${y} = ${p * p * x} : ${q * q * y}${gcd(p * p * x, q * q * y) > 1 ? ` = ${show(p * p * x, q * q * y)}` : ''}.`);
    },
    c => {
      const r = c.r.int(1, 3), k = c.r.int(2, 6), R = r * k;
      return numeric(c, `A solid metal ball of radius ${R} cm is melted into small balls of radius ${r} cm. How many small balls are made?`, k ** 3, [k, k * k, 4 * k * k, k ** 3 / 2], `The volume stays the same, so the number is (R/r)³ = ${k}³ = ${k ** 3}.`);
    },
    c => {
      const r = c.r.pick([7, 14, 21, 3.5, 10.5]), h = c.r.int(5, 30), kind = c.r.int(0, 1), v = kind ? 22 / 7 * r * r * h : 44 / 7 * r * h;
      return numeric(c, `A cylinder has a radius of ${r} cm and a height of ${h} cm. What is its ${kind ? 'volume' : 'curved surface area'}? (π = 22/7)`, round(v), [round(kind ? 44 / 7 * r * h : 22 / 7 * r * r * h), round(v / 2), round(44 / 7 * r * (r + h)), round(v * 2)], kind ? `πr²h = 22/7 × ${r}² × ${h} = ${n(v)} cm³.` : `2πrh = 2 × 22/7 × ${r} × ${h} = ${n(v)} cm².`, kind ? cm3 : cm2);
    },
    c => {
      const [a, b, l] = c.r.pick([[7, 24, 25], [21, 28, 35], [14, 48, 50], [28, 45, 53], [35, 12, 37], [21, 20, 29]]);
      const kind = c.r.chance(0.5), v = kind ? 22 / 7 * a * l : 22 / 21 * a * a * b;
      return numeric(c, `A cone has a radius of ${a} cm and a height of ${b} cm. What is its ${kind ? 'curved surface area' : 'volume'}? (π = 22/7)`, round(v), [round(kind ? 22 / 7 * a * b : 22 / 7 * a * a * b), round(22 / 7 * a * (l + a)), round(v / 2), round(v * 2)], kind ? `Slant height = √(${a}² + ${b}²) = ${l} cm.\nπrl = 22/7 × ${a} × ${l} = ${n(v)} cm².` : `⅓πr²h = ⅓ × 22/7 × ${a}² × ${b} = ${n(v)} cm³.`, kind ? cm2 : cm3);
    },
    c => {
      const a = c.r.pick([10, 20, 50, 100]), vol = c.r.chance(0.5), v = vol ? ((1 + a / 100) ** 3 - 1) * 100 : ((1 + a / 100) ** 2 - 1) * 100;
      return numeric(c, `Each edge of a cube is increased by ${a}%. By what per cent does its ${vol ? 'volume' : 'surface area'} increase?`, round(v, 1), [a, (vol ? 3 : 2) * a, round(vol ? ((1 + a / 100) ** 2 - 1) * 100 : ((1 + a / 100) ** 3 - 1) * 100, 1), v + 10], `${vol ? 'Volume goes with the cube' : 'Area goes with the square'} of the edge: ${1 + a / 100}${vol ? '³' : '²'} = ${round((1 + a / 100) ** (vol ? 3 : 2), 3)}.\nIncrease = ${n(round(v, 1))}%.`, x => `${n(x)}%`);
    },
    c => {
      const s = c.r.int(2, 6), k = c.r.int(2, 4), L = s * k * c.r.int(1, 3), B = s * k, H = s * c.r.int(1, 4), N = L * B * H / s ** 3;
      return numeric(c, `How many cubes of edge ${s} cm can be cut from a block ${L} cm × ${B} cm × ${H} cm?`, N, [L * B * H / (s * s), N * 2, N + s, L * B / (s * s)], `${L}/${s} × ${B}/${s} × ${H}/${s} = ${L / s} × ${B / s} × ${H / s} = ${N}.`);
    },
  ],

  'm-trig': [
    c => {
      const x = c.r.pick([
        ['sin²30° + cos²60° + tan²45°', '3/2', ['1', '5/4', '2', '7/4'], '¼ + ¼ + 1 = 3/2.'],
        ['4 sin²30° + 3 tan²30°', '2', ['1', '5/2', '3', '4'], '4 × ¼ + 3 × ⅓ = 1 + 1 = 2.'],
        ['2 tan²45° + cos²30° − sin²60°', '2', ['1', '5/2', '0', '3/2'], 'cos 30° = sin 60°, so they cancel. 2 × 1 = 2.'],
        ['tan 60° × tan 30° + sin²45°', '3/2', ['1', '2', '1/2', '5/2'], '√3 × 1/√3 = 1, and sin²45° = ½.'],
        ['cosec²30° − 3 tan²30°', '3', ['1', '2', '4', '7/2'], '4 − 3 × ⅓ = 3.'],
        ['sec²45° + cot²60° × 3', '3', ['2', '4', '5/2', '7/3'], '2 + ⅓ × 3 = 3.'],
        ['sin 60° cos 30° + cos 60° sin 30°', '1', ['1/2', '3/4', '√3/2', '0'], 'This is sin(60° + 30°) = sin 90° = 1. By values: ¾ + ¼ = 1.'],
        ['(sin 30° + cos 60°) ÷ tan 45°', '1', ['1/2', '2', '√3', '0'], '½ + ½ = 1, and tan 45° = 1.'],
        ['cot²30° − 2 cos²60° − 4 sin²30°', '3/2', ['5/2', '1', '1/2', '2'], '3 − 2 × ¼ − 4 × ¼ = 3 − ½ − 1 = 3/2.'],
        ['tan²60° + 4 cos²45° + 3 sec²30°', '9', ['7', '8', '10', '11'], '3 + 4 × ½ + 3 × 4/3 = 3 + 2 + 4 = 9.'],
      ] as [string, string, string[], string][]);
      return plain(x[1], x[2], `What is the value of ${x[0]}?`, x[3]);
    },
    c => {
      const p = c.r.int(5, 30), q = c.r.pick(['sin', 'cos']), r2 = q === 'sin' ? 'cosec' : 'sec';
      return numeric(c, `If ${q} θ + ${r2} θ = 2, what is the value of ${q}${sup(p)} θ + ${r2}${sup(p)} θ?`, 2, [1, 2 ** p > 9999 ? 4 : 2 ** p, p, 0], `x + 1/x = 2 only when x = 1. So ${q} θ = ${r2} θ = 1, and any power stays 1.\n1 + 1 = 2.`, n, 1);
    },
    c => {
      const [a, b, p, q, r, s] = until(() => { const v = [c.r.int(1, 9), c.r.int(2, 9), c.r.int(1, 5), c.r.int(1, 5), c.r.int(1, 5), c.r.int(1, 5)]; return gcd(v[0], v[1]) === 1 && v[0] !== v[1] && v[4] * v[0] - v[5] * v[1] > 0 && v; });
      const N = p * a + q * b, D = r * a - s * b, t = (k: number, f: string) => `${k === 1 ? '' : k + ' '}${f} θ`;
      return { text: `If tan θ = ${a}/${b}, what is the value of (${t(p, 'sin')} + ${t(q, 'cos')}) ÷ (${t(r, 'sin')} − ${t(s, 'cos')})?`, right: frac(N, D), wrong: fracWrong(c, N, D, [[p * a - q * b, r * a + s * b], [p * b + q * a, D], [N, r * a + s * b]]), why: `Divide top and bottom by cos θ: (${p} tan θ + ${q}) ÷ (${r} tan θ − ${s}).\nPut tan θ = ${a}/${b}: ${N}/${D}${gcd(N, D) > 1 || N > D ? ` = ${frac(N, D)}` : ''}.` };
    },
    c => {
      const k = c.r.int(0, 3), x = c.r.int(11, 44);
      if (k === 0) return numeric(c, 'What is the value of tan 1° × tan 2° × tan 3° × … × tan 89°?', 1, [0, 45, 89, 90], 'Pair the ends: tan 1° × tan 89° = 1, tan 2° × tan 88° = 1, and so on. The middle one, tan 45°, is 1.', n, 1);
      if (k === 1) return numeric(c, `What is the value of sin²${x}° + sin²${90 - x}°?`, 1, [0, 2, 0.5], `sin ${90 - x}° = cos ${x}°. And sin²${x}° + cos²${x}° = 1.`, n, 0.5);
      if (k === 2) return plain('1', ['0', '2', '1/2', '√3'], `What is the value of sin ${x}° ÷ cos ${90 - x}°?`, `cos ${90 - x}° = sin ${x}°, so the ratio is 1.`);
      const A = c.r.int(2, 5), B = c.r.int(1, 4), v = (90 + 0) / (A + B);
      return Number.isInteger(v) ? numeric(c, `If tan ${A}θ = cot ${B === 1 ? '' : B}θ and both angles are acute, what is θ?`, v, [90 / A, 45, v + 5, v - 3], `tan and cot are equal when the angles add to 90°.\n${A}θ + ${B}θ = 90°, so θ = ${v}°.`, deg) : numeric(c, 'If tan 2θ = cot θ and both angles are acute, what is θ?', 30, [45, 60, 15], '2θ + θ = 90°, so θ = 30°.', deg);
    },
    c => {
      const [a, b, h] = c.r.pick(TRIPLES), max = c.r.chance(0.5);
      if (max) return numeric(c, `What is the greatest value of ${a} sin θ + ${b} cos θ?`, h, [a + b, b, h + 1, a * b], `Greatest value of a sin θ + b cos θ = √(a² + b²) = √(${a * a} + ${b * b}) = ${h}.`, n, 1);
      const [p, q] = [c.r.int(2, 9), c.r.int(2, 9)];
      return numeric(c, `What is the least value of ${p * p} tan² θ + ${q * q} cot² θ?`, 2 * p * q, [p * q, p * p + q * q, 2 * p * q + 2, (p + q) ** 2], `For a tan² θ + b cot² θ the least value is 2√(ab) = 2√(${p * p} × ${q * q}) = ${2 * p * q}.`);
    },
    c => {
      const k = c.r.int(2, 7), kind = c.r.chance(0.5), N = kind ? k * k + 1 : k * k - 1, D = kind ? 2 * k : k * k + 1;
      return { text: `If sec θ + tan θ = ${k}, what is the value of ${kind ? 'sec θ' : 'sin θ'}?`, right: frac(N, D), wrong: fracWrong(c, N, D, [[k * k - 1, 2 * k], [2 * k, k * k + 1], [k, 2], [1, k]]), why: `sec² θ − tan² θ = 1, so sec θ − tan θ = 1/${k}.\nAdd: 2 sec θ = ${frac(k * k + 1, k)}, so sec θ = ${frac(k * k + 1, 2 * k)}${kind ? '' : `; tan θ = ${frac(k * k - 1, 2 * k)}.\nsin θ = tan θ ÷ sec θ = ${frac(N, D)}`}.` };
    },
    c => {
      const x = c.r.pick([[30, 'π/6'], [45, 'π/4'], [60, 'π/3'], [90, 'π/2'], [120, '2π/3'], [135, '3π/4'], [150, '5π/6'], [270, '3π/2'], [75, '5π/12'], [15, 'π/12'], [36, 'π/5'], [72, '2π/5']] as [number, string][]);
      const others = ['π/6', 'π/4', 'π/3', 'π/2', '2π/3', '3π/4', '5π/6', '3π/2', '5π/12', 'π/12', 'π/5', '2π/5'].filter(v => v !== x[1]);
      return plain(x[1], c.r.sample(others, 4), `${x[0]}° in radians is:`, `Multiply by π/180: ${x[0]}/180 × π = ${x[1]}.`);
    },
  ],

  'm-heights': [
    c => {
      const k = c.r.int(5, 40), a = c.r.pick([30, 45, 60]);
      if (a === 45) return numeric(c, `From a point ${k} m from the foot of a tower, the angle of elevation of the top is 45°. How tall is the tower?`, k, [2 * k, k / 2, k + 5], 'tan 45° = 1, so the height equals the distance.', m);
      const right = a === 60 ? surd(k) : surd(k);
      return a === 60 ? plain(`${right} m`, [`${k} m`, `${surd(2 * k)} m`, `${2 * k} m`, `${3 * k} m`], `From a point ${k} m from the foot of a tower, the angle of elevation of the top is 60°. How tall is the tower?`, `Height = distance × tan 60° = ${k} × √3 = ${right} m.`)
        : plain(`${right} m`, [`${k} m`, `${surd(2 * k)} m`, `${3 * k} m`, `${2 * k} m`], `From a point ${3 * k} m from the foot of a tower, the angle of elevation of the top is 30°. How tall is the tower?`, `Height = distance × tan 30° = ${3 * k} ÷ √3 = ${right} m.`);
    },
    c => {
      const { a, b, h } = until(() => { const h = c.r.int(4, 24), a = c.r.int(2, h - 1); return h * h % a === 0 && h * h / a < 90 && { a, b: h * h / a, h }; });
      return numeric(c, `From two points ${a} m and ${b} m from the foot of a tower, in the same line, the angles of elevation of the top add up to 90°. How tall is the tower?`, h, [(a + b) / 2, a * b, h + 2, b - a], `When the two angles add to 90°, height = √(product of the distances) = √(${a} × ${b}) = ${h} m.`, m);
    },
    c => {
      const k = c.r.int(5, 30);
      return plain(`${surd(k)} m`, [`${k} m`, `${2 * k} m`, `${surd(2 * k)} m`, `${3 * k} m`], `The angle of elevation of the top of a tower is 30°. On walking ${2 * k} m towards it, the angle becomes 60°. How tall is the tower?`, `With 30° and then 60°, the slant side from the nearer point equals the distance walked, ${2 * k} m.\nHeight = ${2 * k} × sin 60° = ${surd(k)} m.`);
    },
    c => {
      const k = c.r.pick([1.5, 1.6, 1.8, 1.2]), s = c.r.pick([2, 3, 1.5, 2.4]), S = c.r.int(8, 40) * s, H = round(k / s * S);
      return numeric(c, `A pole ${k} m tall throws a shadow ${s} m long. At the same time a tree throws a shadow ${n(S)} m long. How tall is the tree?`, H, [round(s / k * S), H + 2, H - 1.5, round(S - s + k)], `At the same time, height ÷ shadow is the same: ${k}/${s} = H/${n(S)}.\nH = ${n(H)} m.`, m);
    },
    c => {
      const a = c.r.pick([30, 45, 60]), L = 2 * c.r.int(5, 25);
      const h = a === 30 ? `${n(L / 2)} m` : a === 45 ? `${surd(L / 2, 2)} m` : `${surd(L / 2)} m`;
      return plain(h, [`${n(L / 2)} m`, `${surd(L / 2, 2)} m`, `${surd(L / 2)} m`, `${surd(L)} m`, `${n(L)} m`].filter(x => x !== h), `A kite is flying with ${L} m of straight string, which makes an angle of ${a}° with the ground. How high is the kite?`, `Height = string × sin ${a}° = ${h}.`);
    },
  ],

  'm-statistics': [
    c => {
      const k = c.r.pick([7, 8, 9]), xs = Array.from({ length: k }, () => c.r.int(3, 40)), s = [...xs].sort((a, b) => a - b), med = k % 2 ? s[(k - 1) / 2] : (s[k / 2 - 1] + s[k / 2]) / 2;
      return numeric(c, `What is the median of ${xs.join(', ')}?`, med, [xs[(k - 1) >> 1], round(s.reduce((a, b) => a + b) / k), s[k >> 1] + 1, s[(k >> 1) - 1]], `In order: ${s.join(', ')}.\n${k % 2 ? 'The middle one' : 'The average of the two in the middle'} is ${n(med)}.`, n, 1);
    },
    c => {
      const med = c.r.int(12, 40), mean = med + c.r.int(-4, 5), mode = 3 * med - 2 * mean, kind = c.r.chance(0.5);
      return kind ? numeric(c, `The mean of some data is ${mean} and the median is ${med}. What is the mode, by the usual relation?`, mode, [2 * med - mean, 3 * mean - 2 * med, mode + 2, med], `Mode = 3 × median − 2 × mean = ${3 * med} − ${2 * mean} = ${mode}.`, n, 1) : numeric(c, `The mode of some data is ${mode} and the mean is ${mean}. What is the median, by the usual relation?`, med, [(mode + mean) / 2, med + 2, 3 * mode - 2 * mean, med - 1], `3 × median = mode + 2 × mean = ${mode} + ${2 * mean} = ${3 * med}. Median = ${med}.`, n, 1);
    },
    c => {
      const { xs, v, mean } = until(() => { const xs = Array.from({ length: 5 }, () => c.r.int(2, 20)).sort((a, b) => a - b), mean = xs.reduce((a, b) => a + b) / 5, v = xs.reduce((a, x) => a + (x - mean) ** 2, 0) / 5; return Number.isInteger(mean) && Number.isInteger(Math.sqrt(v)) && v > 0 && new Set(xs).size > 3 && { xs, v, mean }; });
      return numeric(c, `What is the standard deviation of ${xs.join(', ')}?`, Math.sqrt(v), [v, mean, Math.sqrt(v) + 1, xs[4] - xs[0]], `Mean = ${mean}. Squares of the gaps: ${xs.map(x => (x - mean) ** 2).join(' + ')} = ${v * 5}.\nVariance = ${v * 5} ÷ 5 = ${v}. SD = √${v} = ${Math.sqrt(v)}.`, n, 1);
    },
    c => {
      const s = c.r.int(2, 9), k = c.r.int(2, 5), add = c.r.chance(0.5);
      return numeric(c, add ? `The standard deviation of some numbers is ${s}. If ${k} is added to every number, what is the new standard deviation?` : `The standard deviation of some numbers is ${s}. If every number is multiplied by ${k}, what is the new standard deviation?`, add ? s : s * k, [add ? s + k : s, s * k * k, s * k, s + k].filter(x => x !== (add ? s : s * k)), add ? 'Adding the same number moves everything together. The spread does not change.' : `Multiplying stretches the spread by the same factor: ${s} × ${k} = ${s * k}.`, n, 1);
    },
    c => {
      const w = [c.r.int(2, 9), c.r.int(2, 9), c.r.int(2, 9)], { x, mean } = until(() => { const x = [c.r.int(10, 60), c.r.int(10, 60), c.r.int(10, 60)], mean = x.reduce((a, v, i) => a + v * w[i], 0) / (w[0] + w[1] + w[2]); return Number.isInteger(mean) && new Set(x).size === 3 && { x, mean }; }, 20000);
      return { ...numeric(c, 'What is the mean of this data?', mean, [round((x[0] + x[1] + x[2]) / 3), mean + 1, mean - 2, mean + 3], `Total = ${x.map((v, i) => `${v} × ${w[i]}`).join(' + ')} = ${n(mean * (w[0] + w[1] + w[2]))}, for ${w[0] + w[1] + w[2]} values.\nMean = ${mean}.`, n, 1), table: [['Value', ...x.map(String)], ['How many times', ...w.map(String)]] };
    },
  ],

  'm-sufficiency': [
    c => {
      // Quantity comparison with a clean answer on both sides
      const make = (): { t: string; v: number; w: string } => c.r.pick([
        () => { const a = c.r.int(6, 20), b = c.r.pick([12, 15, 20, 24, 30]), L = a * b / gcd(a, b), v = L / (L / a + L / b); return { t: `Days A and B take together, if A alone takes ${a} days and B alone ${b} days`, v: round(v), w: `${n(round(v))} days` }; },
        () => { const p = c.r.step(10, 40, 5), q = 20 * c.r.int(2, 12); return { t: `${p}% of ${q}`, v: p * q / 100, w: n(p * q / 100) }; },
        () => { const k = c.r.int(3, 20), xs = Array.from({ length: 5 }, (_, i) => k + 2 * i); return { t: `The average of ${xs.join(', ')}`, v: k + 4, w: n(k + 4) }; },
        () => { const r = c.r.int(4, 12), t = c.r.int(2, 5), P = 100 * c.r.int(1, 4); return { t: `Simple interest on ${rs(P)} at ${r}% for ${t} years, in rupees`, v: P * r * t / 100, w: n(P * r * t / 100) }; },
        () => { const a = c.r.int(3, 9), b = c.r.int(3, 9); return { t: `The area of a rectangle ${a} cm by ${b} cm, in cm²`, v: a * b, w: n(a * b) }; },
        () => { const v = 18 * c.r.int(1, 5); return { t: `${v} km/h in metres per second`, v: v * 5 / 18, w: n(v * 5 / 18) }; },
      ])();
      const p = make(), q = c.r.chance(0.15) ? { ...p, t: `The number ${n(p.v)}` } : until(() => { const x = make(); return x.t !== p.t && x; });
      const all = ['Quantity I > Quantity II', 'Quantity I < Quantity II', 'Quantity I ≥ Quantity II', 'Quantity I ≤ Quantity II', 'Quantity I = Quantity II, or no relation'];
      const right = p.v > q.v ? all[0] : p.v < q.v ? all[1] : all[4];
      return { text: 'Compare the two quantities.', lines: [`Quantity I: ${p.t}`, `Quantity II: ${q.t}`], right, wrong: [], fixed: c.options === 5 ? all : [all[0], all[1], all[4], 'Cannot be found'], why: `Quantity I = ${p.w}. Quantity II = ${q.w}.\nSo ${right}.` };
    },
    c => sufficiency(c),
    c => sufficiency(c),
  ],
};

export const SUFFICIENT_5 = [
  'Statement I alone is enough, but II alone is not',
  'Statement II alone is enough, but I alone is not',
  'Either statement alone is enough',
  'Both together are not enough',
  'Both together are needed',
];
export const SUFFICIENT_4 = ['Statement I alone is enough, but II alone is not', 'Statement II alone is enough, but I alone is not', 'Both together are needed, neither alone is enough', 'Either statement alone is enough'];

/** `k`: 0 only I, 1 only II, 2 either, 3 not even both, 4 both needed */
export function sufficient(c: Ctx, q: string, one: string, two: string, k: 0 | 1 | 2 | 3 | 4, why: string): Draft {
  if (c.options === 5) return { text: `${q}\nWhich statements are enough to answer?`, lines: [`I. ${one}`, `II. ${two}`], right: SUFFICIENT_5[k], wrong: [], fixed: SUFFICIENT_5, why };
  const four = k === 3 ? [...SUFFICIENT_4.slice(0, 3), SUFFICIENT_5[3]] : SUFFICIENT_4;
  const right = k === 3 ? SUFFICIENT_5[3] : four[[0, 1, 3, 3, 2][k]];
  return { text: `${q}\nWhich statements are enough to answer?`, lines: [`I. ${one}`, `II. ${two}`], right, wrong: [], fixed: four, why };
}

function sufficiency(c: Ctx): Draft {
  const { r } = c;
  return r.pick<() => Draft>([
    () => { const L = r.int(120, 300), v = 18 * r.int(2, 5); return sufficient(c, 'What is the speed of the train?', `The train crosses a pole in ${L / (v * 5 / 18) % 1 === 0 ? L / (v * 5 / 18) : 12} seconds.`, `The train is ${L} m long.`, 4, 'Speed = length ÷ time to cross a pole. I gives the time, II gives the length, so both are needed.'); },
    () => { const a = r.int(20, 40), b = r.int(5, 15); return sufficient(c, 'How old is Meena?', `The ages of Meena and her brother add up to ${a}.`, `Meena is ${b} years older than her brother.`, 4, 'Two unknown ages need two equations. Each statement gives one.'); },
    () => { const p = r.step(10, 30, 5); return sufficient(c, 'What is the profit per cent on the article?', `The profit is ₹${r.int(4, 20) * 10}.`, `The selling price is ${n(1 + p / 100)} times the cost price.`, 1, `II says SP = ${n(1 + p / 100)} × CP, so the profit is ${p}%. I gives only rupees, without the cost price.`); },
    () => { const s = r.int(5, 20); return sufficient(c, 'What is the area of the square?', `Its perimeter is ${4 * s} cm.`, `Its diagonal is ${s}√2 cm.`, 2, `Each one gives the side, ${s} cm. So either is enough.`); },
    () => sufficient(c, 'Is the whole number x even?', '3x is even.', 'x + 4 is more than 10.', 0, 'If 3x is even then x is even, because 3 is odd. II only gives x > 6.'),
    () => { const t = r.int(3, 9); return sufficient(c, 'In how many days can A alone finish the work?', `A and B together finish it in ${t} days.`, 'B works faster than A.', 3, 'I gives the sum of the two speeds. II does not say how much faster B is. A’s own speed is still unknown.'); },
    () => { const x = r.int(4, 15); return sufficient(c, 'What is the value of x?', `x² = ${x * x}`, 'x is a positive number.', 4, `I gives x = ${x} or −${x}. II alone gives nothing. Together x = ${x}.`); },
    () => { const a = r.int(2, 6), b = r.int(7, 11); return sufficient(c, 'What is the ratio of boys to girls in the class?', `Boys are ${frac(a, a + b, false)} of the class.`, `There are ${(b - a) * 4} more girls than boys.`, 0, `I gives boys : girls = ${a} : ${b}. II gives only a difference.`); },
    () => { const R = r.int(5, 12); return sufficient(c, 'What is the sum lent out at simple interest?', `The interest for 2 years is ₹${R * 2 * 40}.`, `The rate is ${R}% a year.`, 4, 'P = 100 × SI ÷ (R × T). I gives SI and T, II gives R. Both are needed.'); },
    () => { const s = r.int(3, 9); return sufficient(c, 'What is the average of the five numbers a, b, c, d and e?', `a + b + c + d + e = ${s * 5}`, `a, b, c, d and e are consecutive, and c = ${s}.`, 2, `I: ${s * 5} ÷ 5 = ${s}. II: the average of consecutive numbers is the middle one, ${s}. Either is enough.`); },
    () => sufficient(c, 'Which is greater, p or q? (Both are positive.)', 'p is 20% more than r.', 'q is 20% less than r.', 4, 'I compares p with r, II compares q with r. Together: p = 1.2r and q = 0.8r, so p is greater.'),
    () => { const d = r.int(3, 8) * 30; return sufficient(c, 'How long does the car take to go from A to B?', `The distance is ${d} km.`, `Half of the way takes it ${r.int(1, 3)} hours, and it keeps the same speed.`, 1, 'II gives the whole time: twice the time of the first half. I gives only the distance.'); },
    () => sufficient(c, 'Is the triangle right-angled?', 'Two of its angles are 35° and 55°.', 'Its sides are in the ratio 3 : 4 : 5.', 2, 'I: the third angle is 90°. II: 3² + 4² = 5². Either is enough.'),
    () => { const k = r.int(20, 60); return sufficient(c, 'How many marks did Ravi get in maths?', `His total in maths and science is ${2 * k + 20}.`, `His total in science and English is ${2 * k + 5}.`, 3, 'Three unknown marks and only two equations. Even both together are not enough.'); },
  ])();
}
