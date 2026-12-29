// Reads the plain-text notes:
//   # topic id
//   - a point to know (two more spaces make it a sub-point)
//   A how the exams ask it
//   Q a worked question
//   = one step of its answer

import type { TopicNote } from '../types';

export function readNotes(text: string): Record<string, TopicNote> {
  const out: Record<string, TopicNote> = {};
  let now: TopicNote | null = null;
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd(), rest = line.slice(2);
    if (!line) continue;
    if (line.startsWith('# ')) { now = { points: [], asked: '' }; out[rest] = now; continue; }
    if (!now) throw new Error(`A note without a topic: ${line}`);
    if (/^(- | {2}- )/.test(line)) now.points.push(line);
    else if (line.startsWith('A ')) now.asked = rest;
    else if (line.startsWith('Q ')) now.example = { q: rest, steps: [] };
    else if (line.startsWith('= ') && now.example) now.example.steps.push(`${now.example.steps.length + 1}. ${rest}`);
    else throw new Error(`A note line that cannot be read: ${line}`);
  }
  return out;
}
