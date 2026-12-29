'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Done } from '@/lib/govt/topics';
import { applyChanges, loadCloud, loadLocal, saveLocal, sendChanges, withoutSent, type Changes } from '@/lib/govt/ticks';

const SEND_AFTER_MS = 1_200;  // a burst of ticks → one request
const RETRY_MS = 30_000;

export type SaveStatus = 'checking' | 'saving' | 'saved' | 'offline';

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local day

/** The ticks: shown from this browser at once, then kept in step with the cloud. */
export function useTicks() {
  const [done, setDone] = useState<Done>({});
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState<SaveStatus>('checking');
  const shown = useRef<Done>({});
  const changes = useRef<Changes>({});
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((next: Done) => {
    shown.current = next;
    setDone(next);
    saveLocal(next, changes.current);
  }, []);

  /** Send what is waiting, or just read the cloud when nothing is. */
  const sync = useCallback(async () => {
    if (busy.current) return; // the running one picks up what came in meanwhile
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
    busy.current = true;
    try {
      do {
        const sent = changes.current;
        const waiting = Object.keys(sent).length > 0;
        if (waiting) setStatus('saving');
        const cloud = waiting ? await sendChanges(sent) : await loadCloud();
        // Nothing was ever saved in the cloud, but this browser has ticks: send them all.
        if (!cloud) { changes.current = { ...shown.current, ...changes.current }; continue; }
        changes.current = withoutSent(changes.current, sent);
        show(applyChanges(cloud, changes.current));
      } while (Object.keys(changes.current).length > 0);
      setStatus('saved');
    } catch (err) {
      console.warn('Govt Prep sync failed:', err instanceof Error ? err.message : err);
      setStatus('offline'); // the browser copy carries it until the next try
    } finally {
      busy.current = false;
    }
  }, [show]);

  useEffect(() => {
    let gone = false;
    queueMicrotask(() => {
      if (gone) return;
      const local = loadLocal();
      if (local) { changes.current = local.changes; shown.current = local.done; setDone(local.done); }
      setLoaded(true);
      sync();
    });
    const waiting = () => Object.keys(changes.current).length > 0;
    const retry = setInterval(() => { if (waiting()) sync(); }, RETRY_MS);
    // Leaving sends what is waiting; coming back picks up ticks made on another device.
    // While another request is still running, the waiting ticks go out on their own: the page may be gone before it ends.
    const flush = () => {
      if (!waiting()) return;
      if (busy.current) sendChanges(changes.current).catch(() => { /* still in this browser, sent on the next visit */ });
      else sync();
    };
    const onVisibility = () => { if (document.visibilityState === 'visible') sync(); else flush(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', flush);
    window.addEventListener('online', sync);
    return () => {
      gone = true;
      flush();
      clearInterval(retry);
      if (timer.current) clearTimeout(timer.current);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', flush);
      window.removeEventListener('online', sync);
    };
  }, [sync]);

  const toggle = useCallback((id: string) => {
    const change = { [id]: shown.current[id] ? null : today() };
    changes.current = { ...changes.current, ...change };
    show(applyChanges(shown.current, change));
    setStatus('saving');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(sync, SEND_AFTER_MS);
  }, [show, sync]);

  return { done, loaded, status, toggle };
}
