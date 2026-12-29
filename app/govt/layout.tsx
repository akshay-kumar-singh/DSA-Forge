import type { Metadata } from 'next';
import '../prep/prep.css';
import './govt.css';
import GovtApp from '@/components/govt/GovtApp';

export const metadata: Metadata = {
  title: { template: '%s · Govt Prep', default: 'Govt Prep — one syllabus for UPSC, BPSC, SSC, Railway and Banks' },
  description: 'Study the common syllabus once, then the extras and mocks of the exam you sit: UPSC, BPSC, SSC, Railway and Banks.',
};

export default function GovtLayout({ children }: { children: React.ReactNode }) {
  return <GovtApp>{children}</GovtApp>;
}
