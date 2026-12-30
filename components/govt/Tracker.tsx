'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Cloud, CloudOff, Landmark, Loader2, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/use-theme';
import { EXAMS, examProgress, type Done, type ExamId } from '@/lib/govt/topics';
import { useTicks, type SaveStatus } from './useTicks';
import { Bar, percent } from './Progress';
import PlaceLink, { type ViewId } from './PlaceLink';
import TopicsView from './TopicsView';
import SyllabusView from './SyllabusView';
import RoadmapView from './RoadmapView';

const VIEWS: { id: ViewId; title: string }[] = [
  { id: 'topics', title: 'Topics' },
  { id: 'syllabus', title: 'Syllabus' },
  { id: 'roadmap', title: 'Roadmap' },
];

/** The whole Govt side: pick an exam, then tick its topics, read its syllabus or follow its roadmap. */
export default function Tracker() {
  const { theme, toggleTheme } = useTheme();
  const { done, loaded, status, toggle } = useTicks();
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
        <h1 className="gv-title">Govt exam tracker</h1>
        <p className="mt-1.5 mb-5 text-[14.5px] leading-relaxed gp-t2">Study from anywhere, then tick the topic here. One tick counts in every exam that asks it.</p>
        <Suspense fallback={<Loading />}>{loaded ? <Exams done={done} onToggle={toggle} /> : <Loading />}</Suspense>
      </main>
    </div>
  );
}

const Loading = () => <div className="gp-card h-40 opacity-60" aria-busy="true" aria-label="Loading" />;

/** The exam and the view in the address, and the pickers for both. */
function Exams({ done, onToggle }: { done: Done; onToggle: (id: string) => void }) {
  const params = useSearchParams();
  const exam = EXAMS.find(e => e.id === params.get('exam'));
  const view = VIEWS.find(v => v.id === params.get('view'))?.id ?? 'topics';
  return (
    <>
      <ExamPicker done={done} chosen={exam?.id} view={view} />
      <nav className="gv-seg mt-5 mb-3" aria-label={exam ? `${exam.title}: what to see` : 'What to see'}>
        {VIEWS.map(v => <PlaceLink key={v.id} exam={exam?.id} view={v.id} aria-current={v.id === view ? 'page' : undefined}>{v.title}</PlaceLink>)}
      </nav>
      {/* Hidden, not removed: the subjects you opened are still open when you come back. */}
      <div hidden={view !== 'topics'}><TopicsView key={exam?.id ?? 'all'} done={done} exam={exam} onToggle={onToggle} /></div>
      {view === 'syllabus' && <SyllabusView done={done} exam={exam} />}
      {view === 'roadmap' && <RoadmapView done={done} exam={exam} onToggle={onToggle} />}
    </>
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

function ExamPicker({ done, chosen, view }: { done: Done; chosen?: ExamId; view: ViewId }) {
  return (
    <nav className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6" aria-label="Exams">
      {[undefined, ...EXAMS].map(e => {
        const count = examProgress(done, e?.id);
        return (
          <PlaceLink key={e?.id ?? 'all'} exam={e?.id} view={view} aria-current={e?.id === chosen ? 'true' : undefined} className="gv-exam">
            <span className="flex items-baseline justify-between gap-2">
              <span className="gp-display text-[16px] font-bold gp-t1">{e?.title ?? 'All'}</span>
              <span className="text-[13px] font-semibold gp-blue tabular-nums">{percent(count)}%</span>
            </span>
            <span className="block text-[12.5px] gp-t2 tabular-nums">{count.done} of {count.total} topics</span>
            <Bar count={count} className="mt-2" />
          </PlaceLink>
        );
      })}
    </nav>
  );
}
