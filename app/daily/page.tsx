import type { Metadata } from 'next';
import { DailyHub } from '@/components/daily-hub';

export const metadata: Metadata = {
  title: 'Daily session',
  description: 'Your daily quiz, daily coding challenge, study-target progress, and planned task for the day.',
};

export default function DailyPage() {
  return <DailyHub />;
}
