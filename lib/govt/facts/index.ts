// All facts, read once and kept by topic.

import type { FactTable, Mcq, StatementSet } from './types';
import { read, type Pack } from './read';
import { HISTORY } from './history';
import { GEOGRAPHY } from './geography';
import { POLITY } from './polity';
import { ECONOMY } from './economy';
import { SCIENCE } from './science';
import { GENERAL } from './general';
import { EXTRAS } from './extras';

const PACKS: Pack[] = [HISTORY, GEOGRAPHY, POLITY, ECONOMY, SCIENCE, GENERAL, EXTRAS].map(read);

function byTopic<T extends { topic: string }>(lists: T[][]): (id: string) => T[] {
  const map = new Map<string, T[]>();
  for (const x of lists.flat()) { const own = map.get(x.topic); if (own) own.push(x); else map.set(x.topic, [x]); }
  return id => map.get(id) ?? [];
}
export const tablesOf = byTopic<FactTable>(PACKS.map(p => p.tables));
export const statementsOf = byTopic<StatementSet>(PACKS.map(p => p.statements));
export const mcqsOf = byTopic<Mcq>(PACKS.map(p => p.mcqs));

/** The points to know that are not in a table: written ones first, then every statement in its true form. */
export function pointsOf(id: string): { points: string[]; asked: string } | undefined {
  const pack = PACKS.find(p => p.points[id]);
  if (!pack) return undefined;
  const said = statementsOf(id).flatMap(s => s.items.map(([text, ok]) => (ok === true ? text : ok)));
  return { points: [...pack.points[id], ...said], asked: pack.asked[id] };
}
