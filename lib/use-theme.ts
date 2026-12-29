'use client';

import { useCallback, useEffect, useState } from 'react';
import { useIsHydrated } from './use-hydrated';

export type Theme = 'dark' | 'light';

/**
 * The one theme for the whole app (key `dsa-forge-theme`, dark by default).
 * Storage is read once, on the first client render after hydration; only the
 * toggle writes it.
 */
export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const isHydrated = useIsHydrated();
  const [theme, setTheme] = useState<Theme>('dark');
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
  return { theme, toggleTheme };
}
