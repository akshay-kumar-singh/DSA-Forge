'use client';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import type { Topic, TopicNote } from '@/lib/govt/types';
import type { FactTable } from '@/lib/govt/facts/types';
import { isExtra, partIds, subjectById } from '@/lib/govt/topics';
import { EXAMS } from '@/lib/govt/exams';
import { topicDone } from '@/lib/govt/coverage';
import { KNOWN, coversOf, fmtDay } from '@/lib/govt/plan';
import { ASKED_TOPICS } from '@/lib/govt/questions/topics';
import RichText from '@/components/google/shared/RichText';
import { useGovt } from '../GovtApp';
import { PartTicks, asks, plural, useKnown } from '../shared/ui';

const PracticeCard = dynamic(() => import('../questions/PracticeCard'), {
  ssr: false,
  loading: () => <div className="gp-card h-40 opacity-60" aria-busy="true" aria-label="Loading questions" />,
});

/** One topic: what to know, how it is asked, practice, and your own notes. */
export default function TopicPage({ topic: t, note, tables, prev, next }: { topic: Topic; note?: TopicNote; tables: FactTable[]; prev?: Topic; next?: Topic }) {
  const { store, state, ask } = useGovt();
  const known = useKnown();
  const subject = subjectById(t.subject);
  const exams = EXAMS.filter(e => asks(e, t.id));
  const [seen, right] = state.stats[t.id] ?? [0, 0];
  const ids = partIds(t);
  const isKnown = ids.some(id => state.done[id] === KNOWN);
  const lastDone = ids.map(id => state.done[id]).filter(d => d && d !== KNOWN).sort().pop();

  return (
    <div className="gv-page">
      <Link href={`/govt/syllabus?s=${t.subject}`} className="inline-flex items-center gap-1.5 text-[13.5px] font-medium gp-t2 hover:underline underline-offset-2"><ArrowLeft size={14} aria-hidden />{subject.title}</Link>
      <h1 className="gv-title mt-2">{t.title}</h1>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] items-start">
        <div className="space-y-5 min-w-0">
          {note && (
            <section className="gp-card p-5" aria-labelledby="know">
              <h2 id="know" className="gp-h2 mb-3">What to know</h2>
              <RichText lines={note.points} className="!text-[14.5px]" />
            </section>
          )}

          {tables.map(tab => <LearnTable key={tab.title} table={tab} />)}

          {note?.example && (
            <section className="gp-card p-5" aria-labelledby="example">
              <h2 id="example" className="gp-h2 mb-2.5">Solved example</h2>
              <p className="text-[14.5px] leading-relaxed gp-t1 whitespace-pre-line mb-3">{note.example.q}</p>
              <RichText lines={note.example.steps} className="gp-model !text-[14px]" />
            </section>
          )}

          {note && (
            <section className="gp-callout !text-[14px]" aria-label="How it is asked"><b className="font-semibold">How it is asked:</b> {note.asked}</section>
          )}

          {ASKED_TOPICS.has(t.id) && <PracticeCard key={t.id} topicId={t.id} />}

          <section className="gp-card p-5" aria-labelledby="own">
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <h2 id="own" className="gp-h2">Your notes</h2>
              <span className="text-[12.5px] gp-t3">Saved as you type</span>
            </div>
            <textarea
              value={state.notes[t.id] ?? ''}
              onChange={e => { const v = e.target.value; store.update(s => ({ notes: { ...s.notes, [t.id]: v } })); }}
              rows={6}
              placeholder={isExtra(t) ? 'Books, links, what is left…' : 'Shortcuts you use, mistakes you keep making, facts you forget…'}
              className="gp-input gp-textarea w-full !text-[14px]"
              aria-label={`Your notes on ${t.title}`}
            />
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-5">
          <section className="gp-card p-4 space-y-3" aria-label="Sessions">
            <div className="flex items-center justify-between gap-3">
              <h2 className="gp-h2">{plural(t.sessions, 'session')}</h2>
              <PartTicks topic={t} />
            </div>
            {t.sessions > 1 && t.sessions <= t.covers.length * 2 ? (
              <ol className="space-y-1.5 text-[13.5px] gp-t2 list-decimal pl-4 marker:text-[color:var(--gp-text-3)]">{ids.map((id, i) => <li key={id}>{coversOf(t, i + 1)}</li>)}</ol>
            ) : (
              <ul className="gv-dots space-y-1 text-[13.5px] gp-t2">{t.covers.map(c => <li key={c}>{c}</li>)}</ul>
            )}
            {lastDone && <p className="text-[13px] gp-t3">Last ticked on {fmtDay(lastDone)}.</p>}
            {isKnown ? <button onClick={() => known([t], false)} className="gp-btn gp-btn-sm w-full">Put it back in the plan</button>
              : !topicDone(t, state.done) && <button onClick={() => known([t], true)} className="gp-btn gp-btn-sm w-full" title="Leaves the plan. You can take it back.">I know this already</button>}
          </section>

          <button onClick={() => ask(`Teach me "${t.title}" from zero in simple words, then give me one exam question on it.`)} className="gp-btn w-full"><Sparkles size={14} aria-hidden /> Ask the tutor to teach it</button>

          {seen > 0 && (
            <section className="gp-card p-4" aria-label="Your practice">
              <h2 className="gp-h2 mb-1">Your practice</h2>
              <p className="text-[13.5px] gp-t2"><span className="gp-num text-[22px] gp-t1">{Math.round((right / seen) * 100)}%</span> right, {right} out of {seen} questions.</p>
            </section>
          )}

          <section className="gp-card p-4" aria-labelledby="asked">
            <h2 id="asked" className="gp-h2 mb-2">Asked in</h2>
            {exams.length === 0 ? <p className="text-[13.5px] gp-t2">No exam in the app asks this one directly. It helps the others.</p> : (
              <ul className="flex flex-wrap gap-1.5">{exams.map(e => <li key={e.id}><Link href={`/govt/exams/${e.id}`} className="gp-item !py-1 !text-[12.5px]">{e.name}</Link></li>)}</ul>
            )}
          </section>
        </aside>
      </div>

      <nav className="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Next and previous topic">
        {prev ? <Link href={`/govt/syllabus/${prev.id}`} className="gp-card gp-card-hover px-4 py-3 flex items-center gap-3 text-[14px] font-semibold gp-t1"><ArrowLeft size={15} className="gp-t3 shrink-0" aria-hidden />{prev.title}</Link> : <span className="hidden sm:block" />}
        {next && <Link href={`/govt/syllabus/${next.id}`} className="gp-card gp-card-hover px-4 py-3 flex items-center justify-end gap-3 text-[14px] font-semibold gp-t1 text-right">{next.title}<ArrowRight size={15} className="gp-t3 shrink-0" aria-hidden /></Link>}
      </nav>
    </div>
  );
}

/** A list to learn by heart, with the second column hidden on demand. */
function LearnTable({ table }: { table: FactTable }) {
  const [hide, setHide] = React.useState(false);
  const [shown, setShown] = React.useState<Set<number>>(new Set());
  const show = (i: number) => setShown(s => new Set(s).add(i));
  return (
    <section className="gp-card p-5" aria-label={table.title}>
      <div className="flex items-center justify-between gap-3 mb-2">
        <h2 className="gp-h2">{table.title}</h2>
        <button onClick={() => { setHide(h => !h); setShown(new Set()); }} aria-pressed={hide} className="gp-btn gp-btn-sm shrink-0">{hide ? 'Show answers' : 'Test yourself'}</button>
      </div>
      <div className="overflow-x-auto">
        <table className="gv-table">
          <thead><tr><th>{table.heads[0]}</th><th>{table.heads[1]}</th></tr></thead>
          <tbody>
            {table.rows.map(([a, b], i) => (
              <tr key={a + b}>
                <td className="!text-[color:var(--gp-text)] font-medium w-[42%]">{a}</td>
                <td>{hide && !shown.has(i) ? <button onClick={() => show(i)} className="gp-link text-[13px]">show</button> : b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
