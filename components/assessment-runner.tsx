'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck2,
  Flag,
  Play,
  RotateCcw,
  Timer,
} from 'lucide-react';
import type { Assessment, Problem } from '@/lib/types';
import { MODULES, MODULE_BY_ID } from '@/lib/curriculum';
import { assessmentMaxScore } from '@/lib/assessments';
import { PROBLEM_BY_ID } from '@/lib/problems';
import { useProgress } from '@/components/progress-provider';
import { isProblemSolved } from '@/lib/selectors';
import { ATTEMPT_KIND, QuizForm, type GradedResult } from '@/components/quiz-runner';
import { Breadcrumbs, DifficultyBadge, LeetCodeLink, PageSkeleton } from '@/components/ui';
import { patternTitle } from '@/lib/patterns';
import { formatDuration } from '@/lib/utils';
import { cn } from '@/lib/utils';

const CodeLab = dynamic(() => import('@/components/code-lab').then((mod) => mod.CodeLab), {
  ssr: false,
  loading: () => <div className="skeleton h-[420px] w-full" aria-hidden />,
});

const MODULE_NAMES: Record<string, string> = Object.fromEntries(MODULES.map((module) => [module.id, module.title]));

interface FinalResult {
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  unsolvedIds: number[];
  solvedCount: number;
}

export function AssessmentRunner({ assessment }: { assessment: Assessment }) {
  const { state, hydrated, recordAttempt } = useProgress();
  const isTimed = assessment.timed;
  const [started, setStarted] = useState(!isTimed);
  const [remaining, setRemaining] = useState<number | null>(isTimed ? assessment.durationMinutes * 60 : null);
  const [expired, setExpired] = useState(false);
  const [submitSignal, setSubmitSignal] = useState(0);
  const [finalResult, setFinalResult] = useState<FinalResult | null>(null);
  const [attemptNumber, setAttemptNumber] = useState(0);
  const finalResultRef = useRef<FinalResult | null>(null);
  finalResultRef.current = finalResult;
  const stateRef = useRef(state);
  stateRef.current = state;

  const problems = useMemo(
    () => assessment.problemIds.map((id) => PROBLEM_BY_ID[id]).filter((problem): problem is Problem => Boolean(problem)),
    [assessment.problemIds],
  );
  const maxScore = assessmentMaxScore(assessment);
  const resultKey = `assessment:${assessment.slug}`;
  const best = state.results[resultKey];
  const modulePassed = assessment.moduleId ? Boolean(state.moduleResults[assessment.moduleId]?.passed) : false;

  // Countdown. Only runs while the assessment has started, is timed, and has not been graded.
  useEffect(() => {
    if (!isTimed || !started || finalResult) return;
    if (remaining === null || remaining <= 0) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => (value === null ? null : Math.max(0, value - 1)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isTimed, started, finalResult, remaining]);

  // Expiry: auto-submit the quiz; problem-only assessments are graded by the effect below.
  useEffect(() => {
    if (remaining !== 0 || expired) return;
    setExpired(true);
    if (assessment.questions.length > 0) {
      setSubmitSignal((value) => value + 1);
    }
  }, [remaining, expired, assessment.questions.length]);

  const gradeWithQuiz = useCallback(
    (quiz: GradedResult) => {
      if (finalResultRef.current) return;
      const solvedProblems = assessment.problemIds.filter((id) => isProblemSolved(stateRef.current, id));
      const unsolvedIds = assessment.problemIds.filter((id) => !solvedProblems.includes(id));
      const score = quiz.score + solvedProblems.length;
      const total = assessment.questions.length + assessment.problemIds.length;
      const percent = total > 0 ? Math.round((score / total) * 100) : 0;
      const passed = total > 0 && percent >= assessment.passPercent;
      const result: FinalResult = { score, total, percent, passed, unsolvedIds, solvedCount: solvedProblems.length };
      setFinalResult(result);
      finalResultRef.current = result;
      recordAttempt({
        key: resultKey,
        kind: ATTEMPT_KIND[assessment.kind] ?? 'quick',
        refId: assessment.moduleId ?? assessment.slug,
        title: assessment.title,
        score,
        total,
        passed,
        wrong: quiz.wrong,
        breakdown: quiz.breakdown,
        moduleNames: MODULE_NAMES,
      });
    },
    [assessment, recordAttempt, resultKey],
  );

  const gradeProblemOnly = useCallback(() => {
    if (finalResultRef.current) return;
    const solvedProblems = assessment.problemIds.filter((id) => isProblemSolved(stateRef.current, id));
    const unsolvedIds = assessment.problemIds.filter((id) => !solvedProblems.includes(id));
    const score = solvedProblems.length;
    const total = assessment.problemIds.length;
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    const passed = total > 0 && percent >= assessment.passPercent;
    const result: FinalResult = { score, total, percent, passed, unsolvedIds, solvedCount: score };
    setFinalResult(result);
    finalResultRef.current = result;
    recordAttempt({
      key: resultKey,
      kind: ATTEMPT_KIND[assessment.kind] ?? 'quick',
      refId: assessment.moduleId ?? assessment.slug,
      title: assessment.title,
      score,
      total,
      passed,
      wrong: [],
      breakdown: {},
      moduleNames: MODULE_NAMES,
    });
  }, [assessment, recordAttempt, resultKey]);

  // Auto-grade a problem-only assessment when the timer runs out.
  useEffect(() => {
    if (expired && assessment.questions.length === 0 && started && !finalResultRef.current) {
      gradeProblemOnly();
    }
  }, [expired, assessment.questions.length, started, gradeProblemOnly]);

  if (!hydrated) return <PageSkeleton />;

  const start = () => {
    setStarted(true);
    setExpired(false);
  };

  const retake = () => {
    setFinalResult(null);
    finalResultRef.current = null;
    setAttemptNumber((value) => value + 1);
    setExpired(false);
    setSubmitSignal(0);
    if (isTimed) {
      setStarted(false);
      setRemaining(assessment.durationMinutes * 60);
    }
  };

  const timerDanger = remaining !== null && remaining <= 60;

  return (
    <div className="page">
      <Breadcrumbs items={[{ label: 'Assessments', href: '/assessments' }, { label: assessment.title }]} />

      <header className="card card-pad">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/assessments" className="chip chip-violet">
                <ArrowLeft size={11} aria-hidden /> All assessments
              </Link>
              <span className="chip">{assessment.moduleId ? `Module ${MODULE_BY_ID[assessment.moduleId]?.order} test` : assessment.kind.replace('-', ' ')}</span>
              <span className="chip">Pass mark {assessment.passPercent}%</span>
              {best?.passed || modulePassed ? (
                <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Passed before{best?.bestTotal ? ` · best ${best.bestScore}/${best.bestTotal}` : ''}</span>
              ) : best ? (
                <span className="chip chip-amber">Best so far {best.bestScore}/{best.bestTotal}</span>
              ) : null}
            </div>
            <h1 className="h1 mt-3">{assessment.title}</h1>
            <p className="lead mt-2 max-w-3xl">{assessment.description}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[0.76rem] text-[var(--muted)]">
              <span className="chip"><FileCheck2 size={12} aria-hidden /> {assessment.questions.length} questions</span>
              <span className="chip"><Flag size={12} aria-hidden /> {assessment.problemIds.length} coding problems</span>
              <span className="chip"><Clock size={12} aria-hidden /> {assessment.durationMinutes} min {isTimed ? '· timed' : '· untimed'}</span>
              <span className="chip">{maxScore} points total</span>
            </div>
          </div>
          {isTimed && started && !finalResult ? (
            <div
              className={cn(
                'rounded-2xl border px-4 py-3 text-center',
                timerDanger ? 'border-red-400/35 bg-red-400/[0.08]' : 'border-[var(--line)] bg-[var(--sand-soft)]',
              )}
              role="timer"
              aria-live="off"
            >
              <p className="flex items-center justify-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-[var(--muted)]">
                <Timer size={12} aria-hidden /> Time remaining
              </p>
              <p className={cn('mt-1 font-mono text-2xl font-bold tracking-tight', timerDanger ? 'text-red-200' : 'text-[var(--text)]')}>
                {formatDuration(remaining ?? 0)}
              </p>
              {expired ? <p className="mt-1 text-[0.72rem] font-semibold text-red-200">Time is up · auto-submitted</p> : null}
            </div>
          ) : null}
        </div>
      </header>

      {!started ? (
        <section className="card glow-ring mt-5 p-6 text-center sm:p-9">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-violet-400/30 bg-violet-400/10 text-violet-200">
            <Timer size={24} aria-hidden />
          </span>
          <h2 className="h2 mt-4">This is a timed assessment</h2>
          <p className="mx-auto mt-2 max-w-xl text-[0.9rem] leading-relaxed text-[var(--muted)]">
            You have {assessment.durationMinutes} minutes. The countdown starts when you press Start. When time runs out,
            your current answers are submitted automatically. Coding problems can be opened in the Python lab and are
            scored when you press Submit inside the lab and all tests pass.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button type="button" className="btn btn-primary btn-lg" onClick={start}>
              <Play size={16} aria-hidden /> Start timed assessment
            </button>
            <Link href="/assessments" className="btn btn-lg">Back to assessments</Link>
          </div>
          <p className="mt-4 text-[0.76rem] text-[var(--faint)]">
            Refreshing the page restarts the timer because nothing is stored on a server. Take the assessment in one
            sitting.
          </p>
        </section>
      ) : (
        <div className="mt-5 space-y-5">
          {assessment.questions.length > 0 ? (
            <section className="card card-pad">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="eyebrow">Part 1 · Questions</p>
                  <h2 className="h2 mt-1">{assessment.questions.length} questions · {assessment.passPercent}% needed overall</h2>
                  <p className="mt-1 text-[0.84rem] text-[var(--muted)]">
                    Answer every question before submitting. Unanswered questions are counted as wrong if the timer runs
                    out. Each question is worth 1 point.
                  </p>
                </div>
                {expired ? <span className="chip chip-red"><AlertTriangle size={11} aria-hidden /> Time is up</span> : null}
              </div>
              <QuizForm
                key={`${assessment.slug}:${attemptNumber}`}
                questions={assessment.questions}
                submitLabel={`Submit assessment (${assessment.questions.length} questions + ${assessment.problemIds.length} coding)`}
                onSubmit={gradeWithQuiz}
                submitSignal={submitSignal}
              />
            </section>
          ) : null}

          {problems.length > 0 ? (
            <section className="card card-pad">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="eyebrow">{assessment.questions.length > 0 ? 'Part 2' : 'Part 1'} · Coding problems</p>
                  <h2 className="h2 mt-1">
                    {problems.length} problem{problems.length === 1 ? '' : 's'} · solved problems add points
                  </h2>
                  <p className="mt-1 max-w-3xl text-[0.84rem] leading-relaxed text-[var(--muted)]">
                    Open the workspace, write your solution, and press <span className="font-semibold text-[var(--body)]">Submit</span>{' '}
                    in the lab. A problem counts as solved only after every test, including hidden tests, passes. A
                    problem you already solved earlier also counts.
                  </p>
                </div>
                <Link href={`/problems/${problems[0]?.slug ?? ''}`} className="btn btn-sm">
                  Open first problem page <ArrowRight size={12} aria-hidden />
                </Link>
              </div>

              <ol className="space-y-4">
                {problems.map((problem, index) => {
                  const solved = isProblemSolved(state, problem.id);
                  return (
                    <li key={problem.id} className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[0.74rem] text-[var(--faint)]">{index + 1}.</span>
                        <span className="font-mono text-[0.72rem] text-[var(--faint)]">#{problem.id}</span>
                        <Link href={`/problems/${problem.slug}`} className="text-[0.98rem] font-semibold text-[var(--text)] transition hover:text-violet-200">
                          {problem.title}
                        </Link>
                        <DifficultyBadge difficulty={problem.difficulty} />
                        {solved ? (
                          <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Solved · counts as 1 point</span>
                        ) : (
                          <span className="chip chip-amber">Not solved yet · 0 points</span>
                        )}
                        <Link href={`/patterns#${problem.patterns[0] ?? ''}`} className="chip ml-auto">
                          {patternTitle(problem.patterns[0] ?? '')}
                        </Link>
                      </div>
                      <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--muted)]">{problem.summary}</p>
                      <div className="mt-2">
                        <LeetCodeLink slug={problem.slug} label={`LeetCode #${problem.id}`} />
                      </div>

                      {finalResult ? null : (
                        <details className="group mt-3 rounded-xl border border-[var(--line)] bg-[var(--sand-soft)]">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-[0.82rem] font-semibold text-[var(--body)]">
                            <span>Python lab · {solved ? 're-solve or inspect' : 'open workspace'}</span>
                            <ChevronDown size={15} className="transition group-open:rotate-180" aria-hidden />
                          </summary>
                          <div className="border-t border-[var(--line)] p-3">
                            <CodeLab
                              labId={`assessment:${assessment.slug}:problem:${problem.id}`}
                              title={`${problem.id}. ${problem.title}`}
                              harness={problem.harness}
                              starter={problem.starter}
                              tests={problem.tests}
                              hints={problem.hints}
                              editorHeight={340}
                              problem={{ id: problem.id, slug: problem.slug, title: problem.title, moduleId: problem.moduleId }}
                            />
                          </div>
                        </details>
                      )}
                    </li>
                  );
                })}
              </ol>

              {assessment.questions.length === 0 && !finalResult ? (
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-4">
                  <button type="button" className="btn btn-primary btn-lg" onClick={gradeProblemOnly}>
                    <Flag size={15} aria-hidden /> Finish and grade assessment
                  </button>
                  <span className="text-[0.8rem] text-[var(--muted)]">
                    {problems.filter((problem) => isProblemSolved(state, problem.id)).length} of {problems.length} problems are solved.
                    {expired ? ' Time is up.' : ''}
                  </span>
                </div>
              ) : null}
            </section>
          ) : null}

          {finalResult ? (
            <section
              role="status"
              className={cn(
                'card card-pad border',
                finalResult.passed ? 'border-emerald-400/35 bg-emerald-400/[0.06]' : 'border-amber-400/35 bg-amber-400/[0.06]',
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="eyebrow">Assessment result</p>
                  <h2 className="h1 mt-1">
                    {finalResult.score} / {finalResult.total} · {finalResult.percent}%{' '}
                    {finalResult.passed ? '· Passed' : `· Pass mark is ${assessment.passPercent}%`}
                  </h2>
                  <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-[var(--body)]">
                    {finalResult.passed
                      ? assessment.kind === 'module-test' && assessment.moduleId
                        ? `Module ${MODULE_BY_ID[assessment.moduleId]?.order} test passed. Your best score is saved on the module hub.`
                        : assessment.slug === 'final-assessment'
                          ? 'You passed the final 90-day assessment. That is the full program complete: keep your skills warm with revision and re-solves.'
                          : 'Passed. Review any explanations you missed, then keep the momentum with your next task.'
                      : 'Not passed yet. Read every explanation, clear the related revision items, then retake the assessment. A failed attempt locks nothing.'}
                  </p>
                  <p className="mt-2 text-[0.82rem] text-[var(--muted)]">
                    Questions correct: {finalResult.score - finalResult.solvedCount} / {assessment.questions.length} · Coding
                    problems solved: {finalResult.solvedCount} / {assessment.problemIds.length}
                  </p>
                  {finalResult.unsolvedIds.length > 0 ? (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-[0.8rem] font-semibold text-amber-100">Unsolved problems:</span>
                      {finalResult.unsolvedIds.map((id) => {
                        const problem = PROBLEM_BY_ID[id];
                        return problem ? (
                          <Link key={id} href={`/problems/${problem.slug}`} className="chip chip-amber transition hover:border-amber-300/60">
                            {problem.title} <ArrowRight size={11} aria-hidden />
                          </Link>
                        ) : null;
                      })}
                    </div>
                  ) : null}
                  {assessment.kind === 'module-test' && assessment.moduleId && finalResult.passed ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link href="/learn" className="btn btn-primary btn-sm">Go to modules <ArrowRight size={13} aria-hidden /></Link>
                    </div>
                  ) : null}
                </div>
                <div className="flex shrink-0 flex-col gap-2">
                  <button type="button" className="btn btn-sm" onClick={retake}>
                    <RotateCcw size={13} aria-hidden /> Start a new attempt
                  </button>
                  <Link href="/assessments" className="btn btn-sm">All assessments</Link>
                </div>
              </div>
            </section>
          ) : null}

          {!finalResult && assessment.questions.length > 0 ? (
            <p className="flex items-start gap-1.5 text-[0.78rem] leading-relaxed text-[var(--faint)]">
              <AlertTriangle size={13} className="mt-0.5 shrink-0" aria-hidden />
              Grading only happens when you submit the questions. If you want a coding problem to count, solve and submit it
              in the lab before submitting the questions. {expired ? 'The timer has ended; the assessment is being graded.' : ''}
            </p>
          ) : null}
        </div>
      )}

      {assessment.kind === 'final' && assessment.slug !== 'final-assessment' ? (
        <p className="mt-4 text-center text-[0.76rem] text-[var(--faint)]">
          {assessment.slug === 'revision-test'
            ? 'Use the revision test whenever you want a fresh cumulative check. It does not change any module test result.'
            : 'This cumulative test does not change any module test result.'}
        </p>
      ) : null}
    </div>
  );
}
