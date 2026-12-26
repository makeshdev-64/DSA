import type { Metadata } from 'next';
import { ProgressPanel } from '@/components/progress-panel';

export const metadata: Metadata = {
  title: 'Progress & data',
  description: 'View local progress, export or import JSON backups, and reset saved data. Nothing leaves your browser.',
};

export default function ProgressPage() {
  return <ProgressPanel />;
}
