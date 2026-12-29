// Which common topics each kind of paper draws from. Built from the syllabus
// printed in the official notices; the exam files pick the group they need.

import { topicsOf } from '../topics';
import type { SubjectId } from '../types';

const ids = (...subjects: SubjectId[]) => subjects.flatMap(s => topicsOf(s).map(t => t.id));
const without = (xs: string[], ...drop: string[]) => xs.filter(x => !drop.includes(x));

/** History to static GK: the whole general-studies block. */
export const GS_ALL = ids('history', 'geography', 'polity', 'economy', 'science', 'environment', 'gk');
export const HISTORY = ids('history');
export const GEOGRAPHY = ids('geography');
export const POLITY = ids('polity');
export const ECONOMY = ids('economy');
export const SCIENCE = ids('science');
export const ENVIRONMENT = ids('environment');
export const STATIC_GK = ids('gk');
export const COMPUTER = ids('computer');

const MATHS = ids('maths');
/** SSC Tier I: arithmetic, algebra, geometry, mensuration, trigonometry, charts */
export const MATHS_SSC1 = without(MATHS, 'm-series', 'm-sufficiency', 'm-counting', 'm-probability', 'm-progressions', 'm-statistics');
/** SSC Tier II adds mean, median, mode, SD and simple probability */
export const MATHS_SSC2 = without(MATHS, 'm-series', 'm-sufficiency', 'm-counting', 'm-progressions');
export const MATHS_RAILWAY = without(MATHS, 'm-series', 'm-sufficiency', 'm-counting', 'm-probability', 'm-progressions', 'm-coordinate');
export const MATHS_BASIC = ['m-numbers', 'm-hcf-lcm', 'm-simplify', 'm-percent', 'm-ratio', 'm-average', 'm-profit', 'm-si', 'm-work', 'm-speed', 'm-triangles', 'm-area', 'm-di'];
export const MATHS_GD = ['m-numbers', 'm-simplify', 'm-percent', 'm-ratio', 'm-average', 'm-profit', 'm-si', 'm-ci', 'm-work', 'm-speed', 'm-area', 'm-volume'];
export const MATHS_BANK = ['m-numbers', 'm-simplify', 'm-surds', 'm-percent', 'm-ratio', 'm-ages', 'm-average', 'm-profit', 'm-si', 'm-ci', 'm-mixture', 'm-work', 'm-pipes', 'm-speed', 'm-trains', 'm-equations', 'm-area', 'm-volume', 'm-counting', 'm-probability', 'm-series', 'm-sufficiency', 'm-di'];
export const MATHS_CSAT = ['m-numbers', 'm-remainders', 'm-hcf-lcm', 'm-simplify', 'm-percent', 'm-ratio', 'm-ages', 'm-average', 'm-profit', 'm-ci', 'm-mixture', 'm-work', 'm-pipes', 'm-speed', 'm-trains', 'm-equations', 'm-area', 'm-volume', 'm-counting', 'm-probability', 'm-progressions', 'm-series', 'm-sufficiency', 'm-di'];
export const MATHS_BPSC = ['m-numbers', 'm-hcf-lcm', 'm-simplify', 'm-percent', 'm-ratio', 'm-ages', 'm-average', 'm-profit', 'm-si', 'm-ci', 'm-work', 'm-speed', 'm-area', 'm-series'];

const REASONING = ids('reasoning');
export const REASONING_SSC = without(REASONING, 'r-inequality', 'r-puzzles', 'r-sufficiency');
export const REASONING_RAILWAY = without(REASONING, 'r-inequality', 'r-dice', 'r-figures');
export const REASONING_BANK = ['r-series', 'r-coding', 'r-blood', 'r-direction', 'r-ranking', 'r-words', 'r-syllogism', 'r-inequality', 'r-linear', 'r-circular', 'r-puzzles'];
export const REASONING_BANK_MAINS = [...REASONING_BANK, 'r-statements', 'r-sufficiency', 'r-critical'];
export const REASONING_CSAT = ['r-series', 'r-coding', 'r-blood', 'r-direction', 'r-ranking', 'r-venn', 'r-syllogism', 'r-linear', 'r-circular', 'r-puzzles', 'r-calendar', 'r-dice', 'r-statements', 'r-sufficiency', 'r-critical'];
export const REASONING_MTS = ['r-analogy', 'r-series', 'r-coding', 'r-direction', 'r-words', 'r-figures', 'r-calendar', 'r-ranking'];
export const REASONING_GD = ['r-analogy', 'r-series', 'r-coding', 'r-blood', 'r-direction', 'r-ranking', 'r-operations', 'r-venn', 'r-figures'];
export const REASONING_BPSC = ['r-series', 'r-coding', 'r-blood', 'r-direction', 'r-ranking', 'r-venn', 'r-syllogism', 'r-calendar'];

const ENGLISH = ids('english');
export const ENGLISH_SSC = without(ENGLISH, 'e-writing');
export const ENGLISH_BASIC = ['e-agreement', 'e-tenses', 'e-nouns', 'e-modifiers', 'e-prepositions', 'e-structure', 'e-errors', 'e-blanks', 'e-vocab', 'e-ows', 'e-idioms', 'e-spelling', 'e-reading'];
export const ENGLISH_BANK = ['e-agreement', 'e-tenses', 'e-nouns', 'e-modifiers', 'e-prepositions', 'e-structure', 'e-errors', 'e-blanks', 'e-vocab', 'e-idioms', 'e-spelling', 'e-cloze', 'e-order', 'e-reading'];

/** What Bank papers ask as "general awareness": money first, then static facts. */
export const GA_BANK = [...ECONOMY, ...STATIC_GK];
/** Railway general awareness is the whole block plus computer basics. */
export const GA_RAILWAY = [...GS_ALL, 'c-basics', 'c-office', 'c-internet', 'c-software'];
