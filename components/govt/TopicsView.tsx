'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';
import { EXAMS, SUBJECTS, askedBy, progress, type Done, type Exam, type Subject, type Topic } from '@/lib/govt/topics';
import { Bar, CountText } from './Progress';

const day = (iso: string) => new Date(`${iso}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

interface ListProps { done: Done; onToggle: (id: string) => void }

/** The tick list: subjects that open, with their topics. */
export default function TopicsView({ done, exam, onToggle }: ListProps & { exam?: Exam }) {
  const rows = SUBJECTS.map(subject => ({ subject, topics: askedBy(subject.topics, exam?.id) })).filter(r => r.topics.length > 0);
  // Opens at the first subject with something left; after that only a press opens or closes one.
  const [open, setOpen] = useState<ReadonlySet<string>>(() => {
    const next = rows.find(r => r.topics.some(t => !done[t.id]));
    return new Set(next ? [next.subject.id] : []);
  });
  const flip = (id: string) => setOpen(was => { const now = new Set(was); if (!now.delete(id)) now.add(id); return now; });
  return (
    <div className="space-y-2.5">
      {rows.map(({ subject, topics }) => (
        <SubjectCard key={subject.id} subject={subject} topics={topics} done={done} open={open.has(subject.id)} onFlip={() => flip(subject.id)} onToggle={onToggle} />
      ))}
    </div>
  );
}

function SubjectCard({ subject, topics, done, open, onFlip, onToggle }: ListProps & { subject: Subject; topics: Topic[]; open: boolean; onFlip: () => void }) {
  const count = progress(done, topics);
  return (
    <section className="gp-card overflow-hidden">
      <h2>
        <button onClick={onFlip} aria-expanded={open} aria-controls={`list-${subject.id}`} className="gv-subject">
          <span className="gp-h2 min-w-0 flex-1 text-left">{subject.title}</span>
          <Bar count={count} className="hidden w-32 sm:block" />
          <CountText count={count} className="w-20 justify-end" />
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
