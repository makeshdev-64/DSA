import type { Difficulty, Module, ModuleId, Problem } from './types';
import { LESSONS, MODULES, MODULE_BY_ID } from './curriculum';
import { PROBLEMS } from './problems';
import { isModuleUnlocked } from './assessments';
import {
  DAILY_TARGET_SECONDS,
  DAYS_IN_PROGRAM,
  daysBetween,
  localDateKey,
  programDay,
  type ProgressState,
  type RevisionItem,
} from './progress';

export interface ModuleStat {
  module: Module;
  totalLessons: number;
  completedLessons: number;
  percent: number;
  testPassed: boolean;
  testBestScore: number;
  testBestTotal: number;
  unlocked: boolean;
}

export interface WeakTopic {
  moduleId: ModuleId;
  title: string;
  accuracy: number;
  correct: number;
  total: number;
}

export interface DayActivity {
  dateKey: string;
  label: string;
  lessons: number;
  quizzes: number;
  problems: number;
  seconds: number;
}

export interface WeekPerformance {
  week: number;
  lessons: number;
  quizzes: number;
  problems: number;
  seconds: number;
  rangeLabel: string;
}

export interface DashboardStats {
  todayKey: string;
  currentDay: number;
  daysRemaining: number;
  todaySeconds: number;
  dailyTargetSeconds: number;
  dailyPercent: number;
  currentStreak: number;
  longestStreak: number;
  activeToday: boolean;
  completedLessons: number;
  totalLessons: number;
  completedModules: number;
  passedModuleTests: number;
  solvedProblems: number;
  attemptedProblems: number;
  solvedByDifficulty: Record<Difficulty, number>;
  totalsByDifficulty: Record<Difficulty, number>;
  accuracyPercent: number;
  accuracySample: number;
  moduleStats: ModuleStat[];
  weakTopics: WeakTopic[];
  dueRevision: RevisionItem[];
  upcomingRevision: RevisionItem[];
  recentAttempts: ProgressState['attempts'];
  weeklyPerformance: WeekPerformance[];
  lastSevenDays: DayActivity[];
  totalStudySeconds: number;
  bookmarks: number;
  submissions: number;
}

export function problemKeyFor(id: number | string): string {
  return `problem:${id}`;
}

export function isProblemSolved(state: ProgressState, id: number | string): boolean {
  return Boolean(state.problemProgress[problemKeyFor(id)]?.solved);
}

export function solvedProblemIds(state: ProgressState): Set<number> {
  const solved = new Set<number>();
  for (const [key, value] of Object.entries(state.problemProgress)) {
    if (!value.solved) continue;
    const match = /^problem:(\d+)$/.exec(key);
    if (match) solved.add(Number(match[1]));
  }
  return solved;
}

export function dueRevisionItems(state: ProgressState, todayKey: string): RevisionItem[] {
  return state.revision
    .filter((item) => item.dueAt <= todayKey)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt) || a.createdAt.localeCompare(b.createdAt));
}

export function upcomingRevisionItems(state: ProgressState, todayKey: string, limit = 5): RevisionItem[] {
  return state.revision
    .filter((item) => item.dueAt > todayKey)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt))
    .slice(0, limit);
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function dayLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const date = new Date(Date.UTC(y, m - 1, d));
  return WEEKDAY_LABELS[date.getUTCDay()] ?? dateKey;
}

export function weekNumberForDate(startedAt: string, dateKey: string): number {
  const day = daysBetween(startedAt, dateKey) + 1;
  if (!Number.isFinite(day) || day < 1) return 1;
  return Math.min(12, Math.ceil(day / 7));
}

export function getDashboardStats(state: ProgressState, now: Date = new Date()): DashboardStats {
  const todayKey = localDateKey(now);
  const currentDay = programDay(state.startedAt, todayKey);
  const completedLessons = LESSONS.filter((lesson) => Boolean(state.completedLessons[lesson.slug])).length;
  const solved = solvedProblemIds(state);

  const solvedByDifficulty: Record<Difficulty, number> = { Easy: 0, Medium: 0, Hard: 0 };
  const totalsByDifficulty: Record<Difficulty, number> = { Easy: 0, Medium: 0, Hard: 0 };
  for (const problem of PROBLEMS) {
    totalsByDifficulty[problem.difficulty] += 1;
    if (solved.has(problem.id)) solvedByDifficulty[problem.difficulty] += 1;
  }

  const moduleStats: ModuleStat[] = MODULES.map((module) => {
    const lessons = LESSONS.filter((lesson) => lesson.moduleId === module.id);
    const done = lessons.filter((lesson) => Boolean(state.completedLessons[lesson.slug])).length;
    const result = state.moduleResults[module.id];
    return {
      module,
      totalLessons: lessons.length,
      completedLessons: done,
      percent: lessons.length ? Math.round((done / lessons.length) * 100) : 0,
      testPassed: Boolean(result?.passed),
      testBestScore: result?.bestScore ?? 0,
      testBestTotal: result?.bestTotal ?? 0,
      unlocked: isModuleUnlocked(module.id, state.moduleResults),
    };
  });

  const weakTopics: WeakTopic[] = Object.entries(state.topicStats)
    .filter(([, stat]) => stat.total >= 3)
    .map(([moduleId, stat]) => ({
      moduleId: moduleId as ModuleId,
      title: MODULE_BY_ID[moduleId]?.shortTitle ?? moduleId.toUpperCase(),
      correct: stat.correct,
      total: stat.total,
      accuracy: Math.round((stat.correct / stat.total) * 100),
    }))
    .filter((topic) => topic.accuracy < 70)
    .sort((a, b) => a.accuracy - b.accuracy);

  let correct = 0;
  let answered = 0;
  for (const stat of Object.values(state.topicStats)) {
    correct += stat.correct;
    answered += stat.total;
  }

  const weeklyPerformance: WeekPerformance[] = Array.from({ length: 12 }, (_, index) => {
    const week = index + 1;
    const start = addDaysLocal(state.startedAt, index * 7);
    const end = addDaysLocal(state.startedAt, index * 7 + 6);
    return {
      week,
      lessons: 0,
      quizzes: 0,
      problems: 0,
      seconds: 0,
      rangeLabel: `${shortDate(start)} – ${shortDate(end)}`,
    };
  });
  for (const [dateKey, day] of Object.entries(state.activity)) {
    const week = weekNumberForDate(state.startedAt, dateKey);
    const row = weeklyPerformance[week - 1];
    if (!row) continue;
    row.lessons += day.lessons;
    row.quizzes += day.quizzes;
    row.problems += day.problems;
    row.seconds += day.seconds;
  }

  const lastSevenDays: DayActivity[] = Array.from({ length: 7 }, (_, index) => {
    const dateKey = addDaysLocal(todayKey, index - 6);
    const day = state.activity[dateKey];
    return {
      dateKey,
      label: dayLabel(dateKey),
      lessons: day?.lessons ?? 0,
      quizzes: day?.quizzes ?? 0,
      problems: day?.problems ?? 0,
      seconds: day?.seconds ?? 0,
    };
  });

  const today = state.activity[todayKey];
  const todaySeconds = today?.seconds ?? 0;
  const due = dueRevisionItems(state, todayKey);
  const activeToday = state.streak.lastActiveDate === todayKey;

  return {
    todayKey,
    currentDay,
    daysRemaining: Math.max(0, DAYS_IN_PROGRAM - currentDay),
    todaySeconds,
    dailyTargetSeconds: DAILY_TARGET_SECONDS,
    dailyPercent: Math.min(100, Math.round((todaySeconds / DAILY_TARGET_SECONDS) * 100)),
    currentStreak: activeToday || (state.streak.lastActiveDate && daysBetween(state.streak.lastActiveDate, todayKey) === 1) ? state.streak.current : 0,
    longestStreak: state.streak.longest,
    activeToday,
    completedLessons,
    totalLessons: LESSONS.length,
    completedModules: moduleStats.filter((stat) => stat.testPassed).length,
    passedModuleTests: moduleStats.filter((stat) => stat.testPassed).length,
    solvedProblems: solved.size,
    attemptedProblems: Object.values(state.problemProgress).filter((item) => item.attempted).length,
    solvedByDifficulty,
    totalsByDifficulty,
    accuracyPercent: answered ? Math.round((correct / answered) * 100) : 0,
    accuracySample: answered,
    moduleStats,
    weakTopics,
    dueRevision: due,
    upcomingRevision: upcomingRevisionItems(state, todayKey),
    recentAttempts: state.attempts.slice(0, 6),
    weeklyPerformance,
    lastSevenDays,
    totalStudySeconds: Object.values(state.activity).reduce((sum, day) => sum + day.seconds, 0),
    bookmarks: state.bookmarks.length,
    submissions: state.submissions.length,
  };
}

export function addDaysLocal(dateKey: string, days: number): string {
  // Kept local to selectors to avoid timezone surprises with Date parsing.
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(y || 2000, (m || 1) - 1, d || 1) + days * 86_400_000);
  const yy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function shortDate(dateKey: string): string {
  const [, m, d] = dateKey.split('-').map(Number);
  if (!m || !d) return dateKey;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[m - 1] ?? m} ${d}`;
}

export function problemsByDifficulty(problems: Problem[]): Record<Difficulty, number> {
  const counts: Record<Difficulty, number> = { Easy: 0, Medium: 0, Hard: 0 };
  for (const problem of problems) counts[problem.difficulty] += 1;
  return counts;
}
