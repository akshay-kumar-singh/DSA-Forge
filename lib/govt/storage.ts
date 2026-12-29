// ======================================================
// GOVT PREP — load / save
// Same contract as the other tracks: cloud (MongoDB via
// /api/govt) with a localStorage mirror, newer copy wins.
// ======================================================

import { EXAM_IDS, type Attempt, type ExamId, type GovtState, type JournalEntry, type LoggedMock } from './types';

const LS_KEY = 'dsa-forge-govt-v1';
const LS_STAMP = 'dsa-forge-govt-v1-stamp';

export const emptyGovtState = (): GovtState => ({
  version: 1,
  startDate: '',
  perDay: 2,
  anchor: '',
  examFirst: false,
  nextExam: 'ssc-cgl',
  examDate: '',
  done: {},
  current: {},
  notes: {},
  journal: [],
  stats: {},
  attempts: [],
  logged: [],
  answers: {},
});

const str = (v: unknown, fallback = '') => (typeof v === 'string' ? v : fallback);
const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const list = (v: unknown): Record<string, unknown>[] => (Array.isArray(v) ? v.filter((x): x is Record<string, unknown> => !!x && typeof x === 'object') : []);
const map = <T>(v: unknown, read: (x: unknown) => T | undefined): Record<string, T> => {
  const out: Record<string, T> = {};
  if (v && typeof v === 'object' && !Array.isArray(v)) for (const [k, x] of Object.entries(v)) { const r = read(x); if (r !== undefined) out[k] = r; }
  return out;
};
const isExam = (x: unknown): x is ExamId => (EXAM_IDS as readonly unknown[]).includes(x);
const text = (x: unknown) => (typeof x === 'string' && x ? x : undefined);

export function normalise(raw: unknown): GovtState {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Record<keyof GovtState, unknown>>;
  const base = emptyGovtState();
  return {
    version: 1,
    startDate: str(r.startDate),
    perDay: Math.min(5, Math.max(1, Math.round(num(r.perDay, base.perDay)))),
    anchor: str(r.anchor) || str(r.startDate),
    examFirst: r.examFirst === true,
    nextExam: isExam(r.nextExam) ? r.nextExam : base.nextExam,
    examDate: str(r.examDate),
    done: map(r.done, text),
    current: map(r.current, x => (x ? true as const : undefined)),
    notes: map(r.notes, text),
    journal: list(r.journal).filter(j => j.id).map((j): JournalEntry => ({ id: str(j.id), date: str(j.date), category: str(j.category), text: str(j.text) })),
    stats: map(r.stats, x => (Array.isArray(x) && x.length === 2 ? [num(x[0]), num(x[1])] as [number, number] : undefined)),
    attempts: list(r.attempts).filter(a => a.id && a.paper).map((a): Attempt => ({
      id: str(a.id), paper: str(a.paper), title: str(a.title), seed: num(a.seed), engine: num(a.engine, 1), at: str(a.at),
      seconds: num(a.seconds), marks: num(a.marks), outOf: num(a.outOf), answers: str(a.answers),
      sections: list(a.sections).map(s => ({ name: str(s.name), right: num(s.right), wrong: num(s.wrong), left: num(s.left), marks: num(s.marks), outOf: num(s.outOf), seconds: num(s.seconds) })),
      ...(typeof a.section === 'number' ? { section: a.section } : {}),
      ...(Array.isArray(a.topics) ? { topics: a.topics.filter((t): t is string => typeof t === 'string') } : {}),
    })),
    logged: list(r.logged).filter(m => m.id && isExam(m.exam)).map((m): LoggedMock => ({ id: str(m.id), date: str(m.date), exam: m.exam as ExamId, name: str(m.name), marks: num(m.marks), outOf: num(m.outOf), note: str(m.note) })),
    answers: map(r.answers, x => {
      const a = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>;
      return str(a.text) || str(a.review) ? { text: str(a.text), review: str(a.review), updated: str(a.updated) } : undefined;
    }),
  };
}

export function loadLocal(): { state: GovtState; stamp: number } | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    return { state: normalise(JSON.parse(raw)), stamp: Number(localStorage.getItem(LS_STAMP) || 0) };
  } catch { return null; }
}

export function saveLocal(state: GovtState, stamp = Date.now()): void {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
    localStorage.setItem(LS_STAMP, String(stamp));
  } catch { /* quota or private mode — the cloud still has it */ }
}

export async function loadCloud(): Promise<{ state: GovtState; stamp: number } | null> {
  const res = await fetch('/api/govt');
  if (!res.ok) throw new Error(`GET /api/govt → ${res.status}`);
  const { data, updatedAt } = await res.json();
  if (!data) return null;
  return { state: normalise(data), stamp: updatedAt ? new Date(updatedAt).getTime() : 0 };
}

/** keepalive lets the request outlive a closing tab (browsers cap such bodies at ~64 KB). */
export async function saveCloud(state: GovtState, keepalive = false): Promise<void> {
  const body = JSON.stringify({ data: state });
  const res = await fetch('/api/govt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: keepalive && body.length < 60_000,
  });
  if (!res.ok) throw new Error(`POST /api/govt → ${res.status}`);
}
