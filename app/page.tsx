'use client';

import { useCallback, useEffect, useState } from 'react';
import LandingPage from '@/components/landing/LandingPage';
import { useIsHydrated } from '@/lib/use-hydrated';

/** The home page: two tracks — Interview Prep (/prep) and the Practice Lab (/practice). */
export default function Home() {
  // Same theme key as the tracks, read once on the first client render after hydration
  // (the Practice Lab's pattern). Only the toggle writes it.
  const isHydrated = useIsHydrated();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [themeRead, setThemeRead] = useState(false);
  if (isHydrated && !themeRead) {
    setThemeRead(true);
    try {
      const saved = localStorage.getItem('dsa-forge-theme');
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch { /* keep the default */ }
  }
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);
  const toggleTheme = useCallback(() => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('dsa-forge-theme', next); } catch { /* ignore */ }
      return next;
    });
  }, []);

  return <LandingPage theme={theme} onToggleTheme={toggleTheme} />;
}
