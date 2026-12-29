import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOPICS, topicById, topicsOf } from '@/lib/govt/topics';
import { noteOf } from '@/lib/govt/notes';
import { tablesOf } from '@/lib/govt/facts';
import TopicPage from '@/components/govt/syllabus/TopicPage';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOPICS.map(t => ({ id: t.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: topicById((await params).id)?.title };
}

/** Runs on the server, so the browser gets the notes of this one topic only. */
export default async function Page({ params }: Props) {
  const t = topicById((await params).id);
  if (!t) notFound();
  const own = topicsOf(t.subject);
  const at = own.indexOf(t);
  return <TopicPage topic={t} note={noteOf(t.id)} tables={tablesOf(t.id)} prev={own[at - 1]} next={own[at + 1]} />;
}
