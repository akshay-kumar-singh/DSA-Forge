'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { clsx } from 'clsx';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import type { Exam, ExamStage } from '@/lib/govt/types';
import { CHECKED_ON, FAMILIES, examsOf } from '@/lib/govt/exams';
import { sectionCoverage, stageCoverage, topicDone, partsDone } from '@/lib/govt/coverage';
import { topic } from '@/lib/govt/topics';
import { buildPlan, daysBetween, fmtDay } from '@/lib/govt/plan';
import { paperName } from '@/lib/govt/papers';
import { useGovt } from '../GovtApp';
import { nextOfficialDate } from '../today/SetupCard';
import { Bar, Outside, pct, plural } from '../shared/ui';
import Roadmap from './Roadmap';

const VIEWS = [['overview', 'Overview'], ['syllabus', 'Full syllabus'], ['roadmap', 'Roadmap']] as const;

export default function ExamPage({ exam: e }: { exam: Exam }) {
  const { state, store, today } = useGovt();
  const wanted = useSearchParams().get('view');
  const view = VIEWS.find(([v]) => v === wanted)?.[0] ?? 'overview';
  const family = examsOf(e.family);
  const isNext = state.nextExam === e.id;
  const choose = () => store.update(() => ({ nextExam: e.id, anchor: today, examDate: nextOfficialDate(e.id, today) }));

  return (
    <div className="gv-page space-y-5">
      <div className="space-y-4">
        <nav className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5" aria-label="Exams">
          {FAMILIES.map(f => (
            <Link key={f.id} href={`/govt/exams/${examsOf(f.id)[0].id}?view=${view}`} className={clsx('gp-btn gp-btn-sm', f.id === e.family && 'gp-btn-active')} aria-current={f.id === e.family ? 'true' : undefined}>{f.title}</Link>
          ))}
        </nav>
        {family.length > 1 && (
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-[14px]" aria-label={`${FAMILIES.find(f => f.id === e.family)!.title} exams`}>
            {family.map(x => <Link key={x.id} href={`/govt/exams/${x.id}?view=${view}`} aria-current={x.id === e.id ? 'page' : undefined} className={x.id === e.id ? 'gp-t1 font-semibold underline underline-offset-4 decoration-2 decoration-[color:var(--gp-blue)]' : 'gp-t2 hover:underline underline-offset-4'}>{x.name}</Link>)}
          </nav>
        )}
      </div>

      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div className="min-w-0 max-w-2xl">
          <h1 className="gv-title">{e.name}</h1>
          <p className="text-[14.5px] gp-t2 mt-1">{e.full}. {e.about}</p>
        </div>
        {state.startDate && (isNext
          ? <span className="gp-chip gp-chip-green !h-8 !px-3 !text-[12.5px]"><Check size={13} aria-hidden />Your next exam</span>
          : <button onClick={choose} className="gp-btn gp-btn-primary">Make it my next exam</button>)}
      </header>

      <p className="gp-callout !text-[14.5px]">{e.headline}</p>

      <div className="gv-seg" role="tablist" aria-label="View">
        {VIEWS.map(([v, label]) => <Link key={v} href={`/govt/exams/${e.id}?view=${v}`} replace scroll={false} role="tab" aria-selected={v === view}>{label}</Link>)}
      </div>

      {view === 'overview' && <Overview exam={e} />}
      {view === 'syllabus' && <Syllabus exam={e} />}
      {view === 'roadmap' && <RoadmapView exam={e} />}

      <p className="text-[13px] gp-t3">Checked on {CHECKED_ON}. Before you fill the form, read the notice on the official site.</p>
    </div>
  );
}

function Overview({ exam: e }: { exam: Exam }) {
  const { today } = useGovt();
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem] items-start">
      <div className="space-y-5 min-w-0">
        <section aria-label="Exam pattern" className="space-y-4">
          {e.stages.map((s, i) => <StagePattern key={s.id} stage={s} n={i + 1} exam={e} />)}
        </section>
        <section className="gp-card p-5" aria-labelledby="books">
          <h2 id="books" className="gp-h2 mb-2">Books that are enough</h2>
          <table className="gv-table"><tbody>{e.books.map(b => <tr key={b.subject}><td className="!text-[color:var(--gp-text)] font-medium w-36">{b.subject}</td><td>{b.pick}</td></tr>)}</tbody></table>
        </section>
      </div>
      <aside className="space-y-5">
        <section className="gp-card p-4" aria-labelledby="dates">
          <h2 id="dates" className="gp-h2 mb-2.5">Dates</h2>
          <ul className="space-y-2.5">
            {e.dates.map(d => {
              const left = d.date ? daysBetween(today, d.date) : null;
              return (
                <li key={d.label} className="text-[13.5px]">
                  <span className="block gp-t2">{d.label}</span>
                  <span className="block gp-t1 font-semibold">{d.value}</span>
                  {left != null && left >= 0 && <span className="block text-[12.5px] gp-green font-medium">{left === 0 ? 'Today' : `In ${plural(left, 'day')}`}</span>}
                  {!d.official && <span className="block text-[12.5px] gp-yellow font-medium">Not confirmed yet</span>}
                </li>
              );
            })}
          </ul>
          <p className="text-[13px] gp-t2 mt-3 pt-3 border-t gp-border"><b className="font-semibold gp-t1">Usual year:</b> {e.cycle}</p>
        </section>
        <section className="gp-card p-4 space-y-3 text-[13.5px] gp-t2" aria-label="Who can apply">
          <h2 className="gp-h2">Who can apply</h2>
          <p><b className="font-semibold gp-t1">Education:</b> {e.eligibility.education}</p>
          <p><b className="font-semibold gp-t1">Age:</b> {e.eligibility.age}</p>
          {e.eligibility.more?.map(m => <p key={m}>{m}</p>)}
        </section>
        <section className="gp-card p-4" aria-labelledby="posts">
          <h2 id="posts" className="gp-h2 mb-2">Posts and pay</h2>
          <ul className="gv-dots space-y-1 text-[13.5px] gp-t2">{e.posts.map(p => <li key={p}>{p}</li>)}</ul>
          <p className="text-[13.5px] gp-t1 font-medium mt-3 pt-3 border-t gp-border">{e.pay}</p>
        </section>
        {e.cutoffs.length > 0 && (
          <section className="gp-card p-4 space-y-4" aria-labelledby="cutoffs">
            <h2 id="cutoffs" className="gp-h2">Cut-offs</h2>
            {e.cutoffs.map(c => (
              <div key={c.label}>
                <h3 className="text-[13px] font-semibold gp-t1 mb-1">{c.label}</h3>
                <table className="gv-table !text-[13px]"><tbody>{c.rows.map(([a, b]) => <tr key={a}><td className="!py-1.5">{a}</td><td className="num !py-1.5 !text-[color:var(--gp-text)] font-semibold">{b}</td></tr>)}</tbody></table>
                {c.note && <p className="text-[12.5px] gp-t3 mt-1.5">{c.note}</p>}
              </div>
            ))}
          </section>
        )}
        <section className="gp-card p-4" aria-labelledby="links">
          <h2 id="links" className="gp-h2 mb-2">Official links</h2>
          <ul className="space-y-1.5 text-[13.5px]">{e.links.map(l => <li key={l.url}><Outside href={l.url}>{l.label} <ExternalLink size={12} className="inline -mt-0.5" aria-label="(opens a new tab)" /></Outside></li>)}</ul>
        </section>
      </aside>
    </div>
  );
}

function StagePattern({ stage: s, n, exam: e }: { stage: ExamStage; n: number; exam: Exam }) {
  const cols = { questions: s.sections.some(x => x.questions), marks: s.sections.some(x => x.marks), minutes: s.sections.some(x => x.minutes) };
  return (
    <section className="gp-card p-5 space-y-3" aria-label={s.name}>
      <header>
        <h2 className="gp-h1 !text-[19px]"><span className="gp-t3 font-semibold mr-1.5">{n}.</span>{s.name}{s.optional && <span className="gp-chip ml-2 align-middle">Only for some posts</span>}</h2>
        <p className="text-[13.5px] font-medium gp-t1 mt-1">{s.format}</p>
        <p className="text-[13.5px] gp-t2 mt-0.5">{s.role}</p>
      </header>
      {(cols.questions || cols.marks || cols.minutes) && (
        <div className="overflow-x-auto">
          <table className="gv-table">
            <thead><tr><th>Section</th>{cols.questions && <th className="num">Questions</th>}{cols.marks && <th className="num">Marks</th>}{cols.minutes && <th className="num">Minutes</th>}</tr></thead>
            <tbody>
              {s.sections.map(x => (
                <tr key={x.name}>
                  <td className="!text-[color:var(--gp-text)] font-medium">{x.name}{x.qualifying && <span className="gp-t3 font-normal"> (pass or fail)</span>}</td>
                  {cols.questions && <td className="num">{x.questions ?? '–'}</td>}
                  {cols.marks && <td className="num">{x.marks ?? '–'}</td>}
                  {cols.minutes && <td className="num">{x.minutes ?? '–'}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!(cols.questions || cols.marks || cols.minutes) && s.sections.some(x => x.lines) && <ul className="gv-dots space-y-1 text-[13.5px] gp-t2">{s.sections.flatMap(x => x.lines ?? []).map(l => <li key={l}>{l}</li>)}</ul>}
      {s.points && <ul className="gv-dots space-y-1 text-[13.5px] gp-t2">{s.points.map(p => <li key={p}>{p}</li>)}</ul>}
      {s.papers && <div className="flex flex-wrap gap-2 pt-1">{s.papers.map(p => <Link key={p} href={`/govt/mocks?exam=${e.id}&paper=${p}`} className="gp-btn gp-btn-sm">Sit a mock: {paperName(p)} <ArrowRight size={13} aria-hidden /></Link>)}</div>}
    </section>
  );
}

function Syllabus({ exam: e }: { exam: Exam }) {
  const { state } = useGovt();
  return (
    <div className="space-y-5">
      <p className="text-[14px] gp-t2 max-w-2xl">The lines are what the notice says. The buttons under them are the topics to study here: filled means done, and it may already be done because of another exam.</p>
      {e.stages.map(s => (
        <section key={s.id} className="gp-card p-5" aria-label={`${s.name} syllabus`}>
          <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-3 border-b gp-border">
            <h2 className="gp-h1">{s.name}</h2>
            {!s.optional && <span className="flex items-center gap-2.5 w-52"><Bar value={stageCoverage(s, state.done)} className="flex-1" label={`${s.name} covered`} /><span className="text-[13px] font-semibold gp-t1 tabular-nums">{pct(stageCoverage(s, state.done))}</span></span>}
          </header>
          <div className="gp-divide">
            {s.sections.map(x => (
              <section key={x.name} className="py-4 last:pb-0 space-y-2.5" aria-label={x.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[15.5px] font-semibold gp-t1">{x.name}</h3>
                  <span className="text-[13px] gp-t2 tabular-nums">{[x.marks && `${x.marks} marks`, x.qualifying && 'pass or fail', x.topics.length > 0 && `${pct(sectionCoverage(x, state.done))} covered`].filter(Boolean).join(' · ')}</span>
                </div>
                {x.lines && <ul className="gv-dots space-y-1 text-[14px] leading-relaxed gp-t2">{x.lines.map(l => <li key={l}>{l}</li>)}</ul>}
                {x.topics.length > 0 && <TopicChips ids={x.topics} />}
              </section>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function TopicChips({ ids }: { ids: string[] }) {
  const { state } = useGovt();
  return (
    <ul className="flex flex-wrap gap-1.5 pt-0.5">
      {[...new Set(ids)].map(topic).map(t => {
        const done = topicDone(t, state.done), some = partsDone(t, state.done);
        return (
          <li key={t.id}>
            <Link href={`/govt/syllabus/${t.id}`} className={clsx('gp-item !text-[12.5px]', done && '!bg-[var(--gp-blue-wash)] !border-transparent !text-[color:var(--gp-blue)]')}>
              {done && <Check size={12} strokeWidth={3} aria-label="Done" />}{t.title}{!done && some > 0 && <span className="gp-t3 tabular-nums">{some}/{t.sessions}</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function RoadmapView({ exam: e }: { exam: Exam }) {
  const { state, today } = useGovt();
  const mine = !!state.startDate && state.nextExam === e.id;
  const plan = React.useMemo(() => buildPlan({ ...state, nextExam: e.id, startDate: state.startDate || today, anchor: '' }, today), [state, e.id, today]);
  return (
    <section className="gp-card p-5 md:p-6" aria-labelledby="roadmap">
      <h2 id="roadmap" className="gp-h1">From today to the {e.name} job</h2>
      <p className="text-[14px] gp-t2 mt-1 mb-5 max-w-2xl">
        {mine ? <>These are the dates of your own plan, at {plural(state.perDay, 'session')} a day.</> : <>These dates show what would happen if this were your next exam, at {plural(state.perDay, 'session')} a day.</>}
        {plan.ends && <> The last step the app can count ends on <b className="font-semibold gp-t1">{fmtDay(plan.ends)}</b>.</>} Move on to the next step when the check is met, not just when the date comes.
      </p>
      <Roadmap plan={plan} />
    </section>
  );
}
