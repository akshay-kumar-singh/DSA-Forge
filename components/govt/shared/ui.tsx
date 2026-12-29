'use client';

import React, { useCallback } from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { Check } from 'lucide-react';
import type { Exam, FamilyId, Topic } from '@/lib/govt/types';
import { EXAMS, FAMILIES } from '@/lib/govt/exams';
import { examTopicIds } from '@/lib/govt/coverage';
import { partIds } from '@/lib/govt/topics';
import { KNOWN } from '@/lib/govt/plan';
import { useGovt } from '../GovtApp';

export const pct = (x: number): string => `${x > 0 && x < 0.01 ? 1 : x < 1 && x > 0.99 ? 99 : Math.round(x * 100)}%`;
export const plural = (n: number, one: string, many = `${one}s`): string => `${n} ${n === 1 ? one : many}`;

/** Tick or untick a plan item; the tick carries today's date. */
export function useTick(): (id: string) => void {
  const { store, today } = useGovt();
  return useCallback((id: string) => store.update(s => {
    const done = { ...s.done };
    if (done[id]) delete done[id]; else done[id] = today;
    return { done };
  }), [store, today]);
}

/** Mark topics as known already (they leave the plan), or take that back. */
export function useKnown(): (topics: Topic[], known: boolean) => void {
  const { store } = useGovt();
  return useCallback((topics: Topic[], known: boolean) => store.update(s => {
    const done = { ...s.done };
    for (const id of topics.flatMap(partIds)) {
      if (known) done[id] ??= KNOWN;
      else if (done[id] === KNOWN) delete done[id];
    }
    return { done };
  }), [store]);
}

export function Bar({ value, className, label }: { value: number; className?: string; label?: string }) {
  return (
    <div className={clsx('gp-track h-1.5', className)} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)} aria-label={label}>
      <div className="gp-bar" style={{ width: `${Math.min(100, value * 100)}%` }} />
    </div>
  );
}

/** One box per study session of a topic. */
export function PartTicks({ topic }: { topic: Topic }) {
  const { state } = useGovt();
  const tick = useTick();
  const ids = partIds(topic);
  if (ids.length > 8) {
    const n = ids.filter(id => state.done[id]).length;
    const next = ids.find(id => !state.done[id]);
    const last = [...ids].reverse().find(id => state.done[id]);
    return (
      <span className="inline-flex items-center gap-1.5 shrink-0">
        <button className="gv-part" onClick={() => last && tick(last)} disabled={!last} aria-label={`One session less of ${topic.title}`}>−</button>
        <span className="text-[12.5px] gp-t2 tabular-nums w-11 text-center">{n}/{ids.length}</span>
        <button className="gv-part" onClick={() => next && tick(next)} disabled={!next} aria-label={`One session more of ${topic.title}`}>+</button>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 shrink-0">
      {ids.map((id, i) => {
        const on = !!state.done[id];
        return (
          <button key={id} className="gv-part" aria-pressed={on} onClick={() => tick(id)} title={on ? 'Done. Press to undo.' : `Mark session ${i + 1} done`} aria-label={`${topic.title}, session ${i + 1}${on ? ', done' : ''}`}>
            {on ? <Check size={14} strokeWidth={3} aria-hidden /> : i + 1}
          </button>
        );
      })}
    </span>
  );
}

const ASKED = new Map(EXAMS.map(e => [e.id, new Set(examTopicIds(e))]));
export const asks = (e: Exam, topicId: string): boolean => ASKED.get(e.id)!.has(topicId);
export const familiesAsking = (topicId: string): FamilyId[] => FAMILIES.filter(f => EXAMS.some(e => e.family === f.id && asks(e, topicId))).map(f => f.id);
export const FAMILY_TITLE = Object.fromEntries(FAMILIES.map(f => [f.id, f.title])) as Record<FamilyId, string>;

/** The exam families that ask a topic, as small tags. */
export function AskedBy({ topicId }: { topicId: string }) {
  const on = familiesAsking(topicId);
  return (
    <span className="flex flex-wrap gap-1">
      {on.map(f => <span key={f} className="gp-chip gp-chip-xs">{FAMILY_TITLE[f]}</span>)}
    </span>
  );
}

export function PageHead({ title, text, children }: { title: string; text?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-5">
      <div className="min-w-0 max-w-2xl">
        <h1 className="gv-title">{title}</h1>
        {text && <p className="mt-1.5 text-[14.5px] leading-relaxed gp-t2">{text}</p>}
      </div>
      {children}
    </div>
  );
}

export function Outside({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="gp-link">{children}</a>;
}

export function TopicLink({ topic, className, children }: { topic: Topic; className?: string; children?: React.ReactNode }) {
  return <Link href={`/govt/syllabus/${topic.id}`} className={className}>{children ?? topic.title}</Link>;
}
