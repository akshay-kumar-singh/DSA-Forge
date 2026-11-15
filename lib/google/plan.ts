// ======================================================
// INTERVIEW PREP — the plan as a task queue
//
// "Today" is the first plan day with work left, not the calendar
// date — finishing two days in one evening pulls every projection
// forward by a day.
//
// Rules that shape everything:
//  • never more than TWO DSA problems on a day (a template counts as one);
//  • no bonus problems, no revision re-solves.
//
// Week 0 is three setup days, then buffer days up to the first Monday.
// W1–W5 ran DSA only, one pattern block after another (they were done or
// in progress when the mixed plan arrived, and are laid out exactly as
// before so their ticks keep their meaning).
//
// From W6 on, everything takes turns — the WEEKLY RHYTHM, repeated
// every seven days:
//   1  DSA: two problems
//   2  DSA: one problem + a STAR story
//   3  system design
//   4  DSA: two problems
//   5  DSA: one problem + a short extra (estimation, drills, design review)
//   6  DSA: two problems
//   7  a round: mock interview or code comprehension
// DSA keeps its order (each pattern: theory first, easy → hard, a timed
// set, the two toughest). Design runs concepts → six classics → frontend
// → stretch; one STAR story a week. Things wait until you are ready for
// them (mock loops after the patterns, applications after DSA + the
// classic designs + the stories). When a side has nothing due, that day
// becomes a DSA day. Short check-ins (referral asks, applications, gate
// checks) ride along on the day they come due.
//
// WORK & STACK — questions on your own work and stack (lib/google/stack.ts)
// ride along on days 1 and 4 of every rhythm week, one topic a session, in
// order. They are added after the plan is built, so they never move another
// task, never touch W0–W5, keep the plan's length (and its last date), and
// leave the taper week clear.
//
// Task ids outlive changes to this file: theory, template and post-mortem
// ids name their role (`w05d0-theory`, `w05d5-review`), side tasks have
// their own ids (`sd-classic-2`, `st-7`), and problem tasks complete
// themselves from mastery — so a tick always lands on the same task.
// ======================================================

import type { PlanDay, PlanPhase, PlanTask, PlanWeek, PlanSpecial, GoogleState, TaskItem, TaskKind, GoogleProblem, GoogleSection } from './types';
import { GOOGLE_SECTIONS, GOOGLE_PROBLEMS } from './problems';
import { STORY_SEEDS } from './behavioural';
import { STACK_TOPICS, stackTaskId } from './stack';
import { CONCEPT_DAYS, conceptLinkId } from './concepts';

export const EMPTY_START = '2026-09-20';
const DAY_MS = 86_400_000;

/** The cap: DSA problems (a template counts as one) on any single plan day. */
export const MAX_PER_DAY = 2;
const SETUP_DAYS = 3;
/** The first week of the weekly rhythm. Earlier weeks keep their DSA-only layout. */
const MIX_FROM_WEEK = 6;

/** The template each pattern week introduces on its first day. */
const WEEK_TEMPLATE: Record<number, string> = {
  4: 'Template: Binary Search Bounds',
  5: 'Template: O(1) Queue',
  7: 'Template: MinHeap',
  13: 'Template: UnionFind',
  14: 'Template: Memoise',
  16: 'Template: Trie',
};

export const PLAN_PHASES: PlanPhase[] = [
  {
    id: 'P0', title: 'Setup', weeks: [0, 0],
    gate: ['Resume in XYZ format, a number in every bullet', 'Referral map: 25 named people, nobody contacted yet', 'You can say how mastery and the plan checkboxes connect'],
    gateHelp: [
      'The company reads resumes in XYZ form: "Accomplished X, as measured by Y, by doing Z." Rewrite every bullet that way. Lead with "payment systems" not "frontend"; make the Socket.IO dispute chat a full-stack bullet; make Workzen carry the backend story. Tick this when every bullet has a number and follows XYZ.',
      'Plan tab → referral map. Twenty-five real names: college seniors now at the company, ex-colleagues who moved, maintainers of repos you contributed to, local dev-meetup regulars, engineers there who are active on LinkedIn or X. The plan schedules the asks later, once DSA and the classic designs are nearly done — mapping now, contacting later.',
      'Mastered checkbox = the problem is solved. No day holds more than two problems. Problem tasks tick themselves when every problem under them is mastered; the rest you tick by hand. When a whole day is done, Today moves on and the ready date comes forward.',
    ],
  },
  {
    id: 'P1', title: 'Pattern foundations', weeks: [1, 8],
    gate: ['An unseen medium from patterns 1–7, solved optimally and cleanly, talking aloud, in under 30 minutes — three times in a row on different days', 'Binary-search bounds, the O(1) queue and MinHeap written from memory in under 5 minutes each'],
    gateHelp: [
      'Unseen means you have never solved it, and every problem in W1–W7 is on your plan — so take a medium from those patterns that you have not done, from LeetCode (Sum of Subarray Minimums, Find the Duplicate Number, Top K Frequent Words); paste it into the Practice Lab to run it here. Thirty-minute timer, no coach, out loud. It counts only if it is optimal, clean and on time — three runs on three different days in a row; a miss resets the count.',
      'The three templates introduced in weeks 4, 5 and 7. Blank editor, timer, no notes. If one takes longer than five minutes, rewrite it daily until it does not.',
    ],
  },
  {
    id: 'P2', title: 'The hard core — trees, graphs, DP', weeks: [9, 16],
    gate: ['Any unseen medium from any pattern in under 30 minutes', 'Any graph problem in under 25', 'A 2-D DP problem solved without looking up the recurrence', 'UnionFind, memoise and Trie written from memory in under 5 minutes each'],
    gateHelp: [
      'Same standard as Gate 1, from any pattern: a medium you have not solved (from LeetCode — the Practice Lab runs it), 30 minutes, optimal, clean, out loud.',
      'A graph medium you have not solved — Open the Lock, Keys and Rooms or Path With Minimum Effort on LeetCode — under 25 minutes including the dry run.',
      'A 2-D DP problem you have not seen — Distinct Subsequences, Unique Paths II or Dungeon Game on LeetCode. Write the recurrence yourself before coding: no notes, no search. If you had to look it up, it does not count.',
      'The three templates introduced in weeks 13, 14 and 16. Blank editor, timer, no notes.',
    ],
  },
  {
    id: 'P3', title: 'Design, behavioural, and the door', weeks: [17, 22],
    gate: ['A cold system-design prompt driven confidently for 45 minutes', 'Twelve STAR stories delivered in two minutes each without notes', 'Applications submitted and at least three referrals in flight'],
    gateHelp: [
      'Mocks tab → design mock (random prompt you have not practised). You drive all six phases, pin numbers, draw it, and the interviewer grades hire-level (≥ 3.0).',
      'Behavioural tab: all 12 stories learned — the model story made true to you, or your own version — then told aloud with the 2:00 timer, without reading them. Record yourself once and listen back.',
      'Outside the app: applications to Software Engineer II reqs are in (not before the day the plan sends them), and at least three referral asks have turned into actual referrals.',
    ],
  },
  {
    id: 'P4', title: 'Interview mode', weeks: [23, 26],
    gate: ['Four consecutive mock rounds at a hire-equivalent standard, judged by someone who is not you', 'Every Work & Stack topic learned, and your pitch and two Paywize deep dives said aloud without notes'],
    gateHelp: [
      'The Mocks tab tracks your hire-level streak (score ≥ 3.0, four in a row). The AI interviewer counts, but a real person — a friend who interviews, or a paid mock — is the honest version. Mixed round types are fine.',
      'Work & Stack tab: every topic marked learned. Then, with the answers hidden: "Tell me about yourself" in 90 seconds, and two Paywize topics (say the rate limiter and the workers) end to end — the interviewer\'s follow-ups included. Use the tab\'s Interview me to check.',
    ],
  },
];

/** Index = week number. Pattern weeks are blocks; woven weeks have no days of their own — their work runs through the weekly rhythm. */
export const PLAN_WEEKS: PlanWeek[] = [
  { week: 0, phase: 'P0', theme: 'Setup', detail: 'Three short days: learn how the app runs the plan, fix the resume, map the referral network. Week 1 starts on the first Monday after.', sections: [],
    specials: [
      { day: 0, kind: 'admin', text: 'How this app runs the plan — five minutes, then you never think about it again.', items: [
        { label: 'Mastered checkbox = solved', sub: 'tick it in the DSA sidebar when a problem is solved optimally, out loud', link: { tab: 'dsa' } },
        { label: 'Never more than two problems a day', sub: 'DSA, design, stories and rounds take turns every week' },
        { label: 'Problem tasks tick themselves', sub: 'master every problem under a task and it completes; tick the rest by hand' },
        { label: 'Six JavaScript templates, one per pattern week', sub: 'binary-search bounds (W4), O(1) queue (W5), MinHeap (W7), UnionFind (W13), memoise (W14), Trie (W16)', link: { tab: 'dsa', section: 'toolkit' } },
      ] },
      { day: 1, kind: 'admin', text: 'Rewrite the resume in XYZ form: "Accomplished X, as measured by Y, by doing Z." (in your resume doc)', items: [
        { label: 'Lead with "payment systems", not "frontend"', sub: 'Collections, Payouts, Connected Banking, BBPS are systems' },
        { label: 'Make the Socket.IO dispute chat a full-stack bullet', sub: 'it has a server, connection state and rooms — say so' },
        { label: 'Make Workzen carry the backend story', sub: 'job pipeline, webhooks, multi-tenant isolation, external API' },
        { label: 'Every bullet gets a number', sub: '30%, 35%, 5,000 MAU — you already have them' },
      ] },
      { day: 2, kind: 'outreach', text: 'Map the referral network: 25 named people in the referral map. Do not contact anyone yet — the plan schedules the asks and the applications later, once you are nearly ready (a rejection means a 6–12 month cooldown).', link: { tab: 'plan', id: 'outreach' }, items: [
        { label: 'College seniors now at the company' }, { label: 'Ex-colleagues who moved' }, { label: 'Maintainers of repos you have contributed to' }, { label: 'Local dev-meetup regulars' }, { label: 'Engineers there who are active on LinkedIn or X' },
      ] },
    ] },
  { week: 1, phase: 'P1', block: true, theme: 'Arrays, two pointers, prefix sums', detail: 'In-place manipulation, partitioning, sorted-array pairs.', sections: ['arrays'] },
  { week: 2, phase: 'P1', block: true, theme: 'Sliding window', detail: 'Fixed and variable size. The "longest/shortest such that" family.', sections: ['sliding-window'] },
  { week: 3, phase: 'P1', block: true, theme: 'Hashing, frequency maps, strings', detail: 'Anagrams, grouping, substring problems. Very high yield.', sections: ['hashing'] },
  { week: 4, phase: 'P1', block: true, theme: 'Binary search', detail: 'Classic, on rotated arrays, and — most importantly — on the answer space. Template: lower/upper bound.', sections: ['binary-search'] },
  { week: 5, phase: 'P1', block: true, theme: 'Stacks, monotonic stack, queues', detail: 'Next-greater, histograms, parsing with a stack. Template: the O(1) queue.', sections: ['stacks'] },
  { week: 6, phase: 'P1', block: true, theme: 'Linked lists, fast & slow pointers', detail: 'Reversal, cycles, merge, reorder, LRU — with design, stories and rounds taking turns.', sections: ['linked-list'] },
  { week: 7, phase: 'P1', block: true, theme: 'Heaps & top-K', detail: 'K-way merge, streaming median, scheduling. Template: MinHeap.', sections: ['heaps'] },
  { week: 8, phase: 'P1', woven: true, theme: 'Deload & consolidate', detail: 'Woven in: the first mock, the first comprehension round and the Gate 1 check arrive through the weekly rhythm.', sections: [] },
  { week: 9, phase: 'P2', block: true, theme: 'Binary trees', detail: 'All traversals recursive and iterative, depth, path sums, diameter.', sections: ['trees'] },
  { week: 10, phase: 'P2', block: true, theme: 'BSTs & tree construction', detail: 'Validation, LCA, serialise/deserialise, build from traversals.', sections: ['bst'] },
  { week: 11, phase: 'P2', block: true, theme: 'Backtracking', detail: 'Subsets, permutations, combinations, N-queens, word search.', sections: ['backtracking'] },
  { week: 12, phase: 'P2', block: true, theme: 'Graphs I — BFS/DFS', detail: 'Grids and adjacency lists, components, multi-source BFS.', sections: ['graphs-1'] },
  { week: 13, phase: 'P2', block: true, theme: 'Graphs II', detail: 'Topological sort, Union-Find, Dijkstra, minimum spanning tree. Template: UnionFind.', sections: ['graphs-2'] },
  { week: 14, phase: 'P2', block: true, theme: 'DP I — one dimension', detail: 'Climbing stairs, house robber, coin change, LIS, word break. This is where people quit. It clicks. Keep going. Template: memoise.', sections: ['dp-1'] },
  { week: 15, phase: 'P2', block: true, theme: 'DP II — two dimensions', detail: 'Grid paths, edit distance, LCS, knapsack, interval DP.', sections: ['dp-2'] },
  { week: 16, phase: 'P2', block: true, theme: 'Tries, bit manipulation, intervals', detail: 'Template: Trie. The last pattern — mock loop #1 and the Gate 2 check follow.', sections: ['tries-bits-intervals'] },
  { week: 17, phase: 'P3', woven: true, theme: 'System design fundamentals', detail: 'Woven in: one design day every week, starting with four concept days.', sections: [] },
  { week: 18, phase: 'P3', woven: true, theme: 'Six classic backend designs', detail: 'Woven in: the design day works through the six classics after the concepts.', sections: [] },
  { week: 19, phase: 'P3', block: true, theme: 'Frontend drills — the vanilla-JS set', detail: 'Debounce, throttle, promises, emitter… two a day, between the frontend design runs.', sections: ['frontend-drills'] },
  { week: 20, phase: 'P3', woven: true, theme: 'Behavioural + applications', detail: 'Woven in: one STAR story a week; applications go out once DSA, the classic designs and the stories are ready.', sections: [] },
  { week: 21, phase: 'P3', block: true, theme: 'Company flavour', detail: 'Open-ended problems, layered follow-ups, design-and-implement hybrids, hard problems — the whole section as one block.', sections: ['google-flavour'] },
  { week: 22, phase: 'P3', woven: true, theme: 'Full mock loop #2', detail: 'Woven in: the round day runs the mock loops as soon as you are ready for them.', sections: [] },
  { week: 23, phase: 'P4', woven: true, theme: 'Timed problems', detail: 'Woven in: every pattern ends with a timed set, and the round day runs mocks.', sections: [] },
  { week: 24, phase: 'P4', woven: true, theme: 'Company-tagged problems', detail: 'Now part of W21 — the whole Company-flavour section is one block.', sections: [] },
  { week: 25, phase: 'P4', tail: 'interview', theme: 'Interview mode', detail: 'After the last DSA block: the remaining design runs, the final mock loop and the last story work.', sections: [] },
  { week: 26, phase: 'P4', tail: 'taper', theme: 'Taper', detail: 'Reread your design docs, run the loop-day checklist, sleep properly. You are ready.', sections: [] },
];

/** The shape of every week from W6 on (see the header). */
type SideStream = 'design' | 'story' | 'extra' | 'round';
export const WEEKLY_RHYTHM: readonly { dsa: number; side?: SideStream; label: string }[] = [
  { dsa: 2, label: 'DSA — two problems + a Work & Stack session' },
  { dsa: 1, side: 'story', label: 'DSA — one problem + a STAR story' },
  { dsa: 0, side: 'design', label: 'System design' },
  { dsa: 2, label: 'DSA — two problems + a Work & Stack session' },
  { dsa: 1, side: 'extra', label: 'DSA — one problem + a short extra' },
  { dsa: 2, label: 'DSA — two problems' },
  { dsa: 0, side: 'round', label: 'A round — mock or code comprehension' },
];
/**
 * When a day's side has nothing due, its partner of the same weight steps in before the day falls back
 * to DSA — but only while that partner is not ahead of DSA, so everything moves forward together.
 */
const PARTNER: Record<SideStream, SideStream> = { story: 'extra', extra: 'story', design: 'round', round: 'design' };
/** How far (as a share of its stream) a partner may run ahead of DSA. 0.1 keeps every run of DSA-only days to three. */
const PACE_MARGIN = 0.1;

// ── The side streams (everything that is not a DSA problem), in order ──
/** What the plan has placed before the day being built: the next DSA block still to come, and the side tasks already given a day. */
interface Progress { block: number; done: ReadonlySet<string> }
interface SideTask extends PlanSpecial {
  id: string;
  stream: SideStream | 'addon';
  kind: TaskKind;
  count?: number;
  /** Not before this is true (judged on earlier days only) */
  need?: (p: Progress) => boolean;
  /** A task that must follow on the very next day (the second half of a mock loop) */
  then?: string;
  /** Belongs to the taper week */
  taper?: boolean;
}
const done = (p: Progress, ...ids: string[]) => ids.every(i => p.done.has(i));
/** Every DSA block up to and including week w has been placed. */
const dsaPast = (p: Progress, w: number) => p.block > w;

const CONCEPTS = ['load balancing, caching & eviction, CDN', 'SQL vs NoSQL, sharding, consistent hashing, replication', 'CAP & consistency models, message queues, back-pressure', 'rate limiting, idempotency, indexing, monitoring & SLOs'];
const CLASSICS: [string, string][] = [['url-shortener', 'URL shortener'], ['rate-limiter', 'Rate limiter'], ['news-feed', 'News feed'], ['chat', 'Chat / messaging'], ['notifications', 'Notification system'], ['web-crawler', 'Web crawler']];
const FRONTEND: [string, string][] = [['fe-typeahead', 'typeahead component'], ['fe-feed', 'infinite feed'], ['fe-chat', 'chat client']];
const STRETCH: [string, string, string?][] = [
  ['payments', 'Payment system', 'Your day job; lead with what you have actually debugged.'], ['distributed-cache', 'Distributed cache'], ['job-scheduler', 'Distributed job scheduler'],
  ['autocomplete', 'Search autocomplete', 'Your Trie template, at scale.'], ['file-storage', 'Cloud file sync'], ['metrics', 'Metrics & monitoring'], ['collab-editing', 'Collaborative document editing'], ['video-streaming', 'Video streaming'],
];

const SIDE: SideTask[] = [
  // System design — strictly in this order
  // Each concept day opens its first note (lib/google/concepts.ts); the task's items list the day's notes.
  ...CONCEPTS.map((c, i): SideTask => ({ id: `sd-concept-${i + 1}`, stream: 'design', kind: 'design', text: `System design concepts (${i + 1} of 4): ${c} — read the note on each, then explain each one aloud in two minutes without looking.`, link: { tab: 'design', id: conceptLinkId(CONCEPT_DAYS[i][0].id) } })),
  ...CLASSICS.map(([id, t], i): SideTask => ({ id: `sd-classic-${i + 1}`, stream: 'design', kind: 'design', text: `Design: ${t} — full 45-minute run + written design doc.`, link: { tab: 'design', id } })),
  ...FRONTEND.map(([id, t], i): SideTask => ({ id: `sd-fe-${i + 1}`, stream: 'design', kind: 'design', text: `Frontend design: ${t} — full run + doc.`, link: { tab: 'design', id } })),
  ...STRETCH.map(([id, t, note], i): SideTask => ({ id: `sd-stretch-${i + 1}`, stream: 'design', kind: 'design', text: `Design: ${t} — full 45-minute run + doc.${note ? ` ${note}` : ''}`, link: { tab: 'design', id } })),

  // Short extras — the first one that is ready
  { id: 'ex-estimate-1', stream: 'extra', kind: 'design', text: 'Estimation drill: QPS, storage/year, bandwidth for five random scenarios until the arithmetic is instant (Design tab → Estimate).', link: { tab: 'design', id: 'estimate' }, need: p => done(p, 'sd-concept-1') },
  { id: 'ex-writeup', stream: 'extra', kind: 'design', text: 'Write one design up properly in the design doc panel.', link: { tab: 'design', id: 'rate-limiter' }, need: p => done(p, 'sd-classic-2') },
  { id: 'ex-estimate-2', stream: 'extra', kind: 'design', text: 'Estimation drill, round 2 — five new scenarios, all four numbers within ±25%.', link: { tab: 'design', id: 'estimate' }, need: p => done(p, 'sd-classic-3') },
  { id: 'ex-review', stream: 'extra', kind: 'design', text: 'Review all six classic design docs — fix the weakest section in each.', link: { tab: 'design' }, need: p => done(p, 'sd-classic-6') },
  { id: 'ex-components', stream: 'extra', kind: 'design', text: 'Component drills in a scratch HTML file: modal with focus trap, accordion, toast queue, virtualised list.', need: p => done(p, 'sd-fe-1') },
  { id: 'ex-a11y-1', stream: 'extra', kind: 'design', text: 'Accessibility, part 1 of 2: semantic HTML, ARIA, focus management, keyboard-only flows. Rebuild one component accessibly.', need: p => done(p, 'sd-fe-3') },
  { id: 'ex-a11y-2', stream: 'extra', kind: 'design', text: 'Accessibility, part 2 of 2: audit your own projects with a screen reader. Fix three things.', need: p => done(p, 'ex-a11y-1') },
  { id: 'ex-reread', stream: 'extra', kind: 'design', text: 'Reread every design doc you wrote (30 min) — the six classics, the frontend three and the stretch prompts. No new runs.', link: { tab: 'design' }, need: p => done(p, `sd-stretch-${STRETCH.length}`), taper: true },

  // Behavioural — strictly in this order: one STAR story at a time
  ...STORY_SEEDS.map((s, i): SideTask => ({ id: `st-${i + 1}`, stream: 'story', kind: 'behavioural', count: 1, text: `STAR story ${i + 1} of ${STORY_SEEDS.length} — ${s.title}: read the model story, make every detail true to you, then tell it aloud in two minutes.`, link: { tab: 'behavioural', id: s.id } })),
  { id: 'bh-rehearse', stream: 'story', kind: 'behavioural', text: `Rehearse all ${STORY_SEEDS.length} stories to two minutes each, timed. Record yourself. Listen back.`, link: { tab: 'behavioural' } },
  { id: 'bh-fix', stream: 'story', kind: 'behavioural', text: 'Fix the two weakest stories from the behavioural mock.', link: { tab: 'behavioural' }, need: p => done(p, 'rd-bmock') },
  { id: 'bh-refine', stream: 'story', kind: 'behavioural', text: 'Refine the behavioural stories from the loop feedback.', link: { tab: 'behavioural' }, need: p => done(p, 'rd-loop3b') },

  // Rounds — the first one that is ready, in this order
  { id: 'rd-comp-1', stream: 'round', kind: 'comprehension', text: 'Code comprehension #1 (60 min) — an unfamiliar multi-file codebase with one planted bug. Read it, write your hypothesis BEFORE you open the assistant, then fix it.', link: { tab: 'comprehension', id: 'orders-pagination' } },
  { id: 'rd-mock-1', stream: 'round', kind: 'mock', text: 'Mock interview — one 45-minute coding round on a pattern you have finished (pick the section in the Mocks tab).', link: { tab: 'mocks', kind: 'coding' } },
  { id: 'rd-comp-2', stream: 'round', kind: 'comprehension', text: 'Code comprehension #2 (60 min). Same shape: hypothesis first, then the fix, then the follow-up feature.', link: { tab: 'comprehension', id: 'catalog-cache' }, need: p => done(p, 'rd-comp-1') && dsaPast(p, 11) },
  { id: 'rd-dmock', stream: 'round', kind: 'mock', text: 'Design mock — a random prompt, 45 minutes, graded.', link: { tab: 'mocks', kind: 'design' }, need: p => done(p, `sd-classic-${CLASSICS.length}`) },
  { id: 'rd-loop1a', stream: 'round', kind: 'mock', text: 'Full mock loop #1, part 1 — two 45-minute coding rounds, back to back.', link: { tab: 'mocks', kind: 'coding' }, need: p => dsaPast(p, 16), then: 'rd-loop1b' },
  { id: 'rd-loop1b', stream: 'round', kind: 'mock', text: 'Full mock loop #1, part 2 — one coding round and one behavioural round.', link: { tab: 'mocks', kind: 'behavioural' }, need: p => done(p, 'rd-loop1a') },
  { id: 'rd-comp-3', stream: 'round', kind: 'comprehension', text: 'Code comprehension #3 (60 min) — the loop round: read, hypothesise, fix, extend.', link: { tab: 'comprehension', id: 'inventory-race' }, need: p => done(p, 'rd-loop1b') },
  { id: 'rd-bmock', stream: 'round', kind: 'mock', text: 'Behavioural mock: 4 questions with the AI interviewer.', link: { tab: 'mocks', kind: 'behavioural' }, need: p => done(p, 'bh-rehearse') },
  { id: 'rd-comp-4', stream: 'round', kind: 'comprehension', text: 'Code comprehension #4 (60 min) — a hard one. Aim for a hypothesis inside 20 minutes.', link: { tab: 'comprehension', id: 'search-debounce' }, need: p => done(p, 'rd-comp-3') },
  { id: 'rd-loop2a', stream: 'round', kind: 'mock', text: 'Full mock loop #2, part 1 — two coding rounds, with a real person if you can, else the AI interviewer.', link: { tab: 'mocks', kind: 'coding' }, need: p => done(p, 'rd-loop1b', 'rd-bmock', `sd-classic-${CLASSICS.length}`), then: 'rd-loop2b' },
  { id: 'rd-loop2b', stream: 'round', kind: 'mock', text: 'Full mock loop #2, part 2 — one coding, one system design and one behavioural round.', link: { tab: 'mocks', kind: 'design' }, need: p => done(p, 'rd-loop2a') },
  { id: 'rd-mock-a', stream: 'round', kind: 'mock', text: 'Mock — one coding round.', link: { tab: 'mocks', kind: 'coding' }, need: p => done(p, 'rd-loop2b') },
  { id: 'rd-comp-5', stream: 'round', kind: 'comprehension', text: 'Code comprehension #5 (60 min) — full difficulty, graded. Drive all four phases: read, fix, feature, optimise.', link: { tab: 'comprehension', id: 'batch-worker' }, need: p => done(p, 'rd-comp-4', 'rd-loop2b') },
  { id: 'rd-mock-b', stream: 'round', kind: 'mock', text: 'Mock — coding or design.', link: { tab: 'mocks', kind: 'design' }, need: p => done(p, 'rd-mock-a') },
  { id: 'rd-loop3a', stream: 'round', kind: 'mock', text: 'Full mock loop #3, part 1 — two coding rounds.', link: { tab: 'mocks', kind: 'coding' }, need: p => p.block === Infinity && done(p, 'rd-mock-b'), then: 'rd-loop3b' },
  { id: 'rd-loop3b', stream: 'round', kind: 'mock', text: 'Full mock loop #3, part 2 — one coding, one design and one behavioural round.', link: { tab: 'mocks', kind: 'behavioural' }, need: p => done(p, 'rd-loop3a') },
  { id: 'rd-checklist', stream: 'round', kind: 'admin', text: 'Loop-day checklist (roadmap §6) — run through it the night before every onsite.', taper: true, need: p => done(p, 'rd-loop3b', 'ex-reread'), items: [
    { label: 'Sleep 8 hours; no new material after 6 pm' },
    { label: 'Morning: two easy warm-ups from the toolkit, out loud, 10 minutes each', link: { tab: 'dsa', section: 'toolkit' } },
    { label: 'Reread your notes for the 16 patterns — trigger lines only, not solutions', link: { tab: 'dsa', section: 'arrays', theory: true } },
    { label: 'Reread the 12 STAR stories once; say the two weakest aloud', link: { tab: 'behavioural' } },
    { label: 'Reread your Work & Stack answers; say your pitch and one Paywize deep dive aloud', link: { tab: 'stack' } },
    { label: 'Three questions ready for each interviewer (team, on-call, how L3s grow)' },
    { label: 'Environment: camera, mic, quiet room, water, shared doc / editor tested' },
  ] },

  // Short check-ins — they ride along on the first day they are due
  ...[1, 2, 3, 4].map((k): SideTask => ({ id: `ao-asks-${k}`, stream: 'addon', kind: 'outreach', text: `Referral asks ${k * 4 - 3}–${k * 4}: one specific req, a two-line XYZ summary, and "would you be comfortable referring me?" Log every reply in the referral map.`, link: { tab: 'plan', id: 'outreach' }, need: p => dsaPast(p, 13) && done(p, `sd-classic-${CLASSICS.length}`) && (k === 1 || done(p, `ao-asks-${k - 1}`)) })),
  { id: 'ao-apply', stream: 'addon', kind: 'apply', text: 'APPLICATIONS GO OUT: Software Engineer II reqs (Payments first). Referral + direct application in the same week — log each one.', link: { tab: 'plan', id: 'outreach' }, need: p => done(p, 'ao-asks-4', `st-${STORY_SEEDS.length}`) && dsaPast(p, 16) },
  { id: 'ao-log', stream: 'addon', kind: 'outreach', text: 'Confirm every application and referral is logged in the tracker.', link: { tab: 'plan', id: 'outreach' }, need: p => done(p, 'ao-apply') },
  { id: 'ao-gate-1', stream: 'addon', kind: 'admin', text: 'Gate 1 check: three unseen mediums from patterns 1–7 in under 30 minutes each, on different days; the three templates from memory.', link: { tab: 'plan' }, need: p => dsaPast(p, 7) && done(p, 'rd-mock-1') },
  { id: 'ao-gate-2', stream: 'addon', kind: 'admin', text: 'Gate 2 check: any unseen medium < 30 min; any graph < 25 min; a 2-D DP without looking up the recurrence; the three templates from memory.', link: { tab: 'plan' }, need: p => done(p, 'rd-loop1b') },
  { id: 'ao-gate-3', stream: 'addon', kind: 'admin', text: 'Gate 3 check: cold design prompt driven for 45 min; 12 stories at two minutes without notes; applications in and ≥3 referrals in flight.', link: { tab: 'plan' }, need: p => done(p, 'rd-loop2b', 'ao-apply', 'bh-rehearse') },
  { id: 'ao-gate-4', stream: 'addon', kind: 'admin', text: 'Gate 4 check: four consecutive mock rounds at a hire-equivalent standard, judged by someone who is not you. Reread roadmap §6.', link: { tab: 'plan' }, taper: true, need: p => done(p, 'rd-checklist', 'bh-refine') },
];

export function phaseOf(week: number): PlanPhase {
  return PLAN_PHASES.find(ph => week >= ph.weeks[0] && week <= ph.weeks[1]) ?? PLAN_PHASES[0];
}

// ── Date helpers (local-time, date-only) ────────────
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}
export function toISODate(d: Date): string {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
export function addDays(d: Date, n: number): Date {
  const x = new Date(d); x.setDate(x.getDate() + n); return x;
}
export function startOfToday(): Date {
  const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
export function fmtDate(d: Date, withYear = false): string {
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', ...(withYear ? { year: 'numeric' } : {}) });
}

// ── Ordering ────────────────────────────────────────
// Deterministic and state-free: the same start date always yields the
// same day → task map, so Today never shuffles under you. Live state only
// decorates it (✓ when mastered) — see lib/google/today.ts.
const DIFF_RANK = { easy: 0, medium: 1, hard: 2 } as const;
const diffLabel = (d: GoogleProblem['difficulty']) => d === 'easy' ? 'E' : d === 'medium' ? 'M' : 'H';
/** Easy → medium → hard, keeping the section's own order inside each difficulty. */
const byDifficulty = (ps: GoogleProblem[]) =>
  ps.map((p, i) => ({ p, i })).sort((a, b) => DIFF_RANK[a.p.difficulty] - DIFF_RANK[b.p.difficulty] || a.i - b.i).map(x => x.p);

/** Problems per day for `slots` items at two a day; an odd count makes the first day the light one. */
function perDay(slots: number): number[] {
  const counts = Array<number>(Math.max(1, Math.ceil(slots / MAX_PER_DAY))).fill(MAX_PER_DAY);
  counts[0] = slots === 0 ? 0 : slots % MAX_PER_DAY || MAX_PER_DAY;
  return counts;
}

// ── Task generation ─────────────────────────────────
type DraftTask = Omit<PlanTask, 'day'>;
const pad2 = (n: number) => String(n).padStart(2, '0');
const problemItem = (p: GoogleProblem, s: GoogleSection): TaskItem => ({
  label: p.name,
  sub: [diffLabel(p.difficulty), p.note ? p.note.split('. ')[0] : ''].filter(Boolean).join(' · '),
  link: { tab: 'dsa', section: s.id, problem: p.name },
});
const toolkitItem = (name: string): TaskItem => ({ label: name, sub: GOOGLE_PROBLEMS[name]?.note?.split('. ')[0] ?? '', link: { tab: 'dsa', section: 'toolkit', problem: name } });
/** Timed problems open as a coding round in the Mocks tab (timer, interviewer, no coach). */
const asTimedRounds = (items: TaskItem[], minutes: number): TaskItem[] =>
  items.map(i => ({ ...i, sub: [i.sub, `${minutes} min`].filter(Boolean).join(' · '), link: { tab: 'mocks', kind: 'coding', problem: i.link!.problem } }));
const two = (n: number, one: string, many: string) => (n === 1 ? one : many);

/**
 * A pattern's days, in the shape every pattern shares: theory on the first
 * day (with the week's template, which takes one of its two slots), then
 * two problems a day in the order given, a timed set on the last day but
 * one and the two toughest on the last. W1–W5 use these days as they are;
 * from W6 on the weekly rhythm spreads the same tasks over more days.
 */
function patternDays(w: number, week: PlanWeek, sec: GoogleSection, problems: GoogleProblem[]): DraftTask[][] {
  const id = (d: number, k: string) => `w${pad2(w)}d${d}-${k}`;
  const tmpl = WEEK_TEMPLATE[w];
  const counts = perDay(problems.length + (tmpl ? 1 : 0));
  if (tmpl) counts[0] -= 1;
  const n = counts.length;
  const days: DraftTask[][] = [];
  let at = 0;
  for (let d = 0; d < n; d++) {
    const items = problems.slice(at, at + counts[d]).map(p => problemItem(p, sec));
    at += counts[d];
    const tasks: DraftTask[] = [];
    if (d === 0) {
      tasks.push({ id: id(0, 'theory'), week: w, kind: 'theory', sectionId: sec.id, text: `Theory (1 hr) — ${week.theme}: read the pattern notes, then rewrite the trigger condition and the code shape in your own words.`, link: { tab: 'dsa', section: sec.id, theory: true } });
      if (tmpl) tasks.push({ id: id(0, 'tmpl'), week: w, kind: 'template', sectionId: 'toolkit', items: [toolkitItem(tmpl)], text: `This week's template — write ${tmpl.replace('Template: ', '')} in the Toolkit section, then use it in every problem this week. It is one of today's two.`, link: { tab: 'dsa', section: 'toolkit', problem: tmpl } });
    }
    if (items.length && n >= 3 && d === n - 2) {
      tasks.push({ id: id(d, 'timed'), week: w, kind: 'timed', count: items.length, sectionId: sec.id, items: asTimedRounds(items, 35), text: `Timed set — ${two(items.length, 'one problem', 'two problems')}, 35 minutes each, out loud, no help: each pill opens a graded round.`, link: { tab: 'mocks', kind: 'coding' } });
      // Role id (always d5, whatever day the set lands on) — keeps ticks from earlier plans
      tasks.push({ id: id(5, 'review'), week: w, kind: 'drill', text: "Post-mortem the set: for each miss, write the trigger you failed to fire in that problem's notes." });
    } else if (items.length && n >= 2 && d === n - 1) {
      tasks.push({ id: id(d, 'hard'), week: w, kind: 'solve', count: items.length, sectionId: sec.id, items, text: `Finish the pattern — the ${two(items.length, 'toughest problem', 'two toughest')}, at full stretch. No timer: get ${two(items.length, 'it', 'them')} optimal and clean, then say the follow-up you would expect.`, link: { tab: 'dsa', section: sec.id } });
    } else if (items.length) {
      tasks.push({ id: id(d, 'solve'), week: w, kind: 'solve', count: items.length, sectionId: sec.id, items, text: `Solve ${items.length} from "${week.theme}", in order, always out loud.`, link: { tab: 'dsa', section: sec.id } });
    }
    days.push(tasks);
  }
  return days;
}

function pushSpecials(w: number, d: number, specials: PlanSpecial[], tasks: DraftTask[]) {
  for (const sp of specials) {
    const kind: PlanTask['kind'] = sp.kind ?? (/referral|asks/i.test(sp.text) ? 'outreach' : /APPLICATIONS/.test(sp.text) ? 'apply' : 'special');
    tasks.push({ id: `w${pad2(w)}d${d}-sp${tasks.length}`, week: w, kind, text: sp.text, link: sp.link, sectionId: sp.link?.section, items: sp.items });
  }
}

/** Days in week 0 for a given start: the setup days, then buffer days up to the first Monday. */
export function week0Length(planStartISO: string): number {
  const afterSetup = addDays(parseISODate(planStartISO), SETUP_DAYS);
  return SETUP_DAYS + ((8 - afterSetup.getDay()) % 7);
}

/** One piece of the DSA stream in the mixed weeks: a theory/template/timed/hard task, or a single problem to solve. */
interface DsaUnit { week: number; slots: number; task?: DraftTask; review?: DraftTask; solve?: { item: TaskItem; sec: string; theme: string } }

/** Build the full plan-day queue for a given start date. Deterministic; cheap to recompute. */
export function buildPlan(planStartISO: string): PlanDay[] {
  const start = parseISODate(planStartISO);
  const sectionById = new Map(GOOGLE_SECTIONS.map(s => [s.id, s]));
  const days: PlanDay[] = [];
  const perWeek = new Map<number, number>();
  const push = (week: number, tasks: DraftTask[]) => {
    const i = days.length;
    const d = perWeek.get(week) ?? 0;
    perWeek.set(week, d + 1);
    const list: DraftTask[] = tasks.length ? tasks : [{ id: `w${pad2(week)}d${d}-rest`, week, kind: 'rest', text: 'Rest day — nothing scheduled. Sleep is part of the plan; if you are ahead, tick it and keep going.' }];
    days.push({ day: i, week, date: addDays(start, i), tasks: list.map(t => ({ ...t, day: i })) });
  };

  // Week 0 — setup days, then buffer days up to the first Monday
  const w0 = week0Length(planStartISO);
  const monday = addDays(start, w0);
  for (let d = 0; d < w0; d++) {
    const tasks: DraftTask[] = [];
    if (d >= SETUP_DAYS) tasks.push({ id: `w00d${d}-buffer`, week: 0, kind: 'rest', text: `Buffer — rest, or get ahead: anything you master in the Arrays section now is already ticked when week 1 starts on ${fmtDate(monday)}.`, link: { tab: 'dsa', section: 'arrays' } });
    pushSpecials(0, d, (PLAN_WEEKS[0].specials ?? []).filter(sp => sp.day === d), tasks);
    push(0, tasks);
  }

  // W1–W5 — one DSA block after another, exactly as they were laid out
  for (let w = 1; w < MIX_FROM_WEEK; w++) {
    const week = PLAN_WEEKS[w];
    const sec = week.sections[0] ? sectionById.get(week.sections[0]) : undefined;
    if (week.block && sec) for (const tasks of patternDays(w, week, sec, byDifficulty(sec.problems))) push(w, tasks);
  }

  // ── W6 on — the weekly rhythm ──
  // The DSA stream: every later block's tasks in order, solve tasks split into single problems.
  const units: DsaUnit[] = [];
  for (let w = MIX_FROM_WEEK; w < PLAN_WEEKS.length; w++) {
    const week = PLAN_WEEKS[w];
    const sec = week.block && week.sections[0] ? sectionById.get(week.sections[0]) : undefined;
    if (!sec) continue;
    for (const tasks of patternDays(w, week, sec, byDifficulty(sec.problems))) for (const t of tasks) {
      if (t.kind === 'drill') { units[units.length - 1].review = t; continue; }
      if (t.kind === 'solve' && t.id.endsWith('-solve')) { for (const item of t.items ?? []) units.push({ week: w, slots: 1, solve: { item, sec: sec.id, theme: week.theme } }); continue; }
      units.push({ week: w, slots: t.kind === 'theory' ? 0 : t.items?.length ?? 0, task: t });
    }
  }
  const queues: Record<SideStream | 'addon', SideTask[]> = { design: [], story: [], extra: [], round: [], addon: [] };
  for (const t of SIDE) queues[t.stream].push(t);
  const sizeOf = Object.fromEntries(Object.entries(queues).map(([k, q]) => [k, q.length])) as Record<SideStream | 'addon', number>;
  const dsaSlots = units.reduce((n, u) => n + u.slots, 0);
  const progress = (s: SideStream) => 1 - queues[s].length / Math.max(1, sizeOf[s]);
  const dsaProgress = () => 1 - units.reduce((n, u) => n + u.slots, 0) / Math.max(1, dsaSlots);
  const INORDER: SideStream[] = ['design', 'story']; // these never skip ahead
  const placed = new Set<string>();
  const solveN = new Map<number, number>();
  let forced: SideTask | null = null;
  let idle = 0;
  const workLeft = () => units.length > 0 || forced !== null || Object.values(queues).some(q => q.length > 0);

  for (let i = 0; workLeft() && i < 400; i++) {
    const p: Progress = { block: units.length ? units[0].week : Infinity, done: new Set(placed) };
    const ready = (t: SideTask) => !t.need || t.need(p);
    const take = (s: SideStream | 'addon'): SideTask | null => {
      const q = queues[s];
      const k = INORDER.includes(s as SideStream) ? (q.length && ready(q[0]) ? 0 : -1) : q.findIndex(ready);
      return k < 0 ? null : q.splice(k, 1)[0];
    };
    const takeAny = (): SideTask | null => {
      for (const s of ['design', 'round', 'story', 'extra'] as const) { const t = take(s); if (t) return t; }
      return null;
    };

    // 1 · what this day of the rhythm asks for
    const slot = WEEKLY_RHYTHM[i % WEEKLY_RHYTHM.length];
    let cap = slot.dsa;
    let side: SideTask | null = null;
    if (forced) { side = forced; forced = null; cap = 0; }
    else if (slot.side) {
      const partner = PARTNER[slot.side];
      side = take(slot.side) ?? (!units.length || progress(partner) <= dsaProgress() + PACE_MARGIN ? take(partner) : null);
      if (!side) { if (units.length) cap = MAX_PER_DAY; else side = takeAny(); } // nothing due on either side → a DSA day
    } else if (!units.length) side = takeAny();
    if (!side && !units.length && idle >= 2) {
      // Work is left but nothing has come due for two days: take the next task anyway, so the plan always ends.
      for (const s of ['design', 'round', 'story', 'extra', 'addon'] as const) if (queues[s].length) { side = queues[s].shift()!; break; }
    }

    // 2 · DSA: whole units, one pattern per day, theory always with the problem after it
    const tasks: DraftTask[] = [];
    let dsaWeek: number | undefined;
    let run: { items: TaskItem[]; sec: string; theme: string; week: number } | null = null;
    const flush = () => {
      if (!run) return;
      const n = (solveN.get(run.week) ?? 0) + 1;
      solveN.set(run.week, n);
      tasks.push({ id: `w${pad2(run.week)}-solve${n}`, week: run.week, kind: 'solve', count: run.items.length, sectionId: run.sec, items: run.items, text: `Solve ${run.items.length} from "${run.theme}", in order, always out loud.`, link: { tab: 'dsa', section: run.sec } });
      run = null;
    };
    while (units.length) {
      const u = units[0];
      if (dsaWeek !== undefined && u.week !== dsaWeek) break;
      const need = u.slots === 0 ? (units[1]?.week === u.week ? units[1].slots : 0) : u.slots;
      if (need > cap) break;
      units.shift();
      cap -= u.slots;
      dsaWeek = u.week;
      if (u.solve) { if (!run) run = { items: [], sec: u.solve.sec, theme: u.solve.theme, week: u.week }; run.items.push(u.solve.item); continue; }
      flush();
      tasks.push(u.task!);
      if (u.review) tasks.push(u.review);
    }
    flush();

    // 3 · the day's week: its DSA pattern, the pattern coming up, or the tail weeks once DSA is done
    const addons = queues.addon.filter(ready);
    const week = dsaWeek ?? (units.length ? units[0].week : side?.taper || addons.some(a => a.taper) ? 26 : 25);

    // 4 · the side task, then any check-ins that came due
    const draft = (t: SideTask): DraftTask => ({ id: t.id, week, kind: t.kind, text: t.text, link: t.link, sectionId: t.link?.section, items: t.items, count: t.count });
    if (side) {
      tasks.push(draft(side));
      placed.add(side.id);
      const next = side.then;
      if (next) {
        const q: SideTask[] = queues[SIDE.find(t => t.id === next)?.stream ?? 'round'];
        const k = q.findIndex(t => t.id === next);
        if (k >= 0) forced = q.splice(k, 1)[0];
      }
    }
    for (const a of addons) { queues.addon.splice(queues.addon.indexOf(a), 1); tasks.push(draft(a)); placed.add(a.id); }

    idle = tasks.length ? 0 : idle + 1;
    push(week, tasks);
  }
  addStackSessions(days);
  return days;
}

/** Work & Stack sessions go on these days of each rhythm week (0-based: day 1 and day 4, both "two problems" days). */
const STACK_SLOTS = [0, 3];

/**
 * Hang the Work & Stack sessions on a finished plan, in topic order: one on
 * days 1 and 4 of every rhythm week (counted from the first W6 day), never on
 * a rest-only day or in the taper week. Nothing else moves and no day is
 * added, so every tick keeps its day and the last date stays where it was.
 * If topics ever outnumber those days, the rest go on the latest free days.
 */
function addStackSessions(days: PlanDay[]): void {
  const first = days.findIndex(d => d.week >= MIX_FROM_WEEK);
  if (first < 0) return;
  const free = (d: PlanDay) => d.week !== 26 && d.tasks.some(t => t.kind !== 'rest') && !d.tasks.some(t => t.kind === 'stack');
  const queue = STACK_TOPICS.map((t, i) => ({
    id: stackTaskId(t.id),
    kind: 'stack' as const,
    text: `Work & Stack ${i + 1} of ${STACK_TOPICS.length} — ${t.title}: read the ${t.questions.length} model answers, then hide them and say each one aloud in your own words, under two minutes each.`,
    link: { tab: 'stack' as const, id: t.id },
  }));
  const place = (d: PlanDay) => { const t = queue.shift()!; d.tasks.push({ ...t, day: d.day, week: d.week }); };
  for (let i = first; i < days.length && queue.length; i++) {
    if (STACK_SLOTS.includes((i - first) % WEEKLY_RHYTHM.length) && free(days[i])) place(days[i]);
  }
  if (queue.length) {
    const spare = days.slice(first).filter(free).slice(-queue.length);
    for (const d of spare) place(d);
  }
}

let planCache: { start: string; days: PlanDay[] } | null = null;
/** Memoised buildPlan — the plan is pure in the start date, so one copy per start is enough. */
export function planFor(planStartISO: string): PlanDay[] {
  if (!planCache || planCache.start !== planStartISO) planCache = { start: planStartISO, days: buildPlan(planStartISO) };
  return planCache.days;
}

/** problem name → the plan day it is scheduled on. */
export function problemSchedule(days: PlanDay[]): Map<string, PlanDay> {
  const m = new Map<string, PlanDay>();
  for (const d of days) for (const t of d.tasks) for (const it of t.items ?? []) {
    const name = it.link?.problem;
    if (name && !m.has(name)) m.set(name, d);
  }
  return m;
}

/** True when a task is a fixed set of problems — mastering them completes it. */
export function isProblemTask(t: PlanTask): boolean {
  return !!t.items && t.items.length > 0 && t.items.every(it => !!it.link?.problem);
}

/**
 * Tick what the state already proves: problem tasks whose problems are all
 * mastered, and rest/buffer days the calendar has passed. Mastering ahead of
 * the calendar therefore moves the ready date on its own. Returns true when
 * anything changed.
 */
export function autoTickPlan(days: PlanDay[], state: GoogleState, today: Date = startOfToday(), nowMs: number = Date.now()): boolean {
  const mastered = new Set(state.mastered);
  const now = new Date(nowMs).toISOString();
  let changed = false;
  for (const d of days) {
    for (const t of d.tasks) {
      if (state.planDone[t.id]) continue;
      const done = isProblemTask(t)
        ? t.items!.every(it => mastered.has(it.link!.problem!))
        : t.kind === 'rest' && d.date.getTime() < today.getTime();
      if (done) { state.planDone[t.id] = now; changed = true; }
    }
  }
  return changed;
}

// ── Progress & projections ──────────────────────────
export interface PlanStatus {
  totalDays: number;
  completedDays: number;          // fully ticked days
  totalTasks: number;
  doneTasks: number;
  /** First plan day with unfinished tasks — what "Today" shows */
  currentDay: number;
  /** Calendar day index for today (can be negative before the start) */
  calendarDay: number;
  /**
   * + ahead, − behind, 0 on schedule. Today's day is due tonight, so it counts
   * neither way: ahead only once tomorrow's day is done, behind only once
   * yesterday's is still open.
   */
  delta: number;
  daysLeft: number;
  projectedReady: Date;           // today + daysLeft
  scheduledReady: Date;           // start + totalDays
  applyWindowOpens: Date;         // the plan day that sends the applications — never before
  started: boolean;
  finished: boolean;
}

export function isDayDone(day: PlanDay, planDone: Record<string, string>): boolean {
  return day.tasks.every(t => !!planDone[t.id]);
}

export function computePlanStatus(days: PlanDay[], state: Pick<GoogleState, 'planDone' | 'planStart'>, today: Date = startOfToday()): PlanStatus {
  const totalDays = days.length;
  const doneFlags = days.map(d => isDayDone(d, state.planDone));
  const completedDays = doneFlags.filter(Boolean).length;
  const totalTasks = days.reduce((n, d) => n + d.tasks.length, 0);
  const doneTasks = days.reduce((n, d) => n + d.tasks.filter(t => state.planDone[t.id]).length, 0);
  let currentDay = doneFlags.findIndex(f => !f);
  if (currentDay === -1) currentDay = totalDays;
  const start = parseISODate(state.planStart);
  const calendarDay = Math.floor((today.getTime() - start.getTime()) / DAY_MS);
  const started = calendarDay >= 0;
  const daysLeft = totalDays - completedDays;
  // Plan days due by last night, and by tonight (today's day is open until then).
  const dueYesterday = Math.min(Math.max(calendarDay, 0), totalDays);
  const dueTonight = Math.min(Math.max(calendarDay + 1, 0), totalDays);
  const delta = completedDays > dueTonight ? completedDays - dueTonight : completedDays < dueYesterday ? completedDays - dueYesterday : 0;
  // What is left runs one day per calendar day — from today, or tomorrow once today's day is done.
  const projectedReady = daysLeft === 0 ? today : addDays(started ? today : start, daysLeft + (started && completedDays > dueYesterday ? 1 : 0));
  const applyDay = days.find(d => d.tasks.some(t => t.kind === 'apply'))?.date ?? addDays(start, totalDays);
  return {
    totalDays, completedDays, totalTasks, doneTasks, currentDay, calendarDay,
    delta,
    daysLeft,
    projectedReady,
    scheduledReady: addDays(start, totalDays),
    applyWindowOpens: applyDay,
    started,
    finished: completedDays >= totalDays,
  };
}
