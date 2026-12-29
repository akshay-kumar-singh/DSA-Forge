'use client';

import { useEffect, useState } from 'react';
import { examProgress, type Done } from '@/lib/govt/topics';
import { applyChanges, loadCloud, loadLocal } from '@/lib/govt/ticks';

export interface GovtSummary { done: number; total: number }

/** How many topics are ticked, for the home page (this browser first, then the cloud). Null until the first tick. */
export function useGovtSummary(): GovtSummary | null {
  const [sum, setSum] = useState<GovtSummary | null>(null);
  useEffect(() => {
    let gone = false;
    const show = (done: Done) => { const p = examProgress(done); setSum(p.done > 0 ? p : null); };
    const local = loadLocal();
    queueMicrotask(() => { if (!gone && local) show(local.done); });
    loadCloud().then(cloud => {
      if (!gone && cloud) show(applyChanges(cloud, local?.changes ?? {}));
    }).catch(() => { /* no database in reach: the browser's copy stands */ });
    return () => { gone = true; };
  }, []);
  return sum;
}
