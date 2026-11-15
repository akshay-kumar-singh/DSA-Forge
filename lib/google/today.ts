// ======================================================
// GOOGLE PREP — turn a plan task into concrete items
// Problem and template tasks arrive with their items already
// assigned by buildPlan (every problem sits on exactly one day);
// here they are decorated with live state (✓ when mastered).
// Tasks that depend on state — designs, stories, mocks — are
// resolved on the spot.
// ======================================================

import type { GoogleState, PlanTask, TaskItem } from './types';
import { sectionById } from './problems';
import { DESIGN_PROMPT_BY_ID } from './system-design';
import { STORY_SEEDS } from './behavioural';
import { COMPREHENSION_BY_ID, exerciseLines } from './comprehension';
import { STACK_BY_ID, stackProgress, stackTopicDone } from './stack';
import { CONCEPT_DAYS, conceptFromLinkId, conceptLinkId } from './concepts';
import { PLAN_WEEKS } from './plan';

export function resolveTaskItems(task: PlanTask, state: GoogleState): TaskItem[] {
  const mastered = new Set(state.mastered);

  if (task.items) {
    return task.items.map(it => (it.link?.problem && it.done === undefined) ? { ...it, done: mastered.has(it.link.problem) } : it);
  }

  switch (task.kind) {
    case 'theory': {
      const sec = task.sectionId ? sectionById(task.sectionId) : undefined;
      if (!sec) return [];
      return [{ label: `Pattern notes: ${sec.title}`, sub: `Reach for it when: ${sec.trigger}`, link: { tab: 'dsa', section: sec.id, theory: true } }];
    }
    case 'design': {
      if (task.link?.id === 'estimate') return [{ label: 'Estimation drill — five scenarios, all four numbers within ±25%', sub: 'Design tab → Estimate', link: { tab: 'design', id: 'estimate' } }];
      // A concept day: one pill per note it covers
      const first = conceptFromLinkId(task.link?.id);
      if (first) return (CONCEPT_DAYS[first.day - 1] ?? []).map(c => ({ label: c.title, sub: c.definition, link: { tab: 'design', id: conceptLinkId(c.id) } }));
      const dp = task.link?.id ? DESIGN_PROMPT_BY_ID[task.link.id] : undefined;
      if (!dp) return [];
      const practised = (state.designs[dp.id] && state.designs[dp.id] !== '[]') || (state.designDocs[dp.id] ?? '').trim();
      return [{ label: dp.title, sub: `“${dp.prompt}”`, link: { tab: 'design', id: dp.id }, done: !!practised }];
    }
    case 'behavioural': {
      const id = task.link?.id;
      if (!id) return [];
      const idx = STORY_SEEDS.findIndex(s => s.id === id);
      const group = STORY_SEEDS.slice(idx, idx + (task.count ?? 4)); // one story per task in the weekly rhythm
      return group.map(s => {
        const st = state.stories[s.id];
        const learned = !!state.planDone[`st-${STORY_SEEDS.indexOf(s) + 1}`];
        return { label: s.title, sub: `model story to read · ${s.drawFrom}`, link: { tab: 'behavioural', id: s.id }, done: learned || !!(st && st.situation && st.action && st.result) };
      });
    }
    case 'stack': {
      const topic = task.link?.id ? STACK_BY_ID[task.link.id] : undefined;
      if (!topic) return [];
      const p = stackProgress(topic, state.stack);
      const sub = p.answered ? `${p.answered}/${p.total} in your own words` : `${p.total} model answers to read`;
      return [{ label: topic.title, sub: `${sub} · ${topic.draw}`, link: { tab: 'stack', id: topic.id }, done: stackTopicDone(topic, state) }];
    }
    case 'comprehension': {
      const ex = task.link?.id ? COMPREHENSION_BY_ID[task.link.id] : undefined;
      if (!ex) return [];
      const run = state.comprehension[ex.id];
      return [{
        label: ex.title,
        sub: `${ex.difficulty} · ${ex.files.length} files · ${exerciseLines(ex)} lines${run?.score != null ? ` · scored ${run.score.toFixed(1)}` : ''}`,
        link: { tab: 'comprehension', id: ex.id },
        done: !!run && run.score != null,
      }];
    }
    case 'mock': {
      const kind = task.link?.kind ?? 'coding';
      const last = [...state.mocks].reverse().find(m => m.kind === kind);
      return [{ label: `Start a ${kind} round`, sub: last ? `Last ${kind}: ${last.score?.toFixed(1) ?? '—'} · ${last.verdict}` : 'No previous round', link: { tab: 'mocks', kind } }];
    }
    default:
      return [];
  }
}

/** Human line for a week: "W3 · Hashing, frequency maps, strings". */
export function weekLabel(week: number): string {
  const w = PLAN_WEEKS[week];
  return w ? `W${week} · ${w.theme}` : `W${week}`;
}
