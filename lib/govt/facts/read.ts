// Reads the fact files. They are plain text, so a fact is quick to add or fix:
//
//   # topic-id
//   P a point to know (shown on the topic page, not asked)
//   A how the exams ask it
//   T title | left head | right head | question with {x} | question back with {x}
//   left ~ right                          rows of the table above
//   S what the statements are about
//   + a true statement
//   - a false statement => the correction, as a full sentence
//   Q question | right | wrong | wrong | wrong | why: optional reason

import type { FactTable, Mcq, StatementSet } from './types';

export interface Pack { tables: FactTable[]; statements: StatementSet[]; mcqs: Mcq[]; points: Record<string, string[]>; asked: Record<string, string> }

export function read(text: string): Pack {
  const pack: Pack = { tables: [], statements: [], mcqs: [], points: {}, asked: {} };
  let topic = '';
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const kind = line[0], rest = line.slice(2).trim(), cells = rest.split('|').map(s => s.trim());
    if (line.includes(' ~ ') || line[1] !== ' ') { row(line); continue; }
    if (kind === '#') { topic = rest; pack.points[topic] ??= []; }
    else if (kind === 'P') pack.points[topic].push(rest);
    else if (kind === 'A') pack.asked[topic] = rest;
    else if (kind === 'T') pack.tables.push({ topic, title: cells[0], heads: [cells[1], cells[2]], rows: [], ask: cells[3] || undefined, back: cells[4] || undefined });
    else if (kind === 'S') pack.statements.push({ topic, about: rest, items: [] });
    else if (kind === '+') pack.statements[pack.statements.length - 1].items.push([rest, true]);
    else if (kind === '-') { const [said, fixed] = rest.split(' => '); if (!fixed) throw new Error(`No correction: ${line}`); pack.statements[pack.statements.length - 1].items.push([said, fixed]); }
    else if (kind === 'Q') { const why = cells[cells.length - 1].startsWith('why: ') ? cells.pop()!.slice(5) : undefined; pack.mcqs.push({ topic, q: cells[0], a: cells[1], wrong: cells.slice(2), why }); }
    else row(line);
  }
  return pack;

  function row(line: string) {
    const [a, b, more] = line.split(' ~ ');
    if (!b || more) throw new Error(`Cannot read: ${line}`);
    pack.tables[pack.tables.length - 1].rows.push([a.trim(), b.trim()]);
  }
}
