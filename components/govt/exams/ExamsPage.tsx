'use client';

import React from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { ChevronRight } from 'lucide-react';
import type { Exam, FamilyId } from '@/lib/govt/types';
import { CHECKED_ON, FAMILIES, examsOf } from '@/lib/govt/exams';
import { CORE_SUBJECTS, topicsOf } from '@/lib/govt/topics';
import { firstStageCoverage } from '@/lib/govt/coverage';

import { useGovt } from '../GovtApp';
import { Bar, PageHead, asks, pct } from '../shared/ui';

/** The next printed date of an exam, or the last thing known about it. */
function nextDate(e: Exam, today: string): string {
  const ahead = e.dates.find(d => d.date && d.date >= today);
  if (ahead) return `${ahead.label}: ${ahead.value}`;
  const d = e.dates[0];
  return d ? `${d.label}: ${d.value}` : e.cycle;
}

export default function ExamsPage() {
  const { state, today } = useGovt();
  return (
    <div className="gv-page">
      <PageHead title="Exams" text="Pattern, full syllabus, roadmap, cut-offs and dates of each exam. The bar shows how much of its first paper you have covered so far." />

      <div className="space-y-8">
        {FAMILIES.map(f => (
          <section key={f.id} aria-labelledby={`fam-${f.id}`}>
            <h2 id={`fam-${f.id}`} className="mb-3"><span className="gp-h1">{f.title}</span> <span className="text-[14px] gp-t2 ml-1.5">{f.about}</span></h2>
            <div className={clsx('grid gap-3', examsOf(f.id).length > 1 && 'sm:grid-cols-2 lg:grid-cols-3')}>
              {examsOf(f.id).map(e => {
                const c = firstStageCoverage(e, state.done);
                const isNext = !!state.startDate && e.id === state.nextExam;
                return (
                  <Link key={e.id} href={`/govt/exams/${e.id}`} className={clsx('gp-card gp-card-hover p-4 flex flex-col gap-3 group', isNext && 'gp-accent-card')}>
                    <span className="flex items-start justify-between gap-2">
                      <span className="gp-display text-[17px] font-bold gp-t1">{e.name}</span>
                      {isNext ? <span className="gp-chip gp-chip-green">Next exam</span> : <ChevronRight size={16} className="gp-t3 mt-1 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden />}
                    </span>
                    <span className="text-[13.5px] leading-snug gp-t2 flex-1">{e.about}</span>
                    <span className="block text-[12.5px] leading-snug gp-t2">{nextDate(e, today)}</span>
                    <span className="flex items-center gap-2.5">
                      <Bar value={c} className="flex-1" label={`${e.name} first paper covered`} />
                      <span className="text-[12.5px] font-semibold gp-t1 tabular-nums">{pct(c)}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}

        <Common />
        <p className="text-[13px] gp-t3">Patterns, cut-offs and dates were checked on {CHECKED_ON}. Before you fill a form, read the notice on the official site.</p>
      </div>
    </div>
  );
}

const LEVEL = ['Not asked', 'A part', 'All of it'] as const;

/** Why one study is enough: what each family asks from the common syllabus. */
function Common() {
  const share = (f: FamilyId, subject: (typeof CORE_SUBJECTS)[number]) => {
    const topics = topicsOf(subject.id);
    const asked = topics.filter(t => examsOf(f).some(e => asks(e, t.id))).length;
    return asked === 0 ? 0 : asked >= topics.length * 0.9 ? 2 : 1;
  };
  return (
    <section className="gp-card p-5" aria-labelledby="common">
      <h2 id="common" className="gp-h1">What they have in common</h2>
      <p className="text-[14px] gp-t2 mt-1 mb-3 max-w-2xl">This is why you study once. Each row is a subject of the common syllabus, and each column shows how much of it that exam asks.</p>
      <div className="overflow-x-auto">
        <table className="gv-table min-w-[560px]">
          <thead><tr><th>Subject</th>{FAMILIES.map(f => <th key={f.id}>{f.title}</th>)}</tr></thead>
          <tbody>
            {CORE_SUBJECTS.map(s => (
              <tr key={s.id}>
                <td className="!text-[color:var(--gp-text)] font-medium"><Link href={`/govt/syllabus?s=${s.id}`} className="hover:underline underline-offset-2">{s.title}</Link></td>
                {FAMILIES.map(f => { const v = share(f.id, s); return <td key={f.id} className="whitespace-nowrap"><span className="gv-share" data-level={v} aria-hidden />{LEVEL[v]}</td>; })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}


