'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { ArrowLeft, Sparkles } from 'lucide-react';
import type { Attempt } from '@/lib/govt/types';
import type { Sheet } from '@/lib/govt/questions/types';
import { ENGINE_VERSION } from '@/lib/govt/questions/version';
import { pickOf } from '@/lib/govt/questions/score';
import { paperById, sittingOf, type Paper } from '@/lib/govt/papers';
import { topic } from '@/lib/govt/topics';
import { fmtDay } from '@/lib/govt/plan';
import { useGovt } from '../GovtApp';
import { plural } from '../shared/ui';
import QuestionView, { StemView, Why } from '../questions/QuestionView';
import { asText } from '../questions/as-text';

const FILTERS = [['wrong', 'Wrong'], ['left', 'Left'], ['right', 'Right'], ['all', 'All']] as const;
type Filter = (typeof FILTERS)[number][0];
const PAGE = 10;

export default function ResultPage({ id }: { id: string }) {
  const { state } = useGovt();
  const a = state.attempts.find(x => x.id === id);
  if (!a) {
    return (
      <div className="gv-page space-y-3">
        <h1 className="gv-title">This paper is not here</h1>
        <p className="text-[14.5px] gp-t2">It may have been sat in another browser that has not saved to the cloud yet.</p>
        <Link href="/govt/mocks?view=progress" className="gp-btn">See all your papers</Link>
      </div>
    );
  }
  return <Result attempt={a} />;
}

function Result({ attempt: a }: { attempt: Attempt }) {
  const { state } = useGovt();
  const paper = useMemo(() => sittingOf(a), [a]);
  const sum = (k: 'right' | 'wrong' | 'left' | 'seconds') => a.sections.reduce((n, s) => n + s[k], 0);
  const answered = sum('right') + sum('wrong');
  const line = a.section == null ? paperById(a.paper)?.line : undefined;
  const same = state.attempts.filter(x => x.paper === a.paper && x.section === a.section && x.id !== a.id);
  const best = same.length ? Math.max(...same.map(x => x.marks)) : null;
  const lost = paper ? a.sections.reduce((n, s, i) => n + s.wrong * (paper.sections[i]?.cut ?? 0), 0) : 0;
  const diff = line ? +(a.marks - line.marks).toFixed(2) : 0;

  return (
    <div className="gv-page space-y-5">
      <Link href="/govt/mocks?view=progress" className="inline-flex items-center gap-1.5 text-[13.5px] font-medium gp-t2 hover:underline underline-offset-2"><ArrowLeft size={14} aria-hidden />All your papers</Link>
      <header>
        <h1 className="gv-title">{a.title}</h1>
        <p className="text-[14px] gp-t2 mt-1">{fmtDay(a.at.slice(0, 10))}, {plural(Math.max(1, Math.round(a.seconds / 60)), 'minute')}</p>
      </header>

      <section className="gp-card p-5 md:p-6 grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10 items-center" aria-label="Your result">
        <div>
          <p className="gp-num text-[56px] gp-t1">{a.marks}<span className="text-[22px] gp-t3 font-semibold"> / {a.outOf}</span></p>
          {line && <p className="text-[14px] gp-t2 mt-2"><b className={clsx('font-semibold', diff >= 0 ? 'gp-green' : 'gp-red')}>{Math.abs(diff)} {diff >= 0 ? 'above' : 'below'}</b> {line.marks}, the {line.label}.</p>}
        </div>
        <ul className="gv-dots space-y-1.5 text-[14.5px] leading-relaxed gp-t2">
          <li>{answered} answered: <b className="gp-t1 font-semibold">{sum('right')} right</b>, {sum('wrong')} wrong. {sum('left')} left.</li>
          {answered > 0 && <li>{Math.round((sum('right') / answered) * 100)}% of your answers were right.</li>}
          {lost > 0 && <li>Wrong answers cost you <b className="gp-t1 font-semibold">{plural(+lost.toFixed(2), 'mark')}</b> on top of the ones they did not earn.</li>}
          {best != null && <li>{a.marks > best ? <>Your best so far. The old best was {best}.</> : <>Your best on this paper is {best}.</>}</li>}
        </ul>
      </section>

      {a.sections.length > 1 && (
        <section className="gp-card p-5" aria-labelledby="sections">
          <h2 id="sections" className="gp-h1 mb-2">By section</h2>
          <div className="overflow-x-auto">
            <table className="gv-table">
              <thead><tr><th>Section</th><th className="num">Marks</th><th className="num">Right</th><th className="num">Wrong</th><th className="num">Left</th><th className="num">Time</th></tr></thead>
              <tbody>{a.sections.map((s, i) => <tr key={s.name}><td className="!text-[color:var(--gp-text)] font-medium">{s.name}{paper?.sections[i]?.qualifying && <span className="gp-t3 font-normal"> (pass or fail)</span>}</td><td className="num !text-[color:var(--gp-text)] font-semibold">{s.marks} / {s.outOf}</td><td className="num">{s.right}</td><td className="num">{s.wrong}</td><td className="num">{s.left}</td><td className="num">{Math.round(s.seconds / 60)} min</td></tr>)}</tbody>
            </table>
          </div>
        </section>
      )}

      {paper && a.engine === ENGINE_VERSION ? <Review attempt={a} paper={paper} /> : <p className="gp-callout">The question bank has changed since this paper, so its questions can no longer be shown. The marks stay.</p>}
    </div>
  );
}

function Review({ attempt: a, paper }: { attempt: Attempt; paper: Paper }) {
  const { ask } = useGovt();
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [filter, setFilter] = useState<Filter>('wrong');
  const [n, setN] = useState(PAGE);
  useEffect(() => {
    let off = false;
    import('@/lib/govt/questions/engine').then(m => { if (!off) setSheet(m.buildSheet(a)); });
    return () => { off = true; };
  }, [a]);
  if (!sheet) return <div className="gp-card h-40 opacity-60" aria-busy="true" aria-label="Loading the paper" />;

  const kindOf = (i: number): Exclude<Filter, 'all'> => { const q = sheet.questions[i]; const p = pickOf(a.answers, i, q.options.length); return p == null ? 'left' : p === q.answer ? 'right' : 'wrong'; };
  const all = sheet.questions.map((_, i) => i);
  const shown = all.filter(i => filter === 'all' || kindOf(i) === filter);

  const byTopic = new Map<string, { bad: number; total: number }>();
  for (const i of all) { const t = sheet.questions[i].topic; const x = byTopic.get(t) ?? { bad: 0, total: 0 }; x.total++; if (kindOf(i) !== 'right') x.bad++; byTopic.set(t, x); }
  const weak = [...byTopic].filter(([, x]) => x.bad > 0).sort((p, q) => q[1].bad - p[1].bad || q[1].bad / q[1].total - p[1].bad / p[1].total).slice(0, 6);
  const sectionOf = (i: number) => sheet.sections.findIndex(s => i < s.to);

  return (
    <>
      {weak.length > 0 && (
        <section className="gp-card p-5" aria-labelledby="fix">
          <h2 id="fix" className="gp-h1">Fix these first</h2>
          <p className="text-[14px] gp-t2 mt-1 mb-3">The topics where this paper lost the most.</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {weak.map(([t, x]) => <li key={t}><Link href={`/govt/syllabus/${t}`} className="gp-inset flex items-center justify-between gap-3 px-3.5 py-2.5 text-[14px] hover:border-[color:var(--gp-blue)]"><span className="font-medium gp-t1">{topic(t).title}</span><span className="text-[13px] gp-t2 tabular-nums shrink-0">{x.bad} of {x.total} lost</span></Link></li>)}
          </ul>
        </section>
      )}

      <section aria-labelledby="review" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="review" className="gp-h1">Go through the paper</h2>
          <div className="gv-seg" role="group" aria-label="Which questions">
            {FILTERS.map(([f, label]) => <button key={f} aria-pressed={filter === f} onClick={() => { setFilter(f); setN(PAGE); }}>{label} {f === 'all' ? all.length : all.filter(i => kindOf(i) === f).length}</button>)}
          </div>
        </div>
        {shown.length === 0 && <p className="gp-card p-5 text-[14.5px] gp-t2">{filter === 'wrong' ? 'Not one wrong answer.' : filter === 'left' ? 'You left nothing.' : 'None here.'}</p>}
        {shown.slice(0, n).map((i, k) => {
          const q = sheet.questions[i];
          const pick = pickOf(a.answers, i, q.options.length);
          const stem = q.stem != null ? sheet.stems[q.stem] : undefined;
          const newStem = stem && (k === 0 || sheet.questions[shown[k - 1]].stem !== q.stem);
          const s = sectionOf(i);
          return (
            <article key={i} className="gp-card p-5 space-y-4">
              <header className="flex flex-wrap items-center justify-between gap-2 text-[13px] gp-t2">
                <span><b className="font-semibold gp-t1">Question {i - sheet.sections[s].from + 1}</b>{paper.sections.length > 1 && `, ${paper.sections[s].name}`}</span>
                <Link href={`/govt/syllabus/${q.topic}`} className="hover:underline underline-offset-2">{topic(q.topic).title}</Link>
              </header>
              {newStem && <StemView stem={stem} className="gp-inset p-4" />}
              <QuestionView q={q} chosen={pick} reveal />
              <Why text={q.why} />
              <button onClick={() => ask(asText(sheet, i, pick))} className="gp-btn gp-btn-sm"><Sparkles size={13} aria-hidden /> Explain more</button>
            </article>
          );
        })}
        {n < shown.length && <button onClick={() => setN(x => x + PAGE)} className="gp-btn">Show {Math.min(PAGE, shown.length - n)} more of {plural(shown.length - n, 'question')}</button>}
      </section>
    </>
  );
}
