'use client';

import React from 'react';
import { clsx } from 'clsx';
import { Check, X } from 'lucide-react';
import type { Question, Stem } from '@/lib/govt/questions/types';
import { Inline } from '@/components/google/shared/RichText';
import Drawing from './Drawing';
import DataChart from './DataChart';

export const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function DataTable({ rows }: { rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="gv-table gv-grid">
        <thead><tr>{rows[0].map((c, i) => <th key={i} className={i ? 'num' : undefined}>{c}</th>)}</tr></thead>
        <tbody>{rows.slice(1).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={j ? 'num' : '!text-[color:var(--gp-text)] font-medium'}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** The passage, seating or chart that a group of questions shares. */
export function StemView({ stem, className }: { stem: Stem; className?: string }) {
  return (
    <div className={clsx('space-y-3 text-[14.5px] leading-relaxed gp-t1', className)}>
      {stem.title && <p className="font-semibold">{stem.title}</p>}
      {stem.text && stem.text.split('\n').map((p, i) => <p key={i}><Inline text={p} /></p>)}
      {stem.lines && <ul className="gv-dots space-y-1">{stem.lines.map((l, i) => <li key={i}><Inline text={l} /></li>)}</ul>}
      {stem.table && <DataTable rows={stem.table} />}
      {stem.chart && <DataChart chart={stem.chart} />}
    </div>
  );
}

interface Props {
  q: Question;
  /** Index of the chosen option, or null */
  chosen: number | null;
  /** Show what is right, and why */
  reveal?: boolean;
  onChoose?: (i: number) => void;
  /** A last choice that is not an answer (BPSC's option E) */
  skipLabel?: string;
  /** Turns the options off without showing the answer */
  locked?: boolean;
}

export default function QuestionView({ q, chosen, reveal, onChoose, skipLabel, locked }: Props) {
  const options = skipLabel ? [...q.options, skipLabel] : q.options;
  const drawn = q.optionFigures;
  return (
    <div className="space-y-4 min-w-0">
      <div className="space-y-3 text-[15.5px] leading-relaxed gp-t1">
        {q.text.split('\n').map((p, i) => <p key={i}><Inline text={p} /></p>)}
        {q.lines && <ul className="space-y-1.5">{q.lines.map((l, i) => <li key={i} className="pl-6 -indent-6"><Inline text={l} /></li>)}</ul>}
        {q.table && <DataTable rows={q.table} />}
        {q.figures && <div className="flex flex-wrap items-center gap-5">{q.figures.map((f, i) => <Drawing key={i} figure={f} size={q.figures!.length > 2 ? 78 : 112} label={`Question figure ${i + 1}`} />)}</div>}
      </div>
      <div role="radiogroup" aria-label="Options" className={clsx('grid gap-2', drawn && 'grid-cols-2 sm:grid-cols-4')}>
        {options.map((o, i) => {
          const picked = chosen === i;
          const right = reveal && i === q.answer;
          const wrong = reveal && picked && i !== q.answer && i < q.options.length;
          const fig = drawn?.[i];
          return (
            <button
              key={i} role="radio" aria-checked={picked} disabled={reveal || locked}
              onClick={() => onChoose?.(i)}
              className="gv-option" data-state={right ? 'right' : wrong ? 'wrong' : picked ? 'picked' : undefined}
            >
              <span className="gv-letter" aria-hidden>{right ? <Check size={14} strokeWidth={3} /> : wrong ? <X size={14} strokeWidth={3} /> : LETTERS[i]}</span>
              {fig ? <Drawing figure={fig} size={78} label={`Option ${LETTERS[i]}`} /> : <span className="min-w-0"><Inline text={o} /></span>}
              {right && <span className="sr-only">(right answer)</span>}
              {wrong && <span className="sr-only">(your answer, wrong)</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** What the question teaches, once it is answered. */
export function Why({ text }: { text: string }) {
  return <div className="gp-model text-[14px] leading-relaxed gp-t2 space-y-1.5">{text.split('\n').map((p, i) => <p key={i}><Inline text={p} /></p>)}</div>;
}
