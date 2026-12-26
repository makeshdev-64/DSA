'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  CalendarCheck,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Flame,
  ListChecks,
  Repeat,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { DailyTask } from '@/lib/types';
import { MODULE_BY_ID } from '@/lib/curriculum';
import { getDayTask, getSchedule, TOTAL_DAYS } from '@/lib/schedule';
import type { ProgressState } from '@/lib/progress';
import { useProgress } from '@/components/progress-provider';
import { getDashboardStats } from '@/lib/selectors';
import { PageSkeleton, ProgressBar, StatCard } from '@/components/ui';
import { formatMinutes } from '@/lib/utils';

const TASK_LABELS: Record<DailyTask['kind'], string> = {
  lesson: 'Lesson',
  'module-test': 'Module test',
  'weekly-assessment': 'Weekly assessment',
  'review-lab': 'Review lab',
  'mixed-challenge': 'Mixed challenge',
  'mock-interview': 'Mock interview',
  'repair-lab': 'Repair lab',
  'final-review': 'Final review',
  'final-assessment': 'Final assessment',
};

function taskHref(task: DailyTask): string {
  if (task.lessonSlug) return `/learn/${task.lessonSlug}`;
  if (task.assessmentSlug) return `/assessments/${task.assessmentSlug}`;
  if (task.kind === 'final-review' || task.kind === 'repair-lab') return '/revision';
  if (task.kind === 'review-lab') return '/daily';
  return '/daily';
}

export function taskIsDone(state: ProgressState, task: DailyTask): boolean {
  if (task.kind === 'lesson' && task.lessonSlug) return Boolean(state.completedLessons[task.lessonSlug]);
  if (task.kind === 'module-test' && task.moduleId) return Boolean(state.moduleResults[task.moduleId]?.passed);
  if (task.assessmentSlug) return Boolean(state.results[`assessment:${task.assessmentSlug}`]?.passed);
  if (task.kind === 'review-lab' || task.kind === 'final-review') {
    return Object.values(state.activity).some((day) => day.quizzes > 0 || day.problems > 0) && state.revision.every((item) => item.dueAt > new Date().toISOString().slice(0, 10));
  }
  return false;
}

export function Dashboard() {
  const { state, hydrated } = useProgress();
  const stats = useMemo(() => getDashboardStats(state, new Date()), [state]);

  if (!hydrated) return <PageSkeleton />;

  const todayTask = getDayTask(stats.currentDay) ?? getSchedule()[0];
  const todayDone = taskIsDone(state, todayTask);
  const nextIncomplete = getSchedule().find((task) => !taskIsDone(state, task));
  const focusTask = todayDone && nextIncomplete ? nextIncomplete : todayTask;
  const currentWeek = Math.min(12, Math.ceil(stats.currentDay / 7));
  const maxWeekActivity = Math.max(1, ...stats.weeklyPerformance.map((week) => week.lessons + week.quizzes + week.problems));
  const maxDaySeconds = Math.max(1, ...stats.lastSevenDays.map((day) => day.seconds));
  const moduleName = focusTask.moduleId ? MODULE_BY_ID[focusTask.moduleId]?.shortTitle : undefined;
  const averageQuiz =
    stats.recentAttempts.length > 0
      ? Math.round(
          (stats.recentAttempts.reduce((sum, attempt) => sum + attempt.score / Math.max(1, attempt.total), 0) /
            stats.recentAttempts.length) *
            100,
        )
      : 0;

  return (
    <div className="page space-y-6">
      <section className="card beach-hero dot-grid relative overflow-hidden p-5 sm:p-7">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden />
        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip chip-violet">
                <CalendarCheck size={12} aria-hidden /> Day {stats.currentDay} of {TOTAL_DAYS}
              </span>
              <span className="chip">Week {currentWeek} of 12</span>
              {todayDone ? <span className="chip chip-green"><CheckCircle2 size={12} aria-hidden /> Today&apos;s task done</span> : null}
            </div>
            <p className="eyebrow mt-5">{todayDone && nextIncomplete ? `Up next · Day ${focusTask.day}` : 'Today’s focus'}</p>
            <h1 className="h1 mt-1.5 text-balance">{focusTask.title}</h1>
            <p className="lead mt-2 max-w-2xl">{focusTask.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[0.78rem] text-[var(--muted)]">
              <span className="chip"><Clock size={12} aria-hidden /> {focusTask.minutes} min</span>
              <span className="chip">{TASK_LABELS[focusTask.kind]}</span>
              {moduleName ? <span className="chip">{moduleName}</span> : null}
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link href={taskHref(focusTask)} className="btn btn-primary btn-lg">
                {focusTask.kind === 'lesson' ? 'Open lesson' : focusTask.kind === 'module-test' || focusTask.kind === 'weekly-assessment' ? 'Start assessment' : 'Start task'}
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href="/daily" className="btn btn-lg"><CalendarCheck size={15} aria-hidden /> Daily quiz &amp; challenge</Link>
              <Link href="/revision" className="btn btn-lg">
                <Repeat size={15} aria-hidden /> Revision queue
                {stats.dueRevision.length > 0 ? <span className="chip chip-amber">{stats.dueRevision.length} due</span> : null}
              </Link>
            </div>
            <p className="mt-4 text-[0.78rem] text-[var(--faint)]">
              {todayDone && nextIncomplete
                ? 'You finished today’s planned task. Continue with the next incomplete task, or clear your revision queue.'
                : `A steady 2 hours a day for ${TOTAL_DAYS} days is the plan. Consistency beats cramming.`}
            </p>
          </div>

          <div className="grid gap-3">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow">Daily study target</p>
                  <p className="mt-1 text-2xl font-bold tracking-tight">{stats.dailyPercent}%</p>
                </div>
                <span className="float-slow grid h-10 w-10 place-items-center rounded-xl border border-amber-400/40 bg-amber-400/20 text-amber-300">
                  <Target size={18} aria-hidden />
                </span>
              </div>
              <ProgressBar className="mt-2" value={stats.dailyPercent} label="Daily study target" />
              <p className="mt-2 text-[0.78rem] text-[var(--muted)]">
                {formatMinutes(stats.todaySeconds)} active today · target {formatMinutes(stats.dailyTargetSeconds)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-3.5">
                <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-amber-300">
                  <Flame size={13} aria-hidden /> Streak
                </p>
                <p className="mt-1 text-2xl font-bold">{stats.currentStreak}<span className="ml-1 text-[0.78rem] font-medium text-[var(--muted)]">days</span></p>
                <p className="text-[0.72rem] text-[var(--faint)]">Longest: {stats.longestStreak} days</p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-3.5">
                <p className="text-[0.7rem] font-bold uppercase tracking-wider text-violet-300">Days remaining</p>
                <p className="mt-1 text-2xl font-bold">{stats.daysRemaining}</p>
                <p className="text-[0.72rem] text-[var(--faint)]">Started {state.startedAt}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Key statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Lessons completed"
          value={<>{stats.completedLessons}<span className="text-base font-medium text-[var(--muted)]"> / {stats.totalLessons}</span></>}
          hint={`${stats.completedModules} of 15 module tests passed`}
          icon={<BookOpen size={17} aria-hidden />}
        />
        <StatCard
          label="Problems solved"
          value={<>{stats.solvedProblems}<span className="text-base font-medium text-[var(--muted)]"> / {stats.totalsByDifficulty.Easy + stats.totalsByDifficulty.Medium + stats.totalsByDifficulty.Hard}</span></>}
          hint={`E ${stats.solvedByDifficulty.Easy} · M ${stats.solvedByDifficulty.Medium} · H ${stats.solvedByDifficulty.Hard} · ${stats.attemptedProblems} attempted`}
          icon={<Code2 size={17} aria-hidden />}
          accent="cyan"
        />
        <StatCard
          label="Assessment accuracy"
          value={<>{stats.accuracyPercent}%</>}
          hint={stats.accuracySample > 0 ? `Across ${stats.accuracySample} answered questions` : 'Answer questions to see accuracy'}
          icon={<TrendingUp size={17} aria-hidden />}
          accent="green"
        />
        <StatCard
          label="Due for revision"
          value={<>{stats.dueRevision.length}</>}
          hint={stats.recentAttempts.length > 0 ? `Recent test average ${averageQuiz}%` : 'No assessment attempts yet'}
          icon={<Repeat size={17} aria-hidden />}
          accent={stats.dueRevision.length > 0 ? 'amber' : 'violet'}
        />
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)]">
        <section className="card card-pad">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="eyebrow">Topic completion</p>
              <h2 className="h2 mt-0.5">Module progress</h2>
            </div>
            <Link href="/learn" className="btn btn-sm">Full curriculum <ArrowRight size={13} aria-hidden /></Link>
          </div>
          <ul className="mt-4 space-y-3">
            {stats.moduleStats.map((item) => (
              <li key={item.module.id}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[0.82rem]">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="w-5 text-right font-mono text-[0.7rem] text-[var(--faint)]">{item.module.order}</span>
                    <Link href={`/modules/${item.module.slug}`} className="truncate font-medium text-[var(--text)] transition hover:text-violet-200">
                      {item.module.shortTitle}
                    </Link>
                    {item.testPassed ? <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Passed</span> : null}
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[0.72rem] text-[var(--muted)]">
                    {item.completedLessons}/{item.totalLessons} · {item.percent}%
                  </span>
                </div>
                <ProgressBar className="mt-1.5" value={item.percent} label={`${item.module.shortTitle} progress`} />
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-5">
          <section className="card card-pad">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="eyebrow">Weekly performance</p>
                <h2 className="h2 mt-0.5">Activity across 12 weeks</h2>
              </div>
              <BarChart3 size={17} className="text-[var(--muted)]" aria-hidden />
            </div>
            <div className="mt-5 flex h-36 items-end gap-1.5" role="img" aria-label="Bar chart of weekly learning activity (lessons, quizzes, and solved problems)">
              {stats.weeklyPerformance.map((week) => {
                const value = week.lessons + week.quizzes + week.problems;
                const height = Math.max(4, Math.round((value / maxWeekActivity) * 100));
                return (
                  <div key={week.week} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1.5" title={`Week ${week.week} (${week.rangeLabel}): ${week.lessons} lessons, ${week.quizzes} quizzes, ${week.problems} problems, ${formatMinutes(week.seconds)}`}>
                    <div
                      className={week.week === currentWeek ? 'w-full rounded-t-md bg-gradient-to-t from-violet-600 to-cyan-400' : 'w-full rounded-t-md bg-[var(--line-strong)] transition hover:bg-[var(--line-strong)]'}
                      style={{ height: `${height}%` }}
                    />
                    <span className={week.week === currentWeek ? 'text-[0.64rem] font-bold text-violet-200' : 'text-[0.64rem] text-[var(--faint)]'}>{week.week}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[0.76rem] text-[var(--faint)]">
              Bar height = lessons completed + quizzes submitted + new problems solved. Week {currentWeek} is highlighted.
            </p>
          </section>

          <section className="card card-pad">
            <p className="eyebrow">Last 7 days</p>
            <h2 className="h2 mt-0.5">Study rhythm</h2>
            <div className="mt-4 flex h-28 items-end gap-2" role="img" aria-label="Bar chart of active study minutes over the last seven days">
              {stats.lastSevenDays.map((day, index) => {
                const height = Math.max(4, Math.round((day.seconds / maxDaySeconds) * 100));
                const isToday = index === stats.lastSevenDays.length - 1;
                return (
                  <div key={day.dateKey} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1" title={`${day.dateKey}: ${formatMinutes(day.seconds)} · ${day.lessons} lessons · ${day.quizzes} quizzes · ${day.problems} problems`}>
                    <div className={isToday ? 'w-full rounded-t-md bg-cyan-400' : 'w-full rounded-t-md bg-[var(--line-strong)]'} style={{ height: `${height}%` }} />
                    <span className={isToday ? 'text-[0.66rem] font-bold text-cyan-200' : 'text-[0.66rem] text-[var(--faint)]'}>{day.label}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[0.76rem] text-[var(--faint)]">
              Total study time: {formatMinutes(stats.totalStudySeconds)}. Active time is counted only while a page is
              visible.
            </p>
          </section>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">Needs attention</p>
              <h2 className="h2 mt-0.5">Weak topics</h2>
            </div>
            <Brain size={17} className="text-[var(--muted)]" aria-hidden />
          </div>
          {stats.weakTopics.length === 0 ? (
            <p className="mt-3 text-[0.84rem] leading-relaxed text-[var(--muted)]">
              No weak topics yet. A topic appears here when your accuracy across at least three answered questions drops
              below 70%.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {stats.weakTopics.slice(0, 5).map((topic) => (
                <li key={topic.moduleId} className="flex items-center justify-between gap-2 rounded-xl border border-amber-400/20 bg-amber-400/[0.04] px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[0.85rem] font-semibold text-[var(--text)]">{topic.title}</p>
                    <p className="text-[0.72rem] text-amber-200/70">{topic.correct}/{topic.total} correct</p>
                  </div>
                  <Link href={`/problems?module=${topic.moduleId}`} className="btn btn-sm">
                    Practise <ArrowRight size={12} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">Spaced repetition</p>
              <h2 className="h2 mt-0.5">Revision queue</h2>
            </div>
            <Link href="/revision" className="btn btn-sm">Open <ArrowRight size={12} aria-hidden /></Link>
          </div>
          {stats.dueRevision.length === 0 ? (
            <p className="mt-3 text-[0.84rem] leading-relaxed text-[var(--muted)]">
              Nothing is due today. Missed questions, hinted solves, and completed lessons are scheduled here
              automatically.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {stats.dueRevision.slice(0, 4).map((item) => (
                <li key={item.id} className="rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2.5">
                  <p className="line-clamp-2 text-[0.82rem] font-medium text-[var(--text)]">{item.label}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[0.7rem] text-[var(--faint)]">
                    <Circle size={6} className="fill-amber-300 text-amber-300" aria-hidden /> Due {item.dueAt} · {item.reason}
                  </p>
                </li>
              ))}
            </ul>
          )}
          {stats.upcomingRevision.length > 0 ? (
            <p className="mt-3 text-[0.74rem] text-[var(--faint)]">Next up: {stats.upcomingRevision[0].dueAt}</p>
          ) : null}
        </section>

        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">History</p>
              <h2 className="h2 mt-0.5">Recent attempts</h2>
            </div>
            <ListChecks size={17} className="text-[var(--muted)]" aria-hidden />
          </div>
          {stats.recentAttempts.length === 0 ? (
            <p className="mt-3 text-[0.84rem] leading-relaxed text-[var(--muted)]">
              No attempts yet. Finish a lesson final assessment, a daily quiz, or an assessment and your scores will
              appear here.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {stats.recentAttempts.slice(0, 5).map((attempt) => (
                <li key={attempt.id} className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-[0.82rem] font-medium text-[var(--text)]">{attempt.title}</p>
                    <p className="text-[0.7rem] text-[var(--faint)]">{new Date(attempt.timestamp).toLocaleDateString()} · {attempt.kind.replace('-', ' ')}</p>
                  </div>
                  <span className={attempt.passed ? 'chip chip-green' : 'chip chip-amber'}>
                    {attempt.score}/{attempt.total}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <p className="pb-4 text-center text-[0.74rem] text-[var(--faint)]">
        All progress is stored only in this browser. Export or import it any time from the{' '}
        <Link href="/progress" className="text-violet-300 underline underline-offset-2">Progress &amp; data</Link> page.
      </p>
    </div>
  );
}
