import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { AppShell } from '@/components/app-shell';
import { ProgressProvider } from '@/components/progress-provider';

export const metadata: Metadata = {
  title: {
    default: 'DSA Mastery 90 · Learn data structures and algorithms in Python',
    template: '%s · DSA Mastery 90',
  },
  description:
    'A sunny, open 90-day data structures and algorithms course in Python: 15 topic modules with lessons, 16 problem-solving patterns with pseudocode and visual traces, 14 interactive visualizers, a verified LeetCode practice bank, timed assessments, and spaced revision. No account needed.',
  applicationName: 'DSA Mastery 90',
  keywords: ['DSA', 'data structures', 'algorithms', 'Python', 'LeetCode', 'coding interview', '90 day plan'],
  authors: [{ name: 'DSA Mastery 90' }],
  openGraph: {
    title: 'DSA Mastery 90',
    description: 'Go from Python basics to confident LeetCode problem solving in 90 days.',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f97316',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-[#fff7ed]"
        >
          Skip to main content
        </a>
        <ProgressProvider>
          <AppShell>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  );
}
