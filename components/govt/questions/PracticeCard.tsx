'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import type { Sheet } from '@/lib/govt/questions/types';
import { practiceSheet } from '@/lib/govt/questions/engine';
import { subjectById, topic } from '@/lib/govt/topics';
import { useGovt } from '../GovtApp';
import QuestionView, { StemView, Why } from './QuestionView';
import { asText } from './as-text';

const SIZE = 10;
const newSeed = () => Math.floor(Math.random() * 2 ** 31);

/** Ten questions on one topic, answered and explained one at a time. */
export default function PracticeCard({ topicId }: { topicId: string }) {
  const { store, ask } = useGovt();
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>([]);

  const start = useCallback(() => { setSheet(practiceSheet(topicId, newSeed(), SIZE)); setAt(0); setPicks(Array(SIZE).fill(null)); }, [topicId]);

  const q = sheet?.questions[at];
  const chosen = picks[at] ?? null;

  const choose = useCallback((i: number) => {
    if (!sheet || picks[at] != null) return;
    const cur = sheet.questions[at];
    setPicks(p => p.map((x, k) => (k === at ? i : x)));
    store.update(s => { const [n, r] = s.stats[cur.topic] ?? [0, 0]; return { stats: { ...s.stats, [cur.topic]: [n + 1, r + (i === cur.answer ? 1 : 0)] } }; });
  }, [sheet, picks, at, store]);

  useEffect(() => {
    if (!q) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement).tagName)) return;
      const i = 'abcde'.indexOf(e.key.toLowerCase());
      if (e.key.length === 1 && i >= 0 && i < q.options.length) choose(i);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [q, choose]);

  if (!sheet) {
    return (
      <section className="gp-card gp-accent-card p-5 flex flex-wrap items-center justify-between gap-4" aria-label="Practice">
        <div className="min-w-0">
          <h2 className="gp-h2">Practise this topic</h2>
          <p className="text-[14px] gp-t2 mt-1">Ten new questions each time, with the reason after every answer.</p>
        </div>
        <button onClick={start} className="gp-btn gp-btn-primary">Start 10 questions <ArrowRight size={14} aria-hidden /></button>
      </section>
    );
  }

  const total = sheet.questions.length;
  const score = picks.filter((p, i) => p != null && p === sheet.questions[i]?.answer).length;

  if (!q) {
    return (
      <section className="gp-card gp-accent-card p-5 space-y-3" aria-label="Practice result" role="status">
        <p className="gp-num text-[34px] gp-t1">{score}<span className="text-[18px] gp-t3">/{total}</span></p>
        <p className="text-[14.5px] gp-t2">{score >= total * 0.8 ? 'Good. This topic is safe. Try it once more next week at speed.' : score >= total * 0.5 ? 'Half way there. Read the points above once more, then try another ten.' : 'Go back to the points and the solved example first. Then try again.'}</p>
        <div className="flex flex-wrap gap-2">
          <button onClick={start} className="gp-btn gp-btn-primary"><RotateCcw size={14} aria-hidden /> Another ten</button>
          <button onClick={() => { setAt(0); }} className="gp-btn">See the answers again</button>
        </div>
      </section>
    );
  }

  const stem = q.stem != null ? sheet.stems[q.stem] : undefined;
  return (
    <section className="gp-card gp-accent-card p-5 space-y-4" aria-label="Practice">
      <header className="flex items-center justify-between gap-3 text-[13px] gp-t2">
        <span>Question {at + 1} of {total}{q.topic !== topicId && <span className="gp-t3"> · {topic(q.topic).title}</span>}</span>
        <span className="flex gap-1" aria-label={`${score} right so far`}>
          {picks.slice(0, total).map((p, i) => <span key={i} className="gv-pip" data-state={p == null ? (i === at ? 'now' : undefined) : p === sheet.questions[i].answer ? 'right' : 'wrong'} />)}
        </span>
      </header>
      {stem && <StemView stem={stem} className="gp-inset p-4" />}
      <QuestionView key={at} q={q} chosen={chosen} reveal={chosen != null} onChoose={choose} />
      {chosen != null && (
        <>
          <Why text={q.why} />
          <div className="flex flex-wrap gap-2">
            <button autoFocus onClick={() => setAt(a => a + 1)} className="gp-btn gp-btn-primary">{at + 1 === total ? 'See the score' : 'Next question'} <ArrowRight size={14} aria-hidden /></button>
            <button onClick={() => ask(asText(sheet, at, chosen))} className="gp-btn"><Sparkles size={14} aria-hidden /> Explain more</button>
          </div>
        </>
      )}
    </section>
  );
}
