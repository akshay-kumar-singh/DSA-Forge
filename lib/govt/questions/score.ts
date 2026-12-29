// Marks a finished paper by its own rules.

import type { SectionScore } from '../types';
import type { Paper } from '../papers';
import type { Sheet } from './types';

const round = (x: number) => Math.round(x * 100) / 100;

export interface Result {
  sections: SectionScore[];
  marks: number;
  outOf: number;
  /** topic → [answered, right], to add to the running stats */
  topics: Record<string, [number, number]>;
}

/** The option chosen, or null when the question was left (nothing marked, or BPSC's option E). */
export const pickOf = (answers: string, i: number, options: number): number | null => {
  const c = answers[i];
  return c == null || c === '-' || Number(c) >= options ? null : Number(c);
};

export function scoreSheet(paper: Paper, sheet: Sheet, answers: string, spent: number[]): Result {
  const topics: Result['topics'] = {};
  const sections = paper.sections.map((s, k): SectionScore => {
    let right = 0, wrong = 0, left = 0, empty = 0;
    for (let i = sheet.sections[k].from; i < sheet.sections[k].to; i++) {
      const q = sheet.questions[i];
      const pick = pickOf(answers, i, q.options.length);
      if (pick == null) { left++; if ((answers[i] ?? '-') === '-') empty++; continue; }
      const [n, r] = topics[q.topic] ?? [0, 0];
      const ok = pick === q.answer;
      topics[q.topic] = [n + 1, r + (ok ? 1 : 0)];
      if (ok) right++; else wrong++;
    }
    const cut = wrong + (paper.mustMark ? empty : 0);
    return { name: s.name, right, wrong, left, marks: round(right * s.mark - cut * s.cut), outOf: round(s.questions * s.mark), seconds: Math.round(spent[k] ?? 0) };
  });
  const counts = paper.sections.some(s => !s.qualifying) ? sections.filter((_, k) => !paper.sections[k].qualifying) : sections;
  return { sections, topics, marks: round(counts.reduce((n, s) => n + s.marks, 0)), outOf: round(counts.reduce((n, s) => n + s.outOf, 0)) };
}
