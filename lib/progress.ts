import { isRecord, isSafeKey, safeJsonParse, truncate } from './utils';

export const STORAGE_KEY = 'dsa-mastery-90:progress';
export const EXPORT_APP_ID = 'dsa-mastery-90';
export const PROGRESS_VERSION = 1;
export const REVIEW_INTERVALS = [1, 3, 7, 14, 30, 60] as const;
export const DAILY_TARGET_SECONDS = 120 * 60;
export const DAYS_IN_PROGRAM = 90;

export type AttemptKind =
  | 'lesson'
  | 'module-test'
  | 'weekly'
  | 'daily'
  | 'final'
  | 'coding'
  | 'mock'
  | 'mixed'
  | 'quick';

export type RevisionKind = 'question' | 'lesson' | 'problem' | 'topic';
export type RevisionReason = 'incorrect' | 'hint' | 'completed' | 'reinforce';

export interface RevisionItem {
  id: string;
  kind: RevisionKind;
  refId: string;
  label: string;
  href: string;
  moduleId?: string;
  reason: RevisionReason;
  dueAt: string;
  interval: number;
  lapses: number;
  createdAt: string;
  lastReviewedAt?: string;
}

export interface ActivityDay {
  lessons: number;
  quizzes: number;
  problems: number;
  seconds: number;
}

export interface AttemptRecord {
  id: string;
  key: string;
  kind: AttemptKind;
  refId: string;
  title: string;
  score: number;
  total: number;
  passed: boolean;
  timestamp: string;
  wrongQuestionIds: string[];
  breakdown: Record<string, { correct: number; total: number }>;
}

export interface ResultSummary {
  bestScore: number;
  bestTotal: number;
  lastScore: number;
  lastTotal: number;
  passed: boolean;
  attempts: number;
  lastAttemptAt: string;
  firstPassedAt?: string;
}

export interface ProblemProgress {
  solved: boolean;
  attempted: boolean;
  attempts: number;
  usedHints: boolean;
  solvedAt?: string;
  lastAttemptAt?: string;
}

export interface SubmissionRecord {
  id: string;
  problemId: string;
  code: string;
  passed: boolean;
  total: number;
  passedCount: number;
  timestamp: string;
  usedHints: boolean;
  mode: 'run' | 'submit';
}

export interface ProgressState {
  version: typeof PROGRESS_VERSION;
  startedAt: string;
  completedLessons: Record<string, { completedAt: string; score: number; total: number }>;
  moduleResults: Record<
    string,
    { passed: boolean; bestScore: number; bestTotal: number; lastAttemptAt: string }
  >;
  problemProgress: Record<string, ProblemProgress>;
  bookmarks: string[];
  results: Record<string, ResultSummary>;
  attempts: AttemptRecord[];
  activity: Record<string, ActivityDay>;
  revision: RevisionItem[];
  submissions: SubmissionRecord[];
  streak: { current: number; longest: number; lastActiveDate: string | null };
  dailyChallenge: Record<string, { problemId: string; solved: boolean }>;
  topicStats: Record<string, { correct: number; total: number }>;
}

export interface WrongAnswerInput {
  questionId: string;
  lessonSlug: string;
  moduleId: string;
  prompt: string;
}

export interface AttemptInput {
  key: string;
  kind: AttemptKind;
  refId: string;
  title: string;
  score: number;
  total: number;
  passed: boolean;
  wrong: WrongAnswerInput[];
  breakdown: Record<string, { correct: number; total: number }>;
  moduleNames?: Record<string, string>;
  now?: Date;
}

export interface ProblemSubmissionInput {
  problemKey: string;
  problemId: number;
  title: string;
  moduleId: string;
  code: string;
  passed: boolean;
  passedCount: number;
  total: number;
  usedHints: boolean;
  mode: 'run' | 'submit';
  isDailyChallenge?: boolean;
  now?: Date;
}

export function localDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function dateKeyToUtc(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return Date.UTC(2000, 0, 1);
  return Date.UTC(y, m - 1, d);
}

export function addDays(dateKey: string, days: number): string {
  const next = new Date(dateKeyToUtc(dateKey) + days * 86_400_000);
  const y = next.getUTCFullYear();
  const m = String(next.getUTCMonth() + 1).padStart(2, '0');
  const d = String(next.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function daysBetween(fromKey: string, toKey: string): number {
  return Math.round((dateKeyToUtc(toKey) - dateKeyToUtc(fromKey)) / 86_400_000);
}

export function createDefaultProgress(now: Date = new Date()): ProgressState {
  return {
    version: PROGRESS_VERSION,
    startedAt: localDateKey(now),
    completedLessons: {},
    moduleResults: {},
    problemProgress: {},
    bookmarks: [],
    results: {},
    attempts: [],
    activity: {},
    revision: [],
    submissions: [],
    streak: { current: 0, longest: 0, lastActiveDate: null },
    dailyChallenge: {},
    topicStats: {},
  };
}

function emptyDay(): ActivityDay {
  return { lessons: 0, quizzes: 0, problems: 0, seconds: 0 };
}

function getResultPercent(result: { bestScore: number; bestTotal: number } | undefined): number {
  if (!result || !result.bestTotal) return -1;
  return result.bestScore / result.bestTotal;
}

export function programDay(startedAt: string, todayKey: string): number {
  const diff = daysBetween(startedAt, todayKey) + 1;
  if (!Number.isFinite(diff) || diff < 1) return 1;
  return Math.min(DAYS_IN_PROGRAM, Math.max(1, diff));
}

export function currentStreak(state: ProgressState, todayKey: string): number {
  if (!state.streak.lastActiveDate) return 0;
  const gap = daysBetween(state.streak.lastActiveDate, todayKey);
  if (gap === 0 || gap === 1) return state.streak.current;
  return 0;
}

function touchDay(state: ProgressState, dateKey: string, patch: Partial<ActivityDay>): ProgressState {
  const previous = state.activity[dateKey] ?? emptyDay();
  const day: ActivityDay = {
    lessons: previous.lessons + (patch.lessons ?? 0),
    quizzes: previous.quizzes + (patch.quizzes ?? 0),
    problems: previous.problems + (patch.problems ?? 0),
    seconds: previous.seconds + (patch.seconds ?? 0),
  };
  const activity = { ...state.activity, [dateKey]: day };
  let streak = state.streak;
  if (streak.lastActiveDate !== dateKey) {
    const last = streak.lastActiveDate;
    const nextCurrent = last && daysBetween(last, dateKey) === 1 ? streak.current + 1 : 1;
    streak = {
      current: nextCurrent,
      longest: Math.max(streak.longest, nextCurrent),
      lastActiveDate: dateKey,
    };
  }
  return { ...state, activity, streak };
}

/** Add active study time. Called about every 30 seconds while the page is visible. */
export function addStudySeconds(
  state: ProgressState,
  dateKey: string,
  seconds: number,
  active = true,
): ProgressState {
  const safeSeconds = Math.max(0, Math.min(300, Math.round(seconds)));
  if (safeSeconds === 0) return state;
  const next = { ...state, activity: { ...state.activity, [dateKey]: { ...(state.activity[dateKey] ?? emptyDay()), seconds: (state.activity[dateKey]?.seconds ?? 0) + safeSeconds } } };
  return active ? touchDay({ ...next, activity: state.activity }, dateKey, { seconds: safeSeconds }) : next;
}

function upsertRevisionItem(
  state: ProgressState,
  input: {
    id: string;
    kind: RevisionKind;
    refId: string;
    label: string;
    href: string;
    moduleId?: string;
    reason: RevisionReason;
    interval: number;
    dueAt: string;
    timestamp: string;
    repeated?: boolean;
  },
): ProgressState {
  const existing = state.revision.find((item) => item.id === input.id);
  if (existing) {
    const updated: RevisionItem = {
      ...existing,
      label: input.label,
      href: input.href,
      reason: input.reason,
      dueAt: input.dueAt,
      interval: Math.min(existing.interval, input.interval),
      lapses: existing.lapses + (input.repeated ? 1 : 0),
      createdAt: existing.createdAt,
    };
    return { ...state, revision: state.revision.map((item) => (item.id === input.id ? updated : item)) };
  }
  const item: RevisionItem = {
    id: input.id,
    kind: input.kind,
    refId: input.refId,
    label: input.label,
    href: input.href,
    moduleId: input.moduleId,
    reason: input.reason,
    dueAt: input.dueAt,
    interval: input.interval,
    lapses: 0,
    createdAt: input.timestamp,
  };
  return { ...state, revision: [item, ...state.revision] };
}

/** Apply one submitted quiz, lesson assessment, daily quiz, or exam result. */
export function applyAttempt(state: ProgressState, input: AttemptInput): ProgressState {
  const now = input.now ?? new Date();
  const today = localDateKey(now);
  const timestamp = now.toISOString();
  const total = Math.max(1, Math.round(input.total));
  const score = Math.max(0, Math.min(total, Math.round(input.score)));
  const passed = input.passed && score / total >= 0;

  let next: ProgressState = { ...state };

  const oldResult = next.results[input.key];
  const isBetter = score / total >= getResultPercent(oldResult);
  const summary: ResultSummary = {
    bestScore: isBetter ? score : (oldResult?.bestScore ?? score),
    bestTotal: isBetter ? total : (oldResult?.bestTotal ?? total),
    lastScore: score,
    lastTotal: total,
    passed: Boolean(oldResult?.passed || passed),
    attempts: (oldResult?.attempts ?? 0) + 1,
    lastAttemptAt: timestamp,
    firstPassedAt: oldResult?.firstPassedAt ?? (passed ? timestamp : undefined),
  };
  next.results = { ...next.results, [input.key]: summary };

  const attempt: AttemptRecord = {
    id: `${input.key}:${timestamp}:${Math.random().toString(36).slice(2, 8)}`,
    key: input.key,
    kind: input.kind,
    refId: input.refId,
    title: input.title,
    score,
    total,
    passed,
    timestamp,
    wrongQuestionIds: input.wrong.map((w) => w.questionId),
    breakdown: input.breakdown,
  };
  next.attempts = [attempt, ...next.attempts].slice(0, 300);

  if (input.kind === 'lesson' && passed) {
    const wasCompleted = Boolean(next.completedLessons[input.refId]);
    next.completedLessons = {
      ...next.completedLessons,
      [input.refId]: { completedAt: next.completedLessons[input.refId]?.completedAt ?? timestamp, score, total },
    };
    if (!wasCompleted) {
      next = upsertRevisionItem(next, {
        id: `lesson:${input.refId}`,
        kind: 'lesson',
        refId: input.refId,
        label: `Review lesson: ${input.title}`,
        href: `/learn/${input.refId}`,
        moduleId: input.breakdown ? Object.keys(input.breakdown)[0] : undefined,
        reason: 'completed',
        interval: 1,
        dueAt: addDays(today, REVIEW_INTERVALS[1]),
        timestamp,
      });
    }
  }

  if (input.kind === 'module-test' && passed) {
    const previous = next.moduleResults[input.refId];
    const moduleId = input.refId;
    next.moduleResults = {
      ...next.moduleResults,
      [moduleId]: {
        passed: true,
        bestScore: Math.max(previous?.bestScore ?? 0, score),
        bestTotal: previous && previous.bestScore > score ? previous.bestTotal : total,
        lastAttemptAt: timestamp,
      },
    };
  }

  // Topic accuracy feeds the weak-topic detector and revision queue.
  const topicStats = { ...next.topicStats };
  for (const [moduleId, stat] of Object.entries(input.breakdown)) {
    const previous = topicStats[moduleId] ?? { correct: 0, total: 0 };
    topicStats[moduleId] = {
      correct: previous.correct + Math.max(0, Math.round(stat.correct)),
      total: previous.total + Math.max(0, Math.round(stat.total)),
    };
  }
  next.topicStats = topicStats;

  for (const wrong of input.wrong) {
    next = upsertRevisionItem(next, {
      id: `question:${wrong.questionId}`,
      kind: 'question',
      refId: wrong.questionId,
      label: `Retry: ${truncate(wrong.prompt, 90)}`,
      href: `/learn/${wrong.lessonSlug}#final-assessment`,
      moduleId: wrong.moduleId,
      reason: 'incorrect',
      interval: 0,
      dueAt: addDays(today, REVIEW_INTERVALS[0]),
      timestamp,
      repeated: Boolean(next.revision.find((item) => item.id === `question:${wrong.questionId}`)),
    });
  }

  for (const [moduleId, stat] of Object.entries(topicStats)) {
    if (stat.total >= 3 && stat.correct / stat.total < 0.7) {
      const name = input.moduleNames?.[moduleId] ?? moduleId.toUpperCase();
      next = upsertRevisionItem(next, {
        id: `topic:${moduleId}`,
        kind: 'topic',
        refId: moduleId,
        label: `Strengthen weak topic: ${name}`,
        href: `/practice?module=${moduleId}`,
        moduleId,
        reason: 'reinforce',
        interval: 0,
        dueAt: addDays(today, 1),
        timestamp,
      });
    }
  }

  next = touchDay(next, today, { quizzes: 1, lessons: input.kind === 'lesson' && passed && !state.completedLessons[input.refId] ? 1 : 0 });
  return next;
}

/** Store a Run or Submit result from the Python lab. */
export function applyProblemSubmission(state: ProgressState, input: ProblemSubmissionInput): ProgressState {
  const now = input.now ?? new Date();
  const today = localDateKey(now);
  const timestamp = now.toISOString();
  const previous = state.problemProgress[input.problemKey] ?? {
    solved: false,
    attempted: false,
    attempts: 0,
    usedHints: false,
  };
  const wasSolved = previous.solved;
  const solvedNow = previous.solved || (input.passed && input.mode === 'submit');
  const usedHints = previous.usedHints || input.usedHints;
  const progress: ProblemProgress = {
    solved: solvedNow,
    attempted: true,
    attempts: previous.attempts + 1,
    usedHints,
    solvedAt: previous.solvedAt ?? (solvedNow ? timestamp : undefined),
    lastAttemptAt: timestamp,
  };

  let next: ProgressState = {
    ...state,
    problemProgress: { ...state.problemProgress, [input.problemKey]: progress },
    submissions: [
      {
        id: `${input.problemKey}:${timestamp}:${Math.random().toString(36).slice(2, 8)}`,
        problemId: input.problemKey,
        code: input.code.slice(0, 20_000),
        passed: input.passed,
        total: Math.max(0, input.total),
        passedCount: Math.max(0, input.passedCount),
        timestamp,
        usedHints,
        mode: input.mode,
      },
      ...state.submissions,
    ].slice(0, 100),
  };

  if (solvedNow && !wasSolved) {
    next = touchDay(next, today, { problems: 1 });
    next = upsertRevisionItem(next, {
      id: `problem:${input.problemKey}`,
      kind: 'problem',
      refId: input.problemKey,
      label: `Re-solve: ${input.title}`,
      href: `/problems/${input.problemId}`,
      moduleId: input.moduleId,
      reason: usedHints ? 'hint' : 'reinforce',
      interval: 0,
      dueAt: addDays(today, usedHints ? REVIEW_INTERVALS[0] : 2),
      timestamp,
    });
  }

  if (wasSolved && solvedNow && input.usedHints) {
    // A hinted review is a weak spot: bring it back soon.
    const existing = next.revision.find((item) => item.id === `problem:${input.problemKey}`);
    if (existing) {
      next = upsertRevisionItem(next, {
        id: existing.id,
        kind: 'problem',
        refId: input.problemKey,
        label: existing.label,
        href: existing.href,
        moduleId: input.moduleId,
        reason: 'hint',
        interval: 0,
        dueAt: addDays(today, 1),
        timestamp,
        repeated: true,
      });
    }
  }

  if (input.isDailyChallenge) {
    next = {
      ...next,
      dailyChallenge: {
        ...next.dailyChallenge,
        [today]: { problemId: input.problemKey, solved: solvedNow },
      },
    };
  }
  return next;
}

/** Grade one spaced-repetition review. A miss restarts the schedule at one day. */
export function reviewRevisionItem(
  state: ProgressState,
  itemId: string,
  recalled: boolean,
  now: Date = new Date(),
): ProgressState {
  const today = localDateKey(now);
  const item = state.revision.find((entry) => entry.id === itemId);
  if (!item) return state;
  const interval = recalled ? Math.min(item.interval + 1, REVIEW_INTERVALS.length - 1) : 0;
  const updated: RevisionItem = {
    ...item,
    interval,
    lapses: item.lapses + (recalled ? 0 : 1),
    dueAt: addDays(today, REVIEW_INTERVALS[interval] ?? 1),
    lastReviewedAt: now.toISOString(),
  };
  return { ...state, revision: state.revision.map((entry) => (entry.id === itemId ? updated : entry)) };
}

export function toggleBookmark(state: ProgressState, key: string): ProgressState {
  const has = state.bookmarks.includes(key);
  return { ...state, bookmarks: has ? state.bookmarks.filter((item) => item !== key) : [...state.bookmarks, key] };
}

export function resetProgress(now: Date = new Date()): ProgressState {
  return createDefaultProgress(now);
}

export function buildExportPayload(state: ProgressState, now: Date = new Date()): string {
  return JSON.stringify(
    {
      app: EXPORT_APP_ID,
      version: PROGRESS_VERSION,
      exportedAt: now.toISOString(),
      progress: state,
    },
    null,
    2,
  );
}

/* -------------------------------------------------------------------------- */
/* Validation and import                                                      */
/* -------------------------------------------------------------------------- */

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function asNonNegativeInt(value: unknown, fallback = 0): number {
  return Math.max(0, Math.floor(asNumber(value, fallback)));
}

function cleanRecord<T>(value: unknown, mapValue: (entry: unknown) => T | null): Record<string, T> {
  if (!isRecord(value)) return {};
  const output: Record<string, T> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (!isSafeKey(key) || key.length > 200) continue;
    const mapped = mapValue(entry);
    if (mapped !== null) output[key] = mapped;
  }
  return output;
}

function cleanResultSummary(value: unknown): ResultSummary | null {
  if (!isRecord(value)) return null;
  const timestamp = asString(value.lastAttemptAt, new Date(0).toISOString());
  return {
    bestScore: asNonNegativeInt(value.bestScore),
    bestTotal: asNonNegativeInt(value.bestTotal),
    lastScore: asNonNegativeInt(value.lastScore),
    lastTotal: asNonNegativeInt(value.lastTotal),
    passed: value.passed === true,
    attempts: asNonNegativeInt(value.attempts),
    lastAttemptAt: timestamp,
    firstPassedAt: typeof value.firstPassedAt === 'string' ? value.firstPassedAt : undefined,
  };
}

function cleanRevisionItem(value: unknown): RevisionItem | null {
  if (!isRecord(value)) return null;
  const kind = value.kind;
  const reason = value.reason;
  if (kind !== 'question' && kind !== 'lesson' && kind !== 'problem' && kind !== 'topic') return null;
  if (reason !== 'incorrect' && reason !== 'hint' && reason !== 'completed' && reason !== 'reinforce') return null;
  const id = asString(value.id);
  const dueAt = asString(value.dueAt);
  if (!id || !/^\d{4}-\d{2}-\d{2}$/.test(dueAt)) return null;
  return {
    id: id.slice(0, 240),
    kind,
    refId: asString(value.refId).slice(0, 240),
    label: asString(value.label, 'Revision item').slice(0, 300),
    href: asString(value.href, '/revision').slice(0, 400),
    moduleId: typeof value.moduleId === 'string' ? value.moduleId : undefined,
    reason,
    dueAt,
    interval: Math.min(REVIEW_INTERVALS.length - 1, Math.max(0, asNonNegativeInt(value.interval))),
    lapses: asNonNegativeInt(value.lapses),
    createdAt: asString(value.createdAt, new Date(0).toISOString()),
    lastReviewedAt: typeof value.lastReviewedAt === 'string' ? value.lastReviewedAt : undefined,
  };
}

function cleanActivityDay(value: unknown): ActivityDay | null {
  if (!isRecord(value)) return null;
  return {
    lessons: asNonNegativeInt(value.lessons),
    quizzes: asNonNegativeInt(value.quizzes),
    problems: asNonNegativeInt(value.problems),
    seconds: asNonNegativeInt(value.seconds),
  };
}

/**
 * Validate untrusted JSON (from localStorage or an imported file).
 * Unknown fields are dropped. Bad entries are ignored instead of crashing the app.
 */
export function sanitizeProgress(raw: unknown, now: Date = new Date()): ProgressState {
  const fallback = createDefaultProgress(now);
  if (!isRecord(raw)) return fallback;
  const candidate = isRecord(raw.progress) ? raw.progress : raw;
  if (candidate.version !== PROGRESS_VERSION) return fallback;

  const state: ProgressState = {
    version: PROGRESS_VERSION,
    startedAt: /^\d{4}-\d{2}-\d{2}$/.test(asString(candidate.startedAt))
      ? asString(candidate.startedAt)
      : fallback.startedAt,
    completedLessons: cleanRecord(candidate.completedLessons, (entry) => {
      if (!isRecord(entry)) return null;
      return {
        completedAt: asString(entry.completedAt, now.toISOString()),
        score: asNonNegativeInt(entry.score),
        total: asNonNegativeInt(entry.total),
      };
    }),
    moduleResults: cleanRecord(candidate.moduleResults, (entry) => {
      if (!isRecord(entry)) return null;
      return {
        passed: entry.passed === true,
        bestScore: asNonNegativeInt(entry.bestScore),
        bestTotal: asNonNegativeInt(entry.bestTotal),
        lastAttemptAt: asString(entry.lastAttemptAt, now.toISOString()),
      };
    }),
    problemProgress: cleanRecord(candidate.problemProgress, (entry) => {
      if (!isRecord(entry)) return null;
      return {
        solved: entry.solved === true,
        attempted: entry.attempted === true,
        attempts: asNonNegativeInt(entry.attempts),
        usedHints: entry.usedHints === true,
        solvedAt: typeof entry.solvedAt === 'string' ? entry.solvedAt : undefined,
        lastAttemptAt: typeof entry.lastAttemptAt === 'string' ? entry.lastAttemptAt : undefined,
      };
    }),
    bookmarks: Array.isArray(candidate.bookmarks)
      ? Array.from(new Set(candidate.bookmarks.filter((item): item is string => typeof item === 'string'))).slice(0, 500)
      : [],
    results: cleanRecord(candidate.results, cleanResultSummary),
    attempts: Array.isArray(candidate.attempts)
      ? candidate.attempts
          .filter(isRecord)
          .slice(0, 300)
          .map((entry) => ({
            id: asString(entry.id, 'attempt'),
            key: asString(entry.key),
            kind: asString(entry.kind, 'quick') as AttemptKind,
            refId: asString(entry.refId),
            title: asString(entry.title, 'Attempt'),
            score: asNonNegativeInt(entry.score),
            total: asNonNegativeInt(entry.total),
            passed: entry.passed === true,
            timestamp: asString(entry.timestamp, now.toISOString()),
            wrongQuestionIds: Array.isArray(entry.wrongQuestionIds)
              ? entry.wrongQuestionIds.filter((id): id is string => typeof id === 'string').slice(0, 200)
              : [],
            breakdown: cleanRecord(entry.breakdown, (stat) =>
              isRecord(stat)
                ? { correct: asNonNegativeInt(stat.correct), total: asNonNegativeInt(stat.total) }
                : null,
            ),
          }))
      : [],
    activity: cleanRecord(candidate.activity, cleanActivityDay),
    revision: Array.isArray(candidate.revision)
      ? candidate.revision
          .map(cleanRevisionItem)
          .filter((item): item is RevisionItem => item !== null)
          .slice(0, 600)
      : [],
    submissions: Array.isArray(candidate.submissions)
      ? candidate.submissions
          .filter(isRecord)
          .slice(0, 100)
          .map((entry) => ({
            id: asString(entry.id, 'submission'),
            problemId: asString(entry.problemId),
            code: asString(entry.code).slice(0, 20_000),
            passed: entry.passed === true,
            total: asNonNegativeInt(entry.total),
            passedCount: asNonNegativeInt(entry.passedCount),
            timestamp: asString(entry.timestamp, now.toISOString()),
            usedHints: entry.usedHints === true,
            mode: entry.mode === 'run' ? ('run' as const) : ('submit' as const),
          }))
      : [],
    streak: {
      current: 0,
      longest: 0,
      lastActiveDate: null,
    },
    dailyChallenge: cleanRecord(candidate.dailyChallenge, (entry) => {
      if (!isRecord(entry)) return null;
      return { problemId: asString(entry.problemId), solved: entry.solved === true };
    }),
    topicStats: cleanRecord(candidate.topicStats, (entry) => {
      if (!isRecord(entry)) return null;
      return { correct: asNonNegativeInt(entry.correct), total: asNonNegativeInt(entry.total) };
    }),
  };

  if (isRecord(candidate.streak)) {
    state.streak = {
      current: asNonNegativeInt(candidate.streak.current),
      longest: asNonNegativeInt(candidate.streak.longest),
      lastActiveDate:
        typeof candidate.streak.lastActiveDate === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(candidate.streak.lastActiveDate)
          ? candidate.streak.lastActiveDate
          : null,
    };
  }
  return state;
}

export function parseStoredProgress(raw: string | null, now: Date = new Date()): ProgressState {
  if (!raw) return createDefaultProgress(now);
  const parsed = safeJsonParse<unknown>(raw);
  if (parsed === null) return createDefaultProgress(now);
  return sanitizeProgress(parsed, now);
}

export function importProgressJson(raw: string, now: Date = new Date()): { ok: true; state: ProgressState } | { ok: false; error: string } {
  if (raw.length > 1_000_000) return { ok: false, error: 'The file is larger than 1 MB.' };
  const parsed = safeJsonParse<unknown>(raw);
  if (parsed === null) return { ok: false, error: 'The file is not valid JSON.' };
  if (!isRecord(parsed)) return { ok: false, error: 'The file does not contain a progress object.' };
  if (parsed.app !== undefined && parsed.app !== EXPORT_APP_ID) {
    return { ok: false, error: 'This JSON file was not exported by DSA Mastery 90.' };
  }
  const candidate = isRecord(parsed.progress) ? parsed.progress : parsed;
  if (candidate.version !== PROGRESS_VERSION) {
    return { ok: false, error: `Unsupported progress version. Expected version ${PROGRESS_VERSION}.` };
  }
  return { ok: true, state: sanitizeProgress(candidate, now) };
}
