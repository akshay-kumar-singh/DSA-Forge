'use client';

import React from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { ArrowRight, Check } from 'lucide-react';
import type { ExamId } from '@/lib/govt/types';
import { addDays, daysBetween, fmtDay, fmtShort, isTestDay, topicsOfWeek, type PlanDay } from '@/lib/govt/plan';
import { coreProgress, firstStageCoverage } from '@/lib/govt/coverage';
import { FAMILIES, exam, examsOf } from '@/lib/govt/exams';
import { useGovt } from '../GovtApp';
import { Bar, pct, plural } from '../shared/ui';
import SetupCard from './SetupCard';
import ItemRow, { describe } from './ItemRow';

/** Today: the day's sessions, and what they add up to. */
export default function TodayPage() {
  const { state, plan, today } = useGovt();
  if (!state.startDate) return <div className="gv-page"><SetupCard /></div>;

  const { items, test } = plan.today;
  const waiting = state.startDate > today;
  const allDone = items.length > 0 && items.every(i => state.done[i.id]);
  const finished = !waiting && plan.doneCount === plan.total;
  const next = plan.ahead.find(d => d.items.length > 0);

  return (
    <div className="gv-page space-y-5">
      <Where />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem] items-start">
        <div className="space-y-5 min-w-0">
          <section className="gp-card p-1.5" aria-labelledby="today-title">
            <header className="flex items-start justify-between gap-3 px-3 pt-3 pb-2">
              <h1 id="today-title" className="gv-title">{fmtDay(today, true)}</h1>
              {items.length > 0 && <span className={clsx('gp-chip shrink-0 mt-1.5', allDone && 'gp-chip-green')}>{allDone && <Check size={11} aria-hidden />}{items.filter(i => state.done[i.id]).length} of {items.length} done</span>}
            </header>
            {waiting && <p className="px-3 pb-3 text-[14.5px] gp-t2">Your plan starts on {fmtDay(state.startDate)}, in {plural(daysBetween(today, state.startDate), 'day')}. You can begin early from the list below.</p>}
            {finished && <p className="px-3 pb-3 text-[14.5px] gp-t2">Every session and mock for {exam(state.nextExam).name} is done. Keep sitting papers, or pick the next exam in <Link href="/govt/plan" className="gp-link">Plan</Link>.</p>}
            <div className="gp-divide">
              {test && <TestRow />}
              {items.map(i => <ItemRow key={i.id} item={i} />)}
              {!waiting && <CurrentRow />}
            </div>
          </section>

          {next && <UpNext day={next} early={allDone || test || waiting} />}
        </div>

        <aside className="space-y-5">
          <AllExams />
        </aside>
      </div>
    </div>
  );
}

/** One line on where you stand: the common syllabus, and the next exam. */
function Where() {
  const { state, plan, today } = useGovt();
  const core = coreProgress(state.done);
  const e = exam(state.nextExam);
  const left = state.examDate ? daysBetween(today, state.examDate) : null;
  const late = left != null && plan.coreEnds != null && plan.coreEnds > state.examDate;
  return (
    <section className="gp-card p-4 md:p-5 grid gap-5 md:grid-cols-2 md:divide-x divide-[color:var(--gp-border)]">
      <div className="space-y-2 md:pr-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[14px] font-semibold gp-t1">Common syllabus</span>
          <span className="text-[13px] gp-t2 tabular-nums">{core.done} of {core.total} sessions</span>
        </div>
        <Bar value={core.done / core.total} label="Common syllabus done" className="!h-2" />
        <p className="text-[13.5px] gp-t2">
          {plan.coreEnds ? <>At {plural(state.perDay, 'session')} a day you finish on {fmtDay(plan.coreEnds)}.</> : 'Finished. The rest is extras and mocks.'}
          {plan.delta !== 0 && <span className={clsx('font-semibold', plan.delta > 0 ? 'gp-green' : 'gp-red')}> {plural(Math.abs(plan.delta), 'day')} {plan.delta > 0 ? 'ahead' : 'behind'}.</span>}
        </p>
      </div>
      <div className="space-y-2 md:pl-5">
        <div className="flex items-baseline justify-between gap-3">
          <Link href={`/govt/exams/${e.id}`} className="text-[14px] font-semibold gp-t1 hover:underline underline-offset-2">Next exam: {e.name}</Link>
          <span className="text-[13px] gp-t2 tabular-nums">{pct(firstStageCoverage(e, state.done))} of {e.stages[0].name}</span>
        </div>
        <Bar value={firstStageCoverage(e, state.done)} label={`${e.name} ${e.stages[0].name} syllabus covered`} className="!h-2" />
        <p className="text-[13.5px] gp-t2">
          {left == null ? <>No date set yet. <Link href="/govt/plan" className="gp-link">Add it in Plan</Link> when the notice is out.</>
            : left < 0 ? <>The date you set has passed. <Link href="/govt/plan" className="gp-link">Pick the next one</Link>.</>
              : <>{fmtDay(state.examDate)}, {left === 0 ? 'today' : `in ${plural(left, 'day')}`}.{late && !state.examFirst && <> The common syllabus ends after it. <Link href="/govt/plan" className="gp-link">Study its topics first</Link>.</>}</>}
        </p>
      </div>
    </section>
  );
}

function TestRow() {
  const { state, today } = useGovt();
  const topics = topicsOfWeek(state.done, today).length;
  const sat = state.attempts.some(a => a.paper === 'weekly' && a.at.slice(0, 10) === today);
  return (
    <div className={clsx('gp-row', sat && 'gp-row-done')}>
      <span className={clsx('mt-1 size-[18px] rounded-md flex items-center justify-center shrink-0', sat ? 'gp-chip-green' : 'gp-chip-yellow')}>{sat ? <Check size={12} aria-hidden /> : null}</span>
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] gp-t3">Sunday test</div>
        <div className="gp-row-text text-[15px] font-semibold gp-t1">40 questions from this week</div>
        <p className="text-[13.5px] leading-snug gp-t2 mt-0.5">{topics ? `From the ${plural(topics, 'topic')} you did in the last seven days. The rest of the day is free.` : 'You have not ticked a topic this week, so it asks from everything done so far.'}</p>
      </div>
      <Link href="/govt/mocks?paper=weekly" className="gp-btn gp-btn-sm gp-btn-primary shrink-0 mt-0.5">{sat ? 'Again' : 'Start'} <ArrowRight size={13} aria-hidden /></Link>
    </div>
  );
}

/** The daily half-hour that no syllabus covers. */
function CurrentRow() {
  const { store, state, today } = useGovt();
  const done = !!state.current[today];
  const toggle = () => store.update(s => {
    const current = { ...s.current };
    if (current[today]) delete current[today]; else current[today] = true;
    return { current };
  });
  return (
    <div className={clsx('gp-row', done && 'gp-row-done')}>
      <input type="checkbox" className="gp-check mt-1" checked={done} onChange={toggle} aria-label="Current affairs for today" />
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] gp-t3">Every day, 30 minutes</div>
        <Link href="/govt/notes" className="gp-row-text block text-[15px] font-semibold gp-t1 hover:underline underline-offset-2">Current affairs</Link>
        <p className="text-[13.5px] leading-snug gp-t2 mt-0.5">One newspaper or the PIB page. Write down five lines you may be asked.</p>
      </div>
      <Link href="/govt/notes" className="gp-btn gp-btn-sm shrink-0 mt-0.5" aria-hidden tabIndex={-1}>Write <ArrowRight size={13} /></Link>
    </div>
  );
}

function UpNext({ day, early }: { day: PlanDay; early: boolean }) {
  const { today } = useGovt();
  const title = day.date === addDays(today, 1) ? 'Tomorrow' : fmtShort(day.date);
  if (early) {
    return (
      <section className="gp-card p-1.5" aria-label="Next up">
        <h2 className="gp-h2 px-3 pt-3 pb-1">Next up <span className="font-normal text-[13px] gp-t3">planned for {title.toLowerCase() === 'tomorrow' ? 'tomorrow' : title}, tick it early if you like</span></h2>
        <div className="gp-divide">{day.items.map(i => <ItemRow key={i.id} item={i} />)}</div>
      </section>
    );
  }
  return (
    <section className="px-1" aria-label="Next up">
      <h2 className="text-[13.5px] font-semibold gp-t2 mb-1.5">{title}{isTestDay(addDays(today, 1)) && title !== 'Tomorrow' ? ', after the Sunday test' : ''}</h2>
      <ul className="space-y-1">
        {day.items.map(i => {
          const d = describe(i);
          return <li key={i.id} className="text-[14px] gp-t2"><Link href={d.href} className="hover:underline underline-offset-2">{d.title}</Link> <span className="gp-t3">{d.label}</span></li>;
        })}
      </ul>
    </section>
  );
}

/** The point of the whole section: one study, every exam moves. */
function AllExams() {
  const { state } = useGovt();
  const rows = FAMILIES.map(f => {
    const own = examsOf(f.id);
    const e = own.find(x => x.id === state.nextExam) ?? own[0];
    return { e, value: firstStageCoverage(e, state.done) };
  });
  return (
    <section className="gp-card p-4" aria-labelledby="all-title">
      <h2 id="all-title" className="gp-h2">Every exam moves together</h2>
      <p className="text-[13px] gp-t2 mt-1 mb-3.5">How much of each first paper your finished topics cover.</p>
      <ul className="space-y-3">
        {rows.map(({ e, value }) => (
          <li key={e.id}>
            <Link href={`/govt/exams/${e.id satisfies ExamId}`} className="group block">
              <span className="flex items-baseline justify-between text-[13.5px] mb-1">
                <span className="gp-t1 font-medium group-hover:underline underline-offset-2">{e.name} <span className="gp-t3 font-normal">{e.stages[0].name}</span></span>
                <span className="gp-t1 font-semibold tabular-nums">{pct(value)}</span>
              </span>
              <Bar value={value} label={`${e.name} covered`} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
