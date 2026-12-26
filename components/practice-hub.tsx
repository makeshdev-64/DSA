'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import {
  ArrowRight,
  Brain,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Repeat,
  Target,
  X,
} from 'lucide-react';
import { MODULES, MODULE_BY_ID } from '@/lib/curriculum';
import { PROBLEMS, PROBLEM_BY_ID } from '@/lib/problems';
import { patternTitle } from '@/lib/patterns';
import { dailyChallengeHref, getDailyChallenge } from '@/lib/daily';
import { localDateKey } from '@/lib/progress';
import { isProblemSolved, solvedProblemIds, getDashboardStats } from '@/lib/selectors';
import { useProgress } from '@/components/progress-provider';
import { DifficultyBadge, LeetCodeLink, PageSkeleton, ProgressBar } from '@/components/ui';
import type { Difficulty, ModuleId } from '@/lib/types';

const DIFFICULTY_ORDER: Record<Difficulty, number> = { Easy: 0, Medium: 1, Hard: 2 };

export function PracticeHub() {
  const searchParams = useSearchParams();
  const moduleParam = searchParams.get('module') ?? '';
  const selectedModule: ModuleId | null = MODULE_BY_ID[moduleParam] ? (moduleParam as ModuleId) : null;

  const { state, hydrated } = useProgress();
  const todayKey = localDateKey();
  const stats = useMemo(() => getDashboardStats(state, new Date()), [state]);
  const challenge = getDailyChallenge(todayKey);

  const recommended = useMemo(() => {
    const solved = solvedProblemIds(state);
    let base = PROBLEMS.filter((problem) => (selectedModule ? problem.moduleId === selectedModule : true));
    const unsolved = base.filter((problem) => !solved.has(problem.id));
    if (unsolved.length >= 4) base = unsolved;
    return [...base]
      .sort((a, b) => {
        const solvedDelta = Number(solved.has(a.id)) - Number(solved.has(b.id));
        if (solvedDelta !== 0) return solvedDelta;
        const pickDelta = Number(b.interviewPick) - Number(a.interviewPick);
        if (pickDelta !== 0) return pickDelta;
        const difficultyDelta = DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty];
        if (difficultyDelta !== 0) return difficultyDelta;
        return a.id - b.id;
      })
      .slice(0, 9);
  }, [selectedModule, state]);

  if (!hydrated) return <PageSkeleton />;

  const dailyDone = Boolean(state.dailyChallenge[todayKey]?.solved) || (challenge ? isProblemSolved(state, challenge.id) : false);
  const recentSubmissions = state.submissions.slice(0, 6);

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Practice hub</p>
          <h1 className="h1 mt-1">Turn weak spots into solved problems</h1>
          <p className="lead mt-2 max-w-3xl">
            Start with today’s challenge, then pick one recommended problem from your current focus module. Every
            problem opens in the Python lab with tests, progressive hints, and revision scheduling.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/problems" className="btn"><Code2 size={14} aria-hidden /> Full problem bank</Link>
          <Link href="/daily" className="btn"><CalendarCheck size={14} aria-hidden /> Daily session</Link>
        </div>
      </div>

      {challenge ? (
        <section className="card dot-grid card-pad relative overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="eyebrow flex items-center gap-1.5"><CompressIcon /> Today’s challenge · {todayKey}</p>
              <h2 className="h2 mt-1.5">
                <span className="mr-2 font-mono text-[0.75em] font-medium text-[var(--faint)]">#{challenge.id}</span>
                {challenge.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[0.88rem] leading-relaxed text-[var(--muted)]">{challenge.summary}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <DifficultyBadge difficulty={challenge.difficulty} />
                {challenge.patterns.slice(0, 2).map((pattern) => (
                  <span key={pattern} className="chip">{patternTitle(pattern)}</span>
                ))}
                {dailyDone ? <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Solved today</span> : null}
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-2">
              <Link href={dailyChallengeHref(challenge)} className="btn btn-primary">
                {dailyDone ? 'Review challenge' : 'Open challenge'} <ArrowRight size={14} aria-hidden />
              </Link>
              <LeetCodeLink slug={challenge.slug} label={`LeetCode #${challenge.id}`} />
            </div>
          </div>
        </section>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[0.78rem] font-semibold text-[var(--muted)]">Focus module:</span>
        <Link href="/practice" className={selectedModule ? 'chip' : 'chip chip-violet'}>All modules</Link>
        {MODULES.map((module) => (
          <Link
            key={module.id}
            href={`/practice?module=${module.id}`}
            className={selectedModule === module.id ? 'chip chip-violet' : 'chip'}
          >
            {module.order}. {module.shortTitle}
          </Link>
        ))}
      </div>

      {selectedModule ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-400/25 bg-violet-400/[0.06] px-4 py-3">
          <p className="text-[0.86rem] text-[var(--text)]">
            Practising <span className="font-semibold text-[var(--text)]">{MODULE_BY_ID[selectedModule]?.title}</span>
            {' '}· {stats.moduleStats.find((item) => item.module.id === selectedModule)?.percent ?? 0}% of lessons complete
          </p>
          <div className="flex items-center gap-2">
            <Link href={`/problems?module=${selectedModule}`} className="btn btn-sm">Filter the problem bank</Link>
            <Link href="/practice" className="btn btn-sm" aria-label="Clear module filter"><X size={13} aria-hidden /> Clear</Link>
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
        <section className="card card-pad">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="eyebrow">Recommended next</p>
              <h2 className="h2 mt-0.5">{selectedModule ? `Problems for ${MODULE_BY_ID[selectedModule]?.shortTitle}` : 'Interview picks and pattern builders'}</h2>
            </div>
            <Target size={17} className="text-[var(--muted)]" aria-hidden />
          </div>
          <p className="mt-1.5 text-[0.83rem] text-[var(--muted)]">
            Unsolved problems come first, then interview favourites, then easier problems. Solve one fully; do not skim.
          </p>
          <ul className="mt-4 space-y-2.5">
            {recommended.map((problem) => {
              const solved = isProblemSolved(state, problem.id);
              const attempts = state.problemProgress[`problem:${problem.id}`]?.attempts ?? 0;
              return (
                <li key={problem.id} className="rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] p-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[0.72rem] text-[var(--faint)]">#{problem.id}</span>
                    <Link href={`/problems/${problem.slug}`} className="text-[0.93rem] font-semibold text-[var(--text)] transition hover:text-violet-200">
                      {problem.title}
                    </Link>
                    <DifficultyBadge difficulty={problem.difficulty} />
                    {solved ? <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Solved</span> : attempts > 0 ? <span className="chip chip-amber">Attempted</span> : null}
                    <Link href={`/problems/${problem.slug}#lab`} className="btn btn-sm btn-primary ml-auto">
                      {solved ? 'Re-solve' : 'Open lab'} <ArrowRight size={12} aria-hidden />
                    </Link>
                  </div>
                  <p className="mt-1.5 line-clamp-1 text-[0.82rem] text-[var(--muted)]">{problem.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {problem.patterns.slice(0, 3).map((pattern) => (
                      <span key={pattern} className="chip">{patternTitle(pattern)}</span>
                    ))}
                    <span className="chip">Module {MODULE_BY_ID[problem.moduleId]?.order}</span>
                  </div>
                </li>
              );
            })}
          </ul>
          {recommended.length === 0 ? (
            <p className="mt-4 text-[0.85rem] text-[var(--muted)]">No problems are mapped to this module yet. Choose another module.</p>
          ) : null}
        </section>

        <div className="space-y-5">
          <section className="card card-pad">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="eyebrow">Spaced repetition</p>
                <h2 className="h2 mt-0.5">Due revision</h2>
              </div>
              <Link href="/revision" className="btn btn-sm">Open <ArrowRight size={12} aria-hidden /></Link>
            </div>
            {stats.dueRevision.length === 0 ? (
              <p className="mt-3 text-[0.84rem] leading-relaxed text-[var(--muted)]">
                Your queue is clear. Missed quiz questions, hinted solves, and weak topics appear here on their due date.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {stats.dueRevision.slice(0, 4).map((item) => (
                  <li key={item.id} className="rounded-xl border border-amber-400/20 bg-amber-400/[0.04] px-3 py-2.5">
                    <p className="line-clamp-2 text-[0.83rem] font-medium text-[var(--text)]">{item.label}</p>
                    <p className="mt-1 text-[0.7rem] text-amber-200/70">Due {item.dueAt} · {item.reason}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card card-pad">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="eyebrow">Diagnostics</p>
                <h2 className="h2 mt-0.5">Weak topics</h2>
              </div>
              <Brain size={17} className="text-[var(--muted)]" aria-hidden />
            </div>
            {stats.weakTopics.length === 0 ? (
              <p className="mt-3 text-[0.84rem] leading-relaxed text-[var(--muted)]">
                No weak topics detected yet. Accuracy below 70% over at least three questions flags a module here.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {stats.weakTopics.map((topic) => (
                  <li key={topic.moduleId}>
                    <div className="flex items-center justify-between gap-2 text-[0.84rem]">
                      <span className="font-medium text-[var(--text)]">{topic.title}</span>
                      <span className="font-mono text-[0.75rem] text-amber-200">{topic.accuracy}%</span>
                    </div>
                    <ProgressBar className="mt-1.5" value={topic.accuracy} label={`${topic.title} accuracy`} />
                    <Link href={`/practice?module=${topic.moduleId}`} className="mt-1.5 inline-flex items-center gap-1 text-[0.76rem] font-semibold text-violet-300 hover:text-violet-200">
                      Practise this topic <ArrowRight size={12} aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card card-pad">
            <p className="eyebrow">Recent lab activity</p>
            <h2 className="h2 mt-0.5">Latest submissions</h2>
            {recentSubmissions.length === 0 ? (
              <p className="mt-3 text-[0.84rem] leading-relaxed text-[var(--muted)]">
                No submissions yet. Run your first problem and the result will be saved in this browser.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {recentSubmissions.map((entry) => {
                  const match = /^problem:(\d+)$/.exec(entry.problemId);
                  const problem = match ? PROBLEM_BY_ID[Number(match[1])] : undefined;
                  return (
                    <li key={entry.id} className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2">
                      <div className="min-w-0">
                        <p className="truncate text-[0.82rem] font-medium text-[var(--text)]">
                          {problem ? problem.title : entry.problemId}
                        </p>
                        <p className="text-[0.7rem] text-[var(--faint)]">
                          {entry.mode === 'submit' ? 'Submit' : 'Run'} · {entry.passedCount}/{entry.total} tests · {new Date(entry.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={entry.passed ? 'chip chip-green' : 'chip chip-amber'}>
                        {entry.passed ? 'Passed' : 'Tried'}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function CompressIcon() {
  return <Repeat size={13} aria-hidden />;
}
