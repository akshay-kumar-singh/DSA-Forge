import type { Metadata } from 'next';
import ExamsPage from '@/components/govt/exams/ExamsPage';

export const metadata: Metadata = { title: 'Exams' };

export default function Page() { return <ExamsPage />; }
