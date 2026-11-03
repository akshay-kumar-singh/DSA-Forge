// ======================================================
// INTERVIEW PREP — the 26-week plan as a task queue
//
// The roadmap is calendar-shaped (themes, phases, gates). Here it
// becomes a queue of plan-days. "Today" is the first day with work
// left, not the calendar date — so finishing two days in one evening
// pulls every projection forward by a day.
//
// One rule shapes everything: never more than TWO problems on a day.
// No bonus problems, no revision re-solves.
//
// Week 0 is three setup days, then buffer days up to the first Monday.
// Pattern weeks (W1–W7, W9–W16) are blocks sized to their section — as
// many days as its problems need at two a day, in the same shape:
//   day 1         theory 1 hr (+ the week's template, which takes one of the two slots)
//   then          two problems a day, easy → hard
//   last but one  timed set: two graded rounds, then a post-mortem
//   last          the two toughest of the pattern
// Every other week is a fixed run of days. DSA there comes only from
// Frontend Drills (W19) and Company Flavour (W21, W23, W24).
//
// Task ids outlive changes to this file: the theory, template and
// post-mortem ids name their role (`w05d0-theory`, `w05d5-review`) and
// problem tasks complete themselves from mastery, so ticks saved under
// an earlier version of the plan still land on the right tasks.
// ======================================================

import type { PlanDay, PlanPhase, PlanTask, PlanWeek, PlanSpecial, GoogleState, TaskItem, GoogleProblem, GoogleSection } from './types';
import { GOOGLE_SECTIONS, GOOGLE_PROBLEMS } from './problems';

export const EMPTY_START = '2026-09-20';
const DAY_MS = 86_400_000;

// ── Load ────────────────────────────────────────────
/** The cap: problems (a template counts as one) on any single plan day. */
export const MAX_PER_DAY = 2;
const WEEK_CORE = MAX_PER_DAY * 7; // 14 — what a seven-day pattern week (W21) holds
const MAX_EASY = 4;                // easies in that week — enough to learn the shape, no more
const LAST_DAY_HARD = 2;           // hards it saves for the last day
const SETUP_DAYS = 3;
/** Weeks whose timed set doubles as the weekly mock. */
const MOCK_WEEKS = [12, 13, 14, 15];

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
      'Plan tab → referral map. Twenty-five real names: college seniors now at the company, ex-colleagues who moved, maintainers of repos you contributed to, local dev-meetup regulars, engineers there who are active on LinkedIn or X. Asks start in week 18 — mapping now, contacting later.',
      'Mastered checkbox = the problem is solved. No day holds more than two problems. Problem tasks tick themselves when every problem under them is mastered; the rest you tick by hand. When a whole day is done, Today moves on and the ready date comes forward.',
    ],
  },
  {
    id: 'P1', title: 'Pattern foundations', weeks: [1, 8],
    gate: ['An unseen medium from patterns 1–7, solved optimally and cleanly, talking aloud, in under 30 minutes — three times in a row on different days', 'Binary-search bounds, the O(1) queue and MinHeap written from memory in under 5 minutes each'],
    gateHelp: [
      'Unseen means you have never solved it, and every problem in W1–W7 is on your plan — so take a medium from those patterns that you have not done: an unsolved one in the NeetCode track, or one from LeetCode (Sum of Subarray Minimums, Find the Duplicate Number, Top K Frequent Words). Thirty-minute timer, no coach, out loud. It counts only if it is optimal, clean and on time — three runs on three different days in a row; a miss resets the count.',
      'The three templates introduced in weeks 4, 5 and 7. Blank editor, timer, no notes. If one takes longer than five minutes, rewrite it daily until it does not.',
    ],
  },
  {
    id: 'P2', title: 'The hard core — trees, graphs, DP', weeks: [9, 16],
    gate: ['Any unseen medium from any pattern in under 30 minutes', 'Any graph problem in under 25', 'A 2-D DP problem solved without looking up the recurrence', 'UnionFind, memoise and Trie written from memory in under 5 minutes each'],
    gateHelp: [
      'Same standard as Gate 1, from any pattern: a medium you have not solved (NeetCode track or LeetCode), 30 minutes, optimal, clean, out loud.',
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
      'Behavioural tab: all 12 stories written, then rehearsed aloud with the 2:00 timer, without reading them. Record yourself once and listen back.',
      'Outside the app: applications to Software Engineer II reqs are in (not before week 20), and at least three referral asks have turned into actual referrals.',
    ],
  },
  {
    id: 'P4', title: 'Interview mode', weeks: [23, 26],
    gate: ['Four consecutive mock rounds at a hire-equivalent standard, judged by someone who is not you'],
    gateHelp: [
      'The Mocks tab tracks your hire-level streak (score ≥ 3.0, four in a row). The AI interviewer counts, but a real person — a friend who interviews, or a paid mock — is the honest version. Mixed round types are fine.',
    ],
  },
];

/**
 * Code comprehension — five 60-minute sessions, easy → hard: after the
 * Gate 1 mocks (W8), after backtracking (W11), on the second day of mock
 * loop #1 (W16), and on the last day of W20 and W24.
 */
const COMPREHENSION: PlanSpecial[] = [
  { kind: 'comprehension', text: 'Code comprehension #1 (60 min) — an unfamiliar multi-file codebase with one planted bug. Read it, write your hypothesis BEFORE you open the assistant, then fix it.', link: { tab: 'comprehension', id: 'orders-pagination' } },
  { kind: 'comprehension', text: 'Code comprehension #2 (60 min). Same shape: hypothesis first, then the fix, then the follow-up feature.', link: { tab: 'comprehension', id: 'catalog-cache' } },
  { kind: 'comprehension', text: 'Loop round — code comprehension (60 min), straight after the mock rounds. This is what the real loop day feels like.', link: { tab: 'comprehension', id: 'inventory-race' } },
  { kind: 'comprehension', text: 'Code comprehension #4 (60 min) — a hard one. Aim for a hypothesis inside 20 minutes.', link: { tab: 'comprehension', id: 'search-debounce' } },
  { kind: 'comprehension', text: 'Code comprehension #5 (60 min) — full difficulty, graded. Drive all four phases: read, fix, feature, optimise.', link: { tab: 'comprehension', id: 'batch-worker' } },
];

export const PLAN_WEEKS: PlanWeek[] = [
  { week: 0, phase: 'P0', theme: 'Setup', detail: 'Three short days: learn how the app runs the plan, fix the resume, map the referral network. Week 1 starts on the first Monday after.', sections: [],
    specials: [
      { day: 0, kind: 'admin', text: 'How this app runs the plan — five minutes, then you never think about it again.', items: [
        { label: 'Mastered checkbox = solved', sub: 'tick it in the DSA sidebar when a problem is solved optimally, out loud', link: { tab: 'dsa' } },
        { label: 'Never more than two problems a day', sub: 'each pattern gets as many days as its problems need' },
        { label: 'Problem tasks tick themselves', sub: 'master every problem under a task and it completes; tick the rest by hand' },
        { label: 'Six JavaScript templates, one per pattern week', sub: 'binary-search bounds (W4), O(1) queue (W5), MinHeap (W7), UnionFind (W13), memoise (W14), Trie (W16)', link: { tab: 'dsa', section: 'toolkit' } },
      ] },
      { day: 1, kind: 'admin', text: 'Rewrite the resume in XYZ form: "Accomplished X, as measured by Y, by doing Z." (in your resume doc)', items: [
        { label: 'Lead with "payment systems", not "frontend"', sub: 'Collections, Payouts, Connected Banking, BBPS are systems' },
        { label: 'Make the Socket.IO dispute chat a full-stack bullet', sub: 'it has a server, connection state and rooms — say so' },
        { label: 'Make Workzen carry the backend story', sub: 'job pipeline, webhooks, multi-tenant isolation, external API' },
        { label: 'Every bullet gets a number', sub: '30%, 35%, 5,000 MAU — you already have them' },
      ] },
      { day: 2, kind: 'outreach', text: 'Map the referral network: 25 named people in the referral map. Do not contact anyone yet — asks start in week 18, applications in week 20 (a rejection means a 6–12 month cooldown).', link: { tab: 'plan', id: 'outreach' }, items: [
        { label: 'College seniors now at the company' }, { label: 'Ex-colleagues who moved' }, { label: 'Maintainers of repos you have contributed to' }, { label: 'Local dev-meetup regulars' }, { label: 'Engineers there who are active on LinkedIn or X' },
      ] },
    ] },
  { week: 1, phase: 'P1', block: true, theme: 'Arrays, two pointers, prefix sums', detail: 'In-place manipulation, partitioning, sorted-array pairs.', sections: ['arrays'] },
  { week: 2, phase: 'P1', block: true, theme: 'Sliding window', detail: 'Fixed and variable size. The "longest/shortest such that" family.', sections: ['sliding-window'] },
  { week: 3, phase: 'P1', block: true, theme: 'Hashing, frequency maps, strings', detail: 'Anagrams, grouping, substring problems. Very high yield.', sections: ['hashing'] },
  { week: 4, phase: 'P1', block: true, theme: 'Binary search', detail: 'Classic, on rotated arrays, and — most importantly — on the answer space. Template: lower/upper bound.', sections: ['binary-search'] },
  { week: 5, phase: 'P1', block: true, theme: 'Stacks, monotonic stack, queues', detail: 'Next-greater, histograms, parsing with a stack. Template: the O(1) queue.', sections: ['stacks'] },
  { week: 6, phase: 'P1', block: true, theme: 'Linked lists, fast & slow pointers', detail: 'Reversal, cycles, merge, reorder, LRU.', sections: ['linked-list'] },
  { week: 7, phase: 'P1', block: true, theme: 'Heaps & top-K', detail: 'K-way merge, streaming median, scheduling. Template: MinHeap.', sections: ['heaps'] },
  { week: 8, phase: 'P1', theme: 'Deload & consolidate', detail: 'Two light days, no new pattern: the first mock interview, then the Gate 1 check and the first code-comprehension round.', sections: [], days: 2,
    specials: [
      { day: 0, kind: 'mock', text: 'First mock interview — one 45-minute coding round.', link: { tab: 'mocks', kind: 'coding' } },
      { day: 1, kind: 'admin', text: 'Gate 1 check: three unseen mediums from patterns 1–7 in under 30 minutes each, on different days; the three templates from memory.', link: { tab: 'plan' } },
      { day: 1, ...COMPREHENSION[0] },
    ] },
  { week: 9, phase: 'P2', block: true, theme: 'Binary trees', detail: 'All traversals recursive and iterative, depth, path sums, diameter.', sections: ['trees'] },
  { week: 10, phase: 'P2', block: true, theme: 'BSTs & tree construction', detail: 'Validation, LCA, serialise/deserialise, build from traversals.', sections: ['bst'] },
  { week: 11, phase: 'P2', block: true, theme: 'Backtracking', detail: 'Subsets, permutations, combinations, N-queens, word search. Then a code-comprehension round.', sections: ['backtracking'],
    extraDays: [[COMPREHENSION[1]]] },
  { week: 12, phase: 'P2', block: true, theme: 'Graphs I — BFS/DFS', detail: 'Grids and adjacency lists, components, multi-source BFS. From this week the timed set is the weekly mock.', sections: ['graphs-1'] },
  { week: 13, phase: 'P2', block: true, theme: 'Graphs II', detail: 'Topological sort, Union-Find, Dijkstra, minimum spanning tree. Template: UnionFind.', sections: ['graphs-2'] },
  { week: 14, phase: 'P2', block: true, theme: 'DP I — one dimension', detail: 'Climbing stairs, house robber, coin change, LIS, word break. This is where people quit. It clicks. Keep going. Template: memoise.', sections: ['dp-1'] },
  { week: 15, phase: 'P2', block: true, theme: 'DP II — two dimensions', detail: 'Grid paths, edit distance, LCS, knapsack, interval DP.', sections: ['dp-2'] },
  { week: 16, phase: 'P2', block: true, theme: 'Tries, bit manipulation, intervals — then deload', detail: 'Template: Trie. Then full mock loop #1 over two days, a comprehension round and the Gate 2 check.', sections: ['tries-bits-intervals'],
    extraDays: [
      [{ kind: 'mock', text: 'Full mock loop #1, part 1 — two 45-minute coding rounds, back to back.', link: { tab: 'mocks', kind: 'coding' } }],
      [{ kind: 'mock', text: 'Full mock loop #1, part 2 — one coding round and one behavioural round.', link: { tab: 'mocks', kind: 'behavioural' } }, COMPREHENSION[2]],
      [{ kind: 'admin', text: 'Gate 2 check: any unseen medium < 30 min; any graph < 25 min; a 2-D DP without looking up the recurrence; the three templates from memory.', link: { tab: 'plan' } }],
    ] },
  { week: 17, phase: 'P3', theme: 'System design fundamentals', detail: 'Every concept in §7. Estimation drills until the arithmetic is instant. No DSA this week — design is the work.', sections: [],
    specials: [
      { day: 0, kind: 'design', text: 'System design: load balancing, caching & eviction, CDN — write one page of notes each.', link: { tab: 'design' } },
      { day: 1, kind: 'design', text: 'System design: SQL vs NoSQL, sharding, consistent hashing, replication.', link: { tab: 'design' } },
      { day: 2, kind: 'design', text: 'System design: CAP & consistency models, message queues, back-pressure.', link: { tab: 'design' } },
      { day: 3, kind: 'design', text: 'System design: rate limiting, idempotency, indexing, monitoring & SLOs.', link: { tab: 'design' } },
      { day: 4, kind: 'design', text: 'Estimation drills: QPS, storage/year, bandwidth for five random scenarios until the arithmetic is instant (Design tab → Estimate).', link: { tab: 'design', id: 'estimate' } },
      { day: 5, kind: 'design', text: 'Drive two design prompts end-to-end on the whiteboard, 45 minutes each.', link: { tab: 'design', id: 'url-shortener' } },
      { day: 6, kind: 'design', text: 'Write up one design properly in the design doc panel.', link: { tab: 'design', id: 'rate-limiter' } },
    ] },
  { week: 18, phase: 'P3', theme: 'Six classic backend designs', detail: 'Written up properly. Referral outreach begins — first 8 asks.', sections: [],
    specials: [
      { day: 0, kind: 'design', text: 'Design: URL shortener — full 45-minute run + written design doc.', link: { tab: 'design', id: 'url-shortener' } },
      { day: 1, kind: 'design', text: 'Design: Rate limiter — full run + doc. Referral asks 1–2.', link: { tab: 'design', id: 'rate-limiter' } },
      { day: 2, kind: 'design', text: 'Design: News feed — full run + doc. Referral asks 3–4.', link: { tab: 'design', id: 'news-feed' } },
      { day: 3, kind: 'design', text: 'Design: Chat / messaging — full run + doc. Referral asks 5–6.', link: { tab: 'design', id: 'chat' } },
      { day: 4, kind: 'design', text: 'Design: Notification system — full run + doc. Referral asks 7–8.', link: { tab: 'design', id: 'notifications' } },
      { day: 5, kind: 'design', text: 'Design: Web crawler — full run + doc. Then one design mock.', link: { tab: 'design', id: 'web-crawler' } },
      { day: 6, text: 'Review all six docs. Send any referral asks still pending and log the replies.', link: { tab: 'plan', id: 'outreach' } },
    ] },
  { week: 19, phase: 'P3', theme: 'Frontend system design + vanilla-JS drills', detail: 'Three frontend design prompts, the vanilla-JS drills section in the editor two a day (debounce, throttle, promises, emitter…), two accessibility days. 8 more referral asks.', sections: ['frontend-drills'], dsa: 'daily',
    specials: [
      { day: 0, kind: 'design', text: 'Frontend design: typeahead component — full run + doc. Referral asks 9–10.', link: { tab: 'design', id: 'fe-typeahead' } },
      { day: 1, kind: 'design', text: 'Frontend design: infinite feed — full run + doc. Referral asks 11–12.', link: { tab: 'design', id: 'fe-feed' } },
      { day: 2, kind: 'design', text: 'Frontend design: chat client — full run + doc. Referral asks 13–14.', link: { tab: 'design', id: 'fe-chat' } },
      { day: 3, kind: 'design', text: 'Component drills in a scratch HTML file: modal with focus trap, accordion, toast queue, virtualised list.' },
      { day: 4, text: 'Referral asks 15–16. Log every reply in the referral map.', link: { tab: 'plan', id: 'outreach' } },
      { day: 5, kind: 'design', text: 'Accessibility, day 1 of 2: semantic HTML, ARIA, focus management, keyboard-only flows. Rebuild one component accessibly.' },
      { day: 6, kind: 'design', text: 'Accessibility, day 2 of 2: audit your own projects with a screen reader. Fix three things.' },
    ] },
  { week: 20, phase: 'P3', theme: 'Behavioural + applications go out', detail: 'Write and rehearse 12 STAR stories to two minutes each. Applications go out.', sections: [],
    specials: [
      { day: 0, text: 'Write STAR stories 1–4: hardest problem, ambiguous requirements, disagreement, something that failed.', kind: 'behavioural', link: { tab: 'behavioural', id: 'hardest' } },
      { day: 1, text: 'Write STAR stories 5–8: beyond your role, mentoring, difficult feedback, decision without data.', kind: 'behavioural', link: { tab: 'behavioural', id: 'beyond' } },
      { day: 2, text: 'Write STAR stories 9–12: influence without authority, competing priorities, most proud of, why this company.', kind: 'behavioural', link: { tab: 'behavioural', id: 'influence' } },
      { day: 3, text: 'Rehearse all 12 to two minutes each, timed. Record yourself. Listen back.', kind: 'behavioural', link: { tab: 'behavioural' } },
      { day: 4, text: 'APPLICATIONS GO OUT: Software Engineer II reqs (Payments first). Referral + direct application in the same week — log each one.', link: { tab: 'plan', id: 'outreach' } },
      { day: 5, text: 'Behavioural mock: 4 questions with the AI interviewer. Start interviewing elsewhere — parallel funnel.', kind: 'mock', link: { tab: 'mocks', kind: 'behavioural' } },
      { day: 6, text: 'Fix the two weakest stories. Confirm every application and referral is logged in the tracker.', kind: 'behavioural', link: { tab: 'plan', id: 'outreach' } },
      { day: 6, ...COMPREHENSION[3] },
    ] },
  { week: 21, phase: 'P3', theme: 'Company flavour', detail: 'Open-ended problems, layered follow-ups, design-and-implement hybrids, hard problems. Design stays warm: two stretch prompts this week, starting with payments.', sections: ['google-flavour'], dsa: 'week',
    specials: [
      { day: 1, kind: 'design', text: 'Design re-run: Payment system — full 45-minute run + doc. Your day job; lead with what you have actually debugged.', link: { tab: 'design', id: 'payments' } },
      { day: 3, kind: 'design', text: 'Design re-run: Distributed cache — full 45-minute run + doc.', link: { tab: 'design', id: 'distributed-cache' } },
    ] },
  { week: 22, phase: 'P3', theme: 'Full mock loop #2 — then deload', detail: '3 coding + 1 design + 1 behavioural, with real humans. Two stretch designs early in the week.', sections: [],
    specials: [
      { day: 0, kind: 'design', text: 'Design re-run: Distributed job scheduler — full 45-minute run + doc.', link: { tab: 'design', id: 'job-scheduler' } },
      { day: 1, kind: 'design', text: 'Design re-run: Search autocomplete — full 45-minute run + doc. Your Trie template, at scale.', link: { tab: 'design', id: 'autocomplete' } },
      { day: 4, text: 'Full mock loop #2, part 1: 2 coding rounds with a real person if you can, else the AI interviewer.', kind: 'mock', link: { tab: 'mocks', kind: 'coding' } },
      { day: 5, text: 'Full mock loop #2, part 2: 1 coding + 1 system design + 1 behavioural.', kind: 'mock', link: { tab: 'mocks', kind: 'design' } },
      { day: 6, kind: 'admin', text: 'Gate 3 check: cold design prompt driven for 45 min; 12 stories at two minutes without notes; applications in and ≥3 referrals in flight.', link: { tab: 'plan' } },
    ] },
  { week: 23, phase: 'P4', theme: 'Two timed problems daily', detail: '45 min each, out loud, as graded rounds — the next part of Company flavour. Two mocks this week, one stretch design.', sections: ['google-flavour'], dsa: 'timed',
    specials: [{ day: 0, kind: 'design', text: 'Design re-run: Cloud file sync — full 45-minute run + doc.', link: { tab: 'design', id: 'file-storage' } }, { day: 2, text: 'Mock #1 this week — coding.', kind: 'mock', link: { tab: 'mocks', kind: 'coding' } }, { day: 5, text: 'Mock #2 this week — coding or design.', kind: 'mock', link: { tab: 'mocks', kind: 'design' } }] },
  { week: 24, phase: 'P4', theme: 'Company-tagged problems', detail: 'The last of the Company-flavour section, two a day. Two stretch designs, a mock and the final comprehension round.', sections: ['google-flavour'], dsa: 'daily',
    specials: [{ day: 1, kind: 'design', text: 'Design re-run: Metrics & monitoring — full 45-minute run + doc.', link: { tab: 'design', id: 'metrics' } }, { day: 3, kind: 'design', text: 'Design re-run: Collaborative document editing — full 45-minute run + doc.', link: { tab: 'design', id: 'collab-editing' } }, { day: 5, text: 'Mock: one coding round.', kind: 'mock', link: { tab: 'mocks', kind: 'coding' } }, { day: 6, ...COMPREHENSION[4] }] },
  { week: 25, phase: 'P4', theme: 'Full mock loop #3', detail: 'Real interviews elsewhere as live reps. Refine the behavioural stories. Last stretch design.', sections: [],
    specials: [{ day: 1, kind: 'design', text: 'Design re-run: Video streaming — full 45-minute run + doc.', link: { tab: 'design', id: 'video-streaming' } }, { day: 4, text: 'Full mock loop #3, part 1: 2 coding rounds.', kind: 'mock', link: { tab: 'mocks', kind: 'coding' } }, { day: 5, text: 'Full mock loop #3, part 2: 1 coding + 1 design + 1 behavioural.', kind: 'mock', link: { tab: 'mocks', kind: 'behavioural' } }, { day: 6, text: 'Refine the behavioural stories from the loop feedback.', kind: 'behavioural', link: { tab: 'behavioural' } }] },
  { week: 26, phase: 'P4', theme: 'Taper', detail: 'Reread your notes, sleep properly. You are ready.', sections: [],
    specials: [
      { day: 2, kind: 'design', text: 'Reread every design doc you wrote (30 min) — the six classics and the eight stretch prompts. No new runs.', link: { tab: 'design' } },
      { day: 5, kind: 'admin', text: 'Loop-day checklist (roadmap §6) — run through it the night before every onsite.', items: [
        { label: 'Sleep 8 hours; no new material after 6 pm' },
        { label: 'Morning: two easy warm-ups from the toolkit, out loud, 10 minutes each', link: { tab: 'dsa', section: 'toolkit' } },
        { label: 'Reread your notes for the 16 patterns — trigger lines only, not solutions', link: { tab: 'dsa', section: 'arrays', theory: true } },
        { label: 'Reread the 12 STAR stories once; say the two weakest aloud', link: { tab: 'behavioural' } },
        { label: 'Three questions ready for each interviewer (team, on-call, how L3s grow)' },
        { label: 'Environment: camera, mic, quiet room, water, shared doc / editor tested' },
      ] },
      { day: 6, kind: 'admin', text: 'Gate 4 check: four consecutive mock rounds at a hire-equivalent standard, judged by someone who is not you. Reread roadmap §6.', link: { tab: 'plan' } },
    ] },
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
// same day → problems map, so Today never shuffles under you. Live state
// only decorates it (✓ when mastered) — see lib/google/today.ts.
const DIFF_RANK = { easy: 0, medium: 1, hard: 2 } as const;
const diffLabel = (d: GoogleProblem['difficulty']) => d === 'easy' ? 'E' : d === 'medium' ? 'M' : 'H';
/** Easy → medium → hard, keeping the section's own order inside each difficulty. */
const byDifficulty = (ps: GoogleProblem[]) =>
  ps.map((p, i) => ({ p, i })).sort((a, b) => DIFF_RANK[a.p.difficulty] - DIFF_RANK[b.p.difficulty] || a.i - b.i).map(x => x.p);

/**
 * The 14 a seven-day pattern week (W21) schedules, so the week reads easy → hard:
 * up to 4 easies, then mediums, then 2 hards for the last day. Short sections fill
 * from more easies, then more hards. The rest come in later weeks.
 */
export function splitCore(problems: GoogleProblem[]): { core: GoogleProblem[]; extras: GoogleProblem[] } {
  const easy = problems.filter(p => p.difficulty === 'easy');
  const med = problems.filter(p => p.difficulty === 'medium');
  const hard = problems.filter(p => p.difficulty === 'hard');
  let e = Math.min(easy.length, MAX_EASY);
  let h = Math.min(hard.length, LAST_DAY_HARD);
  const m = Math.min(med.length, WEEK_CORE - e - h);
  e = Math.min(easy.length, e + Math.max(0, WEEK_CORE - e - m - h));
  h = Math.min(hard.length, h + Math.max(0, WEEK_CORE - e - m - h));
  return {
    core: [...easy.slice(0, e), ...med.slice(0, m), ...hard.slice(0, h)],
    extras: [...easy.slice(e), ...med.slice(m), ...hard.slice(h)],
  };
}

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
 * A pattern's days, in the shape every pattern week shares: theory on the
 * first day (with the week's template, which takes one of its two slots),
 * then two problems a day in the order given, a timed set on the last day
 * but one and the two toughest on the last.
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
      tasks.push({ id: id(d, 'timed'), week: w, kind: 'timed', count: items.length, sectionId: sec.id, items: asTimedRounds(items, 35), text: `Timed set — ${two(items.length, 'one problem', 'two problems')}, 35 minutes each, out loud, no help: each pill opens a graded round.${MOCK_WEEKS.includes(w) ? " This is the week's mock." : ''}`, link: { tab: 'mocks', kind: 'coding' } });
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

/** Build the full plan-day queue for a given start date. Deterministic; cheap to recompute. */
export function buildPlan(planStartISO: string): PlanDay[] {
  const start = parseISODate(planStartISO);
  const sectionById = new Map(GOOGLE_SECTIONS.map(s => [s.id, s]));
  const days: PlanDay[] = [];
  const push = (week: number, dayInWeek: number, tasks: DraftTask[]) => {
    const i = days.length;
    const list: DraftTask[] = tasks.length ? tasks : [{ id: `w${pad2(week)}d${dayInWeek}-rest`, week, kind: 'rest', text: 'Rest day — nothing scheduled. Sleep is part of the plan; if you are ahead, tick it and keep going.' }];
    days.push({ day: i, week, date: addDays(start, i), tasks: list.map(t => ({ ...t, day: i })) });
  };
  // Fixed weeks draw from one queue per section: the seven-day pattern week takes its core, later weeks the rest.
  const queues = new Map<string, GoogleProblem[]>();
  const queueOf = (s: GoogleSection) => {
    if (!queues.has(s.id)) { const { core, extras } = splitCore(s.problems); queues.set(s.id, [...core, ...extras]); }
    return queues.get(s.id)!;
  };

  // Week 0 — setup days, then buffer days up to the first Monday
  const w0 = week0Length(planStartISO);
  const monday = addDays(start, w0);
  for (let d = 0; d < w0; d++) {
    const tasks: DraftTask[] = [];
    if (d >= SETUP_DAYS) tasks.push({ id: `w00d${d}-buffer`, week: 0, kind: 'rest', text: `Buffer — rest, or get ahead: anything you master in the Arrays section now is already ticked when week 1 starts on ${fmtDate(monday)}.`, link: { tab: 'dsa', section: 'arrays' } });
    pushSpecials(0, d, (PLAN_WEEKS[0].specials ?? []).filter(sp => sp.day === d), tasks);
    push(0, d, tasks);
  }

  for (let w = 1; w < PLAN_WEEKS.length; w++) {
    const week = PLAN_WEEKS[w];
    const sec = week.sections[0] ? sectionById.get(week.sections[0]) : undefined;

    if (week.block && sec) {
      const block = patternDays(w, week, sec, byDifficulty(sec.problems));
      block.forEach((tasks, d) => push(w, d, tasks));
      (week.extraDays ?? []).forEach((specials, k) => {
        const tasks: DraftTask[] = [];
        pushSpecials(w, block.length + k, specials, tasks);
        push(w, block.length + k, tasks);
      });
      continue;
    }

    const shaped = week.dsa === 'week' && sec ? patternDays(w, week, sec, queueOf(sec).splice(0, WEEK_CORE)) : [];
    for (let d = 0; d < (week.days ?? 7); d++) {
      const specials = (week.specials ?? []).filter(sp => sp.day === d);
      const tasks: DraftTask[] = [...(shaped[d] ?? [])];
      const mockDay = specials.some(sp => sp.kind === 'mock');
      if (sec && !mockDay && (week.dsa === 'daily' || (week.dsa === 'timed' && d <= 4))) {
        const items = queueOf(sec).splice(0, MAX_PER_DAY).map(p => problemItem(p, sec));
        if (items.length && week.dsa === 'timed') {
          tasks.push({ id: `w${pad2(w)}d${d}-timed`, week: w, kind: 'timed', count: items.length, sectionId: sec.id, items: asTimedRounds(items, 45), text: `${two(items.length, 'One timed problem', 'Two timed problems')} — 45 minutes each, out loud, as graded rounds.`, link: { tab: 'mocks', kind: 'coding' } });
        } else if (items.length) {
          tasks.push({ id: `w${pad2(w)}d${d}-solve`, week: w, kind: 'solve', count: items.length, sectionId: sec.id, items, text: `Solve ${items.length} from the ${sec.title.split(' — ')[0]} section, out loud.`, link: { tab: 'dsa', section: sec.id } });
        }
      }
      pushSpecials(w, d, specials, tasks);
      push(w, d, tasks);
    }
  }
  return days;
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
  applyWindowOpens: Date;         // start of week 20 — the hard rule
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
  const week20 = days.find(d => d.week === 20)?.date ?? addDays(start, 20 * 7);
  return {
    totalDays, completedDays, totalTasks, doneTasks, currentDay, calendarDay,
    delta,
    daysLeft,
    projectedReady,
    scheduledReady: addDays(start, totalDays),
    applyWindowOpens: week20,
    started,
    finished: completedDays >= totalDays,
  };
}
