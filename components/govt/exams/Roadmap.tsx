import React from 'react';
import { Check } from 'lucide-react';
import type { Plan, StepSpan } from '@/lib/govt/plan';
import { fmtDay } from '@/lib/govt/plan';
import { Bar } from '../shared/ui';

const finished = (s: StepSpan) => s.total > 0 && s.done === s.total;

/** The steps of a plan as a rail: when, what, and the check that ends each one. */
export default function Roadmap({ plan }: { plan: Plan }) {
  const now = plan.steps.findIndex(s => s.total > 0 && s.done < s.total);
  return (
    <ol className="gv-steps space-y-7">
      {plan.steps.map((s, i) => {
        const done = finished(s);
        const unit = s.step.track.kind === 'papers' ? (s.total === 1 ? 'day of mocks' : 'days of mocks') : s.total === 1 ? 'session' : 'sessions';
        return (
          <li key={s.step.id}>
            <span className="gv-stop" data-state={done ? 'done' : i === now ? 'now' : undefined} aria-hidden>{done ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <h3 className="text-[16.5px] font-bold gp-t1 gp-display">{s.step.title}</h3>
                <span className="text-[13px] font-medium gp-t2">{done ? 'Done' : s.from && s.to ? s.from === s.to ? fmtDay(s.from) : `${fmtDay(s.from)} to ${fmtDay(s.to)}` : s.step.length ?? ''}</span>
              </div>
              {s.total > 0 && <div className="flex items-center gap-3 max-w-sm"><Bar value={s.done / s.total} className="flex-1" label={`${s.step.title} done`} /><span className="text-[12.5px] gp-t2 tabular-nums">{s.done} of {s.total} {unit}</span></div>}
              {s.from && s.step.length && !done && <p className="text-[13px] gp-t2">Best done in {s.step.length}.</p>}
              <ul className="gv-dots space-y-1 text-[14px] leading-relaxed gp-t2">{s.step.points.map(p => <li key={p}>{p}</li>)}</ul>
              <p className="text-[14px] gp-t1"><b className="font-semibold">Move on when:</b> {s.step.gate}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
