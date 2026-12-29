import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EXAMS, examById } from '@/lib/govt/exams';
import ExamPage from '@/components/govt/exams/ExamPage';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EXAMS.map(e => ({ id: e.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = examById((await params).id);
  return e ? { title: `${e.name}: pattern, syllabus and roadmap`, description: `${e.full}. ${e.about}` } : {};
}

export default async function Page({ params }: Props) {
  const e = examById((await params).id);
  if (!e) notFound();
  return <Suspense><ExamPage exam={e} /></Suspense>;
}
