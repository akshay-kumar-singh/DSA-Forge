'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { clsx } from 'clsx';
import { Check, ChevronRight } from 'lucide-react';
import type { SubjectId, Topic } from '@/lib/govt/types';
import { CORE_SUBJECTS, EXTRA_SUBJECTS, SUBJECTS, partIds, topicsOf } from '@/lib/govt/topics';
import { sessionsOf, topicDone } from '@/lib/govt/coverage';
import { FAMILIES, examById, examsOf } from '@/lib/govt/exams';
import { KNOWN } from '@/lib/govt/plan';
import { useGovt } from '../GovtApp';
import { AskedBy, Bar, PageHead, PartTicks, asks, plural, useKnown } from '../shared/ui';

/** One list of topics for every exam. */
export default function SyllabusPage() {
  const { state } = useGovt();
  const params = useSearchParams();
  const router = useRouter();
  const e = examById(params.get('exam') ?? '');
  const subject = SUBJECTS.find(s => s.id === params.get('s')) ?? SUBJECTS[0];
  const shown = (id: SubjectId) => topicsOf(id).filter(t => !e || asks(e, t.id));
  const link = (s: string, exam = e?.id) => `/govt/syllabus?s=${s}${exam ? `&exam=${exam}` : ''}`;
  const visible = SUBJECTS.filter(s => shown(s.id).length > 0);
  const open = visible.includes(subject) ? subject : visible[0];

  const progress = (id: SubjectId) => { const r = sessionsOf(shown(id).map(t => t.id), state.done); return r.total ? r.done / r.total : 0; };
  const group = (title: string, list: typeof SUBJECTS) => {
    const rows = list.filter(s => visible.includes(s));
    return rows.length > 0 && (
      <div>
        <h2 className="text-[12.5px] font-semibold gp-t3 px-2.5 mb-1">{title}</h2>
        <ul className="space-y-0.5">
          {rows.map(s => {
            const p = progress(s.id);
            return (
              <li key={s.id}>
                <Link href={link(s.id)} replace scroll={false} aria-current={s === open ? 'true' : undefined} className={clsx('gp-side-item !gap-3', s === open && 'gp-side-item-active')}>
                  <span className="flex-1 min-w-0 truncate">{s.title}</span>
                  {p === 1 ? <Check size={14} className="gp-green shrink-0" aria-label="Done" /> : <span className="w-12 shrink-0"><Bar value={p} label={`${s.title} done`} className="!h-1" /></span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  return (
    <div className="gv-page">
      <PageHead title="Syllabus" text="One list for every exam. Finish a session, tick it, and it counts in every exam that asks the topic.">
        <label className="flex items-center gap-2 text-[13px] gp-t2">
          Show
          <select value={e?.id ?? ''} onChange={x => router.replace(link(open.id, x.target.value as never), { scroll: false })} className="gp-input gp-select">
            <option value="">every topic</option>
            {FAMILIES.map(f => <optgroup key={f.id} label={f.title}>{examsOf(f.id).map(x => <option key={x.id} value={x.id}>only {x.name}</option>)}</optgroup>)}
          </select>
        </label>
      </PageHead>

      <div className="grid gap-5 md:grid-cols-[13.5rem_minmax(0,1fr)] items-start">
        <nav className="hidden md:block space-y-4 md:sticky md:top-5" aria-label="Subjects">
          {group('Common syllabus', CORE_SUBJECTS)}
          {group('Extra, by exam', EXTRA_SUBJECTS)}
        </nav>
        <label className="md:hidden">
          <span className="sr-only">Subject</span>
          <select value={open.id} onChange={x => router.replace(link(x.target.value), { scroll: false })} className="gp-input gp-select w-full !text-[15px] font-semibold">
            <optgroup label="Common syllabus">{CORE_SUBJECTS.filter(s => visible.includes(s)).map(s => <option key={s.id} value={s.id}>{s.title}</option>)}</optgroup>
            <optgroup label="Extra, by exam">{EXTRA_SUBJECTS.filter(s => visible.includes(s)).map(s => <option key={s.id} value={s.id}>{s.title}</option>)}</optgroup>
          </select>
        </label>

        <SubjectTopics key={open.id} title={open.title} about={open.about} extra={!!open.extra} topics={shown(open.id)} />
      </div>
    </div>
  );
}

function SubjectTopics({ title, about, extra, topics }: { title: string; about: string; extra: boolean; topics: Topic[] }) {
  const { state } = useGovt();
  const known = useKnown();
  const { done, total } = sessionsOf(topics.map(t => t.id), state.done);
  const left = topics.filter(t => !topicDone(t, state.done));
  const marked = topics.some(t => partIds(t).some(id => state.done[id] === KNOWN));
  return (
    <section className="gp-card p-1.5" aria-labelledby="subject-title">
      <header className="px-3.5 pt-3 pb-3 space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="subject-title" className="gp-h1">{title}</h2>
          <span className="text-[13px] gp-t2 tabular-nums">{done} of {plural(total, 'session')}</span>
        </div>
        <p className="text-[13.5px] gp-t2">{about}</p>
        <Bar value={total ? done / total : 0} label={`${title} done`} />
      </header>
      <ul className="gp-divide">
        {topics.map(t => {
          const all = topicDone(t, state.done);
          return (
            <li key={t.id} className="group flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-2.5 px-3.5 py-3 rounded-[10px] hover:bg-[var(--gp-surface-2)]">
              <Link href={`/govt/syllabus/${t.id}`} className="min-w-0 flex-1 basis-full sm:basis-auto">
                <span className={clsx('flex items-center gap-1 text-[15px] font-semibold', all ? 'gp-t2' : 'gp-t1')}>
                  {t.title}<ChevronRight size={14} className="gp-t3 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
                </span>
                <span className="block text-[13px] leading-snug gp-t2 mt-0.5">{t.covers.join(', ')}</span>
              </Link>
              {!extra && <span className="sm:w-36 sm:shrink-0 sm:[&>span]:justify-end"><AskedBy topicId={t.id} /></span>}
              <PartTicks topic={t} />
            </li>
          );
        })}
      </ul>
      <footer className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3.5 py-3 border-t gp-border text-[13px] gp-t2">
        <span className="flex-1 min-w-[15rem]">Each box is one session of about 75 minutes: learn it, then 20 to 30 questions.</span>
        {left.length > 0 && <button onClick={() => known(topics, true)} className="gp-btn gp-btn-sm" title="Leaves the plan. You can take it back.">I know all of {title}</button>}
        {marked && <button onClick={() => known(topics, false)} className="gp-btn gp-btn-sm">Put it back in the plan</button>}
      </footer>
    </section>
  );
}

