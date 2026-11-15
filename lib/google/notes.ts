// ======================================================
// INTERVIEW PREP — what a notebook note is about
// The Notes tab groups notes by subject. A note keeps the subject
// the user picked; older notes (and new ones until a subject is
// picked) get one worked out from the title — names the app knows
// first (problems, concepts, designs, topics, stories), then
// keywords. Nothing here writes to the saved notes.
// ======================================================

import type { NotebookNote, NoteSubject } from './types';
import { GOOGLE_PROBLEMS, GOOGLE_SECTIONS } from './problems';
import { DESIGN_PROMPTS } from './system-design';
import { CONCEPT_NOTES } from './concepts';
import { STACK_TOPICS } from './stack';
import { STORY_SEEDS } from './behavioural';

export const NOTE_SUBJECTS: { id: NoteSubject; label: string; chip: string }[] = [
  { id: 'design', label: 'System design', chip: 'gp-chip-green' },
  { id: 'dsa', label: 'DSA', chip: 'gp-chip-blue' },
  { id: 'behavioural', label: 'Behavioural', chip: 'gp-chip-purple' },
  { id: 'stack', label: 'Work & Stack', chip: 'gp-chip-teal' },
  { id: 'other', label: 'Other', chip: '' },
];

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Names the app already uses, by subject — checked before any keyword. */
const KNOWN: [NoteSubject, string[]][] = [
  ['dsa', [...Object.keys(GOOGLE_PROBLEMS), ...GOOGLE_SECTIONS.map(s => s.title)].map(norm)],
  ['design', [...CONCEPT_NOTES.map(c => c.title), ...DESIGN_PROMPTS.map(d => d.title)].map(norm)],
  ['stack', STACK_TOPICS.map(t => t.title).map(norm)],
  ['behavioural', STORY_SEEDS.map(s => s.title).map(norm)],
];

const KEYWORDS: [NoteSubject, RegExp][] = [
  ['design', /load ?balanc|cach(e|ing)|\bcdn\b|content delivery|shard|partition|replica|consistent hash|\bcap\b|consistency|message queue|kafka|rabbitmq|\bsqs\b|back ?pressure|rate ?limit|idempoten|indexing|monitoring|\bslos?\b|\bsla\b|latency|throughput|scalab|system design|microservice|api gateway|nosql|availability|distributed/i],
  ['dsa', /array|two ?pointer|sliding window|hash ?map|binary search|\bstack\b|\bqueue\b|linked list|\bheap|top ?k|\btree|\bbst\b|graph|\bbfs\b|\bdfs\b|dijkstra|union ?find|topolog|dynamic programming|\bdp\b|backtrack|\btrie\b|interval|bit manipulation|leetcode|big ?o\b|time complexity|recursion|memoi[sz]/i],
  ['behavioural', /\bstar\b|story|conflict|disagree|feedback|mentor|failure|leadership|tell me about a time|weakness|strength|why (this|the) company/i],
  ['stack', /react|node|express|redis|postgres|prisma|sequelize|mongo|typescript|javascript|next ?js|paywize|bbps|workzen|payment gateway|\bjwt\b|socket|docker|\baws\b|webhook|bullmq|resume/i],
];

function fromText(text: string): NoteSubject | null {
  const t = norm(text);
  if (t.length < 3) return null;
  for (const [subject, names] of KNOWN) if (names.some(n => n.length >= 3 && (t === n || t.includes(n) || (t.length >= 6 && n.includes(t))))) return subject;
  for (const [subject, re] of KEYWORDS) if (re.test(t)) return subject;
  return null;
}

/** A note's subject: the one the user picked, else worked out from its title, then the start of its body. */
export function noteSubject(n: Pick<NotebookNote, 'title' | 'body' | 'subject'>): NoteSubject {
  return n.subject ?? fromText(n.title) ?? fromText(n.body.slice(0, 200)) ?? 'other';
}
