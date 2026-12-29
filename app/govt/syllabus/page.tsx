import { Suspense } from 'react';
import type { Metadata } from 'next';
import SyllabusPage from '@/components/govt/syllabus/SyllabusPage';

export const metadata: Metadata = { title: 'Syllabus' };

export default function Page() { return <Suspense><SyllabusPage /></Suspense>; }
