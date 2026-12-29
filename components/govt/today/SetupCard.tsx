'use client';

import React, { useMemo, useState } from 'react';
import { clsx } from 'clsx';
import { ArrowRight } from 'lucide-react';
import type { CoreSubjectId, ExamId } from '@/lib/govt/types';
import { CORE_SUBJECTS, partIds, topicsOf } from '@/lib/govt/topics';
import { FAMILIES, examsOf, exam } from '@/lib/govt/exams';
import { KNOWN, PACES, buildPlan, fmtDay } from '@/lib/govt/plan';
import { useGovt } from '../GovtApp';

/** The official next date of an exam, if one is printed and still ahead. */
export const nextOfficialDate = (id: ExamId, today: string): string =>
  exam(id).dates.find(d => d.official && d.date && d.date >= today && !/apply|notice|form/i.test(d.label))?.date ?? '';

/** First visit: the exam, the pace and the day. Everything here can be changed later in Plan. */
export default function SetupCard() {
  const { store, state, today } = useGovt();
  const [nextExam, setNextExam] = useState<ExamId>(state.nextExam);
  const [perDay, setPerDay] = useState(state.perDay);
  const [start, setStart] = useState(today);
  const [known, setKnown] = useState<CoreSubjectId[]>([]);

  const done = useMemo(() => {
    const d = { ...state.done };
    for (const id of known.flatMap(topicsOf).flatMap(partIds)) d[id] ??= KNOWN;
    return d;
  }, [state.done, known]);
  const startDate = start || today;
  const preview = useMemo(() => buildPlan({ ...state, done, nextExam, perDay, startDate, anchor: startDate }, today), [state, done, nextExam, perDay, startDate, today]);

  const go = () => store.update(() => ({ startDate, anchor: startDate, perDay, nextExam, done, examDate: nextOfficialDate(nextExam, today) }));

  return (
    <section className="gp-card p-5 md:p-7 space-y-6">
      <div className="max-w-2xl">
        <h1 className="gv-title">Study once, be ready for all five</h1>
        <p className="mt-2 text-[15px] leading-relaxed gp-t2">
          Maths, reasoning, English and general studies are common to UPSC, BPSC, SSC, Railway and Banks. You finish that common syllabus first. Then come the few extras of the exam you sit next, and then its mocks.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <label className="block">
          <span className="block text-[13px] font-semibold gp-t1 mb-1.5">Which exam comes first?</span>
          <select value={nextExam} onChange={e => setNextExam(e.target.value as ExamId)} className="gp-input gp-select w-full">
            {FAMILIES.map(f => <optgroup key={f.id} label={f.title}>{examsOf(f.id).map(e => <option key={e.id} value={e.id}>{e.name}</option>)}</optgroup>)}
          </select>
          <span className="block mt-1.5 text-[12.5px] gp-t3">You can change it any day. Nothing you did is lost.</span>
        </label>
        <div>
          <span className="block text-[13px] font-semibold gp-t1 mb-1.5" id="pace-label">Study sessions a day</span>
          <div className="gv-seg" role="group" aria-labelledby="pace-label">
            {PACES.map(p => <button key={p.perDay} aria-pressed={perDay === p.perDay} onClick={() => setPerDay(p.perDay)}>{p.perDay}</button>)}
          </div>
          <span className="block mt-1.5 text-[12.5px] gp-t3">{PACES.find(p => p.perDay === perDay)?.about}, Monday to Saturday. Sunday is a test.</span>
        </div>
        <label className="block">
          <span className="block text-[13px] font-semibold gp-t1 mb-1.5">Start on</span>
          <input type="date" value={start} min={today} onChange={e => setStart(e.target.value)} className="gp-input w-full" />
        </label>
      </div>

      <div>
        <span className="block text-[13px] font-semibold gp-t1 mb-1.5">Anything you know well already? It leaves the plan.</span>
        <div className="flex flex-wrap gap-1.5">
          {CORE_SUBJECTS.map(s => {
            const on = known.includes(s.id as CoreSubjectId);
            return (
              <button key={s.id} aria-pressed={on} onClick={() => setKnown(k => (on ? k.filter(x => x !== s.id) : [...k, s.id as CoreSubjectId]))} className={clsx('gp-btn gp-btn-sm', on && 'gp-btn-active')}>
                {s.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-5 border-t gp-border">
        <button onClick={go} className="gp-btn gp-btn-primary">Start the plan <ArrowRight size={15} aria-hidden /></button>
        <p className="text-[14px] gp-t2 min-w-0">
          {preview.coreEnds && <>Common syllabus done by <b className="gp-t1 font-semibold">{fmtDay(preview.coreEnds)}</b>. </>}
          {preview.ends && <>{exam(nextExam).name} extras and mocks done by <b className="gp-t1 font-semibold">{fmtDay(preview.ends)}</b>.</>}
        </p>
      </div>
    </section>
  );
}
