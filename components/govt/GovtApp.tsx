'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Toaster } from 'sonner';
import { Calculator, HelpCircle, Lightbulb, ListChecks, Sparkles } from 'lucide-react';
import type { AIProvider } from '@/lib/types';
import type { GovtState } from '@/lib/govt/types';
import { useTheme, type Theme } from '@/lib/use-theme';
import { buildPlan, todayIso, type Plan } from '@/lib/govt/plan';
import { topicById } from '@/lib/govt/topics';
import { examById } from '@/lib/govt/exams';
import { guidePrompt, tutorPrompt } from '@/lib/govt/ai';
import GoogleChatPanel, { type QuickAction } from '@/components/google/shared/GoogleChatPanel';
import { useLabAssistant, type LabConfig } from '@/components/practice/useLabAssistant';
import ForgeSettings from '@/components/forge/settings/ForgeSettings';
import { useGovtStore, type GovtStore } from './useGovtStore';
import { useAiSettings } from './useAiSettings';
import GovtShell from './GovtShell';

export interface GovtContext {
  theme: Theme;
  store: GovtStore;
  state: GovtState;
  plan: Plan;
  /** ISO date, moves on at midnight */
  today: string;
  provider: AIProvider;
  model: string;
  /** Open the tutor and send it a question */
  ask: (text: string) => void;
}

const Ctx = createContext<GovtContext | null>(null);
export function useGovt(): GovtContext {
  const c = useContext(Ctx);
  if (!c) throw new Error('useGovt outside GovtApp');
  return c;
}

const TUTOR: QuickAction[] = [
  { label: 'Explain simply', icon: Lightbulb, msg: 'Explain this topic from zero in simple words, with one small example.' },
  { label: 'Solve one with me', icon: Calculator, msg: 'Give me one typical exam question on this topic and solve it with me step by step. Ask me for each next step.' },
  { label: 'Quiz me', icon: HelpCircle, msg: 'Quiz me on this topic: five questions, one at a time.' },
];
const GUIDE: QuickAction[] = [
  { label: 'What now?', icon: ListChecks, msg: 'Looking at where I am, what are the next three things I should study, and why?' },
  { label: 'Which exam suits me?', icon: HelpCircle, msg: 'Which of these exams suits me best right now? Ask me what you need to know, one question at a time.' },
];

/** Which hat the assistant wears comes from the page that is open. */
function hatFor(path: string, state: GovtState): LabConfig {
  const [, , section, id] = path.split('/');
  const t = section === 'syllabus' && id ? topicById(id) : undefined;
  if (t) {
    return {
      scope: `topic:${t.id}`, title: 'Tutor', subtitle: t.title,
      greeting: `**${t.title}**. Ask me anything in English or Hindi: a doubt, a sum you are stuck on, or say "quiz me".`,
      buildSystem: () => tutorPrompt(t, state), quickActions: TUTOR,
      placeholder: 'Ask about this topic… (Enter to send)',
    };
  }
  const e = section === 'exams' && id ? examById(id) : undefined;
  return {
    scope: e ? `exam:${e.id}` : 'guide', title: 'Guide', subtitle: e ? e.full : 'Your plan, the exams, any doubt',
    greeting: e
      ? `**${e.name}**. Ask me how it works, whether you can sit it, or how to fit it in with the others.`
      : 'Ask me what to study next, how an exam works, or any doubt from the syllabus. English or Hindi, both are fine.',
    buildSystem: () => guidePrompt(state, e), quickActions: GUIDE,
    placeholder: 'Ask anything… (Enter to send)',
  };
}

export default function GovtApp({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const store = useGovtStore();
  const ai = useAiSettings();
  const [showSettings, setShowSettings] = useState(false);
  const { state } = store;

  // The date moves on while the app is left open overnight.
  const [today, setToday] = useState(todayIso);
  useEffect(() => {
    const check = () => setToday(todayIso());
    const iv = setInterval(check, 60_000);
    document.addEventListener('visibilitychange', check);
    return () => { clearInterval(iv); document.removeEventListener('visibilitychange', check); };
  }, []);

  const plan = useMemo(() => buildPlan(state, today), [state, today]);

  const path = usePathname();
  const hat = useMemo(() => hatFor(path, state), [path, state]);
  const chat = useLabAssistant(ai.provider, ai.model, hat);
  const chatRef = useRef(chat);
  useEffect(() => { chatRef.current = chat; });
  const ask = useCallback((text: string) => { chatRef.current.setOpen(true); chatRef.current.send(text); }, []);

  const value = useMemo<GovtContext>(
    () => ({ theme, store, state, plan, today, provider: ai.provider, model: ai.model, ask }),
    [theme, store, state, plan, today, ai.provider, ai.model, ask],
  );

  return (
    <Ctx.Provider value={value}>
      <Toaster theme={theme} position="top-right" closeButton richColors />
      <GovtShell
        theme={theme}
        onToggleTheme={toggleTheme}
        store={store}
        plan={plan}
        today={today}
        onOpenSettings={() => setShowSettings(true)}
        assistantOpen={chat.isOpen}
        assistantTitle={hat.title}
        onToggleAssistant={chat.toggle}
        assistant={
          <GoogleChatPanel
            theme={theme}
            title={hat.title}
            subtitle={hat.subtitle}
            icon={<Sparkles size={16} />}
            messages={chat.messages}
            input={chat.input}
            isLoading={chat.isLoading}
            quickActions={hat.quickActions}
            placeholder={hat.placeholder}
            onInputChange={chat.setInput}
            onSend={t => { const text = t ?? chat.input; if (text.trim()) chat.send(text); }}
            onStop={chat.stop}
            onClear={chat.clear}
            onClose={() => chat.setOpen(false)}
          />
        }
      >
        {children}
      </GovtShell>
      <ForgeSettings
        show={showSettings}
        selectedProvider={ai.provider}
        selectedModel={ai.model}
        editorFontSize={ai.fontSize}
        editorFontFamily={ai.fontFamily}
        onClose={() => setShowSettings(false)}
        onProviderChange={ai.chooseProvider}
        onModelChange={ai.setModel}
        onFontSizeChange={ai.setFontSize}
        onFontFamilyChange={ai.setFontFamily}
      />
    </Ctx.Provider>
  );
}
