'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Eye,
  LayoutGrid,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import type { Lesson, Module, Pattern, Problem } from '@/lib/types';
import type { VisualizerId } from '@/lib/visualizers';
import { moduleTestSlug, MODULES } from '@/lib/curriculum';
import { patternTitle } from '@/lib/patterns';
import { visualizerTitle } from '@/lib/module-content';
import { useProgress } from '@/components/progress-provider';
import { isProblemSolved } from '@/lib/selectors';
import { DifficultyBadge, LeetCodeLink, PageSkeleton, ProgressBar } from '@/components/ui';
import { PatternShowcase } from '@/components/pattern-showcase';
import { VisualizerLoader } from '@/components/visualizers/visualizer-loader';

export function ModuleHub({
  module,
  lessons,
  patterns,
  problems,
  visualizers,
}: {
  module: Module;
  lessons: Lesson[];
  patterns: Pattern[];
  problems: Problem[];
  visualizers: VisualizerId[];
}) {
  const { state, hydrated } = useProgress();
  if (!hydrated) return <PageSkeleton />;

  const completed = lessons.filter((lesson) => Boolean(state.completedLessons[lesson.slug])).length;
  const percent = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
  const solved = problems.filter((problem) => isProblemSolved(state, problem.id)).length;
  const testResult = state.moduleResults[module.id];
  const previous = MODULES.find((item) => item.order === module.order - 1);
  const next = MODULES.find((item) => item.order === module.order + 1);

  return (
    <div className="page space-y-6">
      <section className="card beach-hero relative overflow-hidden p-5 sm:p-7">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[var(--sun)]/30 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[var(--sea)]/20 blur-3xl" aria-hidden />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/learn" className="chip chip-violet"><ArrowLeft size={11} aria-hidden /> All modules</Link>
            <span className="chip chip-amber">Module {module.order} of 15</span>
            {testResult?.passed ? (
              <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Test passed {testResult.bestScore}/{testResult.bestTotal}</span>
            ) : null}
          </div>
          <h1 className="h1 mt-4">{module.title}</h1>
          <p className="lead mt-2 max-w-3xl">{module.description}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-[0.78rem] text-[var(--muted)]">
            <span className="chip"><BookOpen size={12} aria-hidden /> {lessons.length} lessons</span>
            <span className="chip"><Brain size={12} aria-hidden /> {patterns.length} patterns</span>
            <span className="chip"><LayoutGrid size={12} aria-hidden /> {visualizers.length} visualizers</span>
            <span className="chip"><Code2 size={12} aria-hidden /> {problems.length} problems</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {lessons[0] ? (
              <Link href={`/learn/${lessons[0].slug}`} className="btn btn-primary btn-lg">
                <PlayCircle size={16} aria-hidden /> Start learning
              </Link>
            ) : null}
            <Link href={`/assessments/${moduleTestSlug(module)}`} className="btn btn-lg">
              <ShieldCheck size={15} aria-hidden /> {testResult?.passed ? 'Retake module test' : 'Take module test'}
            </Link>
            <a href="#patterns" className="btn btn-lg"><Brain size={15} aria-hidden /> Patterns for this topic</a>
            <a href="#visualizers" className="btn btn-lg"><Eye size={15} aria-hidden /> Visualize the method</a>
            <a href="#problems" className="btn btn-lg"><Code2 size={15} aria-hidden /> Practise problems</a>
          </div>
          <div className="mt-5 max-w-xl">
            <div className="mb-1.5 flex items-center justify-between text-[0.74rem] text-[var(--muted)]">
              <span>Lesson progress</span>
              <span>{completed} / {lessons.length} lessons completed</span>
            </div>
            <ProgressBar value={percent} label={`${module.shortTitle} lesson completion`} />
          </div>
          <details className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3.5 py-2.5 text-[0.85rem] text-[var(--body)]">
            <summary className="cursor-pointer font-semibold">What you will be able to do</summary>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {module.outcomes.map((outcome, index) => (
                <li key={index} className="flex items-start gap-1.5">
                  <Circle size={6} className="mt-2 shrink-0 fill-[var(--primary)] text-[var(--primary)]" aria-hidden />
                  {outcome}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section id="lessons" className="card card-pad scroll-mt-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="eyebrow">Step 1 · Understand the topic</p>
            <h2 className="h2 mt-1">Lessons in this module</h2>
          </div>
          <span className="text-[0.78rem] text-[var(--muted)]">Open any lesson in any order. Nothing is locked.</span>
        </div>
        <ul className="mt-4 grid gap-2.5 md:grid-cols-2">
          {lessons.map((lesson, index) => {
            const done = Boolean(state.completedLessons[lesson.slug]);
            return (
              <li key={lesson.slug}>
                <Link
                  href={`/learn/${lesson.slug}`}
                  className="flex h-full items-start gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3.5 py-3 transition hover:border-[var(--line-strong)] hover:bg-[var(--primary-soft)]"
                >
                  {done ? (
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[var(--accent-strong)]" aria-hidden />
                  ) : (
                    <PlayCircle size={17} className="mt-0.5 shrink-0 text-[var(--primary)]" aria-hidden />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.9rem] font-semibold leading-snug text-[var(--text)]">
                      {index + 1}. {lesson.title}
                    </span>
                    <span className="mt-1 block text-[0.8rem] leading-relaxed text-[var(--muted)]">{lesson.summary}</span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-2 text-[0.72rem] text-[var(--faint)]">
                      <span className="inline-flex items-center gap-1"><Clock size={11} aria-hidden /> {lesson.minutes} min</span>
                      {done ? <span className="text-[var(--accent-strong)]">Completed · {state.completedLessons[lesson.slug].score}/{state.completedLessons[lesson.slug].total}</span> : null}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="patterns" className="scroll-mt-6 space-y-4">
        <div className="card card-pad">
          <p className="eyebrow flex items-center gap-1.5"><Brain size={13} aria-hidden /> Step 2 · Patterns for this topic</p>
          <h2 className="h2 mt-1">Patterns, pseudocode, and how the method moves</h2>
          <p className="mt-1.5 max-w-3xl text-[0.88rem] leading-relaxed text-[var(--muted)]">
            Each pattern below explains what it is, gives the pseudocode, and shows a step-by-step visual trace of the
            method on a small example. Scroll through the trace one step at a time before you read the solution.
          </p>
          {patterns.length > 0 ? (
            <nav aria-label="Patterns in this module" className="mt-3 flex flex-wrap gap-2">
              {patterns.map((pattern) => (
                <a key={pattern.slug} href={`#${pattern.slug}`} className="chip transition hover:border-[var(--line-strong)]">
                  <span className="font-mono text-[0.66rem] text-[var(--faint)]">{String(pattern.order).padStart(2, '0')}</span>
                  {pattern.title}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
        {patterns.length > 0 ? (
          <div className="space-y-5">
            {patterns.map((pattern) => (
              <PatternShowcase key={pattern.slug} pattern={pattern} />
            ))}
          </div>
        ) : (
          <div className="card card-pad text-[0.9rem] text-[var(--muted)]">
            This module builds a foundation rather than a named interview pattern. Use the visualizers and practice
            problems below while you study the lessons.
          </div>
        )}
      </section>

      <section id="visualizers" className="scroll-mt-6 space-y-4">
        <div className="card card-pad">
          <p className="eyebrow flex items-center gap-1.5"><Eye size={13} aria-hidden /> Step 3 · Visualize the method</p>
          <h2 className="h2 mt-1">Interactive simulators for {module.shortTitle}</h2>
          <p className="mt-1.5 max-w-3xl text-[0.88rem] leading-relaxed text-[var(--muted)]">
            Play, pause, step forward and back, change the input, and watch pointers move. Simulators shown here:{' '}
            {visualizers.map((id) => visualizerTitle(id)).join(', ')}.
          </p>
        </div>
        <VisualizerLoader initialCategoryId={visualizers[0]} allowedCategories={visualizers} />
      </section>

      <section id="problems" className="card card-pad scroll-mt-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="eyebrow flex items-center gap-1.5"><Code2 size={13} aria-hidden /> Step 4 · Problem bank for this topic</p>
            <h2 className="h2 mt-1">Practise {module.shortTitle} problems</h2>
          </div>
          <span className="chip chip-green">{solved} / {problems.length} solved</span>
        </div>
        <p className="mt-1.5 text-[0.85rem] text-[var(--muted)]">
          Every problem opens a full Python lab with tests, hints, and its own solution explanation.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {problems.map((problem) => {
            const isSolved = isProblemSolved(state, problem.id);
            return (
              <li key={problem.id} className="flex flex-col rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] p-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[0.72rem] text-[var(--faint)]">#{problem.id}</span>
                  <DifficultyBadge difficulty={problem.difficulty} />
                  {isSolved ? <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Solved</span> : null}
                </div>
                <Link href={`/problems/${problem.slug}`} className="mt-1.5 text-[0.95rem] font-semibold leading-snug text-[var(--text)] transition hover:text-[var(--accent-strong)]">
                  {problem.title}
                </Link>
                <p className="mt-1 line-clamp-2 flex-1 text-[0.82rem] leading-relaxed text-[var(--muted)]">{problem.summary}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {problem.patterns.slice(0, 3).map((pattern) => (
                    <span key={pattern} className="chip">{patternTitle(pattern)}</span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-2.5">
                  <LeetCodeLink slug={problem.slug} label="LeetCode" />
                  <Link href={`/problems/${problem.slug}#lab`} className="btn btn-sm btn-primary">
                    Open Python lab <ArrowRight size={12} aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        {problems.length === 0 ? <p className="mt-3 text-sm text-[var(--muted)]">No problems are linked to this module yet.</p> : null}
      </section>

      <nav aria-label="Module navigation" className="flex flex-col gap-3 pb-6 sm:flex-row sm:justify-between">
        {previous ? (
          <Link href={`/modules/${previous.slug}`} className="card card-hover card-pad flex min-w-0 flex-1 items-center gap-3">
            <ArrowLeft size={17} className="shrink-0 text-[var(--muted)]" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Previous module</span>
              <span className="mt-0.5 block truncate text-[0.88rem] font-semibold">{previous.title}</span>
            </span>
          </Link>
        ) : (
          <span className="hidden flex-1 sm:block" />
        )}
        {next ? (
          <Link href={`/modules/${next.slug}`} className="card card-hover card-pad flex min-w-0 flex-1 items-center justify-end gap-3 text-right">
            <span className="min-w-0">
              <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Next module</span>
              <span className="mt-0.5 block truncate text-[0.88rem] font-semibold">{next.title}</span>
            </span>
            <ArrowRight size={17} className="shrink-0 text-[var(--muted)]" aria-hidden />
          </Link>
        ) : (
          <Link href="/learn" className="card card-hover card-pad flex min-w-0 flex-1 items-center justify-end gap-3 text-right">
            <span>
              <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Last module</span>
              <span className="mt-0.5 block text-[0.88rem] font-semibold">Back to the curriculum</span>
            </span>
            <ArrowRight size={17} className="shrink-0 text-[var(--muted)]" aria-hidden />
          </Link>
        )}
      </nav>
    </div>
  );
}
