'use client';

import React from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { ArrowRight } from 'lucide-react';
import type { PlanItem } from '@/lib/govt/plan';
import { coversOf } from '@/lib/govt/plan';
import { subjectById } from '@/lib/govt/topics';
import { paperName } from '@/lib/govt/papers';
import { useGovt } from '../GovtApp';
import { useTick } from '../shared/ui';

export function describe(i: PlanItem): { label: string; title: string; detail: string; href: string } {
  if (i.kind === 'study') {
    return {
      label: subjectById(i.topic.subject).title,
      title: i.topic.sessions > 1 ? `${i.topic.title} (${i.part} of ${i.topic.sessions})` : i.topic.title,
      detail: coversOf(i.topic, i.part),
      href: `/govt/syllabus/${i.topic.id}`,
    };
  }
  if (i.kind === 'mock') {
    return { label: 'Full mock', title: `${paperName(i.paper)}, paper ${i.n} of ${i.of}`, detail: 'Sit it at one go, then read the solution of every wrong and left question.', href: `/govt/mocks?paper=${i.paper}` };
  }
  return { label: 'Weak topics', title: 'Fix what the last two papers showed', detail: 'One session each on your two weakest topics, then 20 questions on both.', href: '/govt/mocks?view=progress' };
}

/** One line of a day: tick, what it is, and the way in. */
export default function ItemRow({ item }: { item: PlanItem }) {
  const { state } = useGovt();
  const tick = useTick();
  const d = describe(item);
  const done = !!state.done[item.id];
  return (
    <div className={clsx('gp-row', done && 'gp-row-done')}>
      <input type="checkbox" className="gp-check mt-1" checked={done} onChange={() => tick(item.id)} aria-label={`${d.label}: ${d.title}`} />
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] gp-t3">{d.label}</div>
        <Link href={d.href} className="gp-row-text block text-[15px] font-semibold gp-t1 hover:underline underline-offset-2">{d.title}</Link>
        <p className="text-[13.5px] leading-snug gp-t2 mt-0.5">{d.detail}</p>
      </div>
      <Link href={d.href} className="gp-btn gp-btn-sm shrink-0 mt-0.5" aria-hidden tabIndex={-1}>{item.kind === 'mock' ? 'Start' : 'Open'} <ArrowRight size={13} /></Link>
    </div>
  );
}
