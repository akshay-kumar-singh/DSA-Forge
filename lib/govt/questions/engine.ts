// ======================================================
// Builds a paper from its pattern, or ten questions on one
// topic. The same seed and the same ENGINE_VERSION always give
// the same questions, so a finished mock keeps only its seed.
// ======================================================

import { sittingOf, type MixPart, type PaperRef } from '../papers';
import { topic } from '../topics';
import { Dice, finish, type Ctx, type Gen, type SetGen } from './draft';
import type { Question, Sheet, Stem } from './types';
import { BORROW } from './topics';
import { ARITHMETIC } from './maths-arithmetic';
import { ADVANCED } from './maths-advanced';
import { DATA_SETS } from './data-sets';
import { REASONING } from './reasoning';
import { SEATING } from './reasoning-sets';
import { FIGURES } from './reasoning-figures';
import { STATEMENTS } from './reasoning-statements';
import { ENGLISH, ENGLISH_SETS } from './english';
import { factGens } from './fact-questions';

const MADE: Record<string, Gen[]> = { ...ARITHMETIC, ...ADVANCED, ...REASONING, ...FIGURES, ...STATEMENTS, ...ENGLISH };
const SETS: Record<string, SetGen[]> = { ...DATA_SETS, ...SEATING, ...ENGLISH_SETS };
/** Most questions on one passage, chart or puzzle */
const PER_SET = 5;

/** The topics that really hold the questions of a topic */
const sources = (id: string): string[] => BORROW[id] ?? [id];

class Dealer {
  readonly questions: Question[] = [];
  readonly stems: Stem[] = [];
  private decks = new Map<string, unknown[]>();
  private seen = new Set<string>();
  constructor(private c: Ctx) {}

  /** Every maker gets its turn before one comes again. */
  private turn<T>(key: string, all: () => T[]): T {
    let deck = this.decks.get(key) as T[] | undefined;
    if (!deck?.length) { deck = this.c.r.shuffle(all()); this.decks.set(key, deck); }
    const next = deck.pop();
    if (!next) throw new Error(`No questions for ${key}`);
    return next;
  }

  /** Questions from one topic: a set of up to `most`, or a single one. */
  from(id: string, most: number): Question[] {
    const c = this.c;
    if (SETS[id]) {
      const { items, ...stem } = this.turn(id, () => SETS[id])(c, Math.min(PER_SET, most));
      this.stems.push(stem);
      return items.map(d => finish(d, id, c, this.stems.length - 1));
    }
    let q: Question | null = null;
    for (let i = 0; i < 40; i++) {
      q = finish(this.turn(MADE[id] ? id : `${id}/${c.level}`, () => MADE[id] ?? factGens(id, c.level, c.options))(c), id, c);
      const key = JSON.stringify([q.text, q.lines, q.table, q.figures, q.options[q.answer], q.optionFigures?.[q.answer]]);
      if (!this.seen.has(key)) { this.seen.add(key); break; }
    }
    return [q!];
  }

  /** One section. Its questions are mixed, but a set stays together. */
  section(mix: MixPart[]) {
    const units: Question[][] = [];
    for (const [count, ids] of mix) {
      const order = this.c.r.shuffle(ids.flatMap(sources));
      for (let left = count, i = 0; left > 0; i++) { const unit = this.from(order[i % order.length], left); units.push(unit); left -= unit.length; }
    }
    this.questions.push(...this.c.r.shuffle(units).flat());
  }
}

/** The questions of a paper, a section, or a test on chosen topics. */
export function buildSheet(ref: PaperRef): Sheet {
  const paper = sittingOf(ref);
  if (!paper) return { questions: [], stems: [], sections: [] };
  const deal = new Dealer({ r: new Dice(ref.seed), options: paper.options, level: paper.level });
  const sections = paper.sections.map(s => { const from = deal.questions.length; deal.section(s.mix); return { from, to: deal.questions.length }; });
  return { questions: deal.questions, stems: deal.stems, sections };
}

/** A short practice on one topic, from easy to hard. */
export function practiceSheet(topicId: string, seed: number, size: number): Sheet {
  const { subject } = topic(topicId), hard = subject === 'upsc' || subject === 'ssc' || subject === 'bank';
  const c: Ctx = { r: new Dice(seed), options: subject === 'bank' ? 5 : 4, level: 1 }, deal = new Dealer(c), order = c.r.shuffle(sources(topicId));
  for (let i = 0; deal.questions.length < size; i++) {
    const at = deal.questions.length / size;
    c.level = hard || at >= 0.7 ? 3 : at >= 0.3 ? 2 : 1;
    deal.questions.push(...deal.from(order[i % order.length], size - deal.questions.length));
  }
  return { questions: deal.questions, stems: deal.stems, sections: [{ from: 0, to: deal.questions.length }] };
}
