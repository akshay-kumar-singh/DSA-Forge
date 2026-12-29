import type { Exam, ExamId, FamilyId } from '../types';
import { UPSC } from './upsc';
import { BPSC } from './bpsc';
import { SSC } from './ssc';
import { RAILWAY } from './railway';
import { BANK } from './bank';

/** The day the dates, patterns and cut-offs were last checked. Shown on every exam page. */
export const CHECKED_ON = '29 December 2026';

export const FAMILIES: { id: FamilyId; title: string; about: string }[] = [
  { id: 'upsc', title: 'UPSC', about: 'Civil services of India' },
  { id: 'bpsc', title: 'BPSC', about: 'Civil services of Bihar' },
  { id: 'ssc', title: 'SSC', about: 'Ministries, police and offices' },
  { id: 'railway', title: 'Railway', about: 'Clerk, technical and Level 1 posts' },
  { id: 'bank', title: 'Banks', about: 'Officer and clerk posts' },
];

export const EXAMS: Exam[] = [...UPSC, ...BPSC, ...SSC, ...RAILWAY, ...BANK];
export const examById = (id: string): Exam | undefined => EXAMS.find(e => e.id === id);
export const exam = (id: ExamId): Exam => EXAMS.find(e => e.id === id)!;
export const examsOf = (f: FamilyId): Exam[] => EXAMS.filter(e => e.family === f);
