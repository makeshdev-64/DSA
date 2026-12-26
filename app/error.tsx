'use client';

import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="page page-narrow">
      <div className="card mt-8 border-red-400/25 p-8 text-center sm:p-12">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-red-400/30 bg-red-400/10 text-red-200">
          <AlertTriangle size={24} aria-hidden />
        </span>
        <p className="eyebrow mt-5">Something went wrong</p>
        <h1 className="h1 mt-1">This page hit an unexpected error</h1>
        <p className="lead mx-auto mt-3 max-w-lg">
          Your saved progress is not affected: it stays in this browser. Try the page again, or go back to the
          dashboard. If the error repeats, export your progress from the Progress &amp; data page and clear the site’s
          storage.
        </p>
        {error.digest ? (
          <p className="mt-3 font-mono text-[0.74rem] text-[var(--faint)]">Error reference: {error.digest}</p>
        ) : null}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" className="btn btn-primary" onClick={() => reset()}>
            <RotateCcw size={14} aria-hidden /> Try again
          </button>
          <Link href="/" className="btn">Dashboard</Link>
          <Link href="/progress" className="btn">Progress &amp; data</Link>
        </div>
      </div>
    </div>
  );
}
