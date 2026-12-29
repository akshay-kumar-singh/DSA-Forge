import type { Metadata } from 'next';
import PlanPage from '@/components/govt/plan/PlanPage';

export const metadata: Metadata = { title: 'Plan' };

export default function Page() { return <PlanPage />; }
