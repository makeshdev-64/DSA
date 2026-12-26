import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="page page-narrow">
      <div className="card glow-ring mt-8 p-8 text-center sm:p-12">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-violet-400/30 bg-violet-400/10 text-violet-200">
          <Compass size={24} aria-hidden />
        </span>
        <p className="eyebrow mt-5">404 · Page not found</p>
        <h1 className="h1 mt-1">This path is not in the curriculum</h1>
        <p className="lead mx-auto mt-3 max-w-lg">
          The page may have moved, or the link may be mistyped. Head back to the dashboard, the curriculum, or the
          problem bank.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/" className="btn btn-primary">Dashboard</Link>
          <Link href="/learn" className="btn">Curriculum</Link>
          <Link href="/problems" className="btn">Problem bank</Link>
        </div>
      </div>
    </div>
  );
}
