// How much of an exam's syllabus the finished sessions cover.
// Each section counts by its marks; a section is as done as its topics are.

import type { Exam, ExamSection, ExamStage, GovtState, Topic } from './types';
import { CORE_TOPICS, isExtra, partIds, topic } from './topics';

type Done = GovtState['done'];

export const partsDone = (t: Topic, done: Done): number => partIds(t).filter(id => done[id]).length;
export const topicDone = (t: Topic, done: Done): boolean => partsDone(t, done) === t.sessions;

export function sessionsOf(ids: string[], done: Done): { done: number; total: number } {
  let d = 0, total = 0;
  for (const id of new Set(ids)) { const t = topic(id); d += partsDone(t, done); total += t.sessions; }
  return { done: d, total };
}

export const sectionCoverage = (s: ExamSection, done: Done): number => {
  if (!s.topics.length) return 0;
  const { done: d, total } = sessionsOf(s.topics, done);
  return total ? d / total : 0;
};

/** Marks-weighted share of the stage; pass-or-fail sections count only when nothing else does. */
export function stageCoverage(stage: ExamStage, done: Done): number {
  const scored = stage.sections.filter(s => !s.qualifying);
  const use = scored.length ? scored : stage.sections;
  const weight = (s: ExamSection) => s.marks ?? 1;
  const total = use.reduce((n, s) => n + weight(s), 0);
  return total ? use.reduce((n, s) => n + weight(s) * sectionCoverage(s, done), 0) / total : 0;
}

/** The first written stage is what the common syllabus is measured against. */
export const firstStageCoverage = (e: Exam, done: Done): number => stageCoverage(e.stages[0], done);

export const examTopicIds = (e: Exam): string[] => [...new Set(e.stages.filter(s => !s.optional).flatMap(s => s.sections.flatMap(x => x.topics)))];

/** Every common topic this exam asks, in any stage. */
export const coreTopicsOf = (e: Exam): Topic[] => {
  const asked = new Set(examTopicIds(e));
  return CORE_TOPICS.filter(t => asked.has(t.id));
};

export const extraTopicsOf = (e: Exam): Topic[] => examTopicIds(e).map(topic).filter(isExtra);

export const coreProgress = (done: Done) => sessionsOf(CORE_TOPICS.map(t => t.id), done);
