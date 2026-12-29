'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import LandingPage from '@/components/landing/LandingPage';
import { useTheme } from '@/lib/use-theme';

/** The private side: the two tracks, Interview Prep (/prep) and the Practice Lab (/practice). */
export default function PrivateHome() {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <LandingPage theme={theme} onToggleTheme={toggleTheme} />
      <Link href="/" className="pf-btn pf-btn-secondary fixed top-5 left-5 z-30 !h-10 !py-0" title="Back to Private / Govt">
        <ArrowLeft size={15} />Home
      </Link>
    </>
  );
}
