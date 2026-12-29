import { redirect } from 'next/navigation';

/** Govt Prep is one page now; old links (exams, syllabus, plan, mocks, notes) land on it. */
export default function Page() { redirect('/govt'); }
