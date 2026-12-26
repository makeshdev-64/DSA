import { describe, expect, it } from 'vitest';
import { ALL_ASSESSMENTS, ASSESSMENT_BY_SLUG, assessmentMaxScore, isModuleUnlocked } from '../lib/assessments';
import { MODULES, getQuestionPool, moduleTestSlug } from '../lib/curriculum';
import { PATTERNS, PATTERN_BY_SLUG, PATTERN_QUIZ } from '../lib/patterns';
import { PROBLEM_BY_ID, PROBLEMS } from '../lib/problems';
import { buildRevisionQuiz, getDailyChallenge, getDailyQuiz } from '../lib/daily';
import { VISUALIZER_CATEGORIES, buildVisualizerSteps } from '../lib/visualizers';
import { modulePatterns, moduleProblems, moduleVisualizers } from '../lib/module-content';
import { LESSONS } from '../lib/curriculum';
import type { BacktrackData, DpData, ListData, SearchData, SortData, TreeData } from '../lib/visualizers';

describe('assessments', () => {
  it('builds 15 module tests with pass mark 70 and real questions', () => {
    const moduleTests = ALL_ASSESSMENTS.filter((assessment) => assessment.kind === 'module-test');
    expect(moduleTests).toHaveLength(15);
    for (const mod of MODULES) {
      const assessment = ASSESSMENT_BY_SLUG[moduleTestSlug(mod)];
      expect(assessment).toBeTruthy();
      expect(assessment.moduleId).toBe(mod.id);
      expect(assessment.passPercent).toBe(70);
      expect(assessment.questions.length, `${mod.id} has ${assessment.questions.length} questions`).toBeGreaterThanOrEqual(6);
      expect(assessment.questions.length).toBeLessThanOrEqual(10);
      expect(new Set(assessment.questions.map((question) => question.id)).size).toBe(assessment.questions.length);
      for (const question of assessment.questions) {
        expect(question.moduleId).toBe(mod.id);
        expect(question.options[question.answer]).toBeTruthy();
      }
      for (const id of assessment.problemIds) expect(PROBLEM_BY_ID[id], `${mod.id} problem ${id}`).toBeTruthy();
      expect(assessmentMaxScore(assessment)).toBe(assessment.questions.length + assessment.problemIds.length);
    }
  });

  it('builds weekly, timed, mock, revision, and final assessments', () => {
    expect(ALL_ASSESSMENTS.filter((assessment) => assessment.kind === 'weekly')).toHaveLength(12);
    for (let week = 1; week <= 12; week += 1) {
      const assessment = ASSESSMENT_BY_SLUG[`week-${week}-test`];
      expect(assessment?.kind).toBe('weekly');
      expect(assessment?.timed).toBe(true);
      expect(assessment?.questions.length).toBeGreaterThan(0);
      expect(assessment?.questions.length).toBeLessThanOrEqual(8);
    }
    const final = ASSESSMENT_BY_SLUG['final-assessment'];
    expect(final.questions).toHaveLength(30);
    expect(final.kind).toBe('final');
    expect(final.timed).toBe(true);
    expect(final.passPercent).toBe(70);
    expect(new Set(final.questions.map((question) => question.id)).size).toBe(30);
    for (const slug of ['mixed-challenge', 'timed-coding-1', 'timed-coding-2', 'mock-interview-1', 'mock-interview-2', 'revision-test']) {
      const assessment = ASSESSMENT_BY_SLUG[slug];
      expect(assessment, slug).toBeTruthy();
      expect(assessment.questions.length + assessment.problemIds.length).toBeGreaterThan(0);
      for (const id of assessment.problemIds) expect(PROBLEM_BY_ID[id], `${slug} problem ${id}`).toBeTruthy();
    }
    expect(ASSESSMENT_BY_SLUG['timed-coding-1'].questions).toHaveLength(0);
    expect(ASSESSMENT_BY_SLUG['mock-interview-1'].problemIds).toHaveLength(1);
    expect(new Set(ALL_ASSESSMENTS.map((assessment) => assessment.slug)).size).toBe(ALL_ASSESSMENTS.length);
  });

  it('keeps every module open with no locks', () => {
    expect(isModuleUnlocked('m1', {})).toBe(true);
    expect(isModuleUnlocked('m2', {})).toBe(true);
    expect(isModuleUnlocked('m3', { m1: { passed: true }, m2: { passed: false } })).toBe(true);
    expect(isModuleUnlocked('m15', {})).toBe(true);
  });

  it('question pool is unique and large enough for the final assessment', () => {
    const pool = getQuestionPool();
    expect(pool.length).toBeGreaterThanOrEqual(30);
    expect(new Set(pool.map((question) => question.id)).size).toBe(pool.length);
  });
});

describe('patterns', () => {
  it('has 16 complete patterns with valid practice problems and unique slugs', () => {
    expect(PATTERNS).toHaveLength(16);
    expect(new Set(PATTERNS.map((pattern) => pattern.slug)).size).toBe(16);
    for (const pattern of PATTERNS) {
      expect(PATTERN_BY_SLUG[pattern.slug]).toBe(pattern);
      expect(pattern.what.length).toBeGreaterThan(40);
      expect(pattern.why.length).toBeGreaterThan(40);
      expect(pattern.recognize.length).toBeGreaterThanOrEqual(2);
      expect(pattern.clues.length).toBeGreaterThanOrEqual(2);
      expect(pattern.avoid.length).toBeGreaterThanOrEqual(1);
      expect(pattern.variations.length).toBeGreaterThanOrEqual(2);
      expect(pattern.steps.length).toBeGreaterThanOrEqual(3);
      expect(pattern.pseudocode.split('\n').length).toBeGreaterThanOrEqual(4);
      expect(pattern.visual.steps.length).toBeGreaterThanOrEqual(3);
      expect(MODULES.some((module) => module.id === pattern.moduleId)).toBe(true);
      expect(VISUALIZER_CATEGORIES.some((category) => category.id === pattern.visualizerId)).toBe(true);
      expect(pattern.practiceIds.length).toBeGreaterThanOrEqual(1);
      for (const id of pattern.practiceIds) expect(PROBLEM_BY_ID[id], `${pattern.slug} practice ${id}`).toBeTruthy();
    }
  });

  it('has a recognition quiz whose options include the answer and use real pattern slugs', () => {
    expect(PATTERN_QUIZ).toHaveLength(16);
    expect(new Set(PATTERN_QUIZ.map((item) => item.id)).size).toBe(16);
    for (const item of PATTERN_QUIZ) {
      expect(PATTERN_BY_SLUG[item.answer], item.id).toBeTruthy();
      expect(item.statement.length).toBeGreaterThan(20);
      expect(item.explanation.length).toBeGreaterThan(20);
      expect(item.options).toContain(item.answer);
      expect(item.options?.length).toBe(4);
      for (const option of item.options ?? []) expect(PATTERN_BY_SLUG[option], `${item.id} option ${option}`).toBeTruthy();
    }
  });
});

describe('module hubs', () => {
  it('groups lessons, patterns, visualizers, and problems for every module', () => {
    for (const mod of MODULES) {
      const lessons = LESSONS.filter((lesson) => lesson.moduleId === mod.id);
      expect(lessons.length, `${mod.id} lessons`).toBeGreaterThan(0);
      expect(moduleVisualizers(mod.id).length, `${mod.id} visualizers`).toBeGreaterThan(0);
      expect(moduleProblems(mod.id).length, `${mod.id} problems`).toBeGreaterThan(0);
      for (const pattern of modulePatterns(mod.id)) {
        expect(pattern.moduleId === mod.id || pattern.relatedModuleIds?.includes(mod.id), pattern.slug).toBe(true);
      }
    }
    expect(modulePatterns('m2').map((pattern) => pattern.slug)).toEqual(expect.arrayContaining(['two-pointers', 'sliding-window', 'prefix-sum']));
  });
});

describe('daily practice', () => {
  it('gives a deterministic five-question quiz and a stable challenge per date', () => {
    const first = getDailyQuiz('2026-03-14');
    const second = getDailyQuiz('2026-03-14');
    const nextDay = getDailyQuiz('2026-03-15');
    expect(first).toHaveLength(5);
    expect(first.map((question) => question.id)).toEqual(second.map((question) => question.id));
    expect(new Set(first.map((question) => question.id)).size).toBe(5);
    expect(first.map((question) => question.id)).not.toEqual(nextDay.map((question) => question.id));
    const challenge = getDailyChallenge('2026-03-14');
    expect(challenge).toBeTruthy();
    expect(getDailyChallenge('2026-03-14')?.id).toBe(challenge?.id);
    expect(PROBLEMS.some((problem) => problem.id === challenge?.id)).toBe(true);
  });

  it('builds a deterministic revision quiz from candidate questions', () => {
    const pool = getQuestionPool();
    const quiz = buildRevisionQuiz(pool, 10, 'test-seed');
    expect(quiz).toHaveLength(10);
    expect(new Set(quiz.map((question) => question.id)).size).toBe(10);
    expect(buildRevisionQuiz(pool, 10, 'test-seed').map((question) => question.id)).toEqual(quiz.map((question) => question.id));
    expect(buildRevisionQuiz([], 10).length).toBe(0);
  });
});

describe('visualizer builders', () => {
  it('has 14 categories and every default input builds valid steps', () => {
    expect(VISUALIZER_CATEGORIES).toHaveLength(14);
    expect(new Set(VISUALIZER_CATEGORIES.map((category) => category.id)).size).toBe(14);
    for (const category of VISUALIZER_CATEGORIES) {
      const result = buildVisualizerSteps(category.id, category.defaultInput, category.defaultOption ?? '', category.defaultTarget ?? '');
      expect(result.error, `${category.id} error: ${result.error}`).toBeUndefined();
      expect(result.steps.length, `${category.id} steps`).toBeGreaterThan(1);
      for (const step of result.steps) {
        expect(step.title.length, category.id).toBeGreaterThan(0);
        expect(step.detail.length, category.id).toBeGreaterThan(10);
        expect(step.data, category.id).toBeTruthy();
      }
    }
  });

  it('reports helpful errors for invalid input without throwing', () => {
    const cases: [Parameters<typeof buildVisualizerSteps>[0], string][] = [
      ['arrays', 'abc'], ['linked-list', '1, x'], ['stacks', ''], ['queues', '1, q'], ['hash-tables', 'nope'],
      ['binary-trees', 'null, 1, 2'], ['bst', '5, 5'], ['heaps', '1, z'], ['graphs', 'A-B-C'], ['sorting', '5, x'],
      ['searching', '3, 1, 2'], ['recursion', '99'], ['backtracking', '1, 1'], ['dynamic-programming', '0'],
    ];
    for (const [id, input] of cases) {
      const result = buildVisualizerSteps(id, input, '', '');
      expect(result.error, `${id} should reject "${input}"`).toBeTruthy();
      expect(result.steps).toHaveLength(0);
    }
  });

  it('produces correct final states for key algorithms', () => {
    const list = buildVisualizerSteps('linked-list', '1, 2, 3, 4, 5', 'reverse');
    const listFinal = list.steps[list.steps.length - 1].data as ListData;
    expect(listFinal.result).toBe('return prev');
    expect(listFinal.head).toBe(4);
    expect(listFinal.nodes.map((node) => node.next)).toEqual([null, 0, 1, 2, 3]);

    const middle = buildVisualizerSteps('linked-list', '1, 2, 3, 4, 5', 'middle');
    expect((middle.steps[middle.steps.length - 1].data as ListData).result).toBe('middle = 3');

    const deleted = buildVisualizerSteps('linked-list', '1, 2, 3, 4, 5', 'delete', '3');
    const deletedFinal = deleted.steps[deleted.steps.length - 1].data as ListData;
    expect(deletedFinal.nodes.find((node) => node.value === 3)?.removed).toBe(true);
    expect(deletedFinal.nodes[0].next).toBe(1);
    expect(deletedFinal.nodes[2].next).toBe(4);

    for (const option of ['bubble', 'selection', 'insertion']) {
      const sorted = buildVisualizerSteps('sorting', '5, 2, 9, 1, 5, 6, 3', option);
      expect((sorted.steps[sorted.steps.length - 1].data as SortData).cells).toEqual([1, 2, 3, 5, 5, 6, 9]);
    }

    const search = buildVisualizerSteps('searching', '1, 3, 5, 7, 9, 11, 13, 15', '', '11');
    expect((search.steps[search.steps.length - 1].data as SearchData).found).toBe(true);
    const missing = buildVisualizerSteps('searching', '1, 3, 5, 7, 9, 11, 13, 15', '', '8');
    const missingFinal = missing.steps[missing.steps.length - 1].data as SearchData;
    expect(missingFinal.found).toBe(false);
    expect(missingFinal.done).toBe(true);

    const tree = buildVisualizerSteps('binary-trees', '1, 2, 3, 4, 5, null, 6', '', '');
    expect((tree.steps[tree.steps.length - 1].data as TreeData).output).toEqual([1, 2, 3, 4, 5, 6]);

    const subsets = buildVisualizerSteps('backtracking', '1, 2, 3', '', '');
    expect((subsets.steps[subsets.steps.length - 1].data as BacktrackData).results).toHaveLength(8);

    const dp = buildVisualizerSteps('dynamic-programming', '11', '', '');
    const dpFinal = dp.steps[dp.steps.length - 1].data as DpData;
    expect(dpFinal.cells[11]).toBe(3);
    expect(dpFinal.cells[6]).toBe(2);

    const heap = buildVisualizerSteps('heaps', '5, 3, 8, 1, 9, 2, 7', '', '');
    const heapFinal = (heap.steps[heap.steps.length - 1].data as { cells: number[] }).cells;
    for (let i = 1; i < heapFinal.length; i += 1) {
      expect(heapFinal[Math.floor((i - 1) / 2)]).toBeLessThanOrEqual(heapFinal[i]);
    }

    const graph = buildVisualizerSteps('graphs', 'A-B, B-C, A-C, C-D', 'bfs', '');
    const bfs = graph.steps[graph.steps.length - 1].data as { output: string[]; mode: string };
    expect(bfs.mode).toBe('bfs');
    expect(bfs.output[0]).toBe('A');
    expect(bfs.output).toHaveLength(4);
  });
});
