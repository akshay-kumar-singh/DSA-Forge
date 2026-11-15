import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Zap, Target, Cloud, ArrowRight, Sun, Moon, Code2, Network, Users, Timer, FlaskConical, Briefcase } from 'lucide-react';
import { useGoogleSummary } from '@/components/google/useGoogleSummary';
import { planFor, computePlanStatus, EMPTY_START } from '@/lib/google/plan';
import { GOOGLE_TOTAL } from '@/lib/google/problems';
import { STACK_TOPICS } from '@/lib/google/stack';
import { useIsHydrated } from '@/lib/use-hydrated';

interface LandingPageProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

/** The home page, in the portfolio / DeskCharm style: paper (or night), ink, gold, two track cards. */
export default function LandingPage({ theme, onToggleTheme }: LandingPageProps) {
  return (
    <div className="landing-shell relative min-h-screen w-full overflow-x-hidden overflow-y-auto bg-bg-base flex flex-col items-center justify-center">
      <div className="fixed top-5 right-5 z-30">
        <button
          onClick={onToggleTheme}
          className="pf-btn pf-btn-secondary pf-btn-icon"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>

      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="landing-stack relative z-10 flex flex-col items-center text-center px-5 w-full max-w-3xl"
      >
        <p className="eyebrow">DSA Forge</p>

        <div className="space-y-3">
          <h1 className="landing-title font-extrabold leading-[1.02] tracking-[-0.035em] text-text-primary text-balance">
            Interview prep, <span className="serif-accent">one day</span> at a time.
          </h1>
          <p className="landing-tagline text-text-secondary leading-relaxed max-w-xl mx-auto">
            A day-by-day plan to the interview loop, a coach that never hands you the answer, and an interviewer for every
            round.
          </p>
        </div>

        <div className="landing-pills flex-wrap justify-center gap-2">
          {[
            { icon: Target, label: 'A daily plan to the finish line' },
            { icon: Zap, label: 'AI coach & interviewer' },
            { icon: Cloud, label: 'Progress saved to the cloud' },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="pf-tag">
              <Icon size={12} className="text-accent" />
              {label}
            </span>
          ))}
        </div>

        <div className="w-full space-y-4 text-left">
          <PrepCard />
          <PracticeCard />
        </div>

        <p className="text-xs text-text-muted">Two tracks · progress is saved separately for each</p>
      </motion.main>
    </div>
  );
}

function PrepCard() {
  const g = useGoogleSummary();
  // Before any progress exists, show what a fresh plan from the default start date projects.
  const fresh = computePlanStatus(planFor(EMPTY_START), { planDone: {}, planStart: EMPTY_START });
  const daysLeft = g ? g.daysLeft : fresh.daysLeft;
  const readyBy = (g ? g.readyBy : fresh.projectedReady).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const status = !g ? 'Not started' : !g.started ? `Starts in ${g.startsIn} day${g.startsIn === 1 ? '' : 's'}` : g.delta === 0 ? 'On schedule' : `${Math.abs(g.delta)}d ${g.delta > 0 ? 'ahead' : 'behind'}`;
  const statusColor = !g || !g.started || g.delta >= 0 ? 'text-ok' : 'text-bad';
  return (
    <Link href="/prep" className="pf-card pf-card-interactive group block p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-bg-elevated border border-border-default flex items-center justify-center text-accent">
            <Target size={20} aria-hidden />
          </span>
          <div>
            <div className="kicker">Track 01</div>
            <h2 className="text-xl font-extrabold text-text-primary leading-tight">Interview Prep</h2>
          </div>
        </div>
        <span className={`pf-tag !font-semibold ${statusColor}`}>{status}</span>
      </div>
      <p className="text-[14px] leading-relaxed text-text-secondary mt-3">
        {`The 26-week roadmap as a daily plan: ${g?.totalProblems ?? GOOGLE_TOTAL} problems by pattern, system design on a whiteboard, STAR stories, questions on your own work and stack, graded mocks.`}
      </p>

      <div className="mt-4 flex items-end gap-2">
        <span className="font-display text-4xl font-extrabold tracking-[-0.03em] text-text-primary leading-none">{daysLeft}</span>
        <span className="text-sm text-text-muted mb-0.5">days left · ready by {readyBy}</span>
      </div>
      <div className="mt-2.5 w-full h-1.5 bg-bg-elevated rounded-full overflow-hidden">
        <div className="h-full rounded-full bg-accent" style={{ width: `${(g?.pct ?? 0) * 100}%` }} />
      </div>

      <div className="mt-4 grid grid-cols-3 sm:grid-cols-5 gap-2">
        {[
          { icon: Code2, label: 'DSA', value: `${g?.mastered ?? 0}/${g?.totalProblems ?? GOOGLE_TOTAL}` },
          { icon: Network, label: 'Designs', value: `${g?.designs ?? 0}/${g?.totalDesigns ?? 21}` },
          { icon: Users, label: 'Stories', value: `${g?.stories ?? 0}/${g?.totalStories ?? 12}` },
          { icon: Briefcase, label: 'Work & Stack', value: `${g?.stack ?? 0}/${g?.totalStack ?? STACK_TOPICS.length}` },
          { icon: Timer, label: 'Mocks', value: g?.avg != null ? `${g.mocks} · ${g.avg.toFixed(1)}` : `${g?.mocks ?? 0}` },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="pf-stat">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-text-muted flex items-center gap-1"><Icon size={11} className="text-accent" />{label}</div>
            <div className="font-display text-[15px] font-extrabold text-text-primary">{value}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-end">
        <span className="pf-btn pf-btn-primary">Open Interview Prep <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" /></span>
      </div>
    </Link>
  );
}

/** Track 02 — the user's own problems and designs. Counts come from the same
 *  localStorage mirror the Practice Lab writes, so the card works offline too. */
function PracticeCard() {
  // Read once on the first client render (never during SSR), so no effect has to setState.
  const isHydrated = useIsHydrated();
  const [counts, setCounts] = useState<{ problems: number; designs: number } | null>(null);
  if (isHydrated && !counts) {
    try {
      const raw = localStorage.getItem('dsa-forge-practice-v1');
      const s = raw ? JSON.parse(raw) : null;
      setCounts({ problems: s?.problems?.length ?? 0, designs: s?.designs?.length ?? 0 });
    } catch { setCounts({ problems: 0, designs: 0 }); }
  }
  return (
    <Link href="/practice" className="pf-card pf-card-interactive group flex items-center gap-4 p-4 sm:p-5">
      <span className="w-11 h-11 shrink-0 rounded-2xl bg-bg-elevated border border-border-default flex items-center justify-center text-accent">
        <FlaskConical size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="kicker">Track 02</div>
        <h2 className="text-lg font-extrabold text-text-primary leading-tight">Practice Lab</h2>
        <p className="text-[13.5px] leading-relaxed text-text-secondary mt-1">
          Your own problems and your own system designs — paste any question, draw any system, keep it all for revision.
        </p>
      </div>
      <div className="hidden sm:flex items-center gap-2 shrink-0">
        <span className="pf-stat text-center">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-text-muted">Problems</span>
          <span className="block font-display text-[15px] font-extrabold text-text-primary">{counts?.problems ?? 0}</span>
        </span>
        <span className="pf-stat text-center">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-text-muted">Designs</span>
          <span className="block font-display text-[15px] font-extrabold text-text-primary">{counts?.designs ?? 0}</span>
        </span>
      </div>
      <ArrowRight size={16} className="shrink-0 text-accent group-hover:translate-x-0.5 transition-transform" />
    </Link>
  );
}
