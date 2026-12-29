'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { clsx } from 'clsx';
import { ArrowRight, Trash2 } from 'lucide-react';
import type { Attempt, ExamId } from '@/lib/govt/types';
import { FAMILIES, exam, examById, examsOf } from '@/lib/govt/exams';
import { clocksOf, fullMarks, paperById, papersOf, questionCount, sittingOf, TEST_SIZE, type Paper, type PaperRef } from '@/lib/govt/papers';
import { ASKED_TOPICS } from '@/lib/govt/questions/topics';
import { ENGINE_VERSION } from '@/lib/govt/questions/version';
import { CORE_TOPICS, topicById } from '@/lib/govt/topics';
import { fmtDay, topicsOfWeek } from '@/lib/govt/plan';
import { coreProgress } from '@/lib/govt/coverage';
import { useGovt } from '../GovtApp';
import { Bar, PageHead, pct, plural } from '../shared/ui';
import TrendChart from './TrendChart';
import { clearRun, clockText, newRun, newSeed, readRun, secondsLeft, writeRun } from './run';

const cutText = (p: Paper) => {
  const cuts = [...new Set(p.sections.map(s => +s.cut.toFixed(2)))];
  if (cuts.length === 1) return cuts[0] ? `${cuts[0]} cut for a wrong answer` : 'nothing cut';
  return cuts.includes(0) ? `${Math.max(...cuts)} cut for a wrong answer in the second session` : 'a quarter of the marks cut for a wrong answer';
};

export default function MocksPage() {
  const params = useSearchParams();
  const view = params.get('view') === 'progress' ? 'progress' : 'papers';
  return (
    <div className="gv-page">
      <PageHead title="Mocks" text="Real pattern, real clock, new questions every time. Finish the common syllabus first; the marks mean more after it.">
        <div className="gv-seg" role="tablist" aria-label="View">
          <Link href="/govt/mocks" replace scroll={false} role="tab" aria-selected={view === 'papers'}>Papers</Link>
          <Link href="/govt/mocks?view=progress" replace scroll={false} role="tab" aria-selected={view === 'progress'}>Progress</Link>
        </div>
      </PageHead>
      {view === 'papers' ? <Papers /> : <Progress />}
    </div>
  );
}

// ── Papers ──

function useStart() {
  const router = useRouter();
  return (ref: Omit<PaperRef, 'seed'>) => { writeRun(newRun({ ...ref, seed: newSeed() }, ENGINE_VERSION)); router.push('/govt/mocks/run'); };
}

function Papers() {
  const { state } = useGovt();
  const params = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(readRun);
  const start = useStart();
  const wanted = params.get('paper') ?? '';
  const e = exam(examById(params.get('exam') ?? '')?.id ?? paperById(wanted)?.exam ?? state.nextExam);
  const openPaper = open ? sittingOf(open.ref) : undefined;
  const core = coreProgress(state.done);

  return (
    <div className="space-y-6">
      {open && openPaper && (
        <section className="gp-card gp-accent-card p-5 flex flex-wrap items-center justify-between gap-4" aria-label="Open paper">
          <div>
            <h2 className="gp-h2">You have a paper open: {openPaper.name}</h2>
            <p className="text-[14px] gp-t2 mt-1">{[...open.answers].filter(c => c !== '-').length} of {open.answers.length} answered, {open.endsAt == null ? `${clockText(open.left)} left` : secondsLeft(open) > 0 ? `${clockText(secondsLeft(open))} left and running` : 'time is up on this section'}.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/govt/mocks/run" className="gp-btn gp-btn-primary">Go on <ArrowRight size={14} aria-hidden /></Link>
            <button onClick={() => { clearRun(); setOpen(null); }} className="gp-btn gp-btn-danger">Throw it away</button>
          </div>
        </section>
      )}

      <SundayTest highlight={wanted === 'weekly'} disabled={!!open} onStart={start} />

      <section aria-labelledby="papers" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="papers" className="gp-h1">Full papers</h2>
          <label className="flex items-center gap-2 text-[13.5px] gp-t2">Exam
            <select value={e.id} onChange={x => router.replace(`/govt/mocks?exam=${x.target.value}`, { scroll: false })} className="gp-input gp-select">
              {FAMILIES.map(f => <optgroup key={f.id} label={f.title}>{examsOf(f.id).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</optgroup>)}
            </select>
          </label>
        </div>
        {core.done < core.total * 0.6 && <p className="gp-callout !text-[14px]">You have done {pct(core.done / core.total)} of the common syllabus. One paper now is good to see the pattern. Save the rest for after the syllabus, when a low mark tells you something.</p>}
        <div className="grid gap-4 md:grid-cols-2">
          {papersOf(e.id).map(p => <PaperCard key={p.id} paper={p} highlight={p.id === wanted} disabled={!!open} onStart={start} />)}
        </div>
        {papersOf(e.id).length === 0 && <p className="text-[14px] gp-t2">No paper of this exam can be made in the app.</p>}
      </section>
    </div>
  );
}

function SundayTest({ highlight, disabled, onStart }: { highlight: boolean; disabled: boolean; onStart: (r: Omit<PaperRef, 'seed'>) => void }) {
  const { state, today } = useGovt();
  const week = topicsOfWeek(state.done, today).filter(t => ASKED_TOPICS.has(t));
  const ever = CORE_TOPICS.filter(t => ASKED_TOPICS.has(t.id) && Object.keys(state.done).some(id => id.startsWith(`${t.id}#`))).map(t => t.id);
  const topics = week.length ? week : ever;
  return (
    <section className={clsx('gp-card p-5 flex flex-wrap items-center justify-between gap-4', highlight && 'gp-accent-card')} aria-label="Sunday test">
      <div className="min-w-0 max-w-2xl">
        <h2 className="gp-h2">Sunday test</h2>
        <p className="text-[14px] leading-relaxed gp-t2 mt-1">
          {topics.length === 0 ? 'Tick your first topic and a test on it is ready here.'
            : <>{TEST_SIZE} questions in {TEST_SIZE} minutes, 0.25 cut for a wrong one. {week.length ? 'This week’s topics' : 'Nothing ticked this week, so everything done so far'}: {topics.slice(0, 8).map(id => topicById(id)!.title).join(', ')}{topics.length > 8 && ` and ${topics.length - 8} more`}.</>}
        </p>
      </div>
      <button disabled={disabled || topics.length === 0} onClick={() => onStart({ paper: 'weekly', topics })} className={clsx('gp-btn', highlight && 'gp-btn-primary')}>Start the test <ArrowRight size={14} aria-hidden /></button>
    </section>
  );
}

function PaperCard({ paper: p, highlight, disabled, onStart }: { paper: Paper; highlight: boolean; disabled: boolean; onStart: (r: Omit<PaperRef, 'seed'>) => void }) {
  const { state } = useGovt();
  const sat = state.attempts.filter(a => a.paper === p.id && a.section == null);
  const best = sat.length ? Math.max(...sat.map(a => a.marks)) : null;
  const clocks = clocksOf(p);
  return (
    <article className={clsx('gp-card p-5 flex flex-col gap-3.5', highlight && 'gp-accent-card')}>
      <header>
        <h3 className="gp-h2 !text-[17px]">{p.name}</h3>
        <p className="text-[13.5px] gp-t2 mt-1">{questionCount(p)} questions, {fullMarks(p)} marks, {plural(p.minutes, 'minute')}, {cutText(p)}.{clocks.length > 1 && ' Each section has its own clock.'}</p>
      </header>
      {p.mustMark && <p className="text-[13.5px] gp-t2">Five choices, as in the real paper: mark E when you leave a question. An empty one is cut like a wrong one.</p>}
      {p.gap && <p className="text-[13.5px] gp-t2">{p.gap}</p>}
      {best != null && <p className="text-[13.5px] gp-t1"><b className="font-semibold">Best {best}</b>, last {sat[sat.length - 1].marks}, sat {plural(sat.length, 'time')}.</p>}
      <div className="flex flex-wrap items-center gap-2 mt-auto pt-1">
        <button disabled={disabled} onClick={() => onStart({ paper: p.id })} className="gp-btn gp-btn-primary">Start the full paper</button>
        {p.sections.length > 1 && (
          <select value="" disabled={disabled} onChange={x => onStart({ paper: p.id, section: Number(x.target.value) })} className="gp-input gp-select !rounded-full !h-9 !py-0" aria-label={`One section of ${p.name}`}>
            <option value="" disabled>Only one section…</option>
            {p.sections.map((s, i) => <option key={s.name} value={i}>{s.name}, {sittingOf({ paper: p.id, section: i })!.minutes} min</option>)}
          </select>
        )}
      </div>
      {disabled && <p className="text-[12.5px] gp-t3">Finish the open paper first.</p>}
    </article>
  );
}

// ── Progress ──

function Progress() {
  const { state } = useGovt();
  const router = useRouter();
  const kinds = useMemo(() => {
    const m = new Map<string, Attempt[]>();
    for (const a of state.attempts) { const k = a.section == null ? a.paper : `${a.paper}:${a.section}`; m.set(k, [...(m.get(k) ?? []), a]); }
    return [...m].sort((a, b) => b[1][b[1].length - 1].at.localeCompare(a[1][a[1].length - 1].at));
  }, [state.attempts]);
  const [kind, setKind] = useState('');
  const [key, list] = kinds.find(([k]) => k === kind) ?? kinds[0] ?? ['', []];
  const line = list.length && list[0].section == null ? paperById(list[0].paper)?.line : undefined;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem] items-start">
      <div className="space-y-5 min-w-0">
        <section className="gp-card p-5" aria-labelledby="trend">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h2 id="trend" className="gp-h1">Your marks</h2>
            {kinds.length > 1 && <select value={key} onChange={x => setKind(x.target.value)} className="gp-input gp-select" aria-label="Paper">{kinds.map(([k, l]) => <option key={k} value={k}>{l[0].title}</option>)}</select>}
          </div>
          {list.length === 0 ? <p className="text-[14.5px] gp-t2">No paper yet. After the first one your marks appear here, next to a real cut-off where there is one.</p> : (
            <>
              <p className="text-[14px] font-semibold gp-t1 mb-1">{list[0].title}<span className="font-normal gp-t2"> out of {list[0].outOf}</span></p>
              <TrendChart points={list} outOf={list[0].outOf} line={line} onOpen={id => router.push(`/govt/mocks/${id}`)} />
              <div className="overflow-x-auto mt-3">
                <table className="gv-table">
                  <thead><tr><th>Date</th><th className="num">Marks</th><th className="num">Right</th><th className="num">Wrong</th><th className="num">Left</th><th className="num">Time</th><th><span className="sr-only">Open</span></th></tr></thead>
                  <tbody>{[...list].reverse().map(a => { const sum = (k: 'right' | 'wrong' | 'left') => a.sections.reduce((n, s) => n + s[k], 0); return (
                    <tr key={a.id}><td>{fmtDay(a.at.slice(0, 10))}</td><td className="num !text-[color:var(--gp-text)] font-semibold">{a.marks}</td><td className="num">{sum('right')}</td><td className="num">{sum('wrong')}</td><td className="num">{sum('left')}</td><td className="num">{Math.round(a.seconds / 60)} min</td><td className="num"><Link href={`/govt/mocks/${a.id}`} className="gp-link">Review</Link></td></tr>
                  ); })}</tbody>
                </table>
              </div>
            </>
          )}
        </section>
        <Outside />
      </div>
      <aside><WeakTopics /></aside>
    </div>
  );
}

const ENOUGH = 5;

function WeakTopics() {
  const { state } = useGovt();
  const rows = Object.entries(state.stats).filter(([id, [n]]) => n >= ENOUGH && topicById(id)).map(([id, [n, r]]) => ({ t: topicById(id)!, n, r, share: r / n })).sort((a, b) => a.share - b.share);
  const weak = rows.filter(x => x.share < 0.75).slice(0, 10);
  return (
    <section className="gp-card p-4" aria-labelledby="weak">
      <h2 id="weak" className="gp-h2">Weakest topics</h2>
      <p className="text-[13px] gp-t2 mt-1 mb-3">{weak.length ? 'From every question you answered, in practice and in papers.' : rows.length ? 'Nothing below 75% right now.' : `A topic shows up here after ${ENOUGH} answered questions.`}</p>
      <ul className="space-y-3">
        {weak.map(({ t, n, r, share }) => (
          <li key={t.id}>
            <Link href={`/govt/syllabus/${t.id}`} className="group block">
              <span className="flex items-baseline justify-between gap-2 text-[13.5px] mb-1"><span className="gp-t1 font-medium group-hover:underline underline-offset-2">{t.title}</span><span className="gp-t2 tabular-nums shrink-0">{r} of {n}</span></span>
              <Bar value={share} label={`${t.title}: right answers`} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Papers sat somewhere else: a test series, or an old question paper with a stopwatch. */
function Outside() {
  const { state, store, today } = useGovt();
  const blank = { exam: state.nextExam as ExamId, name: '', marks: '', outOf: '', date: today, note: '' };
  const [f, setF] = useState(blank);
  const set = (k: keyof typeof f) => (x: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF(o => ({ ...o, [k]: x.target.value }));
  const marks = Number(f.marks), outOf = Number(f.outOf);
  const ok = !!f.name.trim() && f.marks !== '' && outOf > 0 && marks <= outOf;
  const add = (x: React.FormEvent) => {
    x.preventDefault();
    if (!ok) return;
    store.update(s => ({ logged: [...s.logged, { id: `l${Date.now().toString(36)}`, exam: f.exam, name: f.name.trim(), marks, outOf, date: f.date || today, note: f.note.trim() }] }));
    setF({ ...blank, exam: f.exam, outOf: f.outOf });
  };
  const rows = [...state.logged].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className="gp-card p-5" aria-labelledby="outside">
      <h2 id="outside" className="gp-h1">Papers sat elsewhere</h2>
      <p className="text-[14px] gp-t2 mt-1 mb-4">Previous-year papers and test-series mocks. These are the best practice in the last month, so keep their marks here too.</p>
      <form onSubmit={add} className="grid gap-2.5 sm:grid-cols-6 items-end">
        <label className="sm:col-span-2 text-[12.5px] gp-t2">Exam<select value={f.exam} onChange={set('exam')} className="gp-input gp-select w-full mt-1">{FAMILIES.map(x => <optgroup key={x.id} label={x.title}>{examsOf(x.id).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</optgroup>)}</select></label>
        <label className="sm:col-span-4 text-[12.5px] gp-t2">Paper<input value={f.name} onChange={set('name')} placeholder="CGL 2024 Tier I, 9 Sept, shift 1" className="gp-input w-full mt-1" /></label>
        <label className="sm:col-span-1 text-[12.5px] gp-t2">Marks<input type="number" step="0.01" value={f.marks} onChange={set('marks')} className="gp-input w-full mt-1" /></label>
        <label className="sm:col-span-1 text-[12.5px] gp-t2">Out of<input type="number" step="1" value={f.outOf} onChange={set('outOf')} className="gp-input w-full mt-1" /></label>
        <label className="sm:col-span-2 text-[12.5px] gp-t2">Date<input type="date" value={f.date} max={today} onChange={set('date')} className="gp-input w-full mt-1" /></label>
        <label className="sm:col-span-6 text-[12.5px] gp-t2">What went wrong<input value={f.note} onChange={set('note')} placeholder="Optional: two puzzles took 14 minutes" className="gp-input w-full mt-1" /></label>
        <button disabled={!ok} className="gp-btn gp-btn-primary sm:col-span-2 justify-self-start">Add</button>
      </form>
      {rows.length > 0 && (
        <div className="overflow-x-auto mt-4">
          <table className="gv-table">
            <thead><tr><th>Date</th><th>Paper</th><th className="num">Marks</th><th><span className="sr-only">Remove</span></th></tr></thead>
            <tbody>{rows.map(r => <tr key={r.id}><td className="whitespace-nowrap">{fmtDay(r.date)}</td><td><span className="gp-t1 font-medium">{exam(r.exam).name}: {r.name}</span>{r.note && <span className="block text-[13px]">{r.note}</span>}</td><td className="num !text-[color:var(--gp-text)] font-semibold">{r.marks}/{r.outOf}</td><td className="num"><button onClick={() => store.update(s => ({ logged: s.logged.filter(l => l.id !== r.id) }))} className="gp-btn gp-btn-ghost gp-btn-sm gp-btn-icon" aria-label={`Remove ${r.name}`}><Trash2 size={13} /></button></td></tr>)}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}
