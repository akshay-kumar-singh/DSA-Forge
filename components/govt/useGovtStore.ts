'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import type { GovtState } from '@/lib/govt/types';
import { emptyGovtState, loadCloud, loadLocal, saveCloud, saveLocal } from '@/lib/govt/storage';

const AUTOSAVE_MS = 60_000;       // safety net
const CLOUD_DEBOUNCE_MS = 6_000;  // a burst of edits → one cloud write
const LOCAL_DEBOUNCE_MS = 1_000;

export interface GovtStore {
  state: GovtState;
  /** False until the browser's copy has been read */
  loaded: boolean;
  isSaving: boolean;
  /** null while the first cloud check is running */
  cloudOk: boolean | null;
  /** Replace part of the state; the function gets the latest copy */
  update: (fn: (s: GovtState) => Partial<GovtState>) => void;
  save: (opts?: { silent?: boolean }) => Promise<void>;
}

/** Same persistence contract as the other tracks, over /api/govt, with an immutable state. */
export function useGovtStore(): GovtStore {
  const [state, setState] = useState<GovtState>(emptyGovtState);
  const [loaded, setLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [cloudOk, setCloudOk] = useState<boolean | null>(null);
  const latest = useRef(state);
  const dirty = useRef(false);
  const localTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cloudTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const save = useCallback(async (opts?: { silent?: boolean; keepalive?: boolean }) => {
    const silent = opts?.silent === true;
    if (cloudTimer.current) { clearTimeout(cloudTimer.current); cloudTimer.current = null; }
    setIsSaving(true);
    const sent = latest.current;
    saveLocal(sent);
    const id = silent ? undefined : toast.loading('Saving Govt Prep…');
    try {
      await saveCloud(sent, opts?.keepalive);
      if (latest.current === sent) dirty.current = false;
      setCloudOk(true);
      if (!silent) toast.success('Govt Prep saved to the cloud.', { id });
    } catch (err) {
      setCloudOk(false);
      if (!silent) toast.error('Cloud sync failed. Saved in this browser only.', { id });
      else console.warn('Govt Prep cloud save failed:', err instanceof Error ? err.message : err);
    } finally {
      setTimeout(() => setIsSaving(false), 400);
    }
  }, []);

  // ── Load: local first (instant), then cloud; the newer copy wins ──
  useEffect(() => {
    let cancelled = false;
    const put = (s: GovtState) => { latest.current = s; setState(s); };
    const local = loadLocal();
    queueMicrotask(() => {
      if (cancelled) return;
      if (local && !dirty.current) put(local.state);
      setLoaded(true);
    });
    (async () => {
      try {
        const cloud = await loadCloud();
        if (cancelled) return;
        setCloudOk(true);
        // Anything ticked while the cloud was answering is newer than both copies.
        if (cloud && !dirty.current && (!local || cloud.stamp >= local.stamp)) {
          put(cloud.state);
          saveLocal(cloud.state, cloud.stamp);
        } else if (local || dirty.current) {
          dirty.current = true;
          save({ silent: true });
        }
      } catch {
        if (!cancelled) setCloudOk(false); // no DB reachable — localStorage carries it
      }
    })();
    return () => { cancelled = true; };
  }, [save]);

  const update = useCallback((fn: (s: GovtState) => Partial<GovtState>) => {
    const next = { ...latest.current, ...fn(latest.current) };
    latest.current = next;
    dirty.current = true;
    setState(next);
    if (localTimer.current) clearTimeout(localTimer.current);
    localTimer.current = setTimeout(() => saveLocal(latest.current), LOCAL_DEBOUNCE_MS);
    if (cloudTimer.current) clearTimeout(cloudTimer.current);
    cloudTimer.current = setTimeout(() => { if (dirty.current) save({ silent: true }); }, CLOUD_DEBOUNCE_MS);
  }, [save]);

  // ── Autosave safety net + flush when the tab is hidden or closed ──
  useEffect(() => {
    const iv = setInterval(() => { if (dirty.current) save({ silent: true }); }, AUTOSAVE_MS);
    const flush = () => { if (dirty.current) { saveLocal(latest.current); save({ silent: true, keepalive: true }); } };
    const onVisibility = () => { if (document.visibilityState === 'hidden') flush(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', flush);
    return () => {
      flush(); // leaving for another section of the app unmounts this without hiding the tab
      clearInterval(iv);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', flush);
      if (localTimer.current) clearTimeout(localTimer.current);
      if (cloudTimer.current) clearTimeout(cloudTimer.current);
    };
  }, [save]);

  return useMemo(() => ({ state, loaded, isSaving, cloudOk, update, save }), [state, loaded, isSaving, cloudOk, update, save]);
}
