'use client';

import { useEffect, useState } from 'react';
import type { GovtState } from '@/lib/govt/types';
import { loadCloud, loadLocal } from '@/lib/govt/storage';
import { coreProgress } from '@/lib/govt/coverage';

export interface GovtSummary { pct: number }

function summarise(s: GovtState): GovtSummary | null {
  const { done, total } = coreProgress(s.done);
  return s.startDate || done > 0 ? { pct: done / total } : null;
}

/** Read-only snapshot for the home page (local mirror first, then cloud). Null until the plan is started. */
export function useGovtSummary(): GovtSummary | null {
  const [sum, setSum] = useState<GovtSummary | null>(null);
  useEffect(() => {
    let cancelled = false;
    const local = loadLocal();
    queueMicrotask(() => { if (!cancelled && local) setSum(summarise(local.state)); });
    loadCloud().then(cloud => {
      if (!cancelled && cloud && (!local || cloud.stamp >= local.stamp)) setSum(summarise(cloud.state));
    }).catch(() => { /* no DB reachable — the local mirror (if any) stands */ });
    return () => { cancelled = true; };
  }, []);
  return sum;
}
