import type { Metadata } from 'next';
import '../prep/prep.css';
import './govt.css';

export const metadata: Metadata = {
  title: 'Govt Prep: syllabus tracker for UPSC, BPSC, SSC, Railway and Banks',
  description: 'Tick the topics you have finished and see how much of each exam is done.',
};

export default function GovtLayout({ children }: { children: React.ReactNode }) { return children; }
