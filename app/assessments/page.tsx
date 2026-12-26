import type { Metadata } from 'next';
import { AssessmentIndex } from '@/components/assessment-index';

export const metadata: Metadata = {
  title: 'Assessments & challenges',
  description: 'Module tests, weekly assessments, timed coding challenges, mock interviews, revision tests, and the final 90-day assessment.',
};

export default function AssessmentsPage() {
  return <AssessmentIndex />;
}
