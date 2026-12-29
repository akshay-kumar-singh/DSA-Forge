// ======================================================
// GOVT PREP — the plan
//
// The plan is a queue made from the next exam's roadmap:
// the common syllabus, then that exam's extras, then its mocks.
// Today takes the next few things from the front of the queue,
// so nothing is ever "missed": what is not done stays next.
//
//  • Study days: `perDay` sessions, with the subjects taking turns.
//  • Every Sunday is a test day while the syllabus is running.
//  • A mock fills a whole day; after every second mock comes a day
//    on the weak topics it showed.
//
// Ticks belong to a topic's session (`m-percent#2`), not to a date,
// so changing the pace, the order or the exam never loses one.
// ======================================================

import type { Exam, GovtState, RoadmapStep, Topic } from './types';
import { CORE_TOPICS, partIds, topic } from './topics';
import { coreTopicsOf } from './coverage';
import { exam } from './exams';

export interface StudyItem { id: string; kind: 'study'; step: string; topic: Topic; part: number }
export interface MockItem { id: string; kind: 'mock' | 'fix'; step: string; paper: string; n: number; of: number }
export type PlanItem = StudyItem | MockItem;

export interface PlanDay { date: string; items: PlanItem[]; test: boolean }

export const PACES = [
  { perDay: 1, label: '1 a day', about: 'about 1¼ hours' },
  { perDay: 2, label: '2 a day', about: 'about 2½ hours' },
  { perDay: 3, label: '3 a day', about: 'about 3¾ hours' },
  { perDay: 4, label: '4 a day', about: 'about 5 hours' },
  { perDay: 5, label: '5 a day', about: 'about 6¼ hours' },
];

/** The date put on a topic marked "I know this already": it leaves the plan without counting as work done early. */
export const KNOWN = '1970-01-01';

// ── Dates (plain ISO strings, local time) ──
export const isoOf = (d: Date): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const dateOf = (iso: string): Date => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (iso: string, n: number): string => { const d = dateOf(iso); d.setDate(d.getDate() + n); return isoOf(d); };
export const daysBetween = (a: string, b: string): number => Math.round((dateOf(b).getTime() - dateOf(a).getTime()) / 86_400_000);
export const todayIso = (): string => isoOf(new Date());
export const isTestDay = (iso: string): boolean => dateOf(iso).getDay() === 0;
export const fmtDay = (iso: string, long = false): string =>
  dateOf(iso).toLocaleDateString('en-GB', long ? { weekday: 'long', day: 'numeric', month: 'long' } : { day: 'numeric', month: 'short', year: 'numeric' });
export const fmtShort = (iso: string): string => dateOf(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

/** Merge lanes so that each runs evenly from start to end: subjects take turns, order inside a lane is kept. */
export function interleave<T>(lanes: T[][]): T[] {
  return lanes
    .flatMap((lane, l) => lane.map((x, i) => ({ x, at: (i + 0.5) / lane.length, l })))
    .sort((a, b) => a.at - b.at || a.l - b.l)
    .map(e => e.x);
}

const LANES: string[][] = [['maths'], ['history', 'geography', 'environment', 'gk'], ['polity', 'economy', 'science'], ['reasoning'], ['english'], ['computer']];

function studyItems(topics: Topic[], step: string): StudyItem[] {
  return topics.flatMap(t => partIds(t).map((id, i) => ({ id, kind: 'study' as const, step, topic: t, part: i + 1 })));
}

/** The common syllabus with the subjects taking turns. */
function coreItems(e: Exam, examFirst: boolean, step: string): StudyItem[] {
  const turn = (topics: Topic[]) => interleave(LANES.map(subjects => studyItems(topics.filter(t => subjects.includes(t.subject)), step)).filter(l => l.length));
  if (!examFirst) return turn(CORE_TOPICS);
  const asked = new Set(coreTopicsOf(e).map(t => t.id));
  return [...turn(CORE_TOPICS.filter(t => asked.has(t.id))), ...turn(CORE_TOPICS.filter(t => !asked.has(t.id)))];
}

/** Exam extras run in up to three lanes, so a long one (an optional, say) never fills a week alone. */
const laneOf = (id: string): number =>
  /^u-optional/.test(id) || id === 'b-optional' ? 0
    : /-book$|^u-csat|^k-(rbi|accounts|finance)|^x-(typing|physical)|^y-(railway|physical)|^b-(hindi|essay)/.test(id) ? 1
      : 2;

function extraItems(ids: string[], step: string): StudyItem[] {
  const items = studyItems(ids.map(topic), step);
  return interleave([0, 1, 2].map(l => items.filter(i => laneOf(i.topic.id) === l)).filter(l => l.length));
}

function mockItems(papers: { id: string; full: number }[], step: string): MockItem[] {
  const mocks = interleave(papers.map(p => Array.from({ length: p.full }, (_, i): MockItem => ({ id: `mock:${p.id}#${i + 1}`, kind: 'mock', step, paper: p.id, n: i + 1, of: p.full }))));
  return mocks.flatMap((m, i) => (i % 2 === 1 ? [m, { ...m, id: `fix:${m.paper}#${m.n}`, kind: 'fix' as const }] : [m]));
}

/** The whole queue for an exam, step by step. */
export function buildQueue(e: Exam, examFirst: boolean): PlanItem[] {
  const seen = new Set<string>();
  const out: PlanItem[] = [];
  for (const s of e.roadmap) {
    const items: PlanItem[] = s.track.kind === 'core' ? coreItems(e, examFirst, s.id)
      : s.track.kind === 'topics' ? extraItems(s.track.ids, s.id)
        : s.track.kind === 'papers' ? mockItems(s.track.papers, s.id) : [];
    for (const i of items) if (!seen.has(i.id)) { seen.add(i.id); out.push(i); }
  }
  return out;
}

/** Sessions an item takes up: a mock fills the day. */
const cost = (i: PlanItem, perDay: number) => (i.kind === 'study' ? 1 : perDay);

export interface StepSpan { step: RoadmapStep; done: number; total: number; from: string | null; to: string | null }

export interface Plan {
  queue: PlanItem[];
  today: PlanDay;
  /** From tomorrow to the last item */
  ahead: PlanDay[];
  /** What was done, by date, newest first */
  past: { date: string; items: PlanItem[] }[];
  steps: StepSpan[];
  /** Last day of the common syllabus at this pace */
  coreEnds: string | null;
  /** Last day of the whole plan */
  ends: string | null;
  doneCount: number;
  total: number;
  /** Study days ahead (+) or behind (−) since the pace was last set */
  delta: number;
  started: boolean;
}

export function buildPlan(state: Pick<GovtState, 'done' | 'perDay' | 'nextExam' | 'examFirst' | 'startDate' | 'anchor'>, today: string = todayIso()): Plan {
  const e = exam(state.nextExam);
  const { done, perDay } = state;
  const queue = buildQueue(e, state.examFirst);
  const byId = new Map(queue.map(i => [i.id, i]));
  const pending = queue.filter(i => !done[i.id]);
  const mocksOnly = (items: PlanItem[]) => items.length > 0 && items.every(i => i.kind !== 'study');
  const started = !!state.startDate && state.startDate <= today;

  // ── Today: what was done today, then as much as still fits ──
  const doneToday = queue.filter(i => done[i.id] === today);
  let at = 0;
  const take = (room: number): PlanItem[] => {
    const items: PlanItem[] = [];
    let left = room;
    while (at < pending.length) {
      const c = cost(pending[at], perDay);
      if (c > left && !(items.length === 0 && left === perDay)) break;
      items.push(pending[at++]);
      left -= c;
      if (left <= 0) break;
    }
    return items;
  };
  const first = state.startDate && state.startDate > today ? state.startDate : today;
  const testToday = isTestDay(today) && !mocksOnly(pending.slice(0, 1));
  const todayItems = first > today || testToday ? doneToday : [...doneToday, ...take(Math.max(0, perDay - doneToday.reduce((n, i) => n + cost(i, perDay), 0)))];
  const todayPlan: PlanDay = { date: today, items: todayItems, test: testToday };

  // ── Every day after it ──
  const ahead: PlanDay[] = [];
  let date = first > today ? first : addDays(today, 1);
  while (at < pending.length) {
    const test = isTestDay(date) && pending[at].kind === 'study';
    const rest = isTestDay(date) && !test;
    ahead.push({ date, items: test || rest ? [] : take(perDay), test });
    date = addDays(date, 1);
  }

  // ── The steps with their dates ──
  const days = [todayPlan, ...ahead];
  const steps: StepSpan[] = e.roadmap.map(step => {
    const own = queue.filter(i => i.step === step.id);
    const on = days.filter(d => d.items.some(i => i.step === step.id && !done[i.id]));
    return { step, done: own.filter(i => done[i.id]).length, total: own.length, from: on[0]?.date ?? null, to: on[on.length - 1]?.date ?? null };
  });
  const core = steps.find(s => s.step.track.kind === 'core');

  // ── Past days, from the dates on the ticks ──
  const pastMap = new Map<string, PlanItem[]>();
  for (const [id, on] of Object.entries(done)) {
    const i = byId.get(id);
    if (i && on < today && on !== KNOWN) pastMap.set(on, [...(pastMap.get(on) ?? []), i]);
  }

  // ── Ahead or behind, in study days, since the pace was last set ──
  let delta = 0;
  if (started && state.anchor && state.anchor <= today) {
    const work = queue.filter(i => done[i.id] && done[i.id] >= state.anchor).reduce((n, i) => n + cost(i, perDay), 0);
    let studyDays = 0;
    for (let d = state.anchor; d < today; d = addDays(d, 1)) if (!isTestDay(d)) studyDays++;
    const dueYesterday = studyDays * perDay;
    const dueTonight = dueYesterday + (testToday ? 0 : perDay);
    if (work > dueTonight) delta = Math.floor((work - dueTonight) / perDay);
    else if (work < dueYesterday && pending.length) delta = -Math.ceil((dueYesterday - work) / perDay);
  }

  return {
    queue,
    today: todayPlan,
    ahead,
    past: [...pastMap].sort((a, b) => b[0].localeCompare(a[0])).map(([d, items]) => ({ date: d, items })),
    steps,
    coreEnds: core?.to ?? null,
    ends: ahead.length ? ahead[ahead.length - 1].date : pending.length ? today : null,
    doneCount: queue.length - pending.length,
    total: queue.length,
    delta,
    started,
  };
}

/** What to do in one session of a topic: its points shared out over its sessions. */
export function coversOf(t: Topic, part: number): string {
  const { covers, sessions } = t;
  if (sessions === 1 || sessions > covers.length * 2) return covers.join(', ');
  if (sessions <= covers.length) {
    const cut = (i: number) => Math.round((i * covers.length) / sessions);
    return covers.slice(cut(part - 1), cut(part)).join(', ');
  }
  return covers[part - 1] ?? 'Practice and previous-year questions';
}

/** Topics touched in the seven days up to a date: what the Sunday test asks. */
export function topicsOfWeek(done: GovtState['done'], upTo: string): string[] {
  const from = addDays(upTo, -6);
  return [...new Set(Object.entries(done).filter(([id, on]) => id.includes('#') && !id.includes(':') && on >= from && on <= upTo).map(([id]) => id.split('#')[0]))];
}
