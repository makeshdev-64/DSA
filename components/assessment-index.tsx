'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Timer,
} from 'lucide-react';
import { MODULES, moduleTestSlug } from '@/lib/curriculum';
import { ALL_ASSESSMENTS, ASSESSMENT_BY_SLUG, assessmentMaxScore } from '@/lib/assessments';
import { getWeekModuleIds } from '@/lib/schedule';
import { useProgress } from '@/components/progress-provider';
import { PageSkeleton, ProgressBar } from '@/components/ui';
import type { Assessment } from '@/lib/types';
import { cn } from '@/lib/utils';

const KIND_LABEL: Record<Assessment['kind'], string> = {
  'module-test': 'Module test',
  weekly: 'Weekly assessment',
  'timed-coding': 'Timed coding',
  mixed: 'Mixed challenge',
  mock: 'Mock interview',
  final: 'Cumulative test',
};

function assessmentStatus(assessment: Assessment, state: ReturnType<typeof useProgress>['state']) {
  const result = state.results[`assessment:${assessment.slug}`];
  const moduleResult = assessment.moduleId ? state.moduleResults[assessment.moduleId] : undefined;
  const passed = Boolean(result?.passed || moduleResult?.passed);
  const bestScore = result?.bestScore ?? moduleResult?.bestScore ?? 0;
  const bestTotal = result?.bestTotal ?? moduleResult?.bestTotal ?? 0;
  return { passed, bestScore, bestTotal, attempts: result?.attempts ?? 0 };
}

export function AssessmentIndex() {
  const { state, hydrated } = useProgress();
  if (!hydrated) return <PageSkeleton />;

  const moduleTests = MODULES.map((module) => ({
    module,
    assessment: ASSESSMENT_BY_SLUG[moduleTestSlug(module)],
  }));
  const weekTests = getWeekModuleIds();
  const weekly = ALL_ASSESSMENTS.filter((assessment) => assessment.kind === 'weekly');
  const modulePassed = moduleTests.filter((item) => state.moduleResults[item.module.id]?.passed).length;
  const weeklyPassed = weekly.filter((assessment) => assessmentStatus(assessment, state).passed).length;
  const capstones = ALL_ASSESSMENTS.filter((assessment) => !['module-test', 'weekly'].includes(assessment.kind));
  const capstonesPassed = capstones.filter((assessment) => assessmentStatus(assessment, state).passed).length;

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Assessments &amp; challenges</p>
          <h1 className="h1 mt-1">Test any topic whenever you are ready</h1>
          <p className="lead mt-2 max-w-3xl">
            Every module test is open. Score 70% or more to mark that module&apos;s test as passed; nothing is locked if
            you score lower. Weekly tests, timed coding, mock interviews, revision tests, and the final 90-day assessment
            check that skills stick.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip chip-green">{modulePassed}/15 module tests passed</span>
          <span className="chip">{weeklyPassed}/12 weekly tests passed</span>
          <span className="chip chip-violet">{capstonesPassed}/{capstones.length} capstones passed</span>
        </div>
      </div>

      <section className="card card-pad">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="h3">Module test progress</p>
            <p className="mt-0.5 text-[0.82rem] text-[var(--muted)]">
              {modulePassed} of 15 passed. Every test can be retaken as often as you need; your best score is kept.
            </p>
          </div>
          <span className="chip chip-green"><CheckCircle2 size={12} aria-hidden /> All module tests open</span>
        </div>
        <ProgressBar className="mt-3" value={(modulePassed / 15) * 100} label="Module tests passed" />
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <p className="eyebrow flex items-center gap-1.5"><ShieldCheck size={13} aria-hidden /> End-of-topic tests</p>
            <h2 className="h2 mt-1">Module tests</h2>
          </div>
          <span className="text-[0.78rem] text-[var(--muted)]">Pass mark: 70%</span>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {moduleTests.map(({ module, assessment }) => {
            if (!assessment) return null;
            const status = assessmentStatus(assessment, state);
            return (
              <li key={module.id} className="card card-pad flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <span className="chip chip-violet">Module {module.order}</span>
                  {status.passed ? (
                    <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Passed</span>
                  ) : (
                    <span className="chip">Not passed</span>
                  )}
                </div>
                <h3 className="mt-2.5 text-[0.97rem] font-semibold leading-snug text-[var(--text)]">{module.shortTitle} test</h3>
                <p className="mt-1 flex-1 text-[0.82rem] leading-relaxed text-[var(--muted)]">
                  {assessment.questions.length} questions + {assessment.problemIds.length} coding problem
                  {assessmentMaxScore(assessment) !== 1 ? 's' : ''} · {assessment.durationMinutes} min
                </p>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
                  {status.bestTotal > 0 ? (
                    <span className="font-mono text-[0.76rem] text-[var(--muted)]">Best {status.bestScore}/{status.bestTotal}</span>
                  ) : (
                    <span className="text-[0.75rem] text-[var(--faint)]">Best score appears here</span>
                  )}
                  <Link href={`/assessments/${assessment.slug}`} className={cn('btn btn-sm', !status.passed && 'btn-primary')}>
                    {status.passed ? 'Retake' : 'Start test'} <ArrowRight size={12} aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <p className="eyebrow flex items-center gap-1.5"><CalendarClock size={13} aria-hidden /> Weekly checkpoints</p>
            <h2 className="h2 mt-1">Weekly assessments</h2>
          </div>
          <span className="text-[0.78rem] text-[var(--muted)]">Timed · 15 min · mixed questions + 1 problem</span>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {weekly.map((assessment) => {
            const week = assessment.week ?? 0;
            const status = assessmentStatus(assessment, state);
            const moduleNames = (weekTests[week] ?? []).map((id) => MODULES.find((module) => module.id === id)?.shortTitle).filter(Boolean);
            return (
              <li key={assessment.slug} className="card card-pad">
                <div className="flex items-start justify-between gap-2">
                  <span className="chip">Week {week}</span>
                  {status.passed ? (
                    <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Passed</span>
                  ) : status.attempts > 0 ? (
                    <span className="chip chip-amber">Best {status.bestScore}/{status.bestTotal}</span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-[0.95rem] font-semibold text-[var(--text)]">Week {week} assessment</h3>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-[var(--muted)]">
                  {moduleNames.length > 0 ? `Covers ${moduleNames.join(', ')}.` : 'Covers the lessons from this week.'}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
                  <span className="flex items-center gap-1 text-[0.74rem] text-[var(--faint)]"><Clock size={12} aria-hidden /> 15 min · timed</span>
                  <Link href={`/assessments/${assessment.slug}`} className={cn('btn btn-sm', !status.passed && 'btn-primary')}>
                    {status.passed ? 'Retake' : status.attempts > 0 ? 'Try again' : 'Start'} <ArrowRight size={12} aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <div className="mb-3">
          <p className="eyebrow flex items-center gap-1.5"><Sparkles size={13} aria-hidden /> Challenges &amp; capstones</p>
          <h2 className="h2 mt-1">Timed coding, mock interviews, revision, and final</h2>
          <p className="mt-1.5 max-w-3xl text-[0.86rem] text-[var(--muted)]">
            These do not lock anything, so use them whenever you want a realistic check. Each includes coding problems
            that open in the Python lab; only fully solved problems count toward the score.
          </p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {capstones.map((assessment) => {
            const status = assessmentStatus(assessment, state);
            const max = assessmentMaxScore(assessment);
            return (
              <li key={assessment.slug} className="card card-pad flex flex-col">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="chip chip-violet">{KIND_LABEL[assessment.kind]}</span>
                  {status.passed ? (
                    <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Passed</span>
                  ) : status.attempts > 0 ? (
                    <span className="chip chip-amber">Best {status.bestScore}/{status.bestTotal}</span>
                  ) : (
                    <span className="chip">Not attempted</span>
                  )}
                </div>
                <h3 className="mt-2.5 text-[1rem] font-semibold leading-snug text-[var(--text)]">{assessment.title}</h3>
                <p className="mt-1.5 flex-1 text-[0.84rem] leading-relaxed text-[var(--muted)]">{assessment.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="chip"><Clock size={11} aria-hidden /> {assessment.durationMinutes} min</span>
                  {assessment.questions.length > 0 ? <span className="chip"><FileCheck2 size={11} aria-hidden /> {assessment.questions.length} questions</span> : null}
                  {assessment.problemIds.length > 0 ? <span className="chip"><Timer size={11} aria-hidden /> {assessment.problemIds.length} coding</span> : null}
                  <span className="chip">{max} points</span>
                  <span className="chip">Pass {assessment.passPercent}%</span>
                </div>
                <div className="mt-4 flex items-center justify-end border-t border-[var(--line)] pt-3">
                  <Link href={`/assessments/${assessment.slug}`} className="btn btn-primary btn-sm">
                    {status.attempts > 0 ? 'Open again' : 'Start assessment'} <ArrowRight size={13} aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4 text-[0.82rem] leading-relaxed text-[var(--muted)]">
        <span className="font-semibold text-[var(--body)]">How scoring works: </span>
        each question is worth 1 point and each linked coding problem is worth 1 point when you have marked it solved
        with a fully passing submit. A module test passes at 70% or more. Missed questions are added to your spaced
        revision queue automatically, and every attempt is saved in this browser only.
      </div>
    </div>
  );
}
