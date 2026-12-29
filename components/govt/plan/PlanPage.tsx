'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import type { ExamId } from '@/lib/govt/types';
import { FAMILIES, exam, examsOf } from '@/lib/govt/exams';
import { PACES, daysBetween, fmtDay, fmtShort, type PlanDay, type PlanItem } from '@/lib/govt/plan';
import { useGovt } from '../GovtApp';
import { PageHead, plural } from '../shared/ui';
import Roadmap from '../exams/Roadmap';
import SetupCard, { nextOfficialDate } from '../today/SetupCard';
import { describe } from '../today/ItemRow';

const DAYS = 14;

/** The road to the next exam, the days ahead, and the settings that shape them. */
export default function PlanPage() {
  const { state, plan } = useGovt();
  if (!state.startDate) return <div className="gv-page"><SetupCard /></div>;
  const e = exam(state.nextExam);
  return (
    <div className="gv-page">
      <PageHead title="Plan" text="The plan bends with you. What you do not finish today stays next in line, and a change here never removes a tick." />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem] items-start">
        <div className="space-y-5 min-w-0 order-2 lg:order-1">
          <section className="gp-card p-5 md:p-6" aria-labelledby="steps">
            <h2 id="steps" className="gp-h1">The road to {e.name}</h2>
            <p className="text-[14px] gp-t2 mt-1 mb-5">{plural(plan.doneCount, 'step')} done out of {plan.total}.{plan.ends && <> At this pace it ends on <b className="font-semibold gp-t1">{fmtDay(plan.ends)}</b>.</>}</p>
            <Roadmap plan={plan} />
          </section>
          <Ahead />
          <Past />
        </div>
        <aside className="order-1 lg:order-2 lg:sticky lg:top-5"><Settings /></aside>
      </div>
    </div>
  );
}

function Settings() {
  const { state, store, today, plan } = useGovt();
  const e = exam(state.nextExam);
  const official = nextOfficialDate(state.nextExam, today);
  const left = state.examDate ? daysBetween(today, state.examDate) : null;
  return (
    <section className="gp-card p-4 space-y-4" aria-labelledby="settings">
      <h2 id="settings" className="gp-h2">Settings</h2>
      <label className="block">
        <span className="block text-[13px] font-semibold gp-t1 mb-1.5">Next exam</span>
        <select value={state.nextExam} onChange={x => { const id = x.target.value as ExamId; store.update(() => ({ nextExam: id, anchor: today, examDate: nextOfficialDate(id, today) })); }} className="gp-input gp-select w-full">
          {FAMILIES.map(f => <optgroup key={f.id} label={f.title}>{examsOf(f.id).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</optgroup>)}
        </select>
      </label>
      <label className="block">
        <span className="block text-[13px] font-semibold gp-t1 mb-1.5">Exam date, if you know it</span>
        <input type="date" value={state.examDate} min={today} onChange={x => { const v = x.target.value; store.update(() => ({ examDate: v })); }} className="gp-input w-full" />
        {left != null && left >= 0 && <span className="block mt-1.5 text-[12.5px] gp-t2">{left === 0 ? 'That is today.' : `${plural(left, 'day')} from today.`}{plan.ends && plan.ends > state.examDate && ' The plan ends after it: raise the pace, or study its topics first.'}</span>}
        {official && official !== state.examDate && <button type="button" onClick={() => store.update(() => ({ examDate: official }))} className="block mt-1.5 text-[12.5px] gp-link">Use the official date, {fmtDay(official)}</button>}
      </label>
      <div>
        <span className="block text-[13px] font-semibold gp-t1 mb-1.5" id="pace">Study sessions a day</span>
        <div className="gv-seg" role="group" aria-labelledby="pace">
          {PACES.map(p => <button key={p.perDay} aria-pressed={state.perDay === p.perDay} onClick={() => store.update(() => ({ perDay: p.perDay, anchor: today }))}>{p.perDay}</button>)}
        </div>
        <span className="block mt-1.5 text-[12.5px] gp-t2">{PACES.find(p => p.perDay === state.perDay)?.about}, Monday to Saturday.</span>
      </div>
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input type="checkbox" className="gp-check mt-0.5" checked={state.examFirst} onChange={x => { const v = x.target.checked; store.update(() => ({ examFirst: v, anchor: today })); }} />
        <span className="text-[13.5px] gp-t2"><b className="font-semibold gp-t1">Next exam first.</b> Study the common topics {e.name} asks before the ones it does not. Good when the exam is close.</span>
      </label>
    </section>
  );
}

function Line({ item }: { item: PlanItem }) {
  const { state } = useGovt();
  const d = describe(item);
  return (
    <li className="text-[14px] leading-snug">
      <Link href={d.href} className={clsx('font-medium hover:underline underline-offset-2', state.done[item.id] ? 'gp-t3 line-through' : 'gp-t1')}>{d.title}</Link>
      <span className="gp-t3"> {d.label}</span>
    </li>
  );
}

function Day({ day }: { day: PlanDay }) {
  return (
    <li className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 px-4 py-2.5">
      <span className="text-[13.5px] gp-t2 tabular-nums">{fmtShort(day.date)}</span>
      {day.items.length > 0 ? <ul className="space-y-1">{day.items.map(i => <Line key={i.id} item={i} />)}</ul>
        : <span className={clsx('text-[14px]', day.test ? 'gp-yellow font-medium' : 'gp-t3')}>{day.test ? 'Sunday test, then rest' : 'Free day'}</span>}
    </li>
  );
}

function Ahead() {
  const { plan } = useGovt();
  const [n, setN] = useState(DAYS);
  if (plan.ahead.length === 0) return null;
  return (
    <section className="gp-card py-4" aria-labelledby="ahead">
      <h2 id="ahead" className="gp-h1 px-4 mb-1.5">The next days</h2>
      <ul className="gp-divide">{plan.ahead.slice(0, n).map(d => <Day key={d.date} day={d} />)}</ul>
      {n < plan.ahead.length && (
        <div className="px-4 pt-3 flex flex-wrap gap-2">
          <button onClick={() => setN(x => x + 28)} className="gp-btn gp-btn-sm">Show four more weeks</button>
          <button onClick={() => setN(plan.ahead.length)} className="gp-btn gp-btn-sm">Show all {plural(plan.ahead.length, 'day')}</button>
        </div>
      )}
    </section>
  );
}

function Past() {
  const { plan } = useGovt();
  const [n, setN] = useState(7);
  if (plan.past.length === 0) return null;
  return (
    <section className="gp-card py-4" aria-labelledby="past">
      <h2 id="past" className="gp-h1 px-4 mb-1.5">What you have done</h2>
      <ul className="gp-divide">{plan.past.slice(0, n).map(d => <Day key={d.date} day={{ ...d, test: false }} />)}</ul>
      {n < plan.past.length && <div className="px-4 pt-3"><button onClick={() => setN(x => x + 28)} className="gp-btn gp-btn-sm">Show older days</button></div>}
    </section>
  );
}
