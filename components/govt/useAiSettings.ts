'use client';

import { useCallback, useEffect, useState } from 'react';
import { AI_PROVIDERS } from '@/lib/ai-providers';
import type { AIProvider } from '@/lib/types';
import { useIsHydrated } from '@/lib/use-hydrated';

/** AI and editor settings, on the same localStorage keys as Interview Prep and the Practice Lab. */
export function useAiSettings() {
  const [provider, setProvider] = useState<AIProvider>(AI_PROVIDERS[0]);
  const [model, setModel] = useState(AI_PROVIDERS[0].models[0]);
  const [fontSize, setFontSize] = useState(14);
  const [fontFamily, setFontFamily] = useState('var(--font-mono)');
  const isHydrated = useIsHydrated();
  const [read, setRead] = useState(false);
  if (isHydrated && !read) {
    setRead(true);
    try {
      const p = AI_PROVIDERS.find(x => x.id === localStorage.getItem('dsa-forge-provider'));
      if (p) {
        setProvider(p);
        const m = localStorage.getItem('dsa-forge-model');
        setModel(m && p.models.includes(m) ? m : p.models[0]);
      }
      const fs = Number(localStorage.getItem('dsa-forge-font-size'));
      if (fs >= 10 && fs <= 28) setFontSize(fs);
      const ff = localStorage.getItem('dsa-forge-font-family');
      if (ff) setFontFamily(ff);
    } catch { /* defaults are fine */ }
  }
  useEffect(() => {
    if (!read) return;
    try {
      localStorage.setItem('dsa-forge-provider', provider.id);
      localStorage.setItem('dsa-forge-model', model);
      localStorage.setItem('dsa-forge-font-size', String(fontSize));
      localStorage.setItem('dsa-forge-font-family', fontFamily);
    } catch { /* ignore */ }
  }, [read, provider, model, fontSize, fontFamily]);
  const chooseProvider = useCallback((p: AIProvider) => { setProvider(p); setModel(p.models[0]); }, []);
  return { provider, model, fontSize, fontFamily, chooseProvider, setModel, setFontSize, setFontFamily };
}
