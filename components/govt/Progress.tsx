import { clsx } from 'clsx';
import { Check } from 'lucide-react';

export interface Count { done: number; total: number }

/** Whole per cent; never 0 once something is done, never 100 before everything is. */
export const percent = ({ done, total }: Count) => {
  const p = total ? (done / total) * 100 : 0;
  return p > 0 && p < 1 ? 1 : p > 99 && p < 100 ? 99 : Math.round(p);
};
export const isFull = ({ done, total }: Count) => total > 0 && done === total;

export function Bar({ count, className }: { count: Count; className?: string }) {
  return <span className={clsx('gp-track block h-1.5', className)}><span className="gp-bar block" style={{ width: `${percent(count)}%` }} /></span>;
}

/** "3 of 31", with a tick once all are done */
export function CountText({ count, unit, className }: { count: Count; unit?: string; className?: string }) {
  const full = isFull(count);
  return (
    <span className={clsx('inline-flex items-center gap-1 text-[13px] font-semibold tracking-normal tabular-nums', full ? 'gp-green' : 'gp-t2', className)}>
      {full && <Check size={14} strokeWidth={3} aria-hidden />}{count.done} of {count.total}{unit && ` ${unit}`}
    </span>
  );
}
