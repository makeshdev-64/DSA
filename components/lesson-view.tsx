'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  Quote,
  Target,
  Timer,
  TriangleAlert,
} from 'lucide-react';
import type { Lesson } from '@/lib/types';
import { MODULE_BY_ID, getAdjacentLessons } from '@/lib/curriculum';
import { PROBLEM_BY_ID } from '@/lib/problems';
import { modulePatterns, moduleVisualizers, visualizerTitle } from '@/lib/module-content';
import { PatternShowcase } from '@/components/pattern-showcase';
import { VisualizerLoader } from '@/components/visualizers/visualizer-loader';
import { useProgress } from '@/components/progress-provider';
import { isProblemSolved } from '@/lib/selectors';
import { DifficultyBadge, ProgressBar } from '@/components/ui';
import { PythonCodeBlock } from '@/components/python-code';
import { KnowledgeCheck, LessonFinalAssessment } from '@/components/quiz-runner';
import { cn } from '@/lib/utils';

const ExerciseCard = dynamic(() => import('@/components/exercise-card').then((mod) => mod.ExerciseCard), {
  ssr: false,
  loading: () => <div className="skeleton h-20 w-full" aria-hidden />,
});

const SECTIONS = [
  { id: 'objectives', label: 'Objectives' },
  { id: 'explanation', label: 'Explanation' },
  { id: 'patterns', label: 'Patterns & pseudocode' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'visual', label: 'Lesson trace' },
  { id: 'walkthrough', label: 'Walkthrough' },
  { id: 'code', label: 'Python code' },
  { id: 'complexity', label: 'Complexity' },
  { id: 'mistakes', label: 'Common mistakes' },
  { id: 'recognize', label: 'Recognition' },
  { id: 'knowledge-check', label: 'Knowledge check' },
  { id: 'exercises', label: 'Guided exercises' },
  { id: 'practice', label: 'Practice problems' },
  { id: 'final-assessment', label: 'Final assessment' },
];

/** Renders `code` spans from backtick-marked lesson text without using raw HTML. */
export function InlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          return (
            <code key={index} className="inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

function VisualStepper({ lesson }: { lesson: Lesson }) {
  const [index, setIndex] = useState(0);
  const steps = lesson.visual.steps;
  const step = steps[Math.min(index, steps.length - 1)];
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.8rem] font-semibold text-[var(--text)]">{lesson.visual.caption}</p>
        <span className="chip chip-cyan">
          Step {Math.min(index + 1, steps.length)} / {steps.length}
        </span>
      </div>
      <div className="mt-4 min-h-[92px] rounded-xl border border-violet-400/20 bg-violet-400/[0.06] p-4" aria-live="polite">
        <p className="text-[0.7rem] font-bold uppercase tracking-wider text-violet-300">{step.label}</p>
        <p className="mt-1.5 text-[0.92rem] leading-relaxed text-[var(--text)]">
          <InlineText text={step.text} />
        </p>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" aria-hidden>
          {steps.map((item, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              tabIndex={-1}
              onClick={() => setIndex(dotIndex)}
              className={cn(
                'h-2 rounded-full transition-all',
                dotIndex === index ? 'w-6 bg-violet-400' : 'w-2 bg-[var(--line-strong)] hover:bg-[var(--line-strong)]',
              )}
              aria-label={`Go to step ${dotIndex + 1}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" className="btn btn-sm" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0}>
            <ChevronLeft size={14} aria-hidden /> Back
          </button>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => setIndex((value) => Math.min(steps.length - 1, value + 1))}
            disabled={index >= steps.length - 1}
          >
            Next <ChevronRight size={14} aria-hidden />
          </button>
        </div>
      </div>
      <ol className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-3 text-[0.8rem] text-[var(--muted)]">
        {steps.map((item, itemIndex) => (
          <li key={itemIndex} className={cn('flex gap-2 rounded-lg px-2 py-1', itemIndex === index && 'bg-[var(--sand-tint)] text-[var(--body)]')}>
            <button type="button" className="flex w-full gap-2 text-left" onClick={() => setIndex(itemIndex)}>
              <span className="font-mono text-[0.7rem] text-[var(--faint)]">{itemIndex + 1}.</span>
              <span>
                <span className="font-semibold">{item.label}: </span>
                {item.text}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function LessonView({ lesson }: { lesson: Lesson }) {
  const { state, hydrated, toggleBookmarkKey } = useProgress();
  const mod = MODULE_BY_ID[lesson.moduleId];
  const { previous, next } = getAdjacentLessons(lesson.slug);
  const completed = hydrated ? state.completedLessons[lesson.slug] : undefined;
  const bookmarkKey = `lesson:${lesson.slug}`;
  const bookmarked = state.bookmarks.includes(bookmarkKey);
  const lessonNumber = mod?.lessonSlugs.indexOf(lesson.slug) ?? -1;
  const patterns = modulePatterns(lesson.moduleId);
  const visualizers = moduleVisualizers(lesson.moduleId);
  const moduleHref = mod ? `/modules/${mod.slug}` : '/learn';

  return (
    <div className="page">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0 space-y-6">
          <header className="card card-pad">
            <div className="flex flex-wrap items-center gap-2">
              <Link href={moduleHref} className="chip chip-violet">
                Module {mod?.order} · {mod?.shortTitle}
              </Link>
              <Link href={`${moduleHref}#patterns`} className="chip">
                Topic patterns, visualizers &amp; problems
              </Link>
              <span className="chip">
                <Clock size={12} aria-hidden /> {lesson.minutes} min
              </span>
              {lessonNumber >= 0 ? (
                <span className="chip">
                  Lesson {lessonNumber + 1} of {mod?.lessonSlugs.length ?? 0}
                </span>
              ) : null}
              {hydrated && completed ? (
                <span className="chip chip-green">
                  <CheckCircle2 size={12} aria-hidden /> Completed · {completed.score}/{completed.total}
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => toggleBookmarkKey(bookmarkKey)}
                className="btn btn-sm ml-auto"
                aria-pressed={bookmarked}
              >
                {bookmarked ? <BookmarkCheck size={14} aria-hidden /> : <Bookmark size={14} aria-hidden />}
                {bookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>
            <h1 className="h1 mt-4">{lesson.title}</h1>
            <p className="lead mt-2">{lesson.summary}</p>
            <div className="mt-5">
              <div className="mb-1.5 flex items-center justify-between text-[0.74rem] text-[var(--muted)]">
                <span>Module progress</span>
                <span>
                  {mod?.lessonSlugs.filter((slug) => Boolean(state.completedLessons[slug])).length ?? 0} / {mod?.lessonSlugs.length ?? 0} lessons completed
                </span>
              </div>
              <ProgressBar
                value={
                  mod
                    ? (mod.lessonSlugs.filter((slug) => Boolean(state.completedLessons[slug])).length / mod.lessonSlugs.length) * 100
                    : 0
                }
                label="Module lesson completion"
              />
            </div>
            <nav aria-label="Lesson sections" className="mt-5 flex gap-1.5 overflow-x-auto pb-1 hide-scrollbar xl:hidden">
              {SECTIONS.map((section) => (
                <a key={section.id} href={`#${section.id}`} className="chip shrink-0 hover:text-[var(--text)]">
                  {section.label}
                </a>
              ))}
            </nav>
          </header>

          <section id="objectives" className="card card-pad scroll-mt-6">
            <p className="eyebrow flex items-center gap-1.5"><Target size={13} aria-hidden /> 1 · Learning objectives</p>
            <ul className="mt-3 grid gap-2.5">
              {lesson.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-2.5 text-[0.92rem] leading-relaxed text-[var(--body)]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-violet-400/30 bg-violet-400/10 text-[0.66rem] font-bold text-violet-200">
                    {index + 1}
                  </span>
                  <span><InlineText text={objective} /></span>
                </li>
              ))}
            </ul>
          </section>

          <section id="explanation" className="card card-pad scroll-mt-6">
            <p className="eyebrow">2 · Beginner-friendly explanation</p>
            <h2 className="h2 mt-1">Understand it from the ground up</h2>
            <div className="prose-dsa mt-3">
              {lesson.beginner.map((paragraph, index) => (
                <p key={index}><InlineText text={paragraph} /></p>
              ))}
            </div>
            {lesson.analogy ? (
              <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">
                <p className="flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-wider text-cyan-300">
                  <Quote size={13} aria-hidden /> 3 · Analogy · {lesson.analogy.title}
                </p>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--body)]"><InlineText text={lesson.analogy.text} /></p>
              </div>
            ) : null}
          </section>

          <section id="patterns" className="scroll-mt-6 space-y-4">
            <div className="card card-pad">
              <p className="eyebrow flex items-center gap-1.5"><Compass size={13} aria-hidden /> Patterns for this topic</p>
              <h2 className="h2 mt-1">Patterns, pseudocode, and the visual trace</h2>
              <p className="mt-1.5 max-w-3xl text-[0.9rem] leading-relaxed text-[var(--muted)]">
                You have seen what {mod?.shortTitle} is about. Now meet the patterns that solve problems in this topic.
                Each card gives the pseudocode and a step-by-step trace of the method before the lesson goes deeper.
              </p>
              {patterns.length > 0 ? (
                <nav aria-label="Patterns in this module" className="mt-3 flex flex-wrap gap-2">
                  {patterns.map((pattern) => (
                    <a key={pattern.slug} href={`#${pattern.slug}`} className="chip transition hover:border-[var(--line-strong)]">
                      {pattern.title}
                    </a>
                  ))}
                </nav>
              ) : null}
              {mod ? (
                <Link href={moduleHref} className="btn btn-sm mt-3">
                  Open the {mod.shortTitle} module hub <ArrowRight size={12} aria-hidden />
                </Link>
              ) : null}
            </div>
            {patterns.length > 0 ? patterns.map((pattern) => <PatternShowcase key={pattern.slug} pattern={pattern} />) : (
              <div className="card card-pad text-[0.9rem] text-[var(--muted)]">
                This lesson builds foundations. The visualizer and practice problems below support the ideas directly.
              </div>
            )}
          </section>

          <section id="simulator" className="card card-pad scroll-mt-6">
            <p className="eyebrow flex items-center gap-1.5"><Eye size={13} aria-hidden /> Visualize the method</p>
            <h2 className="h2 mt-1">Watch {mod?.shortTitle} work step by step</h2>
            <p className="mb-4 mt-1.5 max-w-3xl text-[0.9rem] leading-relaxed text-[var(--muted)]">
              Press Play, or step with Back and Next. Simulators for this topic: {visualizers.map((id) => visualizerTitle(id)).join(', ')}.
            </p>
            <VisualizerLoader initialCategoryId={visualizers[0]} allowedCategories={visualizers} />
          </section>

          <section id="visual" className="card card-pad scroll-mt-6">
            <p className="eyebrow flex items-center gap-1.5"><Eye size={13} aria-hidden /> Lesson trace</p>
            <h2 className="h2 mt-1">Trace it one step at a time</h2>
            <p className="mb-3 mt-1 text-sm text-[var(--muted)]">
              Use Back and Next to move through the trace. Each step shows the exact state change.
            </p>
            <VisualStepper lesson={lesson} />
          </section>

          <section id="walkthrough" className="card card-pad scroll-mt-6">
            <p className="eyebrow">5 · Step-by-step algorithm walkthrough</p>
            <ol className="mt-4 space-y-3">
              {lesson.walkthrough.map((step, index) => (
                <li key={index} className="rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] p-3.5">
                  <p className="text-[0.85rem] font-semibold text-[var(--text)]">
                    <span className="mr-2 text-violet-300">Step {index + 1}</span>
                    {step.title}
                  </p>
                  <p className="mt-1 text-[0.88rem] leading-relaxed text-[var(--body)]"><InlineText text={step.text} /></p>
                </li>
              ))}
            </ol>
          </section>

          <section id="code" className="card card-pad scroll-mt-6">
            <p className="eyebrow">6 · Python implementation</p>
            <h2 className="h2 mb-3 mt-1">{lesson.code.title}</h2>
            <PythonCodeBlock code={lesson.code.code} title="Python 3" />

            <p className="eyebrow mt-6">7 · Line-by-line explanation</p>
            <div className="table-wrap mt-3">
              <table className="table-base">
                <thead>
                  <tr>
                    <th scope="col">Line of code</th>
                    <th scope="col">What it does and why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {lesson.code.lineByLine.map((item, index) => (
                    <tr key={index}>
                      <td className="align-top">
                        <code className="inline-code whitespace-pre-wrap">{item.line}</code>
                      </td>
                      <td className="text-[var(--body)]">{item.explain}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="complexity" className="card card-pad scroll-mt-6">
            <p className="eyebrow flex items-center gap-1.5"><Timer size={13} aria-hidden /> 8 &amp; 9 · Time and space complexity</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-violet-400/20 bg-violet-400/[0.055] p-4">
                <p className="text-[0.7rem] font-bold uppercase tracking-wider text-violet-300">Time complexity</p>
                <p className="mt-1 font-mono text-xl font-bold text-[var(--text)]">{lesson.complexity.time}</p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--body)]">{lesson.complexity.timeWhy}</p>
              </div>
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">
                <p className="text-[0.7rem] font-bold uppercase tracking-wider text-cyan-300">Space complexity</p>
                <p className="mt-1 font-mono text-xl font-bold text-[var(--text)]">{lesson.complexity.space}</p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--body)]">{lesson.complexity.spaceWhy}</p>
              </div>
            </div>
            <p className="mt-3 text-[0.78rem] text-[var(--faint)]">
              Big O describes how work grows as input size grows. See Module 1 for the full definitions of Big O, Big
              Omega, and Big Theta.
            </p>
          </section>

          <section id="mistakes" className="card card-pad scroll-mt-6">
            <p className="eyebrow flex items-center gap-1.5 text-amber-300"><AlertTriangle size={13} aria-hidden /> 10 · Common mistakes</p>
            <ul className="mt-3 space-y-2.5">
              {lesson.mistakes.map((mistake, index) => (
                <li key={index} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-[var(--body)]">
                  <TriangleAlert size={15} className="mt-1 shrink-0 text-amber-300" aria-hidden />
                  <span><InlineText text={mistake} /></span>
                </li>
              ))}
            </ul>
          </section>

          <section id="recognize" className="card card-pad scroll-mt-6">
            <p className="eyebrow flex items-center gap-1.5"><Compass size={13} aria-hidden /> 11 · When to recognize and apply this technique</p>
            <p className="mt-3 text-[0.93rem] leading-relaxed text-[var(--body)]"><InlineText text={lesson.recognize.when} /></p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-[0.72rem] font-bold uppercase tracking-wider text-emerald-300">Signals in the problem</p>
                <ul className="mt-2 space-y-1.5">
                  {lesson.recognize.signals.map((signal, index) => (
                    <li key={index} className="flex items-start gap-2 text-[0.86rem] text-[var(--body)]">
                      <Check size={14} className="mt-1 shrink-0 text-emerald-300" aria-hidden />
                      <span><InlineText text={signal} /></span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-red-400/20 bg-red-400/[0.045] p-3.5">
                <p className="text-[0.72rem] font-bold uppercase tracking-wider text-red-300">When not to use it</p>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[var(--body)]"><InlineText text={lesson.recognize.avoid} /></p>
              </div>
            </div>
          </section>

          <section id="knowledge-check" className="scroll-mt-6">
            <div className="mb-3">
              <p className="eyebrow">12 · Knowledge-check questions</p>
              <h2 className="h2 mt-1">Check your understanding</h2>
            </div>
            <KnowledgeCheck questions={lesson.quiz} />
          </section>

          <section id="exercises" className="scroll-mt-6">
            <div className="mb-3">
              <p className="eyebrow">13 · Guided coding exercises</p>
              <h2 className="h2 mt-1">Write Python, run the tests</h2>
              <p className="mt-1.5 text-sm text-[var(--muted)]">
                Write your own solution first. These labs use the same isolated Python runner as the problem bank.
              </p>
            </div>
            <div className="space-y-3">
              {lesson.exercises.map((exercise, index) => (
                <ExerciseCard key={exercise.id} exercise={exercise} index={index} />
              ))}
            </div>
          </section>

          <section id="practice" className="card card-pad scroll-mt-6">
            <p className="eyebrow">14 · Independent practice problems</p>
            <h2 className="h2 mt-1">Apply it to interview-style problems</h2>
            <p className="mb-4 mt-1.5 text-sm text-[var(--muted)]">
              Solve these without looking at the guided steps. Each opens a full lab with tests, hints, and its own
              solution explanation.
            </p>
            <ul className="space-y-2.5">
              {lesson.practice.map((item) => {
                const problem = PROBLEM_BY_ID[item.problemId];
                if (!problem) return null;
                const solved = hydrated && isProblemSolved(state, problem.id);
                return (
                  <li key={item.problemId} className="rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] p-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[0.72rem] text-[var(--faint)]">#{problem.id}</span>
                      <Link href={`/problems/${problem.slug}`} className="text-[0.92rem] font-semibold text-[var(--text)] transition hover:text-violet-200">
                        {problem.title}
                      </Link>
                      <DifficultyBadge difficulty={problem.difficulty} />
                      {solved ? <span className="chip chip-green"><CheckCircle2 size={12} aria-hidden /> Solved</span> : null}
                      <Link href={`/problems/${problem.slug}`} className="btn btn-sm ml-auto">
                        Open lab <ArrowRight size={13} aria-hidden />
                      </Link>
                    </div>
                    <p className="mt-2 text-[0.85rem] leading-relaxed text-[var(--muted)]"><InlineText text={item.note} /></p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="final-assessment" className="scroll-mt-6">
            <div className="mb-3">
              <p className="eyebrow">15 · Final assessment</p>
              <h2 className="h2 mt-1">Show that you own this lesson</h2>
            </div>
            <LessonFinalAssessment lesson={lesson} />
          </section>

          <nav aria-label="Lesson navigation" className="flex flex-col gap-3 pb-6 sm:flex-row sm:justify-between">
            {previous ? (
              <Link href={`/learn/${previous.slug}`} className="card card-hover card-pad flex min-w-0 flex-1 items-center gap-3">
                <ArrowLeft size={17} className="shrink-0 text-[var(--muted)]" aria-hidden />
                <span className="min-w-0">
                  <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Previous lesson</span>
                  <span className="mt-0.5 block truncate text-[0.88rem] font-semibold">{previous.title}</span>
                </span>
              </Link>
            ) : (
              <span className="hidden flex-1 sm:block" />
            )}
            {next ? (
              <Link href={`/learn/${next.slug}`} className="card card-hover card-pad flex min-w-0 flex-1 items-center justify-end gap-3 text-right">
                <span className="min-w-0">
                  <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Next lesson</span>
                  <span className="mt-0.5 block truncate text-[0.88rem] font-semibold">{next.title}</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-[var(--muted)]" aria-hidden />
              </Link>
            ) : (
              <Link href="/learn" className="card card-hover card-pad flex min-w-0 flex-1 items-center justify-end gap-3 text-right">
                <span>
                  <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Last lesson</span>
                  <span className="mt-0.5 block text-[0.88rem] font-semibold">Back to the curriculum</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-[var(--muted)]" aria-hidden />
              </Link>
            )}
          </nav>
        </div>

        <aside className="hidden xl:block">
          <div className="sticky top-6 space-y-3">
            <div className="card p-3">
              <p className="px-2 py-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">On this page</p>
              <nav aria-label="On this page" className="space-y-0.5">
                {SECTIONS.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className="block rounded-lg px-2 py-1.5 text-[0.79rem] text-[var(--muted)] transition hover:bg-[var(--sand-tint)] hover:text-[var(--text)]">
                    {section.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="card p-3 text-[0.76rem] leading-relaxed text-[var(--muted)]">
              <p className="font-semibold text-[var(--text)]">Pass mark: 70%</p>
              <p className="mt-1">The final assessment completes this lesson. Missed questions enter your revision queue automatically.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
