import type { Sheet } from '@/lib/govt/questions/types';
import { LETTERS } from './QuestionView';

/** The question as plain text, for the tutor. */
export function asText(sheet: Sheet, i: number, chosen: number | null): string {
  const q = sheet.questions[i];
  const stem = q.stem != null ? sheet.stems[q.stem] : undefined;
  const table = (rows?: string[][]) => rows?.map(r => r.join(' | ')).join('\n');
  return [
    'Explain this question to me step by step, in simple words, and show the fastest way to solve it.',
    stem && [stem.title, stem.text, stem.lines?.join('\n'), table(stem.table), stem.chart && `${stem.chart.title}: ${stem.chart.series.map(s => `${s.name}: ${stem.chart!.labels.map((l, k) => `${l} ${s.values[k]}`).join(', ')}`).join('; ')}`].filter(Boolean).join('\n'),
    q.text, q.lines?.join('\n'), table(q.table),
    q.optionFigures ? '(The options are drawings.)' : q.options.map((o, k) => `${LETTERS[k]}. ${o}`).join('\n'),
    `The right answer is ${LETTERS[q.answer]}.${chosen != null && chosen !== q.answer && chosen < q.options.length ? ` I chose ${LETTERS[chosen]}.` : ''}`,
  ].filter(Boolean).join('\n\n');
}
