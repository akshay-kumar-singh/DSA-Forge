import type { Metadata } from 'next';
import RunPage from '@/components/govt/mocks/RunPage';

export const metadata: Metadata = { title: 'Mock paper' };

export default function Page() { return <RunPage />; }
