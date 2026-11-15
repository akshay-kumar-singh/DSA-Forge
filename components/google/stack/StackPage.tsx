'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from 'react-resizable-panels';
import { GripVertical, GripHorizontal, Briefcase, Play, Pause, RotateCcw, X, Menu, MessageCircleQuestion, Check, ChevronDown, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import type { QuickAction } from '../shared/GoogleChatPanel';
import type { AssistantHandle } from '../shared/useAssistant';
import { useTimer, fmtClock } from '../shared/useTimer';
import type { GoogleStore } from '../useGoogleStore';
import type { AIProvider } from '@/lib/types';
import type { StackGroup } from '@/lib/google/types';
import { STACK_TOPICS, STACK_GROUPS, answerKey, stackProgress } from '@/lib/google/stack';
import { buildStackInterviewerPrompt } from '@/lib/google/ai';
import { planFor, fmtDate } from '@/lib/google/plan';
import { trackGoogle } from '@/lib/google/track';

interface Props {
  theme: 'dark' | 'light';
  store: GoogleStore;
  provider: AIProvider;
  model: string;
  orientation: 'horizontal' | 'vertical';
  /** The shared assistant — this tab registers the Interviewer */
  ai: AssistantHandle;
  focus?: { n: number; id?: string };
}

const ANSWER_RULES = [
  'Lead with a one-line answer, then the detail. Interviewers lose people who warm up for a minute first.',
  'Answer from your own work: what you built, the number, what broke and how you found out.',
  'Say the trade-off — why this and not the obvious alternative. That is what separates "used it" from "understands it".',
  'Notes, not essays: write the beats you would say, then say them aloud in under two minutes.',
  'Do not know? Say how you would find out. A confident guess on a fact gets probed, and a wrong one costs more than "I would check".',
];

const SESSION = Object.fromEntries(STACK_TOPICS.map((t, i) => [t.id, i + 1]));

export default function StackPage({ store, orientation, ai, focus }: Props) {
  const s = store.state;
  const [topicId, setTopicId] = useState(() => (STACK_TOPICS.find(t => !stackProgress(t, s.stack).done) ?? STACK_TOPICS[0]).id);
  const [showLeft, setShowLeft] = useState(true);
  const [closed, setClosed] = useState<Set<StackGroup>>(() => new Set());
  const topic = STACK_TOPICS.find(t => t.id === topicId) ?? STACK_TOPICS[0];
  const rehearsal = useTimer();

  // When each topic is due in the plan (the plan is memoised per start date).
  const dueOn = useMemo(() => {
    const m: Record<string, Date> = {};
    for (const d of planFor(s.planStart)) for (const t of d.tasks) if (t.kind === 'stack' && t.link?.id) m[t.link.id] = d.date;
    return m;
  }, [s.planStart]);

  const setAnswer = (n: number, value: string) => {
    const wasDone = stackProgress(topic, s.stack).done;
    store.update(st => {
      const key = answerKey(topic.id, n);
      if (value) st.stack[key] = value; else delete st.stack[key];
    });
    if (!wasDone && stackProgress(topic, store.state.stack).done) trackGoogle('stack', topic.title); // first time the topic is complete
  };

  const selectTopic = useCallback((id: string) => {
    if (!STACK_TOPICS.some(t => t.id === id)) return;
    setTopicId(id);
    rehearsal.reset();
  }, [rehearsal]);

  const [prevFocusN, setPrevFocusN] = useState(focus?.n ?? 0);
  if (focus && focus.n !== prevFocusN) {
    setPrevFocusN(focus.n);
    if (focus.id && focus.id !== topicId && STACK_TOPICS.some(t => t.id === focus.id)) setTopicId(focus.id);
  }

  // ── The assistant wears the Interviewer hat here ──
  const buildSystem = useCallback(() => buildStackInterviewerPrompt(topic, s.stack), [topic, s.stack]);
  const actions: QuickAction[] = useMemo(() => [
    { label: 'Ask me', icon: MessageCircleQuestion, msg: 'Ask me the first question now.' },
    { label: 'Next question', msg: "I've finished that answer. Next question, please." },
    { label: 'Dig deeper', msg: 'Dig deeper into my last answer the way a sceptical senior engineer would.' },
    { label: 'Score it', msg: 'Score my last answer 1.0–4.0, with one sentence on why and the single change that would raise it most.' },
  ], []);
  useEffect(() => {
    ai.register({
      scope: `stack:${topic.id}`,
      title: 'Interviewer',
      subtitle: `${topic.title} · your work, one question at a time`,
      greeting: `Practice: say "ask me" and I'll start with **"${topic.questions[0]}"** — then I'll dig into your answer the way a real interviewer digs into a resume.`,
      buildSystem,
      quickActions: actions,
      placeholder: 'Answer in your own words — what you built, why, and what you learned…',
      clearable: true,
    });
    return () => ai.register(null);
  }, [ai, topic, buildSystem, actions]);

  const askOne = (n: number) => {
    ai.open();
    void ai.send(`Ask me question ${n}: "${topic.questions[n - 1]}" — then follow up on my answer.`);
  };
  const interviewMe = () => {
    ai.open();
    void ai.send('Ask me the first question now.');
  };

  const doneCount = STACK_TOPICS.filter(t => stackProgress(t, s.stack).done).length;
  const progress = stackProgress(topic, s.stack);
  const due = dueOn[topic.id];
  const isH = orientation === 'horizontal';
  const sep = clsx('gp-handle shrink-0', isH ? 'w-1.5 cursor-col-resize border-x' : 'h-1.5 w-full cursor-row-resize border-y');
  const Grip = isH ? GripVertical : GripHorizontal;
  const toggleGroup = (g: StackGroup) => setClosed(c => { const n = new Set(c); if (n.has(g)) n.delete(g); else n.add(g); return n; });

  return (
    <div className="h-full w-full overflow-hidden" style={{ background: 'var(--gp-ground)' }}>
      <PanelGroup orientation={orientation} className="h-full w-full">
        {showLeft && (
          <>
            <Panel id="ws-side" defaultSize="26%" minSize="230px" maxSize="38%" className="min-w-0 min-h-0 overflow-hidden">
              <div className="h-full flex flex-col gp-side border-r">
                <div className="gp-side-head shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center gp-teal" style={{ background: 'var(--gp-teal-wash)' }}><Briefcase size={16} /></span>
                    <div>
                      <div className="text-[14px] font-bold gp-t1">Work &amp; Stack</div>
                      <div className="text-[11px] gp-t3">{doneCount}/{STACK_TOPICS.length} topics answered · two sessions a week</div>
                    </div>
                  </div>
                  <button onClick={() => setShowLeft(false)} className="gp-btn gp-btn-ghost gp-btn-sm gp-btn-icon gp-t3" aria-label="Hide topics"><X size={14} /></button>
                </div>
                <div className="mx-3 mt-3 gp-track h-1.5"><div className="gp-bar" style={{ width: `${(doneCount / STACK_TOPICS.length) * 100}%` }} /></div>
                <div className="flex-1 min-h-0 overflow-y-auto px-2 py-2 space-y-0.5">
                  {STACK_GROUPS.map(g => {
                    const list = STACK_TOPICS.filter(t => t.group === g.id);
                    if (!list.length) return null;
                    const open = !closed.has(g.id);
                    const groupDone = list.filter(t => stackProgress(t, s.stack).done).length;
                    return (
                      <div key={g.id}>
                        <button onClick={() => toggleGroup(g.id)} className="gp-side-group mt-2" aria-expanded={open}>
                          {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                          <span className="flex-1 text-left">{g.title}</span>
                          <span className="gp-t3 font-normal">{groupDone}/{list.length}</span>
                        </button>
                        {open && list.map(t => {
                          const p = stackProgress(t, s.stack);
                          return (
                            <button key={t.id} onClick={() => selectTopic(t.id)} className={clsx('gp-side-item', t.id === topicId && 'gp-side-item-active')}>
                              <span className={clsx('w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold', p.done ? 'gp-chip-green' : 'gp-inset gp-t3')}>{p.done ? <Check size={11} /> : SESSION[t.id]}</span>
                              <span className="flex-1 min-w-0 truncate">{t.title}</span>
                              {!p.done && p.answered > 0 && <span className="text-[10px] gp-t3 shrink-0">{p.answered}/{p.total}</span>}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Panel>
            <PanelResizeHandle id="ws-sep-l" className={sep}><Grip size={12} className="gp-t3" /></PanelResizeHandle>
          </>
        )}

        <Panel id="ws-main" minSize="35%" className="min-w-0 min-h-0 overflow-hidden">
          <div className="h-full flex flex-col">
            <header className="h-14 border-b gp-border gp-panel flex items-center gap-2 px-3 shrink-0">
              {!showLeft && <button onClick={() => setShowLeft(true)} className="gp-btn gp-btn-sm gp-btn-icon" aria-label="Show topics"><Menu size={15} /></button>}
              <div className="min-w-0 flex-1">
                <h2 className="text-[15px] font-bold gp-t1 truncate">{topic.title}</h2>
                <div className="text-[11px] gp-t3 truncate">
                  Session {SESSION[topic.id]} of {STACK_TOPICS.length} · {STACK_GROUPS.find(g => g.id === topic.group)?.title}
                  {due ? ` · on your plan for ${fmtDate(due)}` : ''}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] gp-t3 hidden md:inline">each answer ≤ 2:00</span>
                <span className={clsx('gp-num text-lg', rehearsal.seconds > 120 ? 'gp-red' : rehearsal.seconds > 100 ? 'gp-yellow' : 'gp-t1')}>{fmtClock(rehearsal.seconds)}</span>
                {rehearsal.running
                  ? <button onClick={rehearsal.pause} className="gp-btn gp-btn-sm gp-btn-icon" aria-label="Pause"><Pause size={14} /></button>
                  : <button onClick={rehearsal.start} className="gp-btn gp-btn-primary gp-btn-sm gp-btn-icon" title="Time a spoken answer" aria-label="Start the timer"><Play size={14} /></button>}
                <button onClick={rehearsal.reset} className="gp-btn gp-btn-sm gp-btn-icon" aria-label="Reset the timer"><RotateCcw size={14} /></button>
                <button onClick={interviewMe} className="gp-btn gp-btn-sm hidden sm:inline-flex" title="The interviewer asks these questions one by one and digs into your answers">
                  <MessageCircleQuestion size={13} />Interview me
                </button>
              </div>
            </header>

            <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
              <div className="max-w-3xl mx-auto space-y-4">
                <div className="gp-card p-5 space-y-3">
                  <div><div className="gp-label mb-1">Draw from</div><p className="text-[14px] gp-t1 font-medium leading-snug">{topic.draw}</p></div>
                  <div>
                    <div className="gp-label mb-1">A strong answer has</div>
                    <ul className="space-y-1">{topic.covers.map(c => <li key={c} className="text-[13px] gp-t2 leading-snug flex gap-2"><span className="gp-teal">•</span>{c}</li>)}</ul>
                  </div>
                  <div className="flex items-center justify-between text-[12px] gp-t3">
                    <span>{progress.answered}/{progress.total} answered</span>
                    {progress.done ? <span className="flex items-center gap-1 gp-green"><Check size={12} />All answered — now say them aloud</span> : <span>Write a few beats for each, then say it aloud</span>}
                  </div>
                </div>

                {topic.questions.map((q, i) => {
                  const n = i + 1;
                  const value = s.stack[answerKey(topic.id, n)] ?? '';
                  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
                  const spoken = Math.round(words / 130 * 60);
                  return (
                    <div key={n} className="gp-card p-4 space-y-2">
                      <div className="flex items-start gap-3">
                        <span className={clsx('gp-chip gp-chip-xs shrink-0 mt-0.5', value.trim() ? 'gp-chip-green' : 'gp-chip-teal')}>{value.trim() ? <Check size={10} /> : n}</span>
                        <p className="flex-1 text-[14px] gp-t1 font-medium leading-snug">{q}</p>
                        <button onClick={() => askOne(n)} className="gp-t3 hover:gp-blue transition-colors shrink-0" title="Ask me this one — the interviewer asks it and follows up">
                          <MessageCircleQuestion size={15} />
                        </button>
                      </div>
                      <textarea
                        value={value}
                        onChange={e => setAnswer(n, e.target.value)}
                        rows={4}
                        placeholder="Your answer as notes — what you built, why, the number, what you would change…"
                        className="gp-input gp-textarea w-full text-[13.5px]"
                        aria-label={`Answer to: ${q}`}
                      />
                      {words > 0 && (
                        <div className="text-[11.5px] gp-t3 text-right">
                          {words} words · ~{spoken}s spoken{spoken > 120 ? <span className="gp-red"> — over two minutes, tighten it</span> : ''}
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="gp-card p-4">
                  <div className="gp-label mb-2">How to answer</div>
                  <ul className="space-y-1.5">{ANSWER_RULES.map(r => <li key={r} className="text-[13px] gp-t2 leading-snug flex gap-2"><span className="gp-teal">•</span>{r}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>
        </Panel>
      </PanelGroup>
    </div>
  );
}
