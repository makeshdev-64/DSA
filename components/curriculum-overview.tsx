'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, Brain, CheckCircle2, Circle, Clock, Code2, Eye, LayoutGrid, PlayCircle, ShieldCheck } from 'lucide-react';
import { LESSONS, MODULES, moduleTestSlug } from '@/lib/curriculum';
import { modulePatterns, moduleProblems, moduleVisualizers } from '@/lib/module-content';
import { patternTitle } from '@/lib/patterns';
import { useProgress } from '@/components/progress-provider';
import { PageSkeleton, ProgressBar } from '@/components/ui';

export function CurriculumOverview() {
  const { state, hydrated } = useProgress();
  if (!hydrated) return <PageSkeleton />;

  const totalCompleted = LESSONS.filter((lesson) => Boolean(state.completedLessons[lesson.slug])).length;
  const passedTests = MODULES.filter((module) => state.moduleResults[module.id]?.passed).length;

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Curriculum</p>
          <h1 className="h1 mt-1">15 modules · 45 lessons · 16 patterns · 14 visualizers · 72 problems</h1>
          <p className="lead mt-2 max-w-3xl">
            Every module is one place for a topic: lessons first, then the patterns with pseudocode and a visual trace,
            then interactive simulators, then that topic&apos;s problem bank. Open any module or lesson in any order.
          </p>
        </div>
        <Link href="/patterns" className="btn btn-primary">
          <Brain size={15} aria-hidden /> All 16 patterns
        </Link>
      </div>

      <div className="card card-pad">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="h3">Course progress</p>
            <p className="mt-0.5 text-[0.82rem] text-[var(--muted)]">
              {totalCompleted} of {LESSONS.length} lessons complete · {passedTests} of {MODULES.length} module tests passed
            </p>
          </div>
          <span className="font-mono text-sm text-[var(--accent-strong)]">{Math.round((totalCompleted / LESSONS.length) * 100)}%</span>
        </div>
        <ProgressBar className="mt-3" value={(totalCompleted / LESSONS.length) * 100} label="Course lesson completion" />
        <p className="mt-3 text-[0.82rem] leading-relaxed text-[var(--muted)]">
          Lessons, problems, and module tests are always open. A lesson final assessment with 70% or more marks that
          lesson complete and schedules its revision.
        </p>
      </div>

      <ol className="space-y-4">
        {MODULES.map((module) => {
          const lessons = LESSONS.filter((lesson) => lesson.moduleId === module.id);
          const completed = lessons.filter((lesson) => Boolean(state.completedLessons[lesson.slug])).length;
          const testResult = state.moduleResults[module.id];
          const percent = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
          const patterns = modulePatterns(module.id);
          const problems = moduleProblems(module.id);
          const visualizers = moduleVisualizers(module.id);
          return (
            <li key={module.id} id={`module-${module.id}`} className="card card-pad scroll-mt-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3.5">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border text-[0.95rem] font-bold"
                    style={{ borderColor: `color-mix(in srgb, ${module.accent} 45%, transparent)`, backgroundColor: `color-mix(in srgb, ${module.accent} 16%, white)`, color: 'var(--text)' }}
                    aria-hidden
                  >
                    {String(module.order).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="h2">
                        <Link href={`/modules/${module.slug}`} className="transition hover:text-[var(--accent-strong)]">{module.title}</Link>
                      </h2>
                      {testResult?.passed ? (
                        <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Test passed {testResult.bestScore}/{testResult.bestTotal}</span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-[0.86rem] text-[var(--muted)]">{module.tagline}</p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Link href={`/modules/${module.slug}`} className="btn btn-sm btn-primary">
                    Open module hub <ArrowRight size={12} aria-hidden />
                  </Link>
                  <Link href={`/assessments/${moduleTestSlug(module)}`} className="btn btn-sm">
                    <ShieldCheck size={13} aria-hidden /> {testResult?.passed ? 'Retake test' : 'Module test'}
                  </Link>
                </div>
              </div>

              <p className="mt-3 text-[0.88rem] leading-relaxed text-[var(--body)]">{module.description}</p>

              <div className="mt-4 flex flex-wrap gap-2 text-[0.75rem]">
                <span className="chip"><BookOpen size={11} aria-hidden /> {lessons.length} lessons</span>
                <span className="chip"><Brain size={11} aria-hidden /> {patterns.length} patterns</span>
                <span className="chip"><LayoutGrid size={11} aria-hidden /> {visualizers.length} visualizers</span>
                <span className="chip"><Code2 size={11} aria-hidden /> {problems.length} problems</span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <ProgressBar className="flex-1" value={percent} label={`${module.shortTitle} lesson completion`} />
                <span className="w-24 text-right font-mono text-[0.75rem] text-[var(--muted)]">{completed}/{lessons.length} lessons</span>
              </div>

              <ul className="mt-4 grid gap-2 md:grid-cols-2">
                {lessons.map((lesson, index) => {
                  const done = Boolean(state.completedLessons[lesson.slug]);
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={`/learn/${lesson.slug}`}
                        className="flex h-full items-start gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2.5 transition hover:border-[var(--line-strong)] hover:bg-[var(--primary-soft)]"
                      >
                        {done ? (
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--accent-strong)]" aria-hidden />
                        ) : (
                          <PlayCircle size={16} className="mt-0.5 shrink-0 text-[var(--primary)]" aria-hidden />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.85rem] font-semibold leading-snug text-[var(--text)]">
                            {index + 1}. {lesson.title}
                          </span>
                          <span className="mt-1 flex items-center gap-2 text-[0.72rem] text-[var(--faint)]">
                            <Clock size={11} aria-hidden /> {lesson.minutes} min
                            {done ? <span className="text-[var(--accent-strong)]">· completed</span> : null}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {patterns.length > 0 ? (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-[0.72rem] font-semibold uppercase tracking-wider text-[var(--faint)]">Patterns:</span>
                  {patterns.map((pattern) => (
                    <Link key={pattern.slug} href={`/modules/${module.slug}#${pattern.slug}`} className="chip chip-violet transition hover:border-[var(--line-strong)]">
                      {patternTitle(pattern.slug)}
                    </Link>
                  ))}
                </div>
              ) : null}

              <details className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3.5 py-2.5 text-[0.83rem] text-[var(--body)]">
                <summary className="cursor-pointer font-semibold">Module outcomes</summary>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {module.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-1.5">
                      <Circle size={6} className="mt-2 shrink-0 fill-[var(--primary)] text-[var(--primary)]" aria-hidden />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </details>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[0.75rem] text-[var(--muted)]">
                <Link href={`/modules/${module.slug}#patterns`} className="inline-flex items-center gap-1 hover:text-[var(--accent-strong)]"><Brain size={12} aria-hidden /> Patterns &amp; pseudocode</Link>
                <span aria-hidden>·</span>
                <Link href={`/modules/${module.slug}#visualizers`} className="inline-flex items-center gap-1 hover:text-[var(--accent-strong)]"><Eye size={12} aria-hidden /> Visualizers</Link>
                <span aria-hidden>·</span>
                <Link href={`/modules/${module.slug}#problems`} className="inline-flex items-center gap-1 hover:text-[var(--accent-strong)]"><Code2 size={12} aria-hidden /> Problem bank</Link>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
