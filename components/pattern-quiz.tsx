'use client';

import { useMemo, useState } from 'react';
import { Brain, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { PATTERNS, PATTERN_QUIZ, patternTitle } from '@/lib/patterns';
import { ProgressBar } from '@/components/ui';
import { cn } from '@/lib/utils';

export function PatternQuiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const item = PATTERN_QUIZ[index];
  const options = useMemo(() => item.options ?? PATTERNS.slice(0, 4).map((pattern) => pattern.slug), [item]);

  const score = Object.values(answers).filter(Boolean).length;
  const answeredCount = Object.keys(answers).length;
  const checked = selected !== null && Object.prototype.hasOwnProperty.call(answers, item.id);
  const isCorrect = selected === item.answer;

  const check = () => {
    if (selected === null || checked) return;
    setAnswers((previous) => ({ ...previous, [item.id]: selected === item.answer }));
  };

  const next = () => {
    if (index >= PATTERN_QUIZ.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / PATTERN_QUIZ.length) * 100);
    return (
      <div className="card card-pad">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Pattern recognition quiz · result</p>
            <h2 className="h2 mt-1">You identified {score} of {PATTERN_QUIZ.length} patterns correctly ({percent}%)</h2>
            <p className="mt-1.5 max-w-2xl text-[0.86rem] leading-relaxed text-[var(--muted)]">
              {percent >= 80
                ? 'Strong pattern radar. Keep testing it on unfamiliar problems and read the clues for any you missed.'
                : 'Pattern recognition improves fast with repetition. Review the patterns below, then retake the quiz and explain each clue out loud.'}
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={restart}>
            <RotateCcw size={14} aria-hidden /> Retake quiz
          </button>
        </div>
        <div className="mt-4">
          <ProgressBar value={percent} label="Pattern quiz score" />
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {PATTERN_QUIZ.map((entry) => {
            const correct = answers[entry.id];
            return (
              <li key={entry.id} className="flex items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2.5 text-[0.83rem]">
                {correct ? <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden /> : <XCircle size={15} className="mt-0.5 shrink-0 text-red-300" aria-hidden />}
                <span>
                  <span className="font-semibold text-[var(--text)]">{patternTitle(entry.answer)}</span>
                  <span className="mt-0.5 block text-[var(--muted)]">{entry.statement}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className="card card-pad glow-ring">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="eyebrow flex items-center gap-1.5"><Brain size={13} aria-hidden /> Pattern recognition quiz</p>
          <h2 className="h2 mt-1">Name the technique before you see the solution</h2>
        </div>
        <span className="chip chip-violet">Question {index + 1} of {PATTERN_QUIZ.length}</span>
      </div>
      <div className="mt-3">
        <ProgressBar value={((index + (checked ? 1 : 0)) / PATTERN_QUIZ.length) * 100} label="Pattern quiz progress" />
      </div>

      <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.045] p-4">
        <p className="text-[0.68rem] font-bold uppercase tracking-wider text-cyan-300">Problem statement</p>
        <p className="mt-1.5 text-[0.98rem] font-medium leading-relaxed text-[var(--text)]">{item.statement}</p>
      </div>

      <fieldset className="mt-4 grid gap-2 sm:grid-cols-2" disabled={checked}>
        <legend className="sr-only">Choose the likely technique</legend>
        {options.map((slug) => {
          const chosen = selected === slug;
          const correct = checked && slug === item.answer;
          const wrong = checked && chosen && slug !== item.answer;
          return (
            <label
              key={slug}
              className={cn(
                'flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-[0.86rem] font-medium transition',
                chosen ? 'border-violet-400/50 bg-violet-400/[0.09] text-[var(--text)]' : 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--body)] hover:border-[var(--line-strong)]',
                correct && 'border-emerald-400/50 bg-emerald-400/[0.08]',
                wrong && 'border-red-400/50 bg-red-400/[0.08]',
              )}
            >
              <input
                type="radio"
                name={`pattern-quiz-${item.id}`}
                checked={chosen}
                onChange={() => setSelected(slug)}
                className="h-4 w-4 shrink-0 accent-violet-500"
              />
              <span>{patternTitle(slug)}</span>
            </label>
          );
        })}
      </fieldset>

      {checked ? (
        <div className={cn('mt-4 rounded-xl border px-3.5 py-3 text-[0.85rem] leading-relaxed', isCorrect ? 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-50' : 'border-amber-400/25 bg-amber-400/[0.06] text-amber-50')}>
          <p className="flex items-center gap-1.5 font-semibold">
            {isCorrect ? <CheckCircle2 size={15} aria-hidden /> : <XCircle size={15} aria-hidden />}
            {isCorrect ? `Correct: ${patternTitle(item.answer)}` : `Likely pattern: ${patternTitle(item.answer)}`}
          </p>
          <p className="mt-1">{item.explanation}</p>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.76rem] text-[var(--faint)]">Correct so far: {score} / {answeredCount}</p>
        <div className="flex items-center gap-2">
          {!checked ? (
            <button type="button" className="btn btn-primary" onClick={check} disabled={selected === null}>
              Check technique
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={next}>
              {index >= PATTERN_QUIZ.length - 1 ? 'See results' : 'Next problem'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
