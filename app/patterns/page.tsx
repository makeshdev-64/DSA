import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { PATTERNS } from '@/lib/patterns';
import { PatternQuiz } from '@/components/pattern-quiz';
import { PatternShowcase } from '@/components/pattern-showcase';

export const metadata: Metadata = {
  title: 'Problem-solving patterns',
  description: '16 essential DSA patterns with clues, pseudocode, a visual trace, when not to use them, brute force versus optimized approaches, a recognition quiz, and practice problems.',
};

export default function PatternsPage() {
  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Pattern recognition training</p>
          <h1 className="h1 mt-1">16 patterns that unlock unfamiliar problems</h1>
          <p className="lead mt-2 max-w-3xl">
            Strong problem solvers do not memorise solutions. They read a statement, notice clues, and map it to a known
            technique. Each pattern below covers what it is, why it works, pseudocode, a step-by-step visual trace, how
            to recognize it, when not to use it, variations, brute force versus optimized approaches, and practice
            problems. Each pattern also lives inside its module hub together with the lessons and visualizers.
          </p>
        </div>
        <a href="#quiz" className="btn btn-primary"><Sparkles size={15} aria-hidden /> Jump to the recognition quiz</a>
      </div>

      <div id="quiz" className="scroll-mt-6">
        <PatternQuiz />
      </div>

      <nav aria-label="Pattern index" className="card card-pad">
        <p className="eyebrow">Pattern index</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PATTERNS.map((pattern) => (
            <a key={pattern.slug} href={`#${pattern.slug}`} className="chip transition hover:border-[var(--line-strong)] hover:text-[var(--accent-strong)]">
              <span className="font-mono text-[0.66rem] text-[var(--faint)]">{String(pattern.order).padStart(2, '0')}</span>
              {pattern.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="space-y-6">
        {PATTERNS.map((pattern) => (
          <PatternShowcase key={pattern.slug} pattern={pattern} />
        ))}
      </div>
    </div>
  );
}
