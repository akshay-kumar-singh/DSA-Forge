// The English questions, built from the banks in this folder.

import type { Ctx, Dice, Draft, Gen, SetDraft, SetGen } from '../draft';
import { NARRATION, SENTENCES, VERBS, VOICE } from './grammar-bank';
import { BLANKS, CLOZE, DOUBLE_BLANKS, JUMBLES, ODD_ONE, PARTS, PASSAGES, SAME_WORD } from './text-bank';
import { CLOSE, FAMILIES, IDIOMS, ONE_WORD, PAIRS, SPELLINGS } from './word-bank';

const rows = (s: string) => s.trim().split('\n').map(l => l.trim()).filter(Boolean);
const cut = (s: string, by: string) => s.split(by).map(x => x.trim());
const upper = (s: string) => s[0].toUpperCase() + s.slice(1);
const GAP = '_____';
const NO_ERROR = 'No error', NO_CHANGE = 'No change';

// ── Sentences with one mistake ──
interface Sentence { topic: string; parts: string[]; at: number; before: string; after: string; wrong: string; right: string; bad: string[]; rule: string }

function readSentence(topic: string, row: string): Sentence {
  const [body, rule] = cut(row, ' | ');
  const parts = body.split(' / '), at = parts.findIndex(p => p.includes('<'));
  const [, before, inner, after] = parts[at].match(/^(.*?)<(.*)>(.*)$/)!;
  const [wrong, rest] = inner.split('='), [right, ...bad] = rest.split(';');
  return { topic, parts, at, before, after, wrong, right, bad, rule };
}
/** The whole sentence with `x` in the tested place */
const whole = (s: Sentence, x: string) => s.parts.map((p, i) => (i === s.at ? s.before + x + s.after : p)).join(' ');

/** Cuts the sentence in four. The tested words fall into any part, so no letter is the usual answer. */
function quarter(s: Sentence, shown: string, r: Dice): { text: string; tested: boolean }[] {
  const words = whole(s, '\u0001').split(' '), at = words.findIndex(w => w.includes('\u0001')), left = at, right = words.length - at - 1;
  const roomy = [0, 1, 2, 3].filter(k => left >= 2 * k && right >= 2 * (3 - k));
  const k = r.pick(roomy.length ? roomy : [0, 1, 2, 3].filter(x => left >= x && right >= 3 - x));
  const least = (room: number, pieces: number) => (pieces ? Math.min(2, Math.floor(room / pieces)) : 0);
  // How many words beside the tested ones stay with them; everything, when no part lies on that side
  const keep = (room: number, pieces: number) => (pieces ? r.int(0, Math.min(2, room - pieces * least(room, pieces))) : room);
  const from = at - keep(left, k), kept = keep(right, 3 - k), lone = from === at && !kept && !shown.includes(' ') && right > 3 - k, to = at + 1 + (lone ? 1 : kept);
  const even = (xs: string[], pieces: number) => Array.from({ length: pieces }, (_, i) => xs.slice(Math.round(i * xs.length / pieces), Math.round((i + 1) * xs.length / pieces)));
  return [...even(words.slice(0, from), k), words.slice(from, to), ...even(words.slice(to), 3 - k)]
    .map((p, i) => ({ text: p.join(' ').replace('\u0001', shown).replace(/[,.?]$/, ''), tested: i === k }));
}

const spot = (s: Sentence): Gen => c => {
  const fine = c.options === 5 && c.r.chance(0.2);
  const parts = quarter(s, fine ? s.right : s.wrong, c.r);
  const right = fine ? NO_ERROR : parts.find(p => p.tested)!.text;
  return {
    text: fine || c.options === 5 ? 'Which part of the sentence has a mistake? If there is none, choose “No error”.' : 'Which part of the sentence has a mistake?',
    lines: [whole(s, fine ? s.right : s.wrong)], topic: s.topic,
    fixed: [...parts.map(p => p.text), ...(c.options === 5 ? [NO_ERROR] : [])], right, wrong: [],
    why: fine ? `The sentence is correct. ${s.rule}` : `It should be “${s.right}”, not “${s.wrong}”. ${s.rule}`,
  };
};
const improve = (s: Sentence): Gen => c => {
  const fine = c.r.chance(0.2), shown = fine ? s.right : s.wrong;
  const others = fine ? [s.wrong, ...s.bad] : s.bad;
  const pool = c.r.sample(others, c.options - 2), right = fine ? NO_CHANGE : s.right;
  const list = c.r.shuffle(fine ? pool : [s.right, ...pool]);
  if (fine) while (list.length < c.options - 1) list.push(others.find(o => !list.includes(o))!);
  return {
    text: 'Which choice should replace the words in bold? If the sentence is correct, choose “No change”.',
    lines: [whole(s, `**${shown}**`)], topic: s.topic, fixed: [...list, NO_CHANGE], right, wrong: [],
    why: fine ? `“${s.right}” is already correct. ${s.rule}` : `“${s.right}” is correct. ${s.rule}`,
  };
};
const fillIn = (s: Sentence): Gen => c => ({
  text: 'Choose the words that fit the blank.', lines: [whole(s, GAP)], topic: s.topic,
  right: s.right, wrong: [s.wrong, ...c.r.shuffle(s.bad)], why: `“${s.right}” is correct. ${s.rule}`,
});
const ALL = Object.fromEntries(Object.entries(SENTENCES).map(([topic, text]) => [topic, rows(text).map(r => readSentence(topic, r))]));
const GRAMMAR = Object.fromEntries(Object.entries(ALL).map(([topic, list]) => [topic, list.map((s): Gen => c => c.r.pick([spot, improve, fillIn])(s)(c))]));
const ERRORS: Gen[] = Object.values(ALL).flat().map(s => c => c.r.pick([spot, spot, improve])(s)({ ...c }));

// ── Voice ──
interface Tense { name: string; active: (v: string[], many: boolean) => string; passive: (v3: string, many: boolean) => string }
const TENSES: Tense[] = [
  { name: 'Present simple', active: (v, m) => (m ? v[0] : v[1]), passive: (p, m) => `${m ? 'are' : 'is'} ${p}` },
  { name: 'Present continuous', active: (v, m) => `${m ? 'are' : 'is'} ${v[4]}`, passive: (p, m) => `${m ? 'are' : 'is'} being ${p}` },
  { name: 'Present perfect', active: (v, m) => `${m ? 'have' : 'has'} ${v[3]}`, passive: (p, m) => `${m ? 'have' : 'has'} been ${p}` },
  { name: 'Past simple', active: v => v[2], passive: (p, m) => `${m ? 'were' : 'was'} ${p}` },
  { name: 'Past continuous', active: (v, m) => `${m ? 'were' : 'was'} ${v[4]}`, passive: (p, m) => `${m ? 'were' : 'was'} being ${p}` },
  { name: 'Past perfect', active: v => `had ${v[3]}`, passive: p => `had been ${p}` },
  { name: 'Future simple', active: v => `will ${v[0]}`, passive: p => `will be ${p}` },
  { name: '“Can”', active: v => `can ${v[0]}`, passive: p => `can be ${p}` },
  { name: '“Should”', active: v => `should ${v[0]}`, passive: p => `should be ${p}` },
];
const ACTORS = rows(VERBS).map(r => {
  const [doer, many, verb, object, objectMany] = r.split('|').map(x => x.trim());
  return { doer, many: many === '+', v: cut(verb, ','), object, objectMany: objectMany === '+' };
});
const inner = (s: string) => (s.startsWith('My ') ? `my ${s.slice(3)}` : s.replace(/^The /, 'the '));
const voiceByTense = (a: (typeof ACTORS)[number]): Gen => ({ r }) => {
  const t = r.pick(TENSES), others = r.shuffle(TENSES.filter(x => x !== t));
  const active = (x: Tense) => `${a.doer} ${x.active(a.v, a.many)} ${a.object}.`;
  const passive = (x: Tense) => `${upper(a.object)} ${x.passive(a.v[3], a.objectMany)} by ${inner(a.doer)}.`;
  const toPassive = r.chance(0.7), show = toPassive ? passive : active;
  return {
    text: `Change the sentence into the ${toPassive ? 'passive' : 'active'} voice.`, lines: [toPassive ? active(t) : passive(t)],
    right: show(t), wrong: others.map(show),
    why: `${t.name}: “${t.active(a.v, a.many)}” in the active is “${t.passive(a.v[3], a.objectMany)}” in the passive. The tense never changes.`,
  };
};
/** given | right | wrong ~ wrong … | rule */
const change = (text: string) => (row: string): Gen => {
  const [given, right, wrong, rule] = cut(row, ' | ');
  return ({ r }) => ({ text, lines: [given], right, wrong: r.shuffle(cut(wrong, ' ~ ')), why: rule });
};

// ── Words ──
const CLOSE_TO = new Map<string, Set<string>>();
for (const row of rows(CLOSE)) {
  const group = row.includes(',') ? cut(row, ',') : row.split(' ');
  for (const a of group) CLOSE_TO.set(a, new Set([...(CLOSE_TO.get(a) ?? []), ...group]));
}
const near = (a: string, b: string) => a === b || !!CLOSE_TO.get(a)?.has(b);

const vocab: Gen[] = Object.values(FAMILIES).flatMap(text => {
  const all = rows(text).map(r => { const [same, opposite] = cut(r, '|'); return { same: cut(same, ','), opposite: cut(opposite, ',') }; });
  return all.map((f): Gen => c => {
    const { r } = c, anti = r.chance(0.45);
    const word = c.level === 1 ? f.same[0] : r.pick(f.same.filter(w => !w.includes(' ')));
    const right = r.pick(anti ? f.opposite : f.same.filter(w => w !== word));
    const trap = r.pick(anti ? f.same.filter(w => w !== word) : f.opposite);
    const rest = r.sample(all.filter(o => !near(o.same[0], f.same[0])), 4).map(o => r.pick([...o.same, ...o.opposite]));
    return {
      text: `Choose the word that is ${anti ? 'opposite' : 'closest'} in meaning to “${upper(word)}”.`, right: upper(right), wrong: [trap, ...rest].map(upper),
      why: `Same meaning: ${f.same.join(', ')}. Opposite: ${f.opposite.join(', ')}.`,
    };
  });
});
const oneWord: Gen[] = Object.values(ONE_WORD).flatMap(text => {
  const all = rows(text).map(r => { const [word, means] = cut(r, ' = '); return { word: upper(word), means }; });
  return all.map((w): Gen => ({ r }) => {
    const rest = r.sample(all.filter(o => o !== w), 4), back = r.chance(0.25);
    return back
      ? { text: `What does “${w.word}” mean?`, right: w.means, wrong: rest.map(o => o.means), why: `${w.word}: ${w.means}.` }
      : { text: `Choose one word for this: ${w.means}.`, right: w.word, wrong: rest.map(o => o.word), why: `${w.word}: ${w.means}.` };
  });
});
const IDIOM = rows(IDIOMS).map(r => { const [phrase, means] = cut(r, ' = '); return { phrase, means }; });
const idioms: Gen[] = IDIOM.map(w => ({ r }) => ({
  text: `What does the idiom “${upper(w.phrase)}” mean?`, right: upper(w.means), why: `“${upper(w.phrase)}” means ${w.means}.`,
  wrong: r.sample(IDIOM.filter(o => !near(o.phrase, w.phrase) && o.phrase.startsWith('to ') === w.phrase.startsWith('to ')), 4).map(o => upper(o.means)),
}));
const SPELL = rows(SPELLINGS).map(r => { const [right, wrong] = cut(r, ' | '); return { right, wrong: cut(wrong, ',') }; });
const spelling: Gen[] = [
  ...SPELL.map((w): Gen => ({ r }) => (r.chance(0.6)
    ? { text: 'Which word is spelt correctly?', right: upper(w.right), wrong: r.shuffle(w.wrong).map(upper), why: `The correct spelling is ${w.right}.` }
    : { text: 'Which word is spelt wrongly?', right: upper(r.pick(w.wrong)), wrong: r.sample(SPELL.filter(o => o !== w), 4).map(o => upper(o.right)), why: `It should be ${w.right}.` })),
  ...rows(PAIRS).map((row): Gen => c => {
    const [line, words, rule] = cut(row, ' | '), [a, b] = cut(words, ',');
    const show = (x: string, y: string) => `${x} … ${y}`;
    return { text: 'Choose the right words for the two blanks, in order.', lines: [line.replaceAll('___', GAP)], right: show(a, b), wrong: [show(b, a), show(a, a), show(b, b)], why: rule };
  }),
];

// ── Blanks ──
const blanks: Gen[] = [
  ...rows(BLANKS).map((row): Gen => {
    const [line, right, wrong, clue] = cut(row, ' | ');
    return ({ r }) => ({ text: 'Choose the word that fits the blank best.', lines: [line.replace('___', GAP)], right, wrong: r.shuffle(cut(wrong, ' ~ ')), why: clue });
  }),
  ...rows(DOUBLE_BLANKS).map((row): Gen => {
    const [line, right, wrong, clue] = cut(row, ' | '), pair = (x: string) => cut(x, ',').join(' … ');
    return ({ r }) => ({ text: 'Choose the pair of words that fits the two blanks, in order.', lines: [line.replaceAll('___', GAP)], right: pair(right), wrong: r.shuffle(cut(wrong, ' ~ ')).map(pair), why: clue });
  }),
  ...rows(SAME_WORD).map((row): Gen => {
    const [lines, right, wrong] = cut(row, ' | '), both = cut(lines, ' // ').map(l => l.replace('___', GAP));
    return ({ r }) => ({ text: 'Which one word fits both sentences?', lines: both, right, wrong: r.shuffle(cut(wrong, ' ~ ')), why: both.map(l => l.replace(GAP, `**${right}**`)).join('\n') });
  }),
];

// ── Order ──
const LETTER = ['P', 'Q', 'R', 'S'];
const inOrder = (row: string, what: 'sentences' | 'parts'): Gen => ({ r }) => {
  const [body, clue] = cut(row, ' | '), parts = cut(body, ' // ');
  const deal = r.shuffle([0, 1, 2, 3]); // deal[k] = which part carries letter k
  const code = (order: number[]) => order.map(i => LETTER[deal.indexOf(i)]).join('');
  const wrong = r.shuffle([[1, 0, 2, 3], [0, 2, 1, 3], [0, 1, 3, 2], [0, 3, 1, 2], [2, 0, 1, 3], [3, 1, 2, 0]]).map(code);
  const joined = parts.join(' ');
  return {
    text: what === 'sentences' ? 'Put these sentences in the right order.' : 'Put these parts together to make a correct sentence.',
    lines: deal.map((i, k) => `${LETTER[k]}. ${parts[i].replace(/\.$/, what === 'parts' ? '' : '.')}`), right: code([0, 1, 2, 3]), wrong,
    why: clue ? `The links are: ${clue}` : `The sentence is: ${joined}`,
  };
};
const oddOne = (row: string): Gen => c => {
  const [body, theme] = cut(row, ' | '), parts = cut(body, ' // '), odd = parts[4];
  const shown = c.r.shuffle([...parts.slice(0, c.options - 1), odd]), at = shown.indexOf(odd);
  return { text: 'One of these sentences does not belong with the others. Which one?', lines: shown.map((s, i) => `${i + 1}. ${s}`), fixed: shown.map((_, i) => `Sentence ${i + 1}`), right: `Sentence ${at + 1}`, wrong: [], why: theme };
};
/** These parts can also be read in another good order, so that order is never offered. */
const order: Gen[] = [...rows(JUMBLES).map(r => inOrder(r, 'sentences')), ...rows(PARTS).map(r => inOrder(r, 'parts')), ...rows(ODD_ONE).map(oddOne)];

// ── Passages ──
const cloze: SetGen[] = CLOZE.map(text => (c, want) => {
  const slots = [...text.matchAll(/\{(.*?)\}/g)].map(m => m[1].split(';'));
  const asked = c.r.sample(slots.map((_, i) => i), want).sort((a, b) => a - b);
  let i = -1;
  const shown = text.replace(/\{.*?\}/g, () => { i++; const k = asked.indexOf(i); return k < 0 ? slots[i][0] : `(${k + 1}) ${GAP}`; });
  const items = asked.map((s, k): Draft => ({ text: `Which word fits blank (${k + 1})?`, right: slots[s][0], wrong: c.r.shuffle(slots[s].slice(1)), why: `The passage reads: “${around(text, s)}”.` }));
  return { title: 'Cloze test', text: shown, items };
});
/** The words around one blank, with the blank filled */
function around(text: string, at: number): string {
  let i = -1;
  const full = text.replace(/\{(.*?)\}/g, (_, x: string) => (++i === at ? `\u0001**${x.split(';')[0]}**` : x.split(';')[0]));
  const sentence = full.split(/(?<=[.!?]) /).find(s => s.includes('\u0001'))!;
  return sentence.replace('\u0001', '').replace(/[.]$/, '');
}
const reading: SetGen[] = PASSAGES.map(p => (c: Ctx, want: number): SetDraft => ({
  title: p.title, text: p.text,
  items: rows(p.ask).slice(0, want).map(row => { const [text, right, wrong, why] = cut(row, ' | '); return { text, right, wrong: c.r.shuffle(cut(wrong, ' ~ ')), why }; }),
}));

export const ENGLISH: Record<string, Gen[]> = {
  ...GRAMMAR,
  'e-errors': ERRORS,
  'e-voice': [...ACTORS.map(voiceByTense), ...rows(VOICE).map(change('Choose the sentence with the voice changed correctly.'))],
  'e-narration': rows(NARRATION).map(change('Choose the correct indirect speech.')),
  'e-blanks': blanks,
  'e-vocab': vocab,
  'e-ows': oneWord,
  'e-idioms': idioms,
  'e-spelling': spelling,
  'e-order': order,
};
export const ENGLISH_SETS: Record<string, SetGen[]> = { 'e-cloze': cloze, 'e-reading': reading };
