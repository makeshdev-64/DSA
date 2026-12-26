'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useMemo } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Code2,
  Flame,
  ListChecks,
  Sparkles,
  Target,
} from 'lucide-react';
import { getDayTask } from '@/lib/schedule';
import { MODULE_BY_ID } from '@/lib/curriculum';
import { dailyQuizKey, getDailyChallenge, getDailyQuiz } from '@/lib/daily';
import { localDateKey } from '@/lib/progress';
import { getDashboardStats, isProblemSolved } from '@/lib/selectors';
import { useProgress } from '@/components/progress-provider';
import { DifficultyBadge, LeetCodeLink, PageSkeleton, ProgressBar } from '@/components/ui';
import { QuizForm } from '@/components/quiz-runner';
import { patternTitle } from '@/lib/patterns';
import { formatMinutes } from '@/lib/utils';

const CodeLab = dynamic(() => import('@/components/code-lab').then((mod) => mod.CodeLab), {
  ssr: false,
  loading: () => <div className="skeleton h-[420px] w-full" aria-hidden />,
});

export function DailyHub() {
  const { state, hydrated, recordAttempt } = useProgress();
  const todayKey = localDateKey();
  const stats = useMemo(() => getDashboardStats(state, new Date()), [state]);
  const quiz = useMemo(() => getDailyQuiz(todayKey), [todayKey]);
  const challenge = useMemo(() => getDailyChallenge(todayKey), [todayKey]);
  const task = getDayTask(stats.currentDay);

  if (!hydrated) return <PageSkeleton />;

  const quizKey = dailyQuizKey(todayKey);
  const quizResult = state.results[quizKey];
  const challengeDone = Boolean(state.dailyChallenge[todayKey]?.solved) || (challenge ? isProblemSolved(state, challenge.id) : false);
  const maxSeconds = Math.max(1, ...stats.lastSevenDays.map((day) => day.seconds));

  const handleQuizGraded = (result: {
    score: number;
    total: number;
    passed: boolean;
    wrong: { questionId: string; lessonSlug: string; moduleId: string; prompt: string }[];
    breakdown: Record<string, { correct: number; total: number }>;
  }) => {
    recordAttempt({
      key: quizKey,
      kind: 'daily',
      refId: todayKey,
      title: `Daily quiz · ${todayKey}`,
      score: result.score,
      total: result.total,
      passed: result.passed,
      wrong: result.wrong,
      breakdown: result.breakdown,
    });
  };

  const taskHref = task?.lessonSlug ? `/learn/${task.lessonSlug}` : task?.assessmentSlug ? `/assessments/${task.assessmentSlug}` : '/revision';

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Daily session · {todayKey}</p>
          <h1 className="h1 mt-1">Today’s quiz, challenge, and plan</h1>
          <p className="lead mt-2 max-w-3xl">
            One short quiz, one coding challenge, and a clear next task. Five quiz questions rotate deterministically each
            day; the coding challenge is fixed for the date, so everyone practising today gets the same one.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip chip-amber"><Flame size={12} aria-hidden /> {stats.currentStreak}-day streak</span>
          <span className="chip"><Clock size={12} aria-hidden /> {formatMinutes(stats.todaySeconds)} today</span>
          {quizResult ? <span className="chip chip-green">Quiz best {quizResult.bestScore}/{quizResult.bestTotal}</span> : null}
        </div>
      </div>

      <section className="card card-pad">
        <div className="grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)]">
          <div>
            <p className="eyebrow">Today’s plan · Day {stats.currentDay} of 90</p>
            <h2 className="h2 mt-1">{task ? task.title : 'Review and consolidate'}</h2>
            <p className="mt-1.5 text-[0.88rem] leading-relaxed text-[var(--muted)]">
              {task?.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {task?.minutes ? <span className="chip"><Clock size={12} aria-hidden /> {task.minutes} min</span> : null}
              {task?.moduleId && MODULE_BY_ID[task.moduleId] ? <span className="chip">{MODULE_BY_ID[task.moduleId]?.shortTitle}</span> : null}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={taskHref} className="btn btn-primary">
                Go to planned task <ArrowRight size={14} aria-hidden />
              </Link>
              <Link href="/learn" className="btn"><ListChecks size={14} aria-hidden /> Curriculum</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="eyebrow">Study target</p>
              <span className="font-mono text-[0.78rem] text-cyan-200">{stats.dailyPercent}%</span>
            </div>
            <ProgressBar className="mt-2" value={stats.dailyPercent} label="Daily study target" />
            <p className="mt-2 text-[0.78rem] text-[var(--muted)]">
              {formatMinutes(stats.todaySeconds)} of {formatMinutes(stats.dailyTargetSeconds)} active today
            </p>
            <div className="mt-4 flex h-20 items-end gap-1.5" role="img" aria-label="Study minutes over the last seven days">
              {stats.lastSevenDays.map((day, index) => {
                const height = Math.max(5, Math.round((day.seconds / maxSeconds) * 100));
                const isToday = index === stats.lastSevenDays.length - 1;
                return (
                  <div key={day.dateKey} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1" title={`${day.dateKey}: ${formatMinutes(day.seconds)}`}>
                    <div className={isToday ? 'w-full rounded-t bg-cyan-400' : 'w-full rounded-t bg-[var(--line-strong)]'} style={{ height: `${height}%` }} />
                    <span className={isToday ? 'text-[0.62rem] font-bold text-cyan-200' : 'text-[0.62rem] text-[var(--faint)]'}>{day.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <section className="card card-pad">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="eyebrow flex items-center gap-1.5"><CalendarCheck size={13} aria-hidden /> Daily quiz · 5 questions</p>
              <h2 className="h2 mt-1">Warm up your recall</h2>
              <p className="mt-1 text-[0.84rem] leading-relaxed text-[var(--muted)]">
                Questions come from all modules. Missed questions enter your revision queue. Pass mark: 60% (3 of 5).
              </p>
            </div>
            {quizResult ? (
              <span className={quizResult.passed ? 'chip chip-green' : 'chip chip-amber'}>
                Best {quizResult.bestScore}/{quizResult.bestTotal}
              </span>
            ) : (
              <span className="chip">Not attempted today</span>
            )}
          </div>
          <QuizForm
            key={todayKey}
            questions={quiz}
            passPercent={60}
            submitLabel="Submit daily quiz"
            onSubmit={handleQuizGraded}
          />
        </section>

        <section className="space-y-5">
          {challenge ? (
            <div className="card card-pad">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="eyebrow flex items-center gap-1.5"><Sparkles size={13} aria-hidden /> Daily coding challenge</p>
                  <h2 className="h2 mt-1">
                    <span className="mr-1.5 font-mono text-[0.72em] font-medium text-[var(--faint)]">#{challenge.id}</span>
                    {challenge.title}
                  </h2>
                </div>
                {challengeDone ? <span className="chip chip-green"><CheckCircle2 size={12} aria-hidden /> Solved today</span> : <span className="chip chip-cyan"><Target size={12} aria-hidden /> One problem</span>}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <DifficultyBadge difficulty={challenge.difficulty} />
                {challenge.patterns.slice(0, 2).map((pattern) => (
                  <span key={pattern} className="chip">{patternTitle(pattern)}</span>
                ))}
              </div>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[var(--muted)]">{challenge.summary}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <LeetCodeLink slug={challenge.slug} label={`LeetCode #${challenge.id}`} />
                <Link href={`/problems/${challenge.slug}?daily=${challenge.id}`} className="btn btn-sm">
                  Open full problem page <ArrowRight size={13} aria-hidden />
                </Link>
              </div>
            </div>
          ) : null}

          <div className="card card-pad">
            <p className="eyebrow">How the daily session fits</p>
            <ul className="mt-2 space-y-2 text-[0.85rem] leading-relaxed text-[var(--body)]">
              <li className="flex gap-2"><span className="text-violet-300">1.</span> Finish the planned lesson or module test first while your focus is fresh.</li>
              <li className="flex gap-2"><span className="text-violet-300">2.</span> Take the daily quiz. Read every explanation, even for correct answers.</li>
              <li className="flex gap-2"><span className="text-violet-300">3.</span> Attempt the daily challenge without hints. Submit all tests to mark it solved.</li>
              <li className="flex gap-2"><span className="text-violet-300">4.</span> Clear due revision items on the <Link href="/revision" className="font-semibold text-violet-300 underline underline-offset-2">revision page</Link>.</li>
            </ul>
          </div>
        </section>
      </div>

      {challenge ? (
        <section id="challenge-lab" className="scroll-mt-6">
          <div className="mb-3">
            <p className="eyebrow flex items-center gap-1.5"><Code2 size={13} aria-hidden /> Daily challenge lab</p>
            <h2 className="h2 mt-1">Solve today’s challenge here</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              The lab records this solve toward today’s daily challenge and your problem bank progress.
            </p>
          </div>
          <CodeLab
            key={`${todayKey}:${challenge.id}`}
            labId={`daily:${todayKey}:problem:${challenge.id}`}
            title={`${challenge.id}. ${challenge.title}`}
            harness={challenge.harness}
            starter={challenge.starter}
            tests={challenge.tests}
            hints={challenge.hints}
            editorHeight={380}
            problem={{ id: challenge.id, slug: challenge.slug, title: challenge.title, moduleId: challenge.moduleId, isDailyChallenge: true }}
          />
        </section>
      ) : null}
    </div>
  );
}
