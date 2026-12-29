'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { ArrowLeft, BookOpen, CalendarDays, Cloud, CloudOff, Landmark, ListChecks, Loader2, Moon, NotebookPen, Save, Settings, Sparkles, Sun, Timer } from 'lucide-react';
import type { Theme } from '@/lib/use-theme';
import type { Plan } from '@/lib/govt/plan';
import { daysBetween } from '@/lib/govt/plan';
import { exam } from '@/lib/govt/exams';
import type { GovtStore } from './useGovtStore';

const NAV = [
  { href: '/govt', label: 'Today', icon: CalendarDays },
  { href: '/govt/syllabus', label: 'Syllabus', icon: BookOpen },
  { href: '/govt/exams', label: 'Exams', icon: Landmark },
  { href: '/govt/mocks', label: 'Mocks', icon: Timer },
  { href: '/govt/plan', label: 'Plan', icon: ListChecks },
  { href: '/govt/notes', label: 'Notes', icon: NotebookPen },
];
const isOn = (path: string, href: string) => (href === '/govt' ? path === href : path === href || path.startsWith(`${href}/`));

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
  store: GovtStore;
  plan: Plan;
  today: string;
  onOpenSettings: () => void;
  assistant: React.ReactNode;
  assistantOpen: boolean;
  assistantTitle: string;
  onToggleAssistant: () => void;
  children: React.ReactNode;
}

export default function GovtShell({ theme, onToggleTheme, store, plan, today, onOpenSettings, assistant, assistantOpen, assistantTitle, onToggleAssistant, children }: Props) {
  const path = usePathname();
  const { state, loaded, isSaving, cloudOk, save } = store;
  const other = theme === 'dark' ? 'light' : 'dark';
  const left = state.examDate ? daysBetween(today, state.examDate) : null;

  // A running paper gets the whole window, with nothing around it to click by mistake.
  if (path === '/govt/mocks/run') return <div className="gp gv h-dvh w-full flex flex-col overflow-hidden">{loaded && children}</div>;

  return (
    <div className="gp gv h-dvh w-full flex flex-col overflow-hidden">
      <header className="h-14 shrink-0 border-b gp-border gp-panel flex items-center gap-2 px-3 md:px-4">
        <Link href="/" className="gp-btn gp-btn-ghost gp-btn-sm gp-t3 -ml-1 shrink-0" title="Back to Private / Govt">
          <ArrowLeft size={14} /><span className="hidden md:inline">Home</span>
        </Link>
        <div className="flex items-center gap-2 pl-2 border-l gp-border shrink-0">
          <Landmark size={16} className="gp-blue shrink-0" aria-hidden />
          <span className="gp-display text-[15px] font-bold gp-t1 whitespace-nowrap md:hidden lg:inline">Govt Prep</span>
        </div>

        <nav className="hidden md:flex items-center gap-0.5 ml-2 min-w-0 gp-scroll-x" aria-label="Govt prep sections">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={clsx('gp-tab shrink-0 font-display', isOn(path, href) && 'gp-tab-active')} aria-current={isOn(path, href) ? 'page' : undefined} aria-label={label} title={label}>
              <Icon size={15} /><span className="gp-tab-label">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 shrink-0 pl-2">
          {loaded && plan.started && (
            <Link href="/govt/plan" className="hidden xl:flex items-center gap-2 pr-2 mr-0.5 border-r gp-border text-[12.5px] gp-t2" title="Your next exam and your pace">
              <span className="font-semibold gp-t1">{exam(state.nextExam).name}</span>
              {left != null && left >= 0 && <span>{left === 0 ? 'today' : `in ${left} day${left === 1 ? '' : 's'}`}</span>}
              {plan.delta !== 0 && <span className={clsx('gp-chip gp-chip-xs', plan.delta > 0 ? 'gp-chip-green' : 'gp-chip-red')}>{plan.delta > 0 ? '+' : '−'}{Math.abs(plan.delta)}d</span>}
            </Link>
          )}
          <span className="gp-t3 hidden sm:inline" title={cloudOk === false ? 'Cloud sync unavailable. Saved in this browser.' : cloudOk ? 'Cloud sync on' : 'Checking cloud…'}>
            {cloudOk === false ? <CloudOff size={15} className="gp-yellow" /> : <Cloud size={15} className={cloudOk ? 'gp-green' : ''} />}
          </span>
          <button onClick={() => save()} disabled={isSaving} className={clsx('gp-btn gp-btn-sm gp-btn-icon', isSaving && 'gp-btn-active')} title="Save now (it also saves by itself)" aria-label="Save now">
            {isSaving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
          </button>
          <button onClick={onToggleAssistant} className={clsx('gp-btn gp-btn-sm', assistantOpen && 'gp-btn-primary')} title={`${assistantOpen ? 'Hide' : 'Show'} the ${assistantTitle.toLowerCase()}`} aria-pressed={assistantOpen}>
            <Sparkles size={14} /><span className="hidden lg:inline">{assistantTitle}</span>
          </button>
          <button onClick={onToggleTheme} className="gp-btn gp-btn-sm gp-btn-icon" title={`Switch to ${other} theme`} aria-label={`Switch to ${other} theme`}>
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button onClick={onOpenSettings} className="gp-btn gp-btn-sm gp-btn-icon" title="AI settings" aria-label="AI settings"><Settings size={14} /></button>
        </div>
      </header>

      <div className="flex-1 min-h-0 flex overflow-hidden relative">
        <main key={path} className="flex-1 min-w-0 min-h-0 overflow-y-auto gp-pane">
          {loaded ? children : <div className="gv-page"><div className="gp-card h-40 opacity-60" aria-busy="true" aria-label="Loading" /></div>}
        </main>
        {assistantOpen && <aside className="gp-assistant shrink-0 min-h-0 overflow-hidden" aria-label="Assistant">{assistant}</aside>}
      </div>

      <nav className="gv-tabbar shrink-0 border-t gp-border gp-panel" aria-label="Govt prep sections">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-current={isOn(path, href) ? 'page' : undefined}><Icon size={18} aria-hidden />{label}</Link>
        ))}
      </nav>
    </div>
  );
}
