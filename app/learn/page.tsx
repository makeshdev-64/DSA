import type { Metadata } from 'next';
import { CurriculumOverview } from '@/components/curriculum-overview';

export const metadata: Metadata = {
  title: 'Curriculum',
  description: 'The full DSA Mastery 90 curriculum: 15 modules, 45 lessons, and 15 module tests in Python.',
};

export default function LearnPage() {
  return <CurriculumOverview />;
}
