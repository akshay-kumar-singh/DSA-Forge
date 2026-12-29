import { Suspense } from 'react';
import type { Metadata } from 'next';
import MocksPage from '@/components/govt/mocks/MocksPage';

export const metadata: Metadata = { title: 'Mocks' };

export default function Page() { return <Suspense><MocksPage /></Suspense>; }
