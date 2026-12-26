import type { Metadata } from 'next';
import { RevisionHub } from '@/components/revision-hub';

export const metadata: Metadata = {
  title: 'Revision dashboard',
  description: 'Spaced-repetition review queue for missed questions, hinted solves, completed lessons, and weak topics.',
};

export default function RevisionPage() {
  return <RevisionHub />;
}
