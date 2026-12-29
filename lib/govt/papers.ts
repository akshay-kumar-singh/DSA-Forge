// ======================================================
// GOVT PREP — the mock papers
//
// The pattern of every paper: sections, marks, cuts and clocks,
// as printed in the official notices, plus how the questions of
// a section are usually spread over topics. The questions come
// from lib/govt/questions, which loads only when a paper starts.
// ======================================================

import type { ExamId } from './types';
import { topicsOf } from './topics';

/** [how many questions, the topics they come from] */
export type MixPart = [number, string[]];

export interface PaperSection {
  name: string;
  questions: number;
  /** Marks for a right answer */
  mark: number;
  /** Marks cut for a wrong answer */
  cut: number;
  /** Its own clock, in minutes. Without one it shares the paper's clock. */
  minutes?: number;
  /** Neighbouring sections with the same number share one clock (MTS sits in two sessions) */
  session?: number;
  /** Pass or fail: marked, but left out of the total */
  qualifying?: boolean;
  mix: MixPart[];
}

export interface Paper {
  id: string;
  exam: ExamId;
  name: string;
  minutes: number;
  options: 4 | 5;
  /** BPSC: a fifth choice, E, means "Not attempted", and an empty row is cut like a wrong one */
  mustMark?: boolean;
  /** 1 = class 10 level, 2 = graduate, 3 = Mains or CSAT */
  level: 1 | 2 | 3;
  sections: PaperSection[];
  /** A real mark to compare with */
  line?: { marks: number; label: string };
  /** What the app's paper leaves out */
  gap?: string;
}

const third = (mark: number) => mark / 3;
const HIS = topicsOf('history').map(t => t.id);
const GEO = topicsOf('geography').map(t => t.id);
const POL = topicsOf('polity').map(t => t.id);
const ECO = topicsOf('economy').map(t => t.id);
const SCI = topicsOf('science').map(t => t.id);
const ENV = topicsOf('environment').map(t => t.id);
const GK = topicsOf('gk').map(t => t.id);
const COM = topicsOf('computer').map(t => t.id);
const GRAMMAR = ['e-agreement', 'e-tenses', 'e-nouns', 'e-modifiers', 'e-prepositions', 'e-structure'];
const BANKING = ['k-rbi', 'k-accounts', 'k-finance'];

/** The general-awareness block: how many from each subject. */
const ga = (his: number, geo: number, pol: number, eco: number, sci: number, env: number, gk: number, com = 0): MixPart[] =>
  ([[his, HIS], [geo, GEO], [pol, POL], [eco, ECO], [sci, SCI], [env, ENV], [gk, GK], [com, COM]] as MixPart[]).filter(([n]) => n > 0);

// ── Section mixes shared by several papers ──
const REASONING_SSC_25: MixPart[] = [[4, ['r-analogy']], [4, ['r-series']], [3, ['r-coding']], [1, ['r-blood']], [1, ['r-direction']], [1, ['r-ranking']], [2, ['r-words']], [3, ['r-operations']], [1, ['r-venn']], [1, ['r-syllogism']], [1, ['r-dice']], [3, ['r-figures']]];
const REASONING_SSC_20: MixPart[] = [[3, ['r-analogy']], [3, ['r-series']], [2, ['r-coding']], [1, ['r-blood']], [1, ['r-direction']], [1, ['r-ranking']], [1, ['r-words']], [2, ['r-operations']], [1, ['r-venn']], [1, ['r-syllogism']], [1, ['r-dice']], [3, ['r-figures']]];
const REASONING_SSC_30: MixPart[] = [[4, ['r-analogy']], [5, ['r-series']], [4, ['r-coding']], [2, ['r-blood']], [1, ['r-direction']], [2, ['r-ranking']], [2, ['r-words']], [3, ['r-operations']], [1, ['r-venn']], [2, ['r-syllogism']], [1, ['r-dice']], [2, ['r-figures']], [1, ['r-critical', 'r-statements']]];
const MATHS_SSC_25: MixPart[] = [[2, ['m-numbers', 'm-remainders', 'm-hcf-lcm']], [1, ['m-simplify', 'm-surds']], [1, ['m-percent']], [2, ['m-ratio', 'm-ages']], [1, ['m-average']], [2, ['m-profit']], [2, ['m-si', 'm-ci']], [1, ['m-mixture']], [2, ['m-work', 'm-pipes']], [2, ['m-speed', 'm-trains']], [2, ['m-algebra', 'm-equations']], [3, ['m-triangles', 'm-centres', 'm-circles', 'm-polygons']], [1, ['m-area', 'm-volume']], [2, ['m-trig', 'm-heights']], [1, ['m-di']]];
const MATHS_SSC_20: MixPart[] = [[2, ['m-numbers', 'm-remainders', 'm-hcf-lcm']], [1, ['m-simplify', 'm-surds']], [1, ['m-percent']], [1, ['m-ratio', 'm-ages']], [1, ['m-average']], [2, ['m-profit']], [1, ['m-si', 'm-ci']], [1, ['m-mixture']], [1, ['m-work', 'm-pipes']], [2, ['m-speed', 'm-trains']], [1, ['m-algebra', 'm-equations']], [2, ['m-triangles', 'm-centres', 'm-circles', 'm-polygons']], [1, ['m-area', 'm-volume']], [2, ['m-trig', 'm-heights']], [1, ['m-di']]];
const MATHS_SSC_T2: MixPart[] = [[2, ['m-numbers', 'm-remainders', 'm-hcf-lcm']], [1, ['m-simplify', 'm-surds']], [2, ['m-percent']], [2, ['m-ratio', 'm-ages']], [1, ['m-average']], [2, ['m-profit']], [2, ['m-si', 'm-ci']], [1, ['m-mixture']], [2, ['m-work', 'm-pipes']], [2, ['m-speed', 'm-trains']], [2, ['m-algebra', 'm-equations']], [3, ['m-triangles', 'm-centres', 'm-circles', 'm-polygons', 'm-coordinate']], [2, ['m-area', 'm-volume']], [2, ['m-trig', 'm-heights']], [1, ['m-statistics']], [1, ['m-probability']], [2, ['m-di']]];
const ENGLISH_SSC_25: MixPart[] = [[3, ['e-errors']], [2, ['e-blanks']], [4, ['e-vocab']], [2, ['e-ows']], [2, ['e-idioms']], [2, ['e-spelling']], [1, ['e-voice']], [1, ['e-narration']], [1, ['e-order']], [2, GRAMMAR], [5, ['e-cloze']]];
const ENGLISH_BASIC = (n: 20 | 25): MixPart[] => [[3, ['e-errors']], [n === 25 ? 4 : 3, ['e-blanks']], [n === 25 ? 5 : 3, ['e-vocab']], [2, ['e-ows']], [2, ['e-idioms']], [2, ['e-spelling']], [n === 25 ? 2 : 0, GRAMMAR], [5, ['e-reading']]].filter(([k]) => (k as number) > 0) as MixPart[];
const MATHS_RAIL = (n: 25 | 30 | 35): MixPart[] => [
  [n === 25 ? 2 : 3, ['m-numbers', 'm-remainders', 'm-hcf-lcm']], [2, ['m-simplify', 'm-surds']], [2, ['m-percent']], [n === 35 ? 3 : 2, ['m-ratio', 'm-ages']], [n === 25 ? 1 : 2, ['m-average']], [n === 25 ? 1 : 2, ['m-mixture', 'm-statistics']],
  [2, ['m-profit']], [2, ['m-si', 'm-ci']], [n === 35 ? 3 : 2, ['m-work', 'm-pipes']], [n === 35 ? 3 : 2, ['m-speed', 'm-trains']], [n === 35 ? 3 : 2, ['m-algebra', 'm-equations']], [2, ['m-triangles', 'm-circles', 'm-polygons', 'm-centres']], [n === 25 ? 2 : 3, ['m-area', 'm-volume']], [n === 25 ? 1 : 2, ['m-trig', 'm-heights']], [n === 35 ? 1 : 0, ['m-surds', 'm-numbers']],
].filter(([k]) => (k as number) > 0) as MixPart[];
const REASONING_RAIL = (n: 25 | 30 | 35): MixPart[] => [
  [3, ['r-analogy']], [n === 25 ? 3 : 4, ['r-series']], [3, ['r-coding']], [2, ['r-operations']], [n === 25 ? 1 : 2, ['r-blood']], [n === 25 ? 1 : 2, ['r-direction']], [1, ['r-ranking']], [1, ['r-words']], [2, ['r-venn']], [2, ['r-syllogism']], [n === 35 ? 3 : 2, ['r-statements']], [1, ['r-sufficiency']], [n === 25 ? 0 : 1, ['r-calendar']],
  [n === 35 ? 5 : 3, ['r-linear', 'r-circular', 'r-puzzles']], [n === 35 ? 3 : n === 30 ? 1 : 0, ['m-di']],
].filter(([k]) => (k as number) > 0) as MixPart[];
/** 35 or 30 questions of bank Prelims reasoning: three or four sets, then short ones. */
const REASONING_PRE = (n: 30 | 35 | 40): MixPart[] => [
  [n === 30 ? 15 : n === 35 ? 20 : 20, ['r-puzzles', 'r-circular', 'r-linear']], [n === 40 ? 4 : 3, ['r-syllogism']], [n === 40 ? 4 : 3, ['r-inequality']], [n === 40 ? 4 : 3, ['r-coding']], [n === 40 ? 2 : 1, ['r-blood']], [n === 40 ? 2 : 1, ['r-direction']], [n === 40 ? 2 : 2, ['r-ranking', 'r-words']], [n === 30 ? 2 : 2, ['r-series']],
];
const QUANT_PRE = (n: 30 | 35 | 40): MixPart[] => [
  [n === 40 ? 10 : 5, ['m-di']], [n === 30 ? 5 : 8, ['m-simplify']], [5, ['m-series']], [n === 30 ? 3 : 5, ['m-equations']],
  [2, ['m-percent', 'm-profit']], [2, ['m-si', 'm-ci']], [2, ['m-ratio', 'm-ages', 'm-average']], [2, ['m-work', 'm-pipes']], [2, ['m-speed', 'm-trains']], [1, ['m-mixture', 'm-area', 'm-volume']], [1, ['m-probability', 'm-counting']],
];
const ENGLISH_PRE = (n: 30 | 40): MixPart[] => [[n === 40 ? 10 : 5, ['e-reading']], [5, ['e-cloze']], [n === 40 ? 6 : 5, ['e-errors']], [n === 40 ? 6 : 5, ['e-blanks']], [3, ['e-order']], [n === 40 ? 4 : 3, ['e-vocab']], [2, ['e-spelling']], [n === 40 ? 4 : 2, GRAMMAR]];
const REASONING_MAIN = (n: 40 | 50): MixPart[] => [[20, ['k-puzzles', 'r-circular', 'r-linear', 'k-puzzles']], [5, ['k-machine']], [2, ['r-syllogism']], [2, ['r-inequality']], [2, ['r-coding']], [1, ['r-blood']], [1, ['r-direction']], [2, ['r-sufficiency']], [5, ['r-statements', 'r-critical']], ...(n === 50 ? [[10, COM] as MixPart] : [])];
const QUANT_MAIN = (n: 30 | 40 | 50): MixPart[] => [
  [n === 30 ? 15 : 20, ['k-di', 'm-di']], [n === 30 ? 2 : n === 40 ? 4 : 6, ['m-sufficiency']], [n === 30 ? 2 : n === 40 ? 3 : 5, ['m-equations']], [n === 30 ? 2 : n === 40 ? 3 : 5, ['m-series']], [n === 50 ? 4 : 0, ['m-simplify']],
  [n === 30 ? 2 : 2, ['m-percent', 'm-profit']], [n === 30 ? 1 : 2, ['m-si', 'm-ci']], [n === 30 ? 2 : 2, ['m-ratio', 'm-ages', 'm-mixture']], [n === 30 ? 1 : 1, ['m-work', 'm-pipes']], [n === 30 ? 1 : 1, ['m-speed', 'm-trains']], [1, ['m-area', 'm-volume']], [1, ['m-probability', 'm-counting']],
].filter(([k]) => (k as number) > 0) as MixPart[];
const ENGLISH_MAIN: MixPart[] = [[15, ['e-reading']], [5, ['e-cloze']], [5, ['e-errors']], [5, ['e-blanks']], [4, ['e-order']], [3, ['e-vocab']], [3, ['e-idioms', 'e-spelling']]];
const GA_BANK = (n: 40 | 50 | 60): MixPart[] => [[n === 40 ? 18 : n === 50 ? 22 : 26, BANKING], [n === 40 ? 12 : n === 50 ? 16 : 20, ECO], [n === 40 ? 10 : n === 50 ? 12 : 14, GK]];
const NEWS = 'No current affairs: news dates too fast to keep true inside an app. The real paper asks them, so keep the daily half-hour.';

const S = (name: string, questions: number, mark: number, cut: number, mix: MixPart[], more: Partial<PaperSection> = {}): PaperSection => ({ name, questions, mark, cut, mix, ...more });

export const PAPERS: Paper[] = [
  {
    id: 'upsc-gs1', exam: 'upsc-cse', name: 'UPSC Prelims, GS Paper I', minutes: 120, options: 4, level: 3,
    line: { marks: 92.66, label: 'CSE 2025 cut-off, General' },
    gap: 'These are easier than the real paper and have no current affairs. Use them to find weak topics, and sit the real previous papers for the level.',
    sections: [S('General Studies', 100, 2, third(2), ga(18, 16, 18, 18, 10, 16, 4))],
  },
  {
    id: 'upsc-csat', exam: 'upsc-cse', name: 'UPSC Prelims, CSAT', minutes: 120, options: 4, level: 3,
    line: { marks: 66, label: 'Pass mark, 33%' },
    gap: 'Real CSAT passages and number puzzles are harder. Add the previous papers.',
    sections: [S('CSAT', 80, 2.5, third(2.5), [
      [25, ['e-reading']], [6, ['m-numbers', 'm-remainders', 'm-hcf-lcm']], [3, ['m-percent', 'm-profit']], [3, ['m-ratio', 'm-ages', 'm-average', 'm-mixture']], [3, ['m-work', 'm-pipes']], [4, ['m-speed', 'm-trains']], [4, ['m-counting', 'm-probability']], [2, ['m-area', 'm-volume', 'm-progressions']], [3, ['m-di']],
      [4, ['r-series']], [3, ['r-coding']], [2, ['r-blood', 'r-direction']], [2, ['r-ranking']], [2, ['r-syllogism']], [5, ['r-linear', 'r-circular', 'r-puzzles']], [2, ['r-calendar', 'r-dice']], [1, ['r-venn']], [3, ['r-sufficiency', 'm-sufficiency']], [3, ['r-statements', 'r-critical']],
    ])],
  },
  {
    id: 'bpsc-pt', exam: 'bpsc-cce', name: 'BPSC Prelims', minutes: 120, options: 4, level: 2, mustMark: true,
    line: { marks: 91, label: '70th CCE cut-off, unreserved' },
    gap: NEWS,
    sections: [S('General Studies', 150, 1, third(1), [
      [24, HIS], [9, ['b-history', 'b-freedom']], [13, GEO], [6, ['b-geography']], [16, POL], [10, ECO], [7, ['b-economy', 'b-government']], [27, SCI], [5, ENV], [16, GK], [5, ['b-culture']], [7, ['m-percent', 'm-ratio', 'm-average', 'm-profit', 'm-si', 'm-work', 'm-speed', 'm-numbers', 'm-series']], [5, ['r-series', 'r-coding', 'r-blood', 'r-direction', 'r-ranking', 'r-calendar']],
    ])],
  },
  {
    id: 'cgl-t1', exam: 'ssc-cgl', name: 'CGL Tier I', minutes: 60, options: 4, level: 2, gap: NEWS,
    line: { marks: 136.83, label: 'CGL 2025 cut-off, unreserved' },
    sections: [
      S('Reasoning', 25, 2, 0.5, REASONING_SSC_25, { minutes: 15 }),
      S('General Awareness', 25, 2, 0.5, ga(5, 3, 4, 2, 6, 1, 4), { minutes: 15 }),
      S('Quantitative Aptitude', 25, 2, 0.5, MATHS_SSC_25, { minutes: 15 }),
      S('English', 25, 2, 0.5, ENGLISH_SSC_25, { minutes: 15 }),
    ],
  },
  {
    id: 'cgl-t2', exam: 'ssc-cgl', name: 'CGL Tier II, Paper I', minutes: 135, options: 4, level: 3,
    line: { marks: 316, label: 'CGL 2025, lowest closing mark read' },
    gap: 'The data entry test is not here. Practise it on a typing site.',
    sections: [
      S('Maths', 30, 3, 1, MATHS_SSC_T2, { minutes: 30 }),
      S('Reasoning', 30, 3, 1, REASONING_SSC_30, { minutes: 30 }),
      S('English', 45, 3, 1, [[10, ['e-reading']], [5, ['e-cloze']], [5, ['e-errors']], [4, ['e-blanks']], [6, ['e-vocab']], [3, ['e-ows']], [3, ['e-idioms']], [2, ['e-spelling']], [2, ['e-voice']], [2, ['e-narration']], [2, ['e-order']], [1, GRAMMAR]], { minutes: 40 }),
      S('General Awareness', 25, 3, 1, ga(5, 3, 4, 3, 6, 1, 3), { minutes: 20 }),
      S('Computer', 20, 3, 1, [[4, ['c-basics']], [7, ['c-office']], [3, ['c-internet']], [4, ['c-network']], [2, ['c-software']]], { minutes: 15, qualifying: true }),
    ],
  },
  {
    id: 'chsl-t1', exam: 'ssc-chsl', name: 'CHSL Tier I', minutes: 60, options: 4, level: 2, gap: NEWS,
    line: { marks: 144.26, label: 'CHSL 2025 cut-off, unreserved' },
    sections: [
      S('English', 25, 2, 0.5, ENGLISH_SSC_25, { minutes: 15 }),
      S('Reasoning', 25, 2, 0.5, REASONING_SSC_25, { minutes: 15 }),
      S('Quantitative Aptitude', 25, 2, 0.5, MATHS_SSC_25, { minutes: 15 }),
      S('General Awareness', 25, 2, 0.5, ga(5, 3, 4, 2, 6, 1, 4), { minutes: 15 }),
    ],
  },
  {
    id: 'chsl-t2', exam: 'ssc-chsl', name: 'CHSL Tier II', minutes: 135, options: 4, level: 2,
    gap: 'The typing test is not here. Practise it on a typing site.',
    sections: [
      S('Maths', 30, 3, 1, MATHS_SSC_T2, { minutes: 30 }),
      S('Reasoning', 30, 3, 1, REASONING_SSC_30, { minutes: 30 }),
      S('English', 40, 3, 1, [[10, ['e-reading']], [5, ['e-cloze']], [4, ['e-errors']], [3, ['e-blanks']], [5, ['e-vocab']], [3, ['e-ows']], [2, ['e-idioms']], [2, ['e-spelling']], [2, ['e-voice']], [2, ['e-narration']], [1, ['e-order']], [1, GRAMMAR]], { minutes: 40 }),
      S('General Awareness', 20, 3, 1, ga(4, 3, 3, 2, 5, 1, 2), { minutes: 20 }),
      S('Computer', 15, 3, 1, [[3, ['c-basics']], [5, ['c-office']], [2, ['c-internet']], [3, ['c-network']], [2, ['c-software']]], { minutes: 15, qualifying: true }),
    ],
  },
  {
    id: 'cpo-1', exam: 'ssc-cpo', name: 'CPO Paper I', minutes: 60, options: 4, level: 2, gap: NEWS,
    line: { marks: 59.7, label: 'Half of the 2025 cut-off (men, unreserved)' },
    sections: [
      S('General Intelligence', 25, 1, 0.25, REASONING_SSC_25, { minutes: 15 }),
      S('General Knowledge', 25, 1, 0.25, ga(5, 4, 5, 2, 5, 1, 3), { minutes: 15 }),
      S('Quantitative Aptitude', 25, 1, 0.25, MATHS_SSC_25, { minutes: 15 }),
      S('English', 25, 1, 0.25, ENGLISH_BASIC(25), { minutes: 15 }),
    ],
  },
  {
    id: 'cpo-2', exam: 'ssc-cpo', name: 'CPO Paper II', minutes: 120, options: 4, level: 2, gap: NEWS,
    sections: [
      S('General Intelligence', 20, 2, 0.5, REASONING_SSC_20, { minutes: 20 }),
      S('General Knowledge', 20, 2, 0.5, ga(4, 3, 4, 2, 4, 1, 2), { minutes: 20 }),
      S('Quantitative Aptitude', 20, 2, 0.5, MATHS_SSC_20, { minutes: 20 }),
      S('English', 100, 2, 0.5, [[15, ['e-reading']], [15, ['e-cloze']], [14, ['e-errors']], [10, ['e-blanks']], [14, ['e-vocab']], [6, ['e-ows']], [7, ['e-idioms']], [4, ['e-spelling']], [4, ['e-voice']], [4, ['e-narration']], [4, ['e-order']], [3, GRAMMAR]], { minutes: 60 }),
    ],
  },
  {
    id: 'mts', exam: 'ssc-mts', name: 'MTS, both sessions', minutes: 90, options: 4, level: 1, gap: NEWS,
    line: { marks: 138, label: 'Latest Havaldar cut-off, lowest region read' },
    sections: [
      S('Session I: Maths', 20, 3, 0, [[3, ['m-numbers', 'm-hcf-lcm']], [3, ['m-simplify']], [2, ['m-percent']], [2, ['m-ratio']], [2, ['m-average']], [2, ['m-profit']], [1, ['m-si']], [2, ['m-work', 'm-speed']], [2, ['m-triangles', 'm-area']], [1, ['m-di']]], { qualifying: true, minutes: 22.5, session: 1 }),
      S('Session I: Reasoning', 20, 3, 0, [[4, ['r-analogy']], [4, ['r-series']], [3, ['r-coding']], [2, ['r-direction']], [2, ['r-words']], [2, ['r-figures']], [2, ['r-calendar']], [1, ['r-ranking']]], { qualifying: true, minutes: 22.5, session: 1 }),
      S('Session II: General Awareness', 25, 3, 1, ga(5, 4, 4, 3, 6, 1, 2), { minutes: 22.5, session: 2 }),
      S('Session II: English', 25, 3, 1, ENGLISH_BASIC(25), { minutes: 22.5, session: 2 }),
    ],
  },
  {
    id: 'gd', exam: 'ssc-gd', name: 'GD Constable', minutes: 60, options: 4, level: 1, gap: NEWS,
    sections: [
      S('Reasoning', 20, 2, 0.25, [[4, ['r-analogy']], [4, ['r-series']], [3, ['r-coding']], [1, ['r-blood']], [1, ['r-direction']], [1, ['r-ranking']], [2, ['r-operations']], [1, ['r-venn']], [3, ['r-figures']]]),
      S('General Knowledge', 20, 2, 0.25, ga(4, 3, 3, 2, 3, 1, 4)),
      S('Maths', 20, 2, 0.25, [[3, ['m-numbers']], [3, ['m-simplify']], [2, ['m-percent']], [2, ['m-ratio']], [2, ['m-average']], [2, ['m-profit']], [2, ['m-si', 'm-ci']], [1, ['m-work']], [1, ['m-speed']], [2, ['m-area', 'm-volume']]]),
      S('English', 20, 2, 0.25, ENGLISH_BASIC(20)),
    ],
  },
  {
    id: 'ntpc-1', exam: 'rrb-ntpc', name: 'NTPC CBT-1', minutes: 90, options: 4, level: 2, gap: NEWS,
    line: { marks: 40, label: 'Pass mark, General' },
    sections: [
      S('General Awareness', 40, 1, third(1), [...ga(7, 5, 5, 3, 9, 1, 5, 2), [3, ['y-railway']]]),
      S('Maths', 30, 1, third(1), MATHS_RAIL(30)),
      S('Reasoning', 30, 1, third(1), REASONING_RAIL(30)),
    ],
  },
  {
    id: 'ntpc-2', exam: 'rrb-ntpc', name: 'NTPC CBT-2', minutes: 90, options: 4, level: 2, gap: NEWS,
    line: { marks: 48, label: 'Pass mark, General' },
    sections: [
      S('General Awareness', 50, 1, third(1), [...ga(9, 6, 7, 4, 10, 2, 7, 2), [3, ['y-railway']]]),
      S('Maths', 35, 1, third(1), MATHS_RAIL(35)),
      S('Reasoning', 35, 1, third(1), REASONING_RAIL(35)),
    ],
  },
  {
    id: 'groupd', exam: 'rrb-groupd', name: 'Group D', minutes: 90, options: 4, level: 1, gap: NEWS,
    line: { marks: 40, label: 'Pass mark, General' },
    sections: [
      S('General Science', 25, 1, third(1), [[5, ['y-science']], [20, SCI.filter(t => t !== 's-tech')]]),
      S('Maths', 25, 1, third(1), MATHS_RAIL(25)),
      S('Reasoning', 30, 1, third(1), REASONING_RAIL(30)),
      S('General Awareness', 20, 1, third(1), [...ga(4, 3, 3, 2, 0, 1, 4, 1), [2, ['y-railway']]]),
    ],
  },
  {
    id: 'alp-1', exam: 'rrb-alp', name: 'ALP CBT-1', minutes: 60, options: 4, level: 2,
    line: { marks: 30, label: 'Pass mark, General' },
    gap: 'The notice gives no split between the three parts. This paper uses an even one.',
    sections: [
      S('Maths', 25, 1, third(1), MATHS_RAIL(25)),
      S('Mental Ability', 25, 1, third(1), REASONING_RAIL(25)),
      S('General Science', 25, 1, third(1), [[6, ['y-science']], [19, SCI.filter(t => t !== 's-tech')]]),
    ],
  },
  {
    id: 'ibpspo-pre', exam: 'ibps-po', name: 'IBPS PO Prelims', minutes: 60, options: 5, level: 2,
    line: { marks: 49.68, label: 'PO 2026 cut-off, General (from news)' },
    sections: [
      S('English', 30, 1, 0.25, ENGLISH_PRE(30), { minutes: 20 }),
      S('Quantitative Aptitude', 35, 30 / 35, 30 / 35 / 4, QUANT_PRE(35), { minutes: 20 }),
      S('Reasoning', 35, 40 / 35, 40 / 35 / 4, REASONING_PRE(35), { minutes: 20 }),
    ],
  },
  {
    id: 'ibpspo-main', exam: 'ibps-po', name: 'IBPS PO Mains', minutes: 160, options: 5, level: 3,
    gap: 'The 25-mark written paper is separate: practise it in Notes. Banking news is not here either.',
    sections: [
      S('Reasoning', 40, 1.5, 0.375, REASONING_MAIN(40), { minutes: 45 }),
      S('Economy & Banking Awareness', 50, 1.2, 0.3, GA_BANK(50), { minutes: 35 }),
      S('English', 40, 0.5, 0.125, ENGLISH_MAIN, { minutes: 35 }),
      S('Data Analysis', 40, 1.5, 0.375, QUANT_MAIN(40), { minutes: 45 }),
    ],
  },
  {
    id: 'ibpsclerk-pre', exam: 'ibps-clerk', name: 'IBPS Clerk Prelims', minutes: 60, options: 5, level: 1,
    sections: [
      S('English', 30, 1, 0.25, ENGLISH_PRE(30), { minutes: 20 }),
      S('Numerical Ability', 35, 1, 0.25, QUANT_PRE(35), { minutes: 20 }),
      S('Reasoning', 35, 1, 0.25, REASONING_PRE(35), { minutes: 20 }),
    ],
  },
  {
    id: 'ibpsclerk-main', exam: 'ibps-clerk', name: 'IBPS Clerk Mains', minutes: 125, options: 5, level: 2,
    gap: 'No banking news. The real awareness section leans on the last six months.',
    sections: [
      S('Financial Awareness', 40, 1.25, 0.3125, GA_BANK(40), { minutes: 20 }),
      S('English', 40, 1, 0.25, ENGLISH_MAIN, { minutes: 35 }),
      S('Reasoning', 40, 1.5, 0.375, REASONING_MAIN(40), { minutes: 35 }),
      S('Quantitative Aptitude', 40, 1.25, 0.3125, QUANT_MAIN(40), { minutes: 35 }),
    ],
  },
  {
    id: 'sbipo-pre', exam: 'sbi-po', name: 'SBI PO Prelims', minutes: 60, options: 5, level: 2,
    sections: [
      S('English', 40, 1, 0.25, ENGLISH_PRE(40), { minutes: 20 }),
      S('Quantitative Aptitude', 30, 1, 0.25, QUANT_PRE(30), { minutes: 20 }),
      S('Reasoning', 30, 1, 0.25, REASONING_PRE(30), { minutes: 20 }),
    ],
  },
  {
    id: 'sbipo-main', exam: 'sbi-po', name: 'SBI PO Mains', minutes: 180, options: 5, level: 3,
    gap: 'The 30-mark written paper is separate: practise it in Notes. Banking news is not here either.',
    sections: [
      S('Reasoning & Computer', 40, 1.5, 0.375, REASONING_MAIN(40), { minutes: 50 }),
      S('Data Analysis', 30, 2, 0.5, QUANT_MAIN(30), { minutes: 45 }),
      S('Economy & Banking Awareness', 60, 1, 0.25, GA_BANK(60), { minutes: 45 }),
      S('English', 40, 0.5, 0.125, ENGLISH_MAIN, { minutes: 40 }),
    ],
  },
  {
    id: 'sbiclerk-pre', exam: 'sbi-clerk', name: 'SBI Clerk Prelims', minutes: 60, options: 5, level: 1,
    sections: [
      S('English', 30, 1, 0.25, ENGLISH_PRE(30), { minutes: 20 }),
      S('Numerical Ability', 35, 1, 0.25, QUANT_PRE(35), { minutes: 20 }),
      S('Reasoning', 35, 1, 0.25, REASONING_PRE(35), { minutes: 20 }),
    ],
  },
  {
    id: 'sbiclerk-main', exam: 'sbi-clerk', name: 'SBI Clerk Mains', minutes: 160, options: 5, level: 2,
    gap: 'No banking news. The real awareness section leans on the last six months.',
    sections: [
      S('Financial Awareness', 50, 1, 0.25, GA_BANK(50), { minutes: 35 }),
      S('English', 40, 1, 0.25, ENGLISH_MAIN, { minutes: 35 }),
      S('Quantitative Aptitude', 50, 1, 0.25, QUANT_MAIN(50), { minutes: 45 }),
      S('Reasoning & Computer', 50, 1.2, 0.3, REASONING_MAIN(50), { minutes: 45 }),
    ],
  },
  {
    id: 'rrbpo-pre', exam: 'ibps-rrb', name: 'Gramin Bank Prelims', minutes: 45, options: 5, level: 2,
    sections: [
      S('Reasoning', 40, 1, 0.25, REASONING_PRE(40), { minutes: 25 }),
      S('Quantitative Aptitude', 40, 1, 0.25, QUANT_PRE(40), { minutes: 20 }),
    ],
  },
  {
    id: 'rrbpo-main', exam: 'ibps-rrb', name: 'Gramin Bank Mains', minutes: 120, options: 5, level: 2,
    gap: 'No banking news. The real awareness section leans on the last six months.',
    sections: [
      S('Reasoning', 40, 1.25, 0.3125, REASONING_MAIN(40), { minutes: 30 }),
      S('Computer', 40, 0.5, 0.125, [[9, ['c-basics']], [11, ['c-office']], [7, ['c-internet']], [7, ['c-network']], [6, ['c-software']]], { minutes: 15 }),
      S('General Awareness', 40, 1, 0.25, GA_BANK(40), { minutes: 15 }),
      S('English', 40, 1, 0.25, ENGLISH_MAIN, { minutes: 30 }),
      S('Quantitative Aptitude', 40, 1.25, 0.3125, QUANT_MAIN(40), { minutes: 30 }),
    ],
  },
];

const BY_ID = new Map(PAPERS.map(p => [p.id, p]));
export const paperById = (id: string): Paper | undefined => BY_ID.get(id);
export const paperName = (id: string): string => (id === 'weekly' ? 'Sunday test' : BY_ID.get(id)?.name ?? id);
export const papersOf = (id: ExamId): Paper[] => PAPERS.filter(p => p.exam === id);

/** Marks that count: pass-or-fail sections are left out, unless the paper is nothing else. */
export const fullMarks = (p: Pick<Paper, 'sections'>): number => {
  const scored = p.sections.filter(s => !s.qualifying);
  return Math.round((scored.length ? scored : p.sections).reduce((n, s) => n + s.questions * s.mark, 0));
};
export const questionCount = (p: Pick<Paper, 'sections'>): number => p.sections.reduce((n, s) => n + s.questions, 0);

/** The clocks of a paper: which sections run on each, and for how long. */
export function clocksOf(p: Paper): { from: number; to: number; seconds: number }[] {
  if (!p.sections.every(s => s.minutes)) return [{ from: 0, to: p.sections.length - 1, seconds: p.minutes * 60 }];
  const out: { from: number; to: number; seconds: number }[] = [];
  p.sections.forEach((s, i) => {
    const last = out[out.length - 1];
    if (last && s.session && p.sections[i - 1].session === s.session) { last.to = i; last.seconds += s.minutes! * 60; }
    else out.push({ from: i, to: i, seconds: s.minutes! * 60 });
  });
  return out;
}

/** What to sit: a whole paper, one section of it, or a test on a list of topics. */
export interface PaperRef { paper: string; seed: number; section?: number; topics?: string[] }

export const TEST_SIZE = 40;

/** The paper as it will be sat: one section on its own is a paper too, and so is a test on chosen topics. */
export function sittingOf(ref: Omit<PaperRef, 'seed'>): Paper | undefined {
  if (ref.topics?.length) {
    return {
      id: ref.paper, exam: 'ssc-cgl', name: paperName(ref.paper), minutes: TEST_SIZE, options: 4, level: 2,
      sections: [S('Mixed', TEST_SIZE, 1, 0.25, [[TEST_SIZE, ref.topics]])],
    };
  }
  const p = paperById(ref.paper);
  if (!p || ref.section == null) return p;
  const s = p.sections[ref.section];
  if (!s) return undefined;
  const minutes = Math.round(s.minutes ?? (p.minutes * s.questions) / questionCount(p));
  return { ...p, name: `${p.name}: ${s.name}`, minutes, line: undefined, sections: [{ ...s, minutes, qualifying: false }] };
}
