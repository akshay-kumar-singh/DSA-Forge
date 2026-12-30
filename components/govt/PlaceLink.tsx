'use client';

import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import type { ExamId } from '@/lib/govt/topics';

export type ViewId = 'topics' | 'syllabus' | 'roadmap';

/** The address of an exam (none = all five) in one of the three views. */
function govtUrl(exam?: ExamId, view: ViewId = 'topics'): string {
  const query = [exam && `exam=${exam}`, view !== 'topics' && `view=${view}`].filter(Boolean).join('&');
  return query ? `/govt?${query}` : '/govt';
}

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & { exam?: ExamId; view: ViewId };

/**
 * A link to another exam or view. Everything is in the page already, so it only changes the address
 * (useSearchParams follows it). next/link would ask the server first, and a slow answer makes the press look dead.
 */
export default function PlaceLink({ exam, view, ...rest }: Props) {
  const href = govtUrl(exam, view);
  const go = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // open in a new tab or window, as usual
    e.preventDefault();
    window.history.replaceState(null, '', href);
  };
  return <a {...rest} href={href} onClick={go} />;
}
