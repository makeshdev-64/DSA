import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ALL_ASSESSMENTS, ASSESSMENT_BY_SLUG } from '@/lib/assessments';
import { AssessmentRunner } from '@/components/assessment-runner';

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ASSESSMENTS.map((assessment) => ({ slug: assessment.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const assessment = ASSESSMENT_BY_SLUG[slug];
  if (!assessment) return { title: 'Assessment not found' };
  return { title: assessment.title, description: assessment.description };
}

export default async function AssessmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const assessment = ASSESSMENT_BY_SLUG[slug];
  if (!assessment) notFound();
  return <AssessmentRunner assessment={assessment} />;
}
