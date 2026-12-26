'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Lightbulb,
  ListTree,
  Sparkles,
  Star,
  Target,
  Timer,
  TriangleAlert,
} from 'lucide-react';
import type { Problem } from '@/lib/types';
import { MODULE_BY_ID } from '@/lib/curriculum';
import { PROBLEM_BY_ID } from '@/lib/problems';
import { patternTitle } from '@/lib/patterns';
import { useProgress } from '@/components/progress-provider';
import { isProblemSolved } from '@/lib/selectors';
import { Breadcrumbs, DifficultyBadge, LeetCodeLink, ProgressBar } from '@/components/ui';
import { CodeLab } from '@/components/code-lab';
import { PythonCodeBlock } from '@/components/python-code';
import { InlineText } from '@/components/lesson-view';

export function ProblemDetail({ problem, isDaily = false }: { problem: Problem; isDaily?: boolean }) {
  const { state, hydrated, toggleBookmarkKey } = useProgress();
  const companyNote = problem.companyNote;
  const solved = hydrated && isProblemSolved(state, problem.id);
  const attempted = hydrated ? Boolean(state.problemProgress[`problem:${problem.id}`]?.attempted) : false;
  const bookmarkKey = `problem:${problem.id}`;
  const bookmarked = state.bookmarks.includes(bookmarkKey);
  const mod = MODULE_BY_ID[problem.moduleId];
  const related = problem.relatedIds.map((id) => PROBLEM_BY_ID[id]).filter(Boolean);

  return (
    <div className="page">
      <Breadcrumbs items={[{ label: 'Problem bank', href: '/problems' }, { label: `#${problem.id} ${problem.title}` }]} />

      <header className="card card-pad">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip chip-violet">Module {mod?.order} · {mod?.shortTitle}</span>
          <DifficultyBadge difficulty={problem.difficulty} />
          <span className="chip">Stage {problem.stage}</span>
          {problem.interviewPick ? <span className="chip chip-amber"><Star size={11} aria-hidden /> Interview favourite</span> : null}
          {isDaily ? <span className="chip chip-cyan"><Sparkles size={11} aria-hidden /> Daily challenge</span> : null}
          {solved ? <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Solved</span> : null}
          {!solved && attempted ? <span className="chip">Attempted</span> : null}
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
        <h1 className="h1 mt-3">
          <span className="mr-2 font-mono text-[0.6em] font-medium text-[var(--faint)]">#{problem.id}</span>
          {problem.title}
        </h1>
        <p className="lead mt-2 max-w-4xl">{problem.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <LeetCodeLink slug={problem.slug} label={`LeetCode #${problem.id}`} />
          <a href="#lab" className="btn btn-primary btn-sm ml-auto">
            <Target size={14} aria-hidden /> Open Python lab
          </a>
        </div>
      </header>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <section className="card card-pad">
            <p className="eyebrow">Problem statement (original summary)</p>
            <p className="body-text mt-2">{problem.summary}</p>
            <div className="mt-4 space-y-2.5">
              {problem.examples.map((example, index) => (
                <div key={index} className="rounded-xl border border-[var(--line)] bg-[var(--sand-soft)] p-3.5">
                  <p className="text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Example {index + 1}</p>
                  <div className="mt-1.5 space-y-1 font-mono text-[0.8rem] leading-relaxed">
                    <p><span className="text-[var(--muted)]">Input: </span><span className="break-all text-[var(--text)]">{example.input}</span></p>
                    <p><span className="text-[var(--muted)]">Output: </span><span className="break-all text-emerald-200">{example.output}</span></p>
                    {example.explanation ? (
                      <p className="font-sans text-[0.8rem] text-[var(--muted)]"><span className="font-semibold">Explanation: </span>{example.explanation}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
            <p className="eyebrow mt-5">Constraints</p>
            <ul className="mt-2 space-y-1.5">
              {problem.constraints.map((constraint, index) => (
                <li key={index} className="flex items-start gap-2 text-[0.86rem] text-[var(--body)]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" aria-hidden />
                  <span><InlineText text={constraint} /></span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.76rem] leading-relaxed text-[var(--faint)]">
              This is an original summary written for DSA Mastery 90, not a copy of the LeetCode statement. Use the
              LeetCode link for the official wording and to submit there. This lab uses an equivalent Python signature
              with a test harness.
            </p>
            {companyNote ? (
              <p className="mt-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.05] px-3 py-2 text-[0.8rem] text-amber-100/85">
                {companyNote}
              </p>
            ) : null}
          </section>

          <section className="card card-pad">
            <p className="eyebrow flex items-center gap-1.5"><ListTree size={13} aria-hidden /> Approaches</p>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
                <p className="text-[0.7rem] font-bold uppercase tracking-wider text-amber-300">Brute force first</p>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--body)]">{problem.bruteForce.idea}</p>
                <p className="mt-3 font-mono text-[0.78rem] text-amber-200/85">{problem.bruteForce.complexity}</p>
              </div>
              <div className="rounded-2xl border border-violet-400/25 bg-violet-400/[0.055] p-4">
                <p className="text-[0.7rem] font-bold uppercase tracking-wider text-violet-300">Optimized approach</p>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--body)]">{problem.optimized.idea}</p>
                <p className="mt-3 font-mono text-[0.78rem] text-violet-200/85">{problem.optimized.complexity}</p>
              </div>
            </div>
            <ol className="mt-4 space-y-2">
              {problem.optimized.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-[var(--body)]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-violet-400/30 bg-violet-400/10 text-[0.66rem] font-bold text-violet-200">
                    {index + 1}
                  </span>
                  <span><InlineText text={step} /></span>
                </li>
              ))}
            </ol>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2 rounded-xl border border-[var(--line)] px-3 py-2.5">
                <Timer size={15} className="mt-0.5 shrink-0 text-violet-300" aria-hidden />
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Time</p>
                  <p className="font-mono text-[0.85rem] text-[var(--text)]">{problem.complexity.time}</p>
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-xl border border-[var(--line)] px-3 py-2.5">
                <Clock size={15} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden />
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Space</p>
                  <p className="font-mono text-[0.85rem] text-[var(--text)]">{problem.complexity.space}</p>
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-[0.83rem] leading-relaxed text-[var(--muted)]">{problem.complexity.why}</p>

            <div className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] p-3.5">
              <p className="flex items-center gap-1.5 text-[0.8rem] font-semibold text-[var(--text)]"><Lightbulb size={14} className="text-amber-300" aria-hidden /> Hints (try the lab first)</p>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[0.85rem] leading-relaxed text-[var(--muted)]">
                {problem.hints.map((hint, index) => (
                  <li key={index}><InlineText text={hint} /></li>
                ))}
              </ol>
            </div>
          </section>

          <section id="lab" className="scroll-mt-6">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="eyebrow">Python lab</p>
                <h2 className="h2 mt-1">Solve it, run the tests, submit</h2>
              </div>
              <span className="text-[0.78rem] text-[var(--muted)]">
                Write your own solution first. The reference solution stays in the explanation only.
              </span>
            </div>
            <CodeLab
              labId={`problem:${problem.id}`}
              title={`${problem.id}. ${problem.title}`}
              harness={problem.harness}
              starter={problem.starter}
              tests={problem.tests}
              hints={problem.hints}
              editorHeight={400}
              problem={{ id: problem.id, slug: problem.slug, title: problem.title, moduleId: problem.moduleId, isDailyChallenge: isDaily }}
            />
            <p className="mt-3 flex items-start gap-1.5 text-[0.76rem] leading-relaxed text-[var(--faint)]">
              <TriangleAlert size={13} className="mt-0.5 shrink-0" aria-hidden />
              Run executes only the visible tests. Submit executes all tests, including hidden ones, and only a fully
              passing submit marks the problem solved. Every run goes to the isolated Judge0 service; nothing executes in
              your browser or on the site server.
            </p>

            <details className="card card-pad mt-4">
              <summary className="cursor-pointer text-[0.88rem] font-semibold text-[var(--text)]">
                Reference Python solution (open only after a real attempt)
              </summary>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--muted)]">
                This is one clean solution that passes every test. Read it after you have tried, and compare its structure
                with yours. The {problem.optimized.steps.length} approach steps above explain each move.
              </p>
              <div className="mt-3">
                <PythonCodeBlock code={problem.solution} title={`${problem.title} · reference solution`} />
              </div>
            </details>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="card card-pad xl:sticky xl:top-6">
            <p className="eyebrow">Your progress</p>
            <div className="mt-3 space-y-2.5 text-[0.84rem]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--muted)]">Status</span>
                <span className={solved ? 'chip chip-green' : attempted ? 'chip chip-amber' : 'chip'}>
                  {solved ? 'Solved' : attempted ? 'Attempted' : 'Not started'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--muted)]">Attempts</span>
                <span className="font-mono text-[0.8rem]">{hydrated ? state.problemProgress[`problem:${problem.id}`]?.attempts ?? 0 : 0}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--muted)]">Hints used</span>
                <span className="font-mono text-[0.8rem]">{hydrated && state.problemProgress[`problem:${problem.id}`]?.usedHints ? 'Yes' : 'No'}</span>
              </div>
              {solved && hydrated && state.problemProgress[`problem:${problem.id}`]?.solvedAt ? (
                <p className="text-[0.74rem] text-[var(--faint)]">
                  First solved {new Date(state.problemProgress[`problem:${problem.id}`].solvedAt as string).toLocaleDateString()}
                </p>
              ) : null}
            </div>
            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[0.72rem] text-[var(--muted)]">
                <span>Interview pick score</span>
                <span>{problem.interviewPick ? 'High value' : 'Good builder'}</span>
              </div>
              <ProgressBar value={problem.interviewPick ? 88 : 60} label="Interview relevance" />
            </div>

            <div className="mt-5 border-t border-[var(--line)] pt-4">
              <p className="eyebrow">Patterns</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {problem.patterns.map((pattern) => (
                  <Link key={pattern} href={`/patterns#${pattern}`} className="chip chip-violet transition hover:border-violet-300/60">
                    {patternTitle(pattern)}
                  </Link>
                ))}
              </div>
            </div>

            {related.length > 0 ? (
              <div className="mt-5 border-t border-[var(--line)] pt-4">
                <p className="eyebrow">Related problems</p>
                <ul className="mt-2 space-y-1.5">
                  {related.map((item) => (
                    <li key={item.id}>
                      <Link href={`/problems/${item.slug}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[0.82rem] text-[var(--body)] transition hover:bg-[var(--sand-tint)] hover:text-[var(--text)]">
                        <span className="min-w-0 truncate">
                          <span className="mr-1.5 font-mono text-[0.7rem] text-[var(--faint)]">#{item.id}</span>
                          {item.title}
                        </span>
                        <ArrowRight size={13} className="shrink-0 text-[var(--faint)]" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
              <Link href="/problems" className="btn btn-sm"><ArrowLeft size={13} aria-hidden /> All problems</Link>
              <Link href={`/learn#module-${problem.moduleId}`} className="btn btn-sm">Module lessons</Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
