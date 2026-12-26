'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { Lesson, QuizQuestion } from '@/lib/types';
import { MODULE_BY_ID } from '@/lib/curriculum';
import type { AttemptKind } from '@/lib/progress';
import { useProgress } from '@/components/progress-provider';
import { cn } from '@/lib/utils';

export interface GradedResult {
  score: number;
  total: number;
  passed: boolean;
  percent: number;
  wrong: { questionId: string; lessonSlug: string; moduleId: string; prompt: string }[];
  breakdown: Record<string, { correct: number; total: number }>;
}

interface QuizFormProps {
  questions: QuizQuestion[];
  passPercent?: number;
  submitLabel?: string;
  onSubmit?: (result: GradedResult) => void;
  submitSignal?: number;
  disabled?: boolean;
  onAnsweredChange?: (answered: number, total: number) => void;
}

export function QuizForm({
  questions,
  passPercent,
  submitLabel = 'Submit answers',
  onSubmit,
  submitSignal = 0,
  disabled = false,
  onAnsweredChange,
}: QuizFormProps) {
  const idPrefix = useId();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<GradedResult | null>(null);
  const onSubmitRef = useRef(onSubmit);
  onSubmitRef.current = onSubmit;
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const submittedRef = useRef(submitted);
  submittedRef.current = submitted;

  const answeredCount = questions.filter((question) => answers[question.id] !== undefined).length;
  const unanswered = questions.length - answeredCount;

  useEffect(() => {
    onAnsweredChange?.(answeredCount, questions.length);
  }, [answeredCount, questions.length, onAnsweredChange]);

  const grade = useCallback(
    (force: boolean) => {
      if (submittedRef.current || disabled) return;
      if (!force && Object.keys(answersRef.current).length < questions.length) return;
      const currentAnswers = answersRef.current;
      let score = 0;
      const wrong: GradedResult['wrong'] = [];
      const breakdown: Record<string, { correct: number; total: number }> = {};
      for (const question of questions) {
        const stat = breakdown[question.moduleId] ?? { correct: 0, total: 0 };
        stat.total += 1;
        if (currentAnswers[question.id] === question.answer) {
          score += 1;
          stat.correct += 1;
        } else {
          wrong.push({
            questionId: question.id,
            lessonSlug: question.lessonSlug,
            moduleId: question.moduleId,
            prompt: question.prompt,
          });
        }
        breakdown[question.moduleId] = stat;
      }
      const total = questions.length;
      const percent = total ? Math.round((score / total) * 100) : 0;
      const passed = total > 0 && percent >= (passPercent ?? 0);
      const graded: GradedResult = { score, total, passed, percent, wrong, breakdown };
      setResult(graded);
      setSubmitted(true);
      submittedRef.current = true;
      onSubmitRef.current?.(graded);
    },
    [disabled, passPercent, questions],
  );

  const gradeRef = useRef(grade);
  gradeRef.current = grade;

  // Timed assessments can request an auto-submit by changing submitSignal.
  const lastSignal = useRef(submitSignal);
  useEffect(() => {
    if (submitSignal !== lastSignal.current) {
      lastSignal.current = submitSignal;
      if (submitSignal > 0) gradeRef.current(true);
    }
  }, [submitSignal]);

  const retake = () => {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    submittedRef.current = false;
  };

  if (questions.length === 0) return null;

  return (
    <div>
      <ol className="space-y-4">
        {questions.map((question, index) => {
          const selected = answers[question.id];
          const isCorrect = submitted && selected === question.answer;
          return (
            <li key={question.id} className="card card-pad">
              <fieldset disabled={submitted || disabled}>
                <legend className="mb-3 w-full text-left">
                  <span className="mr-2 text-[0.74rem] font-bold uppercase tracking-wider text-[var(--faint)]">
                    Question {index + 1}
                  </span>
                  <span className="font-semibold leading-relaxed text-[var(--text)]">{question.prompt}</span>
                </legend>
                <div className="grid gap-2">
                  {question.options.map((option, optionIndex) => {
                    const inputId = `${idPrefix}-${question.id}-${optionIndex}`;
                    const checked = selected === optionIndex;
                    const showCorrect = submitted && optionIndex === question.answer;
                    const showWrong = submitted && checked && optionIndex !== question.answer;
                    return (
                      <label
                        key={inputId}
                        htmlFor={inputId}
                        className={cn(
                          'flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 text-sm leading-relaxed transition',
                          checked
                            ? 'border-violet-400/50 bg-violet-400/[0.09] text-[var(--text)]'
                            : 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--body)] hover:border-[var(--line-strong)] hover:bg-[var(--sand-tint)]',
                          showCorrect && 'border-emerald-400/50 bg-emerald-400/[0.09]',
                          showWrong && 'border-red-400/50 bg-red-400/[0.09]',
                          (submitted || disabled) && 'cursor-default',
                        )}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name={`${idPrefix}-${question.id}`}
                          value={optionIndex}
                          checked={checked}
                          onChange={() => setAnswers((previous) => ({ ...previous, [question.id]: optionIndex }))}
                          className="mt-1 h-4 w-4 shrink-0 accent-violet-500"
                        />
                        <span className="flex-1">
                          <span className="mr-1.5 font-mono text-[0.72rem] text-[var(--faint)]">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          {option}
                          {showCorrect ? (
                            <span className="ml-2 inline-flex items-center gap-1 text-[0.72rem] font-semibold text-emerald-300">
                              <CheckCircle2 size={13} aria-hidden /> Correct answer
                            </span>
                          ) : null}
                          {showWrong ? (
                            <span className="ml-2 inline-flex items-center gap-1 text-[0.72rem] font-semibold text-red-300">
                              <XCircle size={13} aria-hidden /> Your answer
                            </span>
                          ) : null}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {submitted ? (
                <div
                  className={cn(
                    'mt-3 rounded-xl border px-3 py-2.5 text-[0.83rem] leading-relaxed',
                    isCorrect
                      ? 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-100'
                      : 'border-amber-400/25 bg-amber-400/[0.06] text-amber-50',
                  )}
                >
                  <span className="font-semibold">{isCorrect ? 'Correct. ' : 'Not quite. '}</span>
                  {question.explanation}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      {submitted && result ? (
        <div
          role="status"
          className={cn(
            'mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3.5',
            passPercent === undefined
              ? 'border-violet-400/30 bg-violet-400/[0.07]'
              : result.passed
                ? 'border-emerald-400/30 bg-emerald-400/[0.07]'
                : 'border-amber-400/30 bg-amber-400/[0.07]',
          )}
        >
          <div>
            <p className="text-sm font-bold text-[var(--text)]">
              Score: {result.score} / {result.total} ({result.percent}%)
              {passPercent !== undefined ? (result.passed ? ' · Passed' : ` · Pass mark is ${passPercent}%`) : ''}
            </p>
            <p className="mt-0.5 text-[0.8rem] text-[var(--muted)]">
              {passPercent === undefined
                ? 'Review the explanations below before you continue.'
                : result.passed
                  ? 'Good work. Read every explanation, then move on.'
                  : 'Read the explanations for the questions you missed. They are added to your revision queue.'}
            </p>
          </div>
          <button type="button" onClick={retake} className="btn btn-sm" disabled={disabled}>
            <RotateCcw size={13} aria-hidden />
            Try again
          </button>
        </div>
      ) : null}

      {!submitted ? (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => grade(false)} className="btn btn-primary" disabled={disabled || unanswered > 0}>
            {submitLabel}
          </button>
          {unanswered > 0 ? (
            <span className="text-[0.8rem] text-[var(--muted)]">
              Answer {unanswered} more {unanswered === 1 ? 'question' : 'questions'} to submit.
            </span>
          ) : (
            <span className="text-[0.8rem] text-[var(--muted)]">All questions answered. Submit when ready.</span>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function KnowledgeCheck({ questions }: { questions: QuizQuestion[] }) {
  return (
    <div className="card card-pad">
      <div className="mb-4">
        <p className="eyebrow">Knowledge check</p>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Three quick checks. This is practice: answers are not graded, but read every explanation.
        </p>
      </div>
      <QuizForm questions={questions} submitLabel="Check my answers" />
    </div>
  );
}

const ATTEMPT_KIND: Record<string, AttemptKind> = {
  'module-test': 'module-test',
  weekly: 'weekly',
  mixed: 'mixed',
  mock: 'mock',
  final: 'final',
  'timed-coding': 'coding',
};

export function LessonFinalAssessment({ lesson }: { lesson: Lesson }) {
  const { state, hydrated, recordAttempt } = useProgress();
  const completed = state.completedLessons[lesson.slug];
  const moduleName = MODULE_BY_ID[lesson.moduleId]?.title ?? lesson.moduleId;

  const handleGraded = (result: GradedResult) => {
    recordAttempt({
      key: `lesson:${lesson.slug}`,
      kind: 'lesson',
      refId: lesson.slug,
      title: lesson.title,
      score: result.score,
      total: result.total,
      passed: result.passed,
      wrong: result.wrong,
      breakdown: result.breakdown,
      moduleNames: { [lesson.moduleId]: moduleName },
    });
  };

  return (
    <div className="card card-pad">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow">Final assessment</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Five questions. Score 70% or more to complete the lesson and start its revision schedule.
          </p>
        </div>
        {hydrated && completed ? (
          <span className="chip chip-green">
            <CheckCircle2 size={13} aria-hidden /> Completed · {completed.score}/{completed.total}
          </span>
        ) : (
          <span className="chip">Not completed yet</span>
        )}
      </div>
      <QuizForm
        key={lesson.slug}
        questions={lesson.finalAssessment}
        passPercent={70}
        submitLabel="Submit final assessment"
        onSubmit={handleGraded}
      />
    </div>
  );
}

export { ATTEMPT_KIND };
