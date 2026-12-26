import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ProblemBank } from '@/components/problem-bank';
import { PageSkeleton } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Problem bank',
  description: 'Verified LeetCode problems organized by topic, pattern, difficulty, and learning stage, with Python labs and tests.',
};

export default function ProblemsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProblemBank />
    </Suspense>
  );
}
