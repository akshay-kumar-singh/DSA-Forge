// ======================================================
// GOVT PREP — UPSC, BPSC, SSC, Railway and Banks.
// One master list of topics; every exam points into it, so a
// topic studied once counts for every exam that asks it.
// Separate from the private side: its own collection
// (`govtpreps`) and its own localStorage mirror.
// ======================================================

import type { AnswerLines } from '@/lib/google/types';

export type { AnswerLines };

/** The common subjects, then the five sets of exam-only extras. */
export type CoreSubjectId = 'maths' | 'reasoning' | 'english' | 'history' | 'geography' | 'polity' | 'economy' | 'science' | 'environment' | 'gk' | 'computer';
export type FamilyId = 'upsc' | 'bpsc' | 'ssc' | 'railway' | 'bank';
export type SubjectId = CoreSubjectId | FamilyId;

export interface Subject {
  id: SubjectId;
  title: string;
  /** One line: what it is worth and where */
  about: string;
  /** Exam-only extras are studied after the common syllabus */
  extra?: boolean;
}

export interface Topic {
  /** Stable for ever: ticks, notes and question stats hang on it */
  id: string;
  subject: SubjectId;
  title: string;
  /** What is inside, in the words the exams use */
  covers: string[];
  /** Study sessions of about 75 minutes each */
  sessions: number;
}

export interface TopicNote {
  /** The points and formulas to know (RichText lines) */
  points: AnswerLines;
  /** How the exams ask it */
  asked: string;
  /** A solved example, for maths and reasoning */
  example?: { q: string; steps: AnswerLines };
}

// ── Exams ──

export const EXAM_IDS = [
  'upsc-cse', 'bpsc-cce',
  'ssc-cgl', 'ssc-chsl', 'ssc-cpo', 'ssc-mts', 'ssc-gd',
  'rrb-ntpc', 'rrb-groupd', 'rrb-alp',
  'ibps-po', 'ibps-clerk', 'sbi-po', 'sbi-clerk', 'ibps-rrb',
] as const;
export type ExamId = (typeof EXAM_IDS)[number];

export interface ExamSection {
  name: string;
  questions?: number;
  marks?: number;
  minutes?: number;
  /** Pass or fail only: left out of merit */
  qualifying?: boolean;
  /** Topics this section draws from */
  topics: string[];
  /** The official wording, or the depth, where topic names do not say it */
  lines?: string[];
}

export interface ExamStage {
  id: string;
  name: string;
  /** "100 questions · 200 marks · 60 minutes" */
  format: string;
  /** What the stage decides */
  role: string;
  /** Only for some posts: left out of the plan and of coverage */
  optional?: boolean;
  points?: string[];
  sections: ExamSection[];
  /** Mock papers in the app that copy this stage */
  papers?: string[];
}

export type StepTrack =
  | { kind: 'core' }                                    // the common topics this exam asks
  | { kind: 'topics'; ids: string[] }
  | { kind: 'papers'; papers: { id: string; full: number }[] }
  | { kind: 'manual' };

export interface RoadmapStep {
  id: string;
  title: string;
  points: string[];
  /** The exit condition */
  gate: string;
  track: StepTrack;
  /** For steps the app cannot measure in sessions: "6 to 8 weeks" */
  length?: string;
}

export interface ExamDate { label: string; value: string; date?: string; official: boolean }

export interface Exam {
  id: ExamId;
  family: FamilyId;
  name: string;
  full: string;
  /** One sentence: what job it gets you */
  about: string;
  posts: string[];
  pay: string;
  eligibility: { education: string; age: string; more?: string[] };
  stages: ExamStage[];
  /** The steps to the exam, in order. The daily plan is built from this list. */
  roadmap: RoadmapStep[];
  books: { subject: string; pick: string }[];
  cutoffs: { label: string; rows: [string, string][]; note?: string }[];
  dates: ExamDate[];
  /** The usual months of a cycle */
  cycle: string;
  links: { label: string; url: string }[];
  /** The one thing to know before starting */
  headline: string;
}

// ── Saved state ──

export interface JournalEntry { id: string; date: string; category: string; text: string }

export interface SectionScore { name: string; right: number; wrong: number; left: number; marks: number; outOf: number; seconds: number }

/** A paper sat in the app. The paper itself is rebuilt from its seed, so only the answers are kept. */
export interface Attempt {
  id: string;
  paper: string;
  title: string;
  seed: number;
  engine: number;
  /** ISO timestamp of the finish */
  at: string;
  seconds: number;
  marks: number;
  outOf: number;
  sections: SectionScore[];
  /** One character per question: option index, "-" left */
  answers: string;
  /** Only one section of the paper was sat */
  section?: number;
  /** A test on chosen topics (the Sunday test) */
  topics?: string[];
}

/** A paper sat somewhere else (a test series, a previous-year paper). */
export interface LoggedMock { id: string; date: string; exam: ExamId; name: string; marks: number; outOf: number; note: string }

export interface GovtState {
  version: 1;
  /** Set once the user presses Start; empty before that */
  startDate: string;
  /** Study sessions a day */
  perDay: number;
  /** The day the pace or the next exam was last changed: "ahead" and "behind" count from here */
  anchor: string;
  /** Study what the next exam asks first */
  examFirst: boolean;
  /** The exam you are heading for */
  nextExam: ExamId;
  /** Its date as you know it ('' = not known) */
  examDate: string;
  /** `${topicId}#${part}` or a mock-phase id → ISO date it was done */
  done: Record<string, string>;
  /** Days on which the current-affairs half-hour was done */
  current: Record<string, true>;
  /** Your own notes, per topic */
  notes: Record<string, string>;
  journal: JournalEntry[];
  /** topic id → [answered, right] */
  stats: Record<string, [number, number]>;
  attempts: Attempt[];
  logged: LoggedMock[];
  /** Mains answers: prompt id → your text and the checker's reply */
  answers: Record<string, { text: string; review: string; updated: string }>;
}
