import { Suspense } from 'react';
import type { Metadata } from 'next';
import NotesPage from '@/components/govt/notes/NotesPage';

export const metadata: Metadata = { title: 'Notes' };

export default function Page() { return <Suspense><NotesPage /></Suspense>; }
