import { describe, expect, it } from 'vitest';
import {
  REVIEW_INTERVALS,
  addDays,
  addStudySeconds,
  applyAttempt,
  applyProblemSubmission,
  buildExportPayload,
  createDefaultProgress,
  importProgressJson,
  localDateKey,
  parseStoredProgress,
  resetProgress,
  reviewRevisionItem,
  sanitizeProgress,
  toggleBookmark,
} from '../lib/progress';
import { isModuleUnlocked } from '../lib/assessments';
import { getDashboardStats, isProblemSolved, solvedProblemIds } from '../lib/selectors';

const day = (offset: number) => new Date(2026, 0, 1 + offset, 12, 0, 0);
const key = (offset: number) => localDateKey(day(offset));

describe('progress state', () => {
  it('creates a clean default and resets', () => {
    const state = createDefaultProgress(day(0));
    expect(state.completedLessons).toEqual({});
    expect(state.version).toBe(1);
    expect(state.streak.current).toBe(0);
    expect(resetProgress(day(3)).startedAt).toBe(key(3));
  });

  it('does not complete a lesson on a failed attempt and locks nothing', () => {
    const state = applyAttempt(createDefaultProgress(day(0)), {
      key: 'lesson:m1-recursion',
      kind: 'lesson',
      refId: 'm1-recursion',
      title: 'Recursion',
      score: 2,
      total: 5,
      passed: false,
      wrong: [{ questionId: 'q-rec-1', lessonSlug: 'm1-recursion', moduleId: 'm1', prompt: 'What is a base case?' }],
      breakdown: { m1: { correct: 2, total: 5 } },
      now: day(0),
    });
    expect(state.completedLessons['m1-recursion']).toBeUndefined();
    expect(state.attempts).toHaveLength(1);
    expect(state.revision.find((item) => item.id === 'question:q-rec-1')).toBeTruthy();
    expect(state.revision.find((item) => item.id === 'topic:m1')).toBeTruthy();
    expect(state.topicStats.m1).toEqual({ correct: 2, total: 5 });
    expect(state.streak.current).toBe(1);

    const failedTest = applyAttempt(state, {
      key: 'assessment:module-1-test',
      kind: 'module-test',
      refId: 'm1',
      title: 'Programming Foundations test',
      score: 5,
      total: 11,
      passed: false,
      wrong: [],
      breakdown: {},
      now: day(0),
    });
    expect(failedTest.moduleResults.m1).toBeUndefined();
    expect(isModuleUnlocked('m2', failedTest.moduleResults)).toBe(true);
  });

  it('completes a lesson only after a passing attempt and schedules revision', () => {
    const state = applyAttempt(createDefaultProgress(day(0)), {
      key: 'lesson:m1-recursion',
      kind: 'lesson',
      refId: 'm1-recursion',
      title: 'Recursion',
      score: 4,
      total: 5,
      passed: true,
      wrong: [],
      breakdown: { m1: { correct: 4, total: 5 } },
      now: day(0),
    });
    expect(state.completedLessons['m1-recursion'].score).toBe(4);
    const lessonReview = state.revision.find((item) => item.id === 'lesson:m1-recursion');
    expect(lessonReview?.dueAt).toBe(addDays(key(0), REVIEW_INTERVALS[1]));
    expect(state.activity[key(0)].lessons).toBe(1);
    expect(state.activity[key(0)].quizzes).toBe(1);
  });

  it('records a module test pass when 70% or more is scored', () => {
    const state = applyAttempt(createDefaultProgress(day(0)), {
      key: 'assessment:module-1-test',
      kind: 'module-test',
      refId: 'm1',
      title: 'Module 1 test',
      score: 8,
      total: 11,
      passed: true,
      wrong: [],
      breakdown: { m1: { correct: 7, total: 10 } },
      now: day(0),
    });
    expect(state.moduleResults.m1.passed).toBe(true);
    expect(isModuleUnlocked('m1', state.moduleResults)).toBe(true);
    expect(isModuleUnlocked('m2', state.moduleResults)).toBe(true);
    expect(isModuleUnlocked('m3', state.moduleResults)).toBe(true);

    const retakeFailed = applyAttempt(state, {
      key: 'assessment:module-1-test',
      kind: 'module-test',
      refId: 'm1',
      title: 'Module 1 test',
      score: 3,
      total: 11,
      passed: false,
      wrong: [],
      breakdown: {},
      now: day(1),
    });
    expect(retakeFailed.moduleResults.m1.passed).toBe(true);
    expect(retakeFailed.results['assessment:module-1-test'].bestScore).toBe(8);
  });

  it('marks a problem solved only on a fully passing submit, not a run', () => {
    const base = createDefaultProgress(day(0));
    const runOnly = applyProblemSubmission(base, {
      problemKey: 'problem:1',
      problemId: 1,
      title: 'Two Sum',
      moduleId: 'm1',
      code: 'class Solution: pass',
      passed: true,
      passedCount: 3,
      total: 3,
      usedHints: false,
      mode: 'run',
      now: day(0),
    });
    expect(isProblemSolved(runOnly, 1)).toBe(false);
    expect(runOnly.problemProgress['problem:1'].attempted).toBe(true);
    expect(runOnly.activity[key(0)]).toBeUndefined();

    const hinted = applyProblemSubmission(runOnly, {
      problemKey: 'problem:1',
      problemId: 1,
      title: 'Two Sum',
      moduleId: 'm1',
      code: 'class Solution: pass',
      passed: true,
      passedCount: 5,
      total: 5,
      usedHints: true,
      mode: 'submit',
      now: day(0),
    });
    expect(isProblemSolved(hinted, 1)).toBe(true);
    expect(Array.from(solvedProblemIds(hinted))).toEqual([1]);
    expect(hinted.submissions).toHaveLength(2);
    expect(hinted.activity[key(0)].problems).toBe(1);
    const review = hinted.revision.find((item) => item.id === 'problem:problem:1');
    expect(review?.reason).toBe('hint');
    expect(review?.dueAt).toBe(addDays(key(0), 1));

    const wrongSubmit = applyProblemSubmission(base, {
      problemKey: 'problem:2',
      problemId: 2,
      title: 'Add Two Numbers',
      moduleId: 'm3',
      code: 'x',
      passed: false,
      passedCount: 2,
      total: 5,
      usedHints: false,
      mode: 'submit',
      now: day(0),
    });
    expect(isProblemSolved(wrongSubmit, 2)).toBe(false);
  });

  it('tracks the daily challenge only for the day it was submitted', () => {
    const state = applyProblemSubmission(createDefaultProgress(day(0)), {
      problemKey: 'problem:121',
      problemId: 121,
      title: 'Best Time to Buy and Sell Stock',
      moduleId: 'm2',
      code: 'x',
      passed: true,
      passedCount: 5,
      total: 5,
      usedHints: false,
      mode: 'submit',
      isDailyChallenge: true,
      now: day(0),
    });
    expect(state.dailyChallenge[key(0)]).toEqual({ problemId: 'problem:121', solved: true });
    expect(state.dailyChallenge[key(1)]).toBeUndefined();
  });

  it('moves revision intervals forward on recall and resets on a miss', () => {
    let state = applyAttempt(createDefaultProgress(day(0)), {
      key: 'lesson:m1-recursion',
      kind: 'lesson',
      refId: 'm1-recursion',
      title: 'Recursion',
      score: 5,
      total: 5,
      passed: true,
      wrong: [],
      breakdown: { m1: { correct: 5, total: 5 } },
      now: day(0),
    });
    const id = 'lesson:m1-recursion';
    expect(state.revision[0].interval).toBe(1);
    state = reviewRevisionItem(state, id, true, day(3));
    expect(state.revision[0].interval).toBe(2);
    expect(state.revision[0].dueAt).toBe(addDays(key(3), REVIEW_INTERVALS[2]));
    expect(state.revision[0].lastReviewedAt).toBe(day(3).toISOString());
    state = reviewRevisionItem(state, id, false, day(10));
    expect(state.revision[0].interval).toBe(0);
    expect(state.revision[0].lapses).toBe(1);
    expect(state.revision[0].dueAt).toBe(addDays(key(10), REVIEW_INTERVALS[0]));
  });

  it('toggles bookmarks and counts active study seconds and streaks once', () => {
    let state = createDefaultProgress(day(0));
    state = toggleBookmark(state, 'problem:1');
    expect(state.bookmarks).toEqual(['problem:1']);
    state = toggleBookmark(state, 'problem:1');
    expect(state.bookmarks).toEqual([]);

    state = addStudySeconds(state, key(0), 30, true);
    expect(state.activity[key(0)].seconds).toBe(30);
    expect(state.streak.current).toBe(1);
    state = addStudySeconds(state, key(0), 60, true);
    expect(state.activity[key(0)].seconds).toBe(90);
    expect(state.streak.current).toBe(1);
    state = addStudySeconds(state, key(1), 30, true);
    expect(state.streak.current).toBe(2);
    expect(state.streak.longest).toBe(2);
    state = addStudySeconds(state, key(4), 30, true);
    expect(state.streak.current).toBe(1);
    expect(state.streak.longest).toBe(2);
    state = addStudySeconds(state, key(4), 30, false);
    expect(state.activity[key(4)].seconds).toBe(60);
    state = addStudySeconds(state, key(4), 0, true);
    expect(state.activity[key(4)].seconds).toBe(60);
  });

  it('sanitizes corrupted storage and exported data safely', () => {
    expect(parseStoredProgress(null).completedLessons).toEqual({});
    expect(parseStoredProgress('{not json').completedLessons).toEqual({});
    expect(parseStoredProgress('null').version).toBe(1);
    expect(sanitizeProgress({ version: 999, completedLessons: {} }, day(0)).completedLessons).toEqual({});
    expect(sanitizeProgress('garbage', day(0)).version).toBe(1);

    const dirty = sanitizeProgress(
      {
        version: 1,
        startedAt: 'not-a-date',
        completedLessons: { 'm1-recursion': { completedAt: 'x', score: 7, total: 10 }, bad: 'nope' },
        bookmarks: ['a', 'a', 5, 'problem:1'],
        revision: [{ id: 'x', kind: 'not-real', dueAt: '9999-99-99' }, { id: 'ok', kind: 'question', refId: 'q', label: 'L', href: '/x', reason: 'incorrect', dueAt: '2026-01-02', interval: 99 }],
        streak: { current: -5, longest: '3', lastActiveDate: 'bad' },
        topicStats: { m1: { correct: 2, total: 4 } },
      },
      day(0),
    );
    expect(dirty.startedAt).toBe(key(0));
    expect(dirty.completedLessons['m1-recursion'].score).toBe(7);
    expect(dirty.completedLessons.bad).toBeUndefined();
    expect(dirty.bookmarks).toEqual(['a', 'problem:1']);
    expect(dirty.revision).toHaveLength(1);
    expect(dirty.revision[0].interval).toBe(REVIEW_INTERVALS.length - 1);
    expect(dirty.streak).toEqual({ current: 0, longest: 0, lastActiveDate: null });
    expect(dirty.topicStats.m1).toEqual({ correct: 2, total: 4 });
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });

  it('exports and imports a round trip, and rejects foreign or broken files', () => {
    let state = applyAttempt(createDefaultProgress(day(0)), {
      key: 'lesson:m1-recursion',
      kind: 'lesson',
      refId: 'm1-recursion',
      title: 'Recursion',
      score: 5,
      total: 5,
      passed: true,
      wrong: [],
      breakdown: { m1: { correct: 5, total: 5 } },
      now: day(0),
    });
    state = applyProblemSubmission(state, {
      problemKey: 'problem:1',
      problemId: 1,
      title: 'Two Sum',
      moduleId: 'm1',
      code: 'class Solution: pass',
      passed: true,
      passedCount: 5,
      total: 5,
      usedHints: false,
      mode: 'submit',
      now: day(0),
    });
    const payload = buildExportPayload(state, day(0));
    const imported = importProgressJson(payload, day(1));
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.state.completedLessons).toEqual(state.completedLessons);
      expect(imported.state.problemProgress).toEqual(state.problemProgress);
      expect(imported.state.revision).toHaveLength(state.revision.length);
      expect(imported.state.submissions).toHaveLength(1);
    }
    expect(importProgressJson('nope', day(0)).ok).toBe(false);
    expect(importProgressJson('[]', day(0)).ok).toBe(false);
    expect(importProgressJson(JSON.stringify({ app: 'other-app', version: 1, progress: {} }), day(0)).ok).toBe(false);
    expect(importProgressJson(JSON.stringify({ app: 'dsa-mastery-90', version: 2, progress: {} }), day(0)).ok).toBe(false);
    expect(importProgressJson('x'.repeat(1_000_001), day(0)).ok).toBe(false);
  });

  it('derives dashboard statistics from real state', () => {
    let state = createDefaultProgress(day(0));
    state = applyProblemSubmission(state, {
      problemKey: 'problem:1',
      problemId: 1,
      title: 'Two Sum',
      moduleId: 'm1',
      code: 'x',
      passed: true,
      passedCount: 5,
      total: 5,
      usedHints: false,
      mode: 'submit',
      now: day(0),
    });
    state = applyProblemSubmission(state, {
      problemKey: 'problem:121',
      problemId: 121,
      title: 'Best Time to Buy and Sell Stock',
      moduleId: 'm2',
      code: 'x',
      passed: true,
      passedCount: 5,
      total: 5,
      usedHints: false,
      mode: 'submit',
      now: day(1),
    });
    state = applyAttempt(state, {
      key: 'lesson:m1-recursion',
      kind: 'lesson',
      refId: 'm1-recursion',
      title: 'Recursion',
      score: 3,
      total: 5,
      passed: false,
      wrong: [],
      breakdown: { m1: { correct: 3, total: 5 } },
      now: day(2),
    });
    const stats = getDashboardStats(state, day(2));
    expect(stats.currentDay).toBe(3);
    expect(stats.solvedProblems).toBe(2);
    expect(stats.solvedByDifficulty.Easy).toBe(2);
    expect(stats.completedLessons).toBe(0);
    expect(stats.accuracyPercent).toBe(60);
    expect(stats.currentStreak).toBe(3);
    expect(stats.weeklyPerformance[0].problems).toBe(2);
    expect(stats.lastSevenDays).toHaveLength(7);
    expect(stats.weakTopics.map((topic) => topic.moduleId)).toEqual(['m1']);
    expect(stats.dueRevision.length).toBeGreaterThan(0);
  });
});
