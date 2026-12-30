// ======================================================
// GOVT PREP — saving the ticks
// The cloud (/api/govt) holds the ticks. The browser keeps a copy
// and the changes the cloud has not taken yet, and only those
// changes are sent: two devices, or a page opened offline,
// never overwrite each other's ticks.
// ======================================================

import type { Done } from './topics';

/** Topic id → the day it was ticked, or null when the tick was taken back */
export type Changes = Record<string, string | null>;

export function applyChanges(done: Done, changes: Changes): Done {
  const next = { ...done };
  for (const [id, day] of Object.entries(changes)) {
    if (day) next[id] = day; else delete next[id];
  }
  return next;
}

/** What the cloud took leaves the list, unless it was changed again meanwhile. */
export const withoutSent = (changes: Changes, sent: Changes): Changes =>
  Object.fromEntries(Object.entries(changes).filter(([id, day]) => !(id in sent) || sent[id] !== day));

const LS_KEY = 'dsa-forge-govt-v2';

export function loadLocal(): { done: Done; changes: Changes } | null {
  try {
    const raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    return raw ? { done: raw.done ?? {}, changes: raw.changes ?? {} } : null;
  } catch { return null; }
}

export function saveLocal(done: Done, changes: Changes): void {
  try { localStorage.setItem(LS_KEY, JSON.stringify({ done, changes })); } catch { /* private mode: the cloud still has it */ }
}

/** A request that hangs is given up, so it cannot hold back the ones after it. Sending a change twice does no harm. */
const giveUp = () => AbortSignal.timeout(15_000);

/** The ticks in the cloud; null when nothing was ever saved there. */
export async function loadCloud(): Promise<Done | null> {
  const res = await fetch('/api/govt', { cache: 'no-store', signal: giveUp() });
  if (!res.ok) throw new Error(`GET /api/govt → ${res.status}`);
  return (await res.json()).done ?? null;
}

/** Sends the changes and gives back all ticks. keepalive lets it finish after the tab is closed. */
export async function sendChanges(changes: Changes): Promise<Done> {
  const res = await fetch('/api/govt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ changes }),
    keepalive: true,
    signal: giveUp(),
  });
  if (!res.ok) throw new Error(`POST /api/govt → ${res.status}`);
  return (await res.json()).done ?? {};
}
