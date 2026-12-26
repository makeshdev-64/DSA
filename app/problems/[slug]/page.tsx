import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROBLEMS, PROBLEM_BY_SLUG } from '@/lib/problems';
import { ProblemDetail } from '@/components/problem-detail';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROBLEMS.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const problem = PROBLEM_BY_SLUG[slug];
  if (!problem) return { title: 'Problem not found' };
  return {
    title: `${problem.id}. ${problem.title}`,
    description: `${problem.summary} Practice in Python with tests, hints, and a verified LeetCode link.`,
  };
}

export default async function ProblemPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ daily?: string }>;
}) {
  const { slug } = await params;
  const { daily } = await searchParams;
  const problem = PROBLEM_BY_SLUG[slug];
  if (!problem) notFound();
  return <ProblemDetail problem={problem} isDaily={daily === String(problem.id)} />;
}
