'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { clsx } from 'clsx';
import { ArrowLeft, Check, ChevronDown, Cloud, CloudOff, Landmark, Loader2, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/use-theme';
import { EXAMS, SUBJECTS, askedBy, examProgress, progress, type Done, type Exam, type ExamId, type Subject, type Topic } from '@/lib/govt/topics';
import { useTicks, type SaveStatus } from './useTicks';

const percent = ({ done, total }: { done: number; total: number }) => {
  const p = total ? (done / total) * 100 : 0;
  return p > 0 && p < 1 ? 1 : p > 99 && p < 100 ? 99 : Math.round(p);
};
const day = (iso: string) => new Date(`${iso}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

/** The whole Govt side: pick an exam, open a subject, tick what is finished. */
export default function Tracker() {
  const { theme, toggleTheme } = useTheme();
  const { done, loaded, status, toggle } = useTicks();
  const wanted = useSearchParams().get('exam');
  const exam = EXAMS.find(e => e.id === wanted);
  const other = theme === 'dark' ? 'light' : 'dark';
  return (
    <div className="gp gv min-h-dvh">
      <header className="sticky top-0 z-10 flex h-14 items-center gap-2 border-b gp-border gp-panel px-3 md:px-4">
        <Link href="/" className="gp-btn gp-btn-ghost gp-btn-sm gp-t3 -ml-1" title="Back to Private / Govt"><ArrowLeft size={14} />Home</Link>
        <span className="flex items-center gap-2 border-l gp-border pl-3">
          <Landmark size={16} className="gp-blue" aria-hidden />
          <span className="gp-display text-[15px] font-bold gp-t1">Govt Prep</span>
        </span>
        <span className="ml-auto flex items-center gap-3">
          <SaveNote status={status} />
          <button onClick={toggleTheme} className="gp-btn gp-btn-sm gp-btn-icon" title={`Switch to ${other} theme`} aria-label={`Switch to ${other} theme`}>
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </span>
      </header>

      <main className="gv-page">
        <h1 className="gv-title">What have you finished?</h1>
        <p className="mt-1.5 mb-5 text-[14.5px] leading-relaxed gp-t2">Study from anywhere, then tick the topic here. One tick counts in every exam that asks it.</p>
        {loaded ? (
          <>
            <ExamPicker done={done} chosen={exam?.id} />
            <Subjects key={exam?.id ?? 'all'} done={done} exam={exam} onToggle={toggle} />
          </>
        ) : <div className="gp-card h-40 opacity-60" aria-busy="true" aria-label="Loading" />}
      </main>
    </div>
  );
}

function SaveNote({ status }: { status: SaveStatus }) {
  const [text, icon] = {
    checking: ['Checking…', <Loader2 key="i" size={14} className="animate-spin" />],
    saving: ['Saving…', <Loader2 key="i" size={14} className="animate-spin" />],
    saved: ['Saved', <Cloud key="i" size={14} className="gp-green" />],
    offline: ['Saved on this device only', <CloudOff key="i" size={14} className="gp-yellow" />],
  }[status];
  return <span className="flex items-center gap-1.5 text-[12.5px] gp-t2" role="status">{icon}{text}</span>;
}

function ExamPicker({ done, chosen }: { done: Done; chosen?: ExamId }) {
  return (
    <nav className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6" aria-label="Exams">
      {[undefined, ...EXAMS].map(e => {
        const p = examProgress(done, e?.id);
        const on = e?.id === chosen;
        return (
          <Link key={e?.id ?? 'all'} href={e ? `/govt?exam=${e.id}` : '/govt'} replace scroll={false} aria-current={on ? 'true' : undefined} className="gv-exam">
            <span className="flex items-baseline justify-between gap-2">
              <span className="gp-display text-[16px] font-bold gp-t1">{e?.title ?? 'All'}</span>
              <span className="text-[13px] font-semibold gp-blue tabular-nums">{percent(p)}%</span>
            </span>
            <span className="block text-[12.5px] gp-t2 tabular-nums">{p.done} of {p.total} topics</span>
            <span className="gp-track mt-2 block h-1.5"><span className="gp-bar block" style={{ width: `${percent(p)}%` }} /></span>
          </Link>
        );
      })}
    </nav>
  );
}

interface ListProps { done: Done; onToggle: (id: string) => void }

function Subjects({ done, exam, onToggle }: ListProps & { exam?: Exam }) {
  const rows = SUBJECTS.map(subject => ({ subject, topics: askedBy(subject.topics, exam?.id) })).filter(r => r.topics.length > 0);
  // Opens at the first subject with something left; after that only a press opens or closes one.
  const [open, setOpen] = useState<ReadonlySet<string>>(() => {
    const next = rows.find(r => r.topics.some(t => !done[t.id]));
    return new Set(next ? [next.subject.id] : []);
  });
  const flip = (id: string) => setOpen(was => { const now = new Set(was); if (!now.delete(id)) now.add(id); return now; });
  return (
    <div className="mt-5 space-y-2.5">
      {rows.map(({ subject, topics }) => (
        <SubjectCard key={subject.id} subject={subject} topics={topics} done={done} open={open.has(subject.id)} onFlip={() => flip(subject.id)} onToggle={onToggle} />
      ))}
    </div>
  );
}

function SubjectCard({ subject, topics, done, open, onFlip, onToggle }: ListProps & { subject: Subject; topics: Topic[]; open: boolean; onFlip: () => void }) {
  const p = progress(done, topics);
  const finished = p.done === p.total;
  return (
    <section className="gp-card overflow-hidden">
      <h2>
        <button onClick={onFlip} aria-expanded={open} aria-controls={`list-${subject.id}`} className="gv-subject">
          <span className="gp-h2 min-w-0 flex-1 text-left">{subject.title}</span>
          <span className="gp-track hidden h-1.5 w-32 sm:block"><span className="gp-bar block" style={{ width: `${percent(p)}%` }} /></span>
          <span className={clsx('flex w-20 items-center justify-end gap-1 text-[13px] font-semibold tracking-normal tabular-nums', finished ? 'gp-green' : 'gp-t2')}>
            {finished && <Check size={14} strokeWidth={3} aria-hidden />}{p.done} of {p.total}
          </span>
          <ChevronDown size={16} className={clsx('gp-t3 shrink-0 transition-transform', open && 'rotate-180')} aria-hidden />
        </button>
      </h2>
      {open && (
        <ul id={`list-${subject.id}`} className="border-t gp-border">
          {topics.map(t => <TopicRow key={t.id} topic={t} on={done[t.id]} tags={!subject.only} onToggle={onToggle} />)}
        </ul>
      )}
    </section>
  );
}

function TopicRow({ topic, on, tags, onToggle }: { topic: Topic; on?: string; tags: boolean; onToggle: (id: string) => void }) {
  return (
    <li>
      <label className="gv-topic">
        <input type="checkbox" className="gp-check gv-check" checked={!!on} onChange={() => onToggle(topic.id)} aria-describedby={`about-${topic.id}`} />
        <span className="min-w-0 flex-1">
          <span className={clsx('text-[15px] font-semibold', on ? 'gp-t2' : 'gp-t1')}>{topic.title}</span>
          {on && <span className="ml-2 whitespace-nowrap text-[12.5px] font-semibold gp-green">Done {day(on)}</span>}
          <span id={`about-${topic.id}`} className="mt-0.5 block text-[13px] leading-snug gp-t2">{topic.covers}</span>
        </span>
        {tags && (
          <span className="flex basis-full flex-wrap gap-1 pl-[35px] sm:w-[14.5rem] sm:basis-auto sm:justify-end sm:pl-0 sm:pt-0.5">
            {EXAMS.filter(e => topic.exams.includes(e.id)).map(e => <span key={e.id} className="gp-chip gp-chip-xs">{e.title}</span>)}
          </span>
        )}
      </label>
    </li>
  );
}
