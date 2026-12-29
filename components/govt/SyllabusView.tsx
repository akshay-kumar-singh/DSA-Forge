import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { EXAMS, progress, type Done, type Exam } from '@/lib/govt/topics';
import { GUIDES, topicsIn } from '@/lib/govt/guides';
import { CountText } from './Progress';

/** What the exam asks: its stages, the papers in each, and how much of every paper is ticked. */
export default function SyllabusView({ done, exam }: { done: Done; exam?: Exam }) {
  if (!exam) return <AllExams />;
  const { headline, note, site, stages } = GUIDES[exam.id];
  return (
    <div className="space-y-3">
      <div className="max-w-3xl space-y-1.5 pb-1 text-[14.5px] leading-relaxed">
        <p className="font-semibold gp-t1">{headline}</p>
        {note && <p className="gp-t2">{note}</p>}
      </div>
      {stages.map((s, i) => (
        <section key={s.name} className="gp-card px-4 pt-4 pb-1.5 sm:px-5">
          <h2 className="gp-h2">{i + 1}. {s.name}</h2>
          <p className="mt-1 text-[13.5px] font-medium gp-t1">{s.format}</p>
          <p className="mt-0.5 text-[13.5px] leading-relaxed gp-t2">{s.role}</p>
          <ul className="gp-divide mt-3 border-t gp-border">
            {s.papers.map(p => (
              <li key={p.name} className="grid gap-x-6 gap-y-1.5 py-3.5 sm:grid-cols-[15rem_minmax(0,1fr)]">
                <div>
                  <h3 className="text-[14.5px] font-semibold !tracking-normal gp-t1">{p.name}</h3>
                  {p.size && <p className="text-[13px] gp-t2">{p.size}</p>}
                  <CountText count={progress(done, topicsIn(p.from, exam.id))} unit="topics done" className="mt-0.5" />
                </div>
                <ul className="gv-dots space-y-1 text-[14px] leading-relaxed gp-t2">{p.lines.map(l => <li key={l}>{l}</li>)}</ul>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="pt-1 text-[13px] gp-t2">
        Pattern checked on 29 December 2026. Rules change, so read the notice of your year on{' '}
        <a href={site.url} target="_blank" rel="noopener noreferrer" className="gp-link inline-flex items-center gap-1">{site.label}<ExternalLink size={12} aria-hidden /></a>.
      </p>
    </div>
  );
}

function AllExams() {
  return (
    <ul className="space-y-2.5">
      {EXAMS.map(e => (
        <li key={e.id}>
          <Link href={`/govt?exam=${e.id}&view=syllabus`} replace scroll={false} className="gp-card gp-card-hover flex items-center gap-4 px-4 py-3.5 sm:px-5">
            <span className="min-w-0 flex-1">
              <span className="gp-h2 block">{e.title}</span>
              <span className="mt-1 block text-[13.5px] font-medium gp-t1">{GUIDES[e.id].stages.map(s => s.name).join(' → ')}</span>
              <span className="mt-0.5 block text-[13.5px] leading-relaxed gp-t2">{GUIDES[e.id].headline}</span>
            </span>
            <ArrowRight size={16} className="gp-t3 shrink-0" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
