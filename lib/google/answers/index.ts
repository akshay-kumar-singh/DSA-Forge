// ======================================================
// INTERVIEW PREP — model answers, read by the Work & Stack,
// Behavioural and System Design tabs. They live in code, not in
// the saved progress: the user's own answers and stories stay
// exactly as they wrote them, next to these.
// ======================================================

import type { AnswerLines } from '../types';
import { WORK_ANSWERS } from './stack-work';
import { TECH_ANSWERS } from './stack-tech';
import { PROJECT_ANSWERS } from './stack-projects';

export { MODEL_STORIES } from './stories';

/** topic id → one answer per question, in question order. */
export const STACK_ANSWERS: Record<string, AnswerLines[]> = { ...WORK_ANSWERS, ...TECH_ANSWERS, ...PROJECT_ANSWERS };

/** Topics whose answers lean on things the code can't confirm — shown above the questions. */
export const STACK_CHECK: Record<string, string> = {
  pitch: 'Built from your current resume. Say it aloud until it fits in 90 seconds, and change any phrase that doesn’t sound like you.',
  lms: 'From the 2-year resume. There’s no LMS code to check against, so these answers describe the standard way to build what the resume says — check each one against what you actually did before you say it.',
  craft: 'Questions 1, 4 and 5 are about how you work: keep the shape, and swap in your own real examples.',
  'gateway-api': 'Question 5 asks what broke when it went live — use what really happened to you.',
};

/** An answer as plain text (for prompts and word counts). */
export const answerText = (lines: AnswerLines): string => lines.filter(l => l.trim() !== '```').join('\n');

/** Roughly how long an answer takes to say, at ~130 words a minute. */
export function spokenSeconds(lines: AnswerLines): number {
  const words = answerText(lines).split(/\s+/).filter(w => /[A-Za-z0-9₹]/.test(w)).length;
  return Math.round((words / 130) * 60);
}
