import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LESSONS, LESSON_BY_SLUG } from '@/lib/curriculum';
import { LessonView } from '@/components/lesson-view';

export const dynamicParams = false;

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lesson = LESSON_BY_SLUG[slug];
  if (!lesson) return { title: 'Lesson not found' };
  return { title: lesson.title, description: lesson.summary };
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = LESSON_BY_SLUG[slug];
  if (!lesson) notFound();
  return <LessonView lesson={lesson} />;
}
