'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, Trash2 } from 'lucide-react';
import { SUBJECTS, topicById } from '@/lib/govt/topics';
import { addDays, dateOf, fmtDay } from '@/lib/govt/plan';
import { useGovt } from '../GovtApp';
import { Outside, PageHead, plural } from '../shared/ui';
import AnswerDesk from './AnswerDesk';

const VIEWS = [['current', 'Current affairs'], ['answers', 'Answer writing'], ['topics', 'My topic notes']] as const;

export default function NotesPage() {
  const wanted = useSearchParams().get('view');
  const view = VIEWS.find(([v]) => v === wanted)?.[0] ?? 'current';
  return (
    <div className="gv-page">
      <PageHead title="Notes">
        <div className="gv-seg" role="tablist" aria-label="View">
          {VIEWS.map(([v, label]) => <Link key={v} href={`/govt/notes?view=${v}`} replace scroll={false} role="tab" aria-selected={v === view}>{label}</Link>)}
        </div>
      </PageHead>
      {view === 'current' && <Current />}
      {view === 'answers' && <AnswerDesk />}
      {view === 'topics' && <TopicNotes />}
    </div>
  );
}

// ── Current affairs ──

const CATEGORIES = ['Government & schemes', 'Economy & banking', 'World', 'Environment', 'Science & defence', 'Sports & awards', 'Bihar', 'Other'];
const SOURCES = [
  { label: 'PIB', url: 'https://www.pib.gov.in/', about: 'every release of the government, free' },
  { label: 'PRS', url: 'https://prsindia.org/', about: 'bills and laws in plain words' },
  { label: 'RBI', url: 'https://www.rbi.org.in/', about: 'policy rates and bank news' },
  { label: 'Budget', url: 'https://www.indiabudget.gov.in/', about: 'the budget and the Economic Survey' },
];

/** Days in a row with the half-hour done, up to today or yesterday. */
function streak(current: Record<string, true>, today: string): number {
  let d = current[today] ? today : addDays(today, -1), n = 0;
  while (current[d]) { n++; d = addDays(d, -1); }
  return n;
}

function Current() {
  const { state, store, today } = useGovt();
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [text, setText] = useState('');
  const [find, setFind] = useState('');
  const [only, setOnly] = useState('');
  const [n, setN] = useState(30);
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    // Writing a line is the half-hour done.
    store.update(s => ({ journal: [{ id: `j${Date.now().toString(36)}`, date: today, category, text: t }, ...s.journal], current: { ...s.current, [today]: true } }));
    setText('');
  };
  const rows = useMemo(() => {
    const q = find.trim().toLowerCase();
    return state.journal.filter(j => (!only || j.category === only) && (!q || j.text.toLowerCase().includes(q)));
  }, [state.journal, find, only]);
  const days = streak(state.current, today);
  const month = today.slice(0, 7);
  const inMonth = Object.keys(state.current).filter(d => d.startsWith(month)).length;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] items-start">
      <div className="space-y-5 min-w-0">
        <form onSubmit={add} className="gp-card p-5 space-y-3">
          <label className="block">
            <span className="block gp-h2 mb-2">What may be asked from today’s news?</span>
            <textarea value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) add(e); }} rows={3} placeholder="Who, what, where, and one number. One fact in one note." className="gp-input gp-textarea w-full !text-[14.5px]" />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <select value={category} onChange={e => setCategory(e.target.value)} className="gp-input gp-select" aria-label="Subject">{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select>
            <button disabled={!text.trim()} className="gp-btn gp-btn-primary">Save the note</button>
          </div>
        </form>

        <section className="gp-card p-5" aria-labelledby="journal">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
            <h2 id="journal" className="gp-h1">Your journal</h2>
            {state.journal.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <label className="relative"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 gp-t3" aria-hidden /><input value={find} onChange={e => setFind(e.target.value)} placeholder="Find" aria-label="Find in the journal" className="gp-input !pl-8 w-40" /></label>
                <select value={only} onChange={e => setOnly(e.target.value)} className="gp-input gp-select" aria-label="Only this subject"><option value="">Every subject</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select>
              </div>
            )}
          </div>
          {rows.length === 0 ? <p className="text-[14.5px] gp-t2 mt-1">{state.journal.length ? 'Nothing matches.' : 'Empty so far. Five short notes a day become 900 by the time of the exam, and you can search them.'}</p> : (
            <ul className="gp-divide">
              {rows.slice(0, n).map(j => (
                <li key={j.id} className="group flex items-start gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[14.5px] leading-relaxed gp-t1 whitespace-pre-line">{j.text}</p>
                    <p className="text-[12.5px] gp-t3 mt-0.5">{fmtDay(j.date)}, {j.category}</p>
                  </div>
                  <button onClick={() => store.update(s => ({ journal: s.journal.filter(x => x.id !== j.id) }))} className="gp-btn gp-btn-ghost gp-btn-sm gp-btn-icon shrink-0" aria-label="Remove this note"><Trash2 size={13} /></button>
                </li>
              ))}
            </ul>
          )}
          {n < rows.length && <button onClick={() => setN(x => x + 50)} className="gp-btn gp-btn-sm mt-3">Show older notes</button>}
        </section>
      </div>

      <aside className="space-y-5">
        <section className="gp-card p-4" aria-label="Your habit">
          <p className="gp-num text-[34px] gp-t1">{days}</p>
          <p className="text-[13.5px] gp-t2 mt-1">{days === 1 ? 'day' : 'days'} in a row. {plural(inMonth, 'day')} in {dateOf(today).toLocaleDateString('en-GB', { month: 'long' })}.</p>
        </section>
        <section className="gp-card p-4" aria-labelledby="sources">
          <h2 id="sources" className="gp-h2 mb-2">Where to read</h2>
          <ul className="space-y-2 text-[13.5px] gp-t2">
            {SOURCES.map(s => <li key={s.url}><Outside href={s.url}>{s.label}</Outside>: {s.about}</li>)}
            <li><b className="font-semibold gp-t1">One newspaper</b>: the national, economy and editorial pages only</li>
            <li><b className="font-semibold gp-t1">One monthly magazine</b>: to close the gaps before an exam</li>
          </ul>
        </section>
        <section className="gp-card p-4 text-[13.5px] gp-t2 space-y-1.5" aria-labelledby="how-far">
          <h2 id="how-far" className="gp-h2">How far back to go</h2>
          <p>UPSC: twelve to eighteen months.</p>
          <p>BPSC: ten to twelve, with Bihar news.</p>
          <p>SSC and Railway: the last six to twelve.</p>
          <p>Banks: the last six, mostly banking.</p>
        </section>
      </aside>
    </div>
  );
}

// ── Your own notes on topics ──

function TopicNotes() {
  const { state } = useGovt();
  const [find, setFind] = useState('');
  const q = find.trim().toLowerCase();
  const rows = Object.entries(state.notes).filter(([id, t]) => t.trim() && topicById(id)).map(([id, text]) => ({ t: topicById(id)!, text })).filter(r => !q || r.text.toLowerCase().includes(q) || r.t.title.toLowerCase().includes(q));
  const groups = SUBJECTS.map(s => ({ s, rows: rows.filter(r => r.t.subject === s.id) })).filter(g => g.rows.length);
  return (
    <div className="space-y-5">
      <label className="relative block max-w-sm"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 gp-t3" aria-hidden /><input value={find} onChange={e => setFind(e.target.value)} placeholder="Find in your notes" aria-label="Find in your notes" className="gp-input !pl-9 w-full !text-[14px]" /></label>
      {groups.length === 0 && <p className="gp-card p-5 text-[14.5px] gp-t2">{q ? 'Nothing matches.' : <>No notes yet. Every topic in the <Link href="/govt/syllabus" className="gp-link">syllabus</Link> has a box for them, and they all come together here.</>}</p>}
      {groups.map(({ s, rows }) => (
        <section key={s.id} aria-label={s.title} className="space-y-3">
          <h2 className="gp-h1">{s.title}</h2>
          {rows.map(({ t, text }) => (
            <article key={t.id} className="gp-card p-5">
              <h3 className="text-[15px] font-semibold gp-t1 mb-1.5"><Link href={`/govt/syllabus/${t.id}`} className="hover:underline underline-offset-2">{t.title}</Link></h3>
              <p className="text-[14px] leading-relaxed gp-t2 whitespace-pre-line">{text}</p>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
