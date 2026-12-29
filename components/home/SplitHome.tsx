'use client';

import Link from 'next/link';
import { clsx } from 'clsx';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import type { Theme } from '@/lib/use-theme';
import { useGoogleSummary } from '@/components/google/useGoogleSummary';
import { useGovtSummary } from '@/components/govt/useGovtSummary';
import { CityDrawing, DomeDrawing, HomeMark } from './drawings';

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
}

const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** The front door: Private on one half, Govt on the other. Each half carries the colour of the side behind it. */
export default function SplitHome({ theme, onToggleTheme }: Props) {
  const prep = useGoogleSummary();
  const govt = useGovtSummary();
  const other = theme === 'dark' ? 'light' : 'dark';
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center gap-3 bg-bg-surface px-6 py-3.5 sm:px-10 lg:px-14">
        <HomeMark className="size-9 shrink-0" />
        <h1 className="min-w-0 flex-1 text-lg font-bold text-text-primary sm:text-2xl">What are you preparing for?</h1>
        <button onClick={onToggleTheme} className="pf-btn pf-btn-secondary pf-btn-icon shrink-0" title={`Switch to ${other} theme`} aria-label={`Switch to ${other} theme`}>
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </header>
      <main className="flex flex-1 flex-col md:flex-row">
        <Half
          href="/private"
          title="Private"
          text="Software interviews: DSA, system design, stories, your own stack and graded mocks."
          stat={prep ? (prep.daysLeft === 0 ? 'Plan finished' : `${prep.daysLeft} days left, ready by ${day(prep.readyBy)}`) : 'Interview Prep and Practice Lab'}
          tone="gold"
          art={<CityDrawing />}
        />
        <Half
          href="/govt"
          title="Govt"
          text="UPSC, BPSC, SSC, Railway and Banks: one common syllabus first, then mocks for the exam you sit."
          stat={govt ? (govt.pct >= 1 ? 'Common syllabus finished' : `${Math.round(govt.pct * 100)}% of the common syllabus done`) : 'Study once, be ready for all five'}
          tone="green"
          art={<DomeDrawing />}
        />
      </main>
    </div>
  );
}

function Half({ href, title, text, stat, tone, art }: { href: string; title: string; text: string; stat: string; tone: 'gold' | 'green'; art: React.ReactNode }) {
  const gold = tone === 'gold';
  return (
    <Link
      href={href}
      className={clsx(
        'group relative flex min-h-80 flex-1 flex-col overflow-hidden outline-offset-[-6px] transition-[flex-grow] duration-300 ease-out motion-reduce:transition-none md:hover:grow-[1.12] md:focus-visible:grow-[1.12]',
        gold ? 'bg-[#e2c264] text-[#1d1404] focus-visible:outline-[#1d1404]' : 'bg-[#0b6b48] text-white focus-visible:outline-white',
      )}
    >
      <span className="flex flex-col p-6 pb-4 sm:p-10 sm:pb-6 lg:p-14 lg:pb-6">
        <span className="font-display flex items-center gap-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
          <span className={clsx('flex size-11 items-center justify-center rounded-full transition group-hover:translate-x-1 motion-reduce:transform-none', gold ? 'bg-[#1d1404]/10 group-hover:bg-[#1d1404]/20' : 'bg-white/15 group-hover:bg-white/25')}>
            <ArrowRight size={24} aria-hidden />
          </span>
        </span>
        <span className={clsx('mt-3 max-w-md leading-snug sm:text-lg', gold ? 'text-[#1d1404]/85' : 'text-white/90')}>{text}</span>
        <span className="mt-3 min-h-7 text-lg font-semibold">{stat}</span>
      </span>
      <span className="relative min-h-36 flex-1">{art}</span>
    </Link>
  );
}
