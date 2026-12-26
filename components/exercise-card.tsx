'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, Dumbbell } from 'lucide-react';
import type { GuidedExercise } from '@/lib/types';
import { CodeLab } from '@/components/code-lab';
import { cn } from '@/lib/utils';

export function ExerciseCard({
  exercise,
  index,
}: {
  exercise: GuidedExercise;
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);
  const starter = useMemo(() => exercise.starter, [exercise.starter]);

  return (
    <div className="card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-start justify-between gap-3 p-4 text-left transition hover:bg-[var(--sand-tint)]"
        aria-expanded={open}
      >
        <span className="flex items-start gap-3">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-violet-400/25 bg-violet-400/10 text-violet-300">
            <Dumbbell size={15} aria-hidden />
          </span>
          <span>
            <span className="block text-[0.7rem] font-bold uppercase tracking-wider text-[var(--faint)]">
              Guided exercise {index + 1}
            </span>
            <span className="mt-0.5 block text-[0.98rem] font-semibold text-[var(--text)]">{exercise.title}</span>
          </span>
        </span>
        <ChevronDown size={17} className={cn('mt-1 shrink-0 text-[var(--muted)] transition', open && 'rotate-180')} aria-hidden />
      </button>
      {open ? (
        <div className="border-t border-[var(--line)] p-4 sm:p-5">
          <p className="body-text mb-4 whitespace-pre-line text-[0.9rem]">{exercise.prompt}</p>
          <CodeLab
            labId={exercise.id}
            title={exercise.title}
            harness={exercise.harness}
            starter={starter}
            tests={exercise.tests}
            hints={exercise.hints}
            editorHeight={320}
          />
        </div>
      ) : null}
    </div>
  );
}
