'use client';

import SplitHome from '@/components/home/SplitHome';
import { useTheme } from '@/lib/use-theme';

/** The home page: two halves, Private (/private) and Govt (/govt). */
export default function Home() {
  const { theme, toggleTheme } = useTheme();
  return <SplitHome theme={theme} onToggleTheme={toggleTheme} />;
}
