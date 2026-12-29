'use client';

import React, { useRef, useState } from 'react';
import { clsx } from 'clsx';
import { Check, Loader2, Pause, Play, RotateCcw, Square } from 'lucide-react';
import { answerPrompt } from '@/lib/govt/ai';
import { PROMPT_PAPERS } from '@/lib/govt/prompts';
import { friendlyAIError, streamReply } from '@/lib/google/stream';
import Markdown from '@/components/google/shared/Markdown';
import { fmtClock, useTimer } from '@/components/google/shared/useTimer';
import { useGovt } from '../GovtApp';

const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
const EXAM_NAMES = ['UPSC', 'BPSC', 'Banks'] as const;

/** Write an answer against the clock, then have it marked. */
export default function AnswerDesk() {
  const { state, store, theme, provider, model } = useGovt();
  const [paperId, setPaperId] = useState(state.nextExam === 'bpsc-cce' ? 'bgs1' : /ibps|sbi/.test(state.nextExam) ? 'bank' : 'gs1');
  const paper = PROMPT_PAPERS.find(p => p.id === paperId)!;
  const [promptId, setPromptId] = useState(paper.prompts[0].id);
  const prompt = paper.prompts.find(p => p.id === promptId) ?? paper.prompts[0];
  const saved = state.answers[prompt.id];
  const text = saved?.text ?? '';
  const [busy, setBusy] = useState(false);
  const [live, setLive] = useState('');
  const [error, setError] = useState('');
  const stop = useRef<AbortController | null>(null);
  const timer = useTimer();

  const open = (id: string) => { stop.current?.abort(); setPromptId(id); setLive(''); setError(''); timer.reset(); };
  const openPaper = (id: string) => { setPaperId(id); open(PROMPT_PAPERS.find(p => p.id === id)!.prompts[0].id); };
  const write = (v: string) => { if (!timer.running && v.length > text.length) timer.start(); store.update(s => ({ answers: { ...s.answers, [prompt.id]: { review: s.answers[prompt.id]?.review ?? '', text: v, updated: new Date().toISOString() } } })); };

  const check = async () => {
    const id = prompt.id;
    timer.pause();
    setBusy(true); setError(''); setLive('');
    const ctl = new AbortController();
    stop.current = ctl;
    try {
      const full = await streamReply({
        provider, model, history: [], signal: ctl.signal,
        system: answerPrompt(`${paper.exam} ${paper.name}`, prompt.q, paper.marks, paper.words),
        userText: `MY ANSWER (${words(text)} words, written in ${fmtClock(timer.seconds)}):\n\n${text}`,
        onChunk: t => { if (!ctl.signal.aborted) setLive(t); },
      });
      if (!ctl.signal.aborted && full.trim()) store.update(s => ({ answers: { ...s.answers, [id]: { text: s.answers[id]?.text ?? text, review: full, updated: new Date().toISOString() } } }));
    } catch (e) {
      if (!ctl.signal.aborted) setError(friendlyAIError(e));
    } finally {
      if (stop.current === ctl) { setBusy(false); setLive(''); }
    }
  };

  const n = words(text);
  const review = live || saved?.review || '';
  const over = timer.seconds > paper.minutes * 60;

  return (
    <div className="grid gap-5 lg:grid-cols-[19rem_minmax(0,1fr)] items-start">
      <section className="gp-card p-3 space-y-3 lg:sticky lg:top-5" aria-label="Questions">
        <label className="block px-1 pt-1">
          <span className="sr-only">Paper</span>
          <select value={paperId} onChange={e => openPaper(e.target.value)} className="gp-input gp-select w-full !text-[14px] font-semibold">
            {EXAM_NAMES.map(x => <optgroup key={x} label={x}>{PROMPT_PAPERS.filter(p => p.exam === x).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>)}
          </select>
        </label>
        <p className="px-1 text-[13px] gp-t2">{paper.marks} marks, about {paper.words.toLocaleString('en-IN')} words, {paper.minutes} minutes each.</p>
        <ol className="space-y-0.5 max-h-[21rem] lg:max-h-[60dvh] overflow-y-auto">
          {paper.prompts.map((p, i) => {
            const a = state.answers[p.id];
            return (
              <li key={p.id}>
                <button onClick={() => open(p.id)} aria-current={p.id === prompt.id ? 'true' : undefined} className={clsx('gp-side-item !items-start !gap-2.5', p.id === prompt.id && 'gp-side-item-active')}>
                  <span className="w-4 shrink-0 text-right gp-t3 tabular-nums">{a?.review ? <Check size={13} className="gp-green mt-0.5 ml-auto" aria-label="Checked" /> : i + 1}</span>
                  <span className="min-w-0 line-clamp-3 leading-snug">{p.q}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="space-y-5 min-w-0">
        <section className="gp-card p-5 space-y-4" aria-label="Your answer">
          <h2 className="text-[16.5px] leading-relaxed font-semibold gp-t1">{prompt.q}</h2>
          <div className="flex flex-wrap items-center gap-2 text-[13.5px] gp-t2">
            <span className={clsx('gp-num text-[18px]', over ? 'gp-red' : 'gp-t1')} role="timer" aria-label="Time taken">{fmtClock(timer.seconds)}</span>
            <span>of {paper.minutes}:00</span>
            <button onClick={timer.running ? timer.pause : timer.start} className="gp-btn gp-btn-sm">{timer.running ? <><Pause size={12} aria-hidden /> Pause</> : <><Play size={12} aria-hidden /> Start the clock</>}</button>
            {timer.seconds > 0 && <button onClick={timer.reset} className="gp-btn gp-btn-sm gp-btn-icon" aria-label="Clock back to zero"><RotateCcw size={12} /></button>}
            <span className={clsx('ml-auto tabular-nums', n > paper.words * 1.15 && 'gp-red')}>{n} of about {paper.words} words</span>
          </div>
          <textarea value={text} onChange={e => write(e.target.value)} rows={paper.words > 300 ? 20 : 12} placeholder="Write it here, or write on paper first and type it in. English or Hindi." className="gp-input gp-textarea w-full !text-[15px]" aria-label="Your answer" spellCheck={false} />
          <div className="flex flex-wrap items-center gap-2">
            {busy ? <button onClick={() => { stop.current?.abort(); setBusy(false); setLive(''); }} className="gp-btn"><Square size={12} aria-hidden /> Stop</button>
              : <button onClick={check} disabled={n < 30} className="gp-btn gp-btn-primary">{saved?.review ? 'Check it again' : 'Check my answer'}</button>}
            {busy && !live && <span className="inline-flex items-center gap-2 text-[13.5px] gp-t2"><Loader2 size={14} className="animate-spin" aria-hidden /> Reading your answer</span>}
            {!busy && n < 30 && <span className="text-[13px] gp-t3">Write at least 30 words first.</span>}
          </div>
          {error && <p className="gp-callout gp-callout-warn" role="alert">{error}</p>}
        </section>
        {review && (
          <section className="gp-card p-5" aria-labelledby="review" aria-busy={busy}>
            <h2 id="review" className="gp-h1 mb-3">The checker says</h2>
            <Markdown text={review} theme={theme} />
            <p className="text-[12.5px] gp-t3 mt-4 pt-3 border-t gp-border">An AI wrote this. Trust it on structure and gaps. Check any fact or number it gives before you learn it.</p>
          </section>
        )}
      </div>
    </div>
  );
}
