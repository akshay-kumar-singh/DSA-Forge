// The note of every topic: written by hand for maths, reasoning, English
// and the parts of one exam; from the fact files for everything else.

import type { TopicNote } from '../types';
import { pointsOf } from '../facts';
import { MATHS } from './maths';
import { REASONING } from './reasoning';
import { ENGLISH } from './english';
import { EXTRA_NOTES } from './extras';
import { readNotes } from './read';

const NOTES: Record<string, TopicNote> = { ...readNotes(MATHS), ...readNotes(REASONING), ...readNotes(ENGLISH), ...readNotes(EXTRA_NOTES) };

export function noteOf(id: string): TopicNote | undefined {
  if (NOTES[id]) return NOTES[id];
  const facts = pointsOf(id);
  return facts && { points: facts.points.map(p => `- ${p}`), asked: facts.asked };
}
