'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { clsx } from 'clsx';
import { ArrowLeft, ArrowRight, Flag, LayoutGrid, Pause, Play, X } from 'lucide-react';
import type { Attempt } from '@/lib/govt/types';
import type { Sheet } from '@/lib/govt/questions/types';
import { ENGINE_VERSION } from '@/lib/govt/questions/version';
import { clocksOf, sittingOf } from '@/lib/govt/papers';
import { scoreSheet } from '@/lib/govt/questions/score';
import { isoOf } from '@/lib/govt/plan';
import { useGovt } from '../GovtApp';
import { plural } from '../shared/ui';
import QuestionView, { StemView } from '../questions/QuestionView';
import { clearRun, clockText, newRun, newSeed, readRun, secondsLeft, writeRun, type Run } from './run';

const E = 4; // BPSC's fifth choice
const put1 = (s: string, i: number, c: string) => s.slice(0, i) + c + s.slice(i + 1);

export default function RunPage() {
  const { store, plan, today } = useGovt();
  const router = useRouter();
  const [run, setRun] = useState<Run | null>(readRun);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [asking, setAsking] = useState<'section' | 'paper' | null>(null);
  const [palette, setPalette] = useState(false);
  const [note, setNote] = useState('');
  const latest = useRef(run);
  const over = useRef(false);

  const put = useCallback((r: Run) => { latest.current = r; setRun(r); writeRun(r); }, []);

  const seed = run?.ref.seed;
  const paper = useMemo(() => (run ? sittingOf(run.ref) : undefined), [seed]); // eslint-disable-line react-hooks/exhaustive-deps -- the paper never changes while its seed stays
  const clocks = useMemo(() => (paper ? clocksOf(paper) : []), [paper]);
  const stale = !!run && run.engine !== ENGINE_VERSION;

  useEffect(() => {
    const r = latest.current;
    if (!r || stale) return;
    let off = false;
    import('@/lib/govt/questions/engine').then(m => { if (!off) setSheet(m.buildSheet(r.ref)); });
    return () => { off = true; };
  }, [seed, stale]);

  const finish = useCallback((r: Run) => {
    if (over.current || !paper || !sheet) return;
    over.current = true;
    clearRun();
    if (!/[0-9]/.test(r.answers)) { router.replace('/govt/mocks'); return; }
    const res = scoreSheet(paper, sheet, r.answers, r.spent);
    const now = new Date();
    const attempt: Attempt = {
      id: `a${now.getTime().toString(36)}`, paper: r.ref.paper, title: paper.name, seed: r.ref.seed, engine: r.engine,
      at: `${isoOf(now)}T${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      seconds: r.spent.reduce((a, b) => a + b, 0), marks: res.marks, outOf: res.outOf, sections: res.sections, answers: r.answers,
      ...(r.ref.section != null ? { section: r.ref.section } : {}), ...(r.ref.topics ? { topics: r.ref.topics } : {}),
    };
    store.update(s => {
      const stats = { ...s.stats };
      for (const [t, [n, ok]] of Object.entries(res.topics)) { const [a, b] = stats[t] ?? [0, 0]; stats[t] = [a + n, b + ok]; }
      // A whole paper also ticks the next mock of that kind in the plan.
      const item = r.ref.section == null && !r.ref.topics ? plan.queue.find(i => i.kind === 'mock' && i.paper === r.ref.paper && !s.done[i.id]) : undefined;
      return { attempts: [...s.attempts, attempt], stats, ...(item ? { done: { ...s.done, [item.id]: today } } : {}) };
    });
    router.replace(`/govt/mocks/${attempt.id}`);
  }, [paper, sheet, plan, today, store, router]);

  /** Close the running clock: on to the next section, or the end of the paper. */
  const closeClock = useCallback((r: Run, timeUp: boolean) => {
    if (!paper || !sheet) return;
    if (r.clock >= clocks.length - 1) { finish(r); return; }
    const c = clocks[r.clock + 1];
    const at = sheet.sections[c.from].from;
    setAsking(null);
    setPalette(false);
    if (timeUp) setNote(`Time is up for ${paper.sections[clocks[r.clock].to].name}. This is ${paper.sections[c.from].name}.`);
    put({ ...r, clock: r.clock + 1, endsAt: Date.now() + c.seconds * 1000, left: c.seconds, at, seen: [...new Set([...r.seen, at])] });
  }, [paper, sheet, clocks, finish, put]);

  const section = useMemo(() => (sheet && run ? sheet.sections.findIndex(s => run.at < s.to) : 0), [sheet, run]);
  const running = !!sheet && !!run && run.endsAt != null;

  const tick = useRef<() => void>(() => {});
  useEffect(() => {
    tick.current = () => {
      const r = latest.current;
      if (!r || r.endsAt == null || over.current) return;
      const left = secondsLeft(r);
      if (left <= 0) closeClock(r, true);
      else put({ ...r, left, spent: r.spent.map((s, i) => (i === section ? s + 1 : s)) });
    };
  });
  useEffect(() => {
    if (!running) return;
    const iv = setInterval(() => tick.current(), 1000);
    return () => clearInterval(iv);
  }, [running]);

  const go = useCallback((i: number) => {
    const r = latest.current;
    if (!r || !sheet) return;
    const c = clocks[r.clock];
    if (i < sheet.sections[c.from].from || i >= sheet.sections[c.to].to) return;
    setNote('');
    setPalette(false);
    put({ ...r, at: i, seen: r.seen.includes(i) ? r.seen : [...r.seen, i] });
  }, [sheet, clocks, put]);

  const choose = useCallback((i: number) => {
    const r = latest.current;
    if (!r || r.endsAt == null) return;
    put({ ...r, answers: put1(r.answers, r.at, r.answers[r.at] === String(i) ? '-' : String(i)) });
  }, [put]);

  const mark = useCallback(() => {
    const r = latest.current;
    if (r) put({ ...r, marked: r.marked.includes(r.at) ? r.marked.filter(x => x !== r.at) : [...r.marked, r.at] });
  }, [put]);

  useEffect(() => {
    if (!sheet || asking) return;
    const onKey = (e: KeyboardEvent) => {
      const r = latest.current;
      if (!r || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const i = 'abcde'.indexOf(k);
      const n = sheet.questions[r.at].options.length + (paper?.mustMark ? 1 : 0);
      if (k.length === 1 && i >= 0 && i < n) choose(i);
      else if (k === 'arrowright' || k === 'n') go(r.at + 1);
      else if (k === 'arrowleft' || k === 'p') go(r.at - 1);
      else if (k === 'm') mark();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheet, paper, asking, choose, go, mark]);

  if (!run || !paper) return <Notice title="No paper is open" text="Pick one from Mocks and it opens here." />;
  if (stale) {
    return (
      <Notice title="The question bank has changed" text="This paper was made before the last update of the app, so it cannot be finished. A new one of the same kind is ready.">
        <button className="gp-btn gp-btn-primary" onClick={() => { put(newRun({ ...run.ref, seed: newSeed() }, ENGINE_VERSION)); }}>Start a new paper</button>
      </Notice>
    );
  }
  if (!sheet) return <Notice title="Making your paper" text="A few seconds." />;

  const q = sheet.questions[run.at];
  const stem = q.stem != null ? sheet.stems[q.stem] : undefined;
  const clock = clocks[run.clock];
  const first = sheet.sections[clock.from].from, last = sheet.sections[clock.to].to - 1;
  const left = secondsLeft(run);
  const paused = run.endsAt == null;
  const chosen = run.answers[run.at] === '-' ? null : Number(run.answers[run.at]);
  const s = paper.sections[section];
  const count = (from: number, to: number) => { let a = 0, m = 0; for (let i = from; i <= to; i++) { if (run.answers[i] !== '-') a++; if (run.marked.includes(i)) m++; } return { answered: a, marked: m, left: to - from + 1 - a }; };
  const c = count(first, last);
  const lastClock = run.clock === clocks.length - 1;
  const pause = () => put({ ...run, endsAt: null, left });
  const resume = () => put({ ...run, endsAt: Date.now() + run.left * 1000 });

  const grid = (
    <div className="space-y-5">
      {paper.sections.map((x, k) => {
        const open = k >= clock.from && k <= clock.to;
        const { from, to } = sheet.sections[k];
        return (
          <section key={x.name} aria-label={x.name}>
            <h3 className="flex items-baseline justify-between gap-2 text-[13px] font-semibold gp-t1 mb-2">{x.name}<span className="font-normal gp-t3">{open ? `${count(from, to - 1).answered}/${to - from}` : k < clock.from ? 'closed' : 'not open yet'}</span></h3>
            {open && (
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: to - from }, (_, i) => {
                  const n = from + i;
                  const st = run.answers[n] !== '-' ? 'answered' : run.seen.includes(n) ? 'left' : 'new';
                  const flag = run.marked.includes(n);
                  return <button key={n} onClick={() => go(n)} className="gv-cell" data-state={st} data-flag={flag || undefined} aria-current={n === run.at ? 'true' : undefined} aria-label={`Question ${i + 1}, ${st === 'new' ? 'not seen' : st}${flag ? ', marked for review' : ''}`}>{i + 1}</button>;
                })}
              </div>
            )}
          </section>
        );
      })}
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[12.5px] gp-t2 pt-3 border-t gp-border">
        <li className="flex items-center gap-2"><span className="gv-cell !size-4 !rounded-[5px]" data-state="answered" aria-hidden />Answered</li>
        <li className="flex items-center gap-2"><span className="gv-cell !size-4 !rounded-[5px]" data-state="left" aria-hidden />Seen, left</li>
        <li className="flex items-center gap-2"><span className="gv-cell !size-4 !rounded-[5px]" data-state="new" data-flag="true" aria-hidden />To review</li>
        <li className="flex items-center gap-2"><span className="gv-cell !size-4 !rounded-[5px]" data-state="new" aria-hidden />Not seen</li>
      </ul>
    </div>
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <header className="shrink-0 border-b gp-border gp-panel flex items-center gap-3 px-3 md:px-5 h-14">
        <div className="min-w-0 flex-1">
          <p className="text-[14.5px] font-semibold gp-t1 truncate">{paper.name}</p>
          {paper.sections.length > 1 && <p className="text-[12.5px] gp-t2 truncate">{s.name}, {section + 1} of {paper.sections.length}</p>}
        </div>
        <span className={clsx('gp-num text-[22px] tabular-nums', left <= 60 ? 'gp-red' : 'gp-t1')} role="timer" aria-label="Time left">{clockText(left)}</span>
        <button onClick={paused ? resume : pause} className="gp-btn gp-btn-sm">{paused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}<span className="hidden sm:inline">{paused ? 'Go on' : 'Pause'}</span></button>
        <button onClick={() => setPalette(true)} className="gp-btn gp-btn-sm lg:!hidden" aria-label="All questions"><LayoutGrid size={13} aria-hidden /></button>
        <button onClick={() => setAsking(lastClock ? 'paper' : 'section')} className="gp-btn gp-btn-sm gp-btn-primary">{lastClock ? 'Submit' : 'End section'}</button>
      </header>

      <div className="flex-1 min-h-0 flex">
        <div className="flex-1 min-w-0 overflow-y-auto" key={run.at}>
          {paused ? (
            <div className="gv-page !max-w-xl text-center space-y-4 !pt-24">
              <h2 className="gv-title">Paused</h2>
              <p className="gp-t2 text-[14.5px]">The clock has stopped and the paper is covered. You can close the tab and come back later.</p>
              <div className="flex justify-center gap-2"><button onClick={resume} className="gp-btn gp-btn-primary"><Play size={14} aria-hidden /> Go on</button><Link href="/govt/mocks" className="gp-btn">Leave for now</Link></div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl px-4 md:px-6 py-5 space-y-5">
              {note && <p className="gp-callout gp-callout-warn" role="status">{note}</p>}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] gp-t2">
                <h2 className="text-[14px] font-semibold gp-t1">Question {run.at - sheet.sections[section].from + 1}<span className="font-normal gp-t2"> of {s.questions}</span></h2>
                <span className="tabular-nums">+{+s.mark.toFixed(2)} right, {s.cut ? `−${+s.cut.toFixed(2)} wrong` : 'nothing cut'}</span>
              </div>
              {stem && <StemView stem={stem} className="gp-card p-4 md:p-5" />}
              <QuestionView q={q} chosen={chosen} onChoose={choose} skipLabel={paper.mustMark ? 'Not attempted' : undefined} />
              {paper.mustMark && chosen === E && <p className="text-[13px] gp-t2">Marked E: nothing is cut for this question.</p>}
            </div>
          )}
        </div>
        <aside className="hidden lg:block w-[19rem] shrink-0 border-l gp-border gp-panel overflow-y-auto p-4" aria-label="All questions">{grid}</aside>
      </div>

      {!paused && (
        <footer className="shrink-0 border-t gp-border gp-panel flex items-center gap-2 px-3 md:px-5 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
          <button onClick={mark} aria-pressed={run.marked.includes(run.at)} className={clsx('gp-btn', run.marked.includes(run.at) && 'gp-btn-active')}><Flag size={14} aria-hidden /><span className="hidden sm:inline">{run.marked.includes(run.at) ? 'Marked for review' : 'Mark for review'}</span></button>
          <button onClick={() => chosen != null && choose(chosen)} disabled={chosen == null} className="gp-btn">Clear</button>
          <span className="flex-1" />
          <button onClick={() => go(run.at - 1)} disabled={run.at <= first} className="gp-btn" aria-label="Previous question"><ArrowLeft size={15} aria-hidden /></button>
          <button onClick={() => (run.at < last ? go(run.at + 1) : setAsking(lastClock ? 'paper' : 'section'))} className="gp-btn gp-btn-primary">{run.at < last ? 'Next' : lastClock ? 'Submit' : 'End section'} <ArrowRight size={15} aria-hidden /></button>
        </footer>
      )}

      {palette && (
        <div className="fixed inset-0 z-40 lg:hidden flex flex-col justify-end bg-black/50" onClick={() => setPalette(false)}>
          <div className="gp-panel rounded-t-2xl p-4 max-h-[80dvh] overflow-y-auto" onClick={e => e.stopPropagation()} role="dialog" aria-label="All questions">
            <div className="flex justify-between items-center mb-3"><h2 className="gp-h2">All questions</h2><button onClick={() => setPalette(false)} className="gp-btn gp-btn-sm gp-btn-icon" aria-label="Close"><X size={14} /></button></div>
            {grid}
          </div>
        </div>
      )}

      {asking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setAsking(null)}>
          <div className="gp-card p-6 max-w-sm w-full space-y-4" onClick={e => e.stopPropagation()} role="alertdialog" aria-labelledby="ask-title">
            <h2 id="ask-title" className="gp-h1">{asking === 'paper' ? 'Submit the paper?' : `End ${paper.sections.slice(clock.from, clock.to + 1).map(x => x.name).join(' and ')}?`}</h2>
            <p className="text-[14.5px] leading-relaxed gp-t2">{plural(c.answered, 'question')} answered, {c.left} left{c.marked > 0 && `, ${c.marked} marked for review`}. {clockText(left)} still on the clock.{asking === 'section' && ' You cannot come back to it.'}{paper.mustMark && c.left > 0 && ` ${c.left === 1 ? 'The empty one costs' : 'Each empty one costs'} a third of a mark: choose E to avoid that.`}</p>
            <div className="flex flex-wrap gap-2">
              {asking === 'section' || /[0-9]/.test(run.answers) ? <button autoFocus onClick={() => closeClock(run, false)} className="gp-btn gp-btn-primary">{asking === 'paper' ? 'Submit' : 'End section'}</button> : <button onClick={() => finish(run)} className="gp-btn gp-btn-danger">Throw the paper away</button>}
              <button onClick={() => setAsking(null)} className="gp-btn">Go back</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Notice({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-md text-center space-y-4">
        <h1 className="gv-title">{title}</h1>
        <p className="text-[14.5px] gp-t2">{text}</p>
        <div className="flex justify-center gap-2">{children}<Link href="/govt/mocks" className="gp-btn">Back to Mocks</Link></div>
      </div>
    </div>
  );
}
