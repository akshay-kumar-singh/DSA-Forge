'use client';

import React, { useEffect, useRef } from 'react';
import { clsx } from 'clsx';
import { ArrowLeft, ArrowRight, Check, X, Mic, BookOpen } from 'lucide-react';
import { Inline } from '../shared/RichText';
import type { ConceptNote } from '@/lib/google/types';
import { CONCEPT_NOTES, CONCEPT_DAYS } from '@/lib/google/concepts';

interface Props {
  concept: ConceptNote;
  onOpen: (id: string) => void;
  onClose: () => void;
  /** Concept day N (1–4) is ticked on the plan */
  dayDone: (day: number) => boolean;
  onToggleDay: (day: number) => void;
}

/**
 * One concept note, laid out like the user's own notes: Definition and
 * Purpose → How It Works → Common Techniques → Pros / Cons → Real-World
 * Examples — then where it shows up in their work, the 20-second version
 * and the follow-ups.
 */
export default function ConceptReader({ concept: c, onOpen, onClose, dayDone, onToggleDay }: Props) {
  const idx = CONCEPT_NOTES.findIndex(x => x.id === c.id);
  const prev = CONCEPT_NOTES[idx - 1];
  const next = CONCEPT_NOTES[idx + 1];
  const day = CONCEPT_DAYS[c.day - 1] ?? [];
  const ticked = dayDone(c.day);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [c.id]);

  return (
    <div className="absolute inset-0 z-40 flex flex-col" style={{ background: 'var(--gp-ground)' }}>
      <header className="h-14 border-b gp-border gp-panel flex items-center gap-2 px-3 shrink-0">
        <span className="w-8 h-8 rounded-lg flex items-center justify-center gp-green shrink-0" style={{ background: 'var(--gp-green-wash)' }}><BookOpen size={15} /></span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-bold gp-t1 truncate">{c.title}</h2>
          <div className="text-[11px] gp-t3 truncate">Concept {idx + 1} of {CONCEPT_NOTES.length} · concept day {c.day} of 4</div>
        </div>
        <button onClick={() => prev && onOpen(prev.id)} disabled={!prev} className="gp-btn gp-btn-sm gp-btn-icon" title={prev ? `Previous: ${prev.title}` : undefined} aria-label="Previous concept"><ArrowLeft size={14} /></button>
        <button onClick={() => next && onOpen(next.id)} disabled={!next} className="gp-btn gp-btn-sm gp-btn-icon" title={next ? `Next: ${next.title}` : undefined} aria-label="Next concept"><ArrowRight size={14} /></button>
        <button onClick={onClose} className="gp-btn gp-btn-sm" title="Back to the whiteboard"><X size={14} /><span className="hidden md:inline">Whiteboard</span></button>
      </header>

      <div ref={scroller} className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <article className="max-w-3xl mx-auto space-y-4">
          <section className="gp-card p-5 space-y-3">
            <h3 className="gp-label">Definition and Purpose</h3>
            <p className="text-[14.5px] gp-t1 leading-relaxed"><Inline text={c.definition} /></p>
            <div className="text-[13px] font-semibold gp-t1">Purpose:</div>
            <ul className="gp-rich list-disc pl-5">{c.purpose.map(p => <li key={p}><Inline text={p} /></li>)}</ul>
          </section>

          <section className="gp-card p-5 space-y-2">
            <h3 className="gp-label">How It Works</h3>
            <ol className="gp-rich">{c.how.map(p => <li key={p}><Inline text={p} /></li>)}</ol>
          </section>

          <section className="gp-card p-5 space-y-2">
            <h3 className="gp-label">Common Techniques</h3>
            <ul className="gp-rich">{c.techniques.map(([name, what]) => <li key={name}><strong className="gp-t1 font-semibold">{name}</strong>: <Inline text={what} /></li>)}</ul>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <div className="gp-card p-5 space-y-2">
              <h3 className="gp-label" style={{ color: 'var(--gp-green)' }}>Pros</h3>
              <ul className="gp-rich">{c.pros.map(p => <li key={p}><Inline text={p} /></li>)}</ul>
            </div>
            <div className="gp-card p-5 space-y-2">
              <h3 className="gp-label" style={{ color: 'var(--gp-red)' }}>Cons</h3>
              <ul className="gp-rich">{c.cons.map(p => <li key={p}><Inline text={p} /></li>)}</ul>
            </div>
          </section>

          <section className="gp-card p-5 space-y-2">
            <h3 className="gp-label">Real-World Examples</h3>
            <ul className="gp-rich">{c.examples.map(([name, what]) => <li key={name}><strong className="gp-t1 font-semibold">{name}</strong>: <Inline text={what} /></li>)}</ul>
          </section>

          {c.yourWork.length > 0 && (
            <section className="gp-card p-5 space-y-2">
              <h3 className="gp-label">In your own work</h3>
              <ul className="gp-rich">{c.yourWork.map(p => <li key={p}><Inline text={p} /></li>)}</ul>
            </section>
          )}

          <section className="gp-callout flex gap-3">
            <Mic size={16} className="gp-blue shrink-0 mt-1" />
            <div>
              <div className="gp-label mb-1">Say it in 20 seconds</div>
              <p className="text-[14px] leading-relaxed"><Inline text={c.say} /></p>
            </div>
          </section>

          {c.followUps.length > 0 && (
            <section className="gp-card p-5 space-y-3">
              <h3 className="gp-label">What they ask next</h3>
              {c.followUps.map(([q, a]) => (
                <div key={q} className="space-y-1">
                  <p className="text-[13.5px] gp-t1 font-semibold">{q}</p>
                  <p className="gp-rich"><Inline text={a} /></p>
                </div>
              ))}
            </section>
          )}

          <section className="gp-card p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[12px] gp-t3 mr-1">Concept day {c.day}:</span>
              {day.map(x => (
                <button key={x.id} onClick={() => onOpen(x.id)} className={clsx('gp-chip', x.id === c.id ? 'gp-chip-green' : 'hover:gp-t1')}>{x.title}</button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12.5px] gp-t3">{ticked ? `Day ${c.day} is ticked on your plan.` : 'Read each one, then explain it aloud in two minutes without looking.'}</span>
              {ticked
                ? <button onClick={() => onToggleDay(c.day)} className="gp-btn gp-btn-sm gp-btn-active" title="Click to untick"><Check size={13} />Day {c.day} learned<span className="gp-t3 font-normal">· undo</span></button>
                : <button onClick={() => onToggleDay(c.day)} className="gp-btn gp-btn-primary gp-btn-sm" title={`Ticks “System design concepts (${c.day} of 4)” on your plan`}><Check size={13} />Mark day {c.day} learned</button>}
            </div>
          </section>

          <div className="flex items-center justify-between gap-2 pb-6">
            {prev ? <button onClick={() => onOpen(prev.id)} className="gp-btn gp-btn-sm"><ArrowLeft size={13} />{prev.title}</button> : <span />}
            {next ? <button onClick={() => onOpen(next.id)} className="gp-btn gp-btn-sm">{next.title}<ArrowRight size={13} /></button> : <span />}
          </div>
        </article>
      </div>
    </div>
  );
}
