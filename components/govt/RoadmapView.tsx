import { Check } from 'lucide-react';
import { progress, type Done, type Exam } from '@/lib/govt/topics';
import { COMMON_ROADMAP, GUIDES, STEP_IDS, topicsIn, type Step } from '@/lib/govt/guides';
import { Bar, CountText, isFull, type Count } from './Progress';

interface Props { done: Done; exam?: Exam; onToggle: (id: string) => void }

/** The steps in order. A step with topics finishes by itself when they are ticked; the others have their own tick. */
export default function RoadmapView({ done, exam, onToggle }: Props) {
  const steps = (exam ? GUIDES[exam.id].roadmap : COMMON_ROADMAP).map(step => {
    const count = step.from && progress(done, topicsIn(step.from, exam?.id));
    return { step, count, finished: count ? isFull(count) : !!done[step.id] };
  });
  const now = steps.findIndex(s => !s.finished);
  return (
    <section className="gp-card px-4 py-5 sm:px-6">
      <h2 className="gp-h2 mb-5">{exam ? `${exam.title}, step by step` : 'Study once for all five, then one exam at a time'}</h2>
      <ol className="gv-steps space-y-7">
        {steps.map(({ step, count, finished }, i) => (
          <li key={step.id} aria-current={i === now ? 'step' : undefined}>
            <span className="gv-stop" data-state={finished ? 'done' : i === now ? 'now' : undefined} aria-hidden>{finished ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
            <StepBody step={step} count={count} ticked={!!done[step.id]} onToggle={onToggle} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function StepBody({ step, count, ticked, onToggle }: { step: Step; count?: Count; ticked: boolean; onToggle: (id: string) => void }) {
  return (
    <div className="space-y-2">
      <div>
        <h3 className="gp-display text-[16.5px] font-bold gp-t1">{step.title}</h3>
        {step.when && <p className="text-[13px] font-medium gp-t2">{step.when}</p>}
      </div>
      {count && <div className="flex max-w-sm items-center gap-3"><Bar count={count} className="flex-1" /><CountText count={count} unit="topics" /></div>}
      <ul className="gv-dots space-y-1 text-[14px] leading-relaxed gp-t2">{step.points.map(p => <li key={p}>{p}</li>)}</ul>
      <p className="text-[14px] leading-relaxed gp-t1"><b className="font-semibold">Move on when:</b> {step.gate}</p>
      {STEP_IDS.has(step.id) && (
        <label className="inline-flex cursor-pointer items-center gap-2.5 py-1 text-[14px] font-semibold gp-t1">
          <input type="checkbox" className="gp-check gv-check !mt-0" checked={ticked} onChange={() => onToggle(step.id)} />
          {ticked ? 'Step done' : 'Mark this step done'}
        </label>
      )}
    </div>
  );
}
