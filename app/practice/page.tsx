import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PracticeHub } from '@/components/practice-hub';
import { PageSkeleton } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Practice hub',
  description: 'Recommended problems, today’s challenge, weak topics, and due revision in one place.',
};

export default function PracticePage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PracticeHub />
    </Suspense>
  );
}
