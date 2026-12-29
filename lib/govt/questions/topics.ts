// Which topics the app can ask questions on. Kept apart from the engine, so
// a page can know this without loading a single question.

import { TOPICS, topicsOf } from '../topics';

const ids = (...subjects: Parameters<typeof topicsOf>[0][]) => subjects.flatMap(s => topicsOf(s).map(t => t.id));

/** Extras with no questions of their own borrow them from the common topics they deepen. */
export const BORROW: Record<string, string[]> = {
  'u-polity-book': ids('polity'),
  'u-history-book': ['h-company', 'h-rule', 'h-1857', 'h-reform', 'h-congress', 'h-gandhi', 'h-after47'],
  'u-geography-book': ids('geography'),
  'u-economy-book': ids('economy'),
  'u-environment-book': ids('environment'),
  'u-culture-book': ['h-architecture', 'h-culture', 'h-bhakti', 'h-buddha'],
  'u-csat': ['m-remainders', 'm-counting', 'm-probability', 'm-speed', 'm-work', 'm-sufficiency', 'r-sufficiency', 'r-puzzles', 'r-ranking', 'e-reading'],
  'x-maths': ['m-algebra', 'm-triangles', 'm-centres', 'm-circles', 'm-trig', 'm-volume', 'm-statistics', 'm-probability', 'm-profit', 'm-work', 'm-ci', 'm-di'],
  'x-english': ['e-errors', 'e-vocab', 'e-ows', 'e-idioms', 'e-voice', 'e-narration', 'e-cloze', 'e-reading'],
  'y-science': ids('science').filter(t => t !== 's-tech'),
  'k-english': ['e-reading', 'e-cloze', 'e-errors', 'e-blanks', 'e-order'],
  'b-gs1': ['h-company', 'h-1857', 'h-reform', 'h-congress', 'h-gandhi', 'h-architecture', 'b-freedom', 'b-culture'],
  'b-gs2': [...ids('polity', 'economy'), 'g-physical', 'g-rivers', 'g-farming', 'b-geography', 'b-economy', 'b-government'],
};

/** Writing, running, typing, interviews and subjects of your own choice cannot be asked as options. */
const NOT_ASKED = new Set([
  'e-writing',
  'u-answer', 'u-essay', 'u-world-history', 'u-society', 'u-geography', 'u-governance', 'u-ir', 'u-economy', 'u-security', 'u-disaster', 'u-ethics', 'u-cases', 'u-language', 'u-optional-1', 'u-optional-2', 'u-interview',
  'b-hindi', 'b-stats', 'b-essay', 'b-optional', 'b-interview',
  'x-typing', 'x-statistics', 'x-finance', 'x-physical',
  'y-engineering', 'y-trade', 'y-aptitude', 'y-physical',
  'k-descriptive', 'k-interview', 'k-language',
]);

export const ASKED_TOPICS: ReadonlySet<string> = new Set(TOPICS.map(t => t.id).filter(id => !NOT_ASKED.has(id)));
