import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { LESSONS, MODULES } from '../lib/curriculum';
import { buildProgram, deepEqual, parseActual } from '../lib/harness';
import { PROBLEMS, PROBLEM_BY_ID } from '../lib/problems';
import { getSchedule, getWeekModuleIds } from '../lib/schedule';
import type { Harness, TestCase } from '../lib/types';

function runPython(program: string, test: TestCase): { ok: boolean; value?: unknown; error?: string } {
  const result = spawnSync('python3', ['-c', program], {
    input: JSON.stringify(test.input),
    encoding: 'utf8',
    timeout: 8000,
  });
  if (result.error) return { ok: false, error: result.error.message };
  if (result.status !== 0) return { ok: false, error: result.stderr.trim().split('\n').slice(-3).join(' | ') };
  const parsed = parseActual(result.stdout);
  if (!parsed.ok) return { ok: false, error: parsed.error };
  return { ok: true, value: parsed.value };
}

function checkSolution(label: string, code: string, harness: Harness, tests: TestCase[]): string[] {
  const program = buildProgram(code, harness);
  const failures: string[] = [];
  for (const test of tests) {
    const result = runPython(program, test);
    if (!result.ok) {
      failures.push(`${label} · ${test.name}: ${result.error}`);
    } else if (!deepEqual(result.value, test.expected)) {
      failures.push(`${label} · ${test.name}: expected ${JSON.stringify(test.expected)}, got ${JSON.stringify(result.value)}`);
    }
  }
  return failures;
}

describe('curriculum structure', () => {
  it('has 15 modules and every lesson in its module lists', () => {
    expect(MODULES).toHaveLength(15);
    expect(LESSONS).toHaveLength(45);
    for (const mod of MODULES) {
      const lessons = LESSONS.filter((lesson) => lesson.moduleId === mod.id);
      expect(lessons.map((lesson) => lesson.slug)).toEqual(mod.lessonSlugs);
    }
    expect(new Set(LESSONS.map((lesson) => lesson.slug)).size).toBe(LESSONS.length);
  });

  it('every lesson includes all 15 required parts', () => {
    const questionIds = new Set<string>();
    for (const lesson of LESSONS) {
      const where = `lesson ${lesson.slug}`;
      expect(lesson.objectives.length, `${where} objectives`).toBeGreaterThanOrEqual(3);
      expect(lesson.beginner.length, `${where} beginner`).toBeGreaterThanOrEqual(2);
      expect(lesson.visual.steps.length, `${where} visual`).toBeGreaterThanOrEqual(3);
      expect(lesson.walkthrough.length, `${where} walkthrough`).toBeGreaterThanOrEqual(2);
      expect(lesson.code.code.trim().length, `${where} code`).toBeGreaterThan(40);
      expect(lesson.code.lineByLine.length, `${where} lineByLine`).toBeGreaterThanOrEqual(3);
      for (const item of lesson.code.lineByLine) {
        expect(item.line.trim().length, `${where} line`).toBeGreaterThan(0);
        expect(item.explain.trim().length, `${where} explain`).toBeGreaterThan(10);
      }
      expect(lesson.complexity.time.trim().length, `${where} time`).toBeGreaterThan(0);
      expect(lesson.complexity.space.trim().length, `${where} space`).toBeGreaterThan(0);
      expect(lesson.mistakes.length, `${where} mistakes`).toBeGreaterThanOrEqual(3);
      expect(lesson.recognize.signals.length, `${where} recognize`).toBeGreaterThanOrEqual(3);
      expect(lesson.quiz, `${where} quiz`).toHaveLength(3);
      expect(lesson.exercises, `${where} exercises`).toHaveLength(2);
      expect(lesson.practice.length, `${where} practice`).toBeGreaterThanOrEqual(3);
      expect(lesson.finalAssessment.length, `${where} final`).toBeGreaterThanOrEqual(4);
      const checkQuestion = (question: (typeof lesson.quiz)[number]) => {
        expect(question.options.length, `${where} ${question.id} options`).toBe(4);
        expect(question.answer, `${where} ${question.id} answer`).toBeGreaterThanOrEqual(0);
        expect(question.answer, `${where} ${question.id} answer`).toBeLessThan(4);
      };
      for (const question of lesson.quiz) {
        checkQuestion(question);
        expect(questionIds.has(question.id), `duplicate question id ${question.id}`).toBe(false);
        questionIds.add(question.id);
      }
      const finalIds = new Set<string>();
      for (const question of lesson.finalAssessment) {
        checkQuestion(question);
        expect(finalIds.has(question.id), `duplicate final question ${question.id}`).toBe(false);
        finalIds.add(question.id);
        // The final assessment starts with a copy of the three knowledge checks.
        if (lesson.quiz.some((item) => item.id === question.id)) continue;
        expect(questionIds.has(question.id), `duplicate question id ${question.id}`).toBe(false);
        questionIds.add(question.id);
      }
      for (const exercise of lesson.exercises) {
        expect(exercise.starter.trim().length, `${where} ${exercise.id} starter`).toBeGreaterThan(10);
        expect(exercise.solution.trim().length, `${where} ${exercise.id} solution`).toBeGreaterThan(10);
        expect(exercise.hints.length, `${where} ${exercise.id} hints`).toBeGreaterThanOrEqual(1);
        expect(exercise.tests.length, `${where} ${exercise.id} tests`).toBeGreaterThanOrEqual(2);
      }
      for (const item of lesson.practice) {
        expect(PROBLEM_BY_ID[item.problemId], `${where} practice ${item.problemId} missing`).toBeTruthy();
      }
    }
  });
});

describe('problem bank', () => {
  it('has unique ids and slugs and complete fields', () => {
    expect(PROBLEMS.length).toBeGreaterThanOrEqual(70);
    expect(new Set(PROBLEMS.map((problem) => problem.id)).size).toBe(PROBLEMS.length);
    expect(new Set(PROBLEMS.map((problem) => problem.slug)).size).toBe(PROBLEMS.length);
    for (const problem of PROBLEMS) {
      const where = `problem ${problem.id}`;
      expect(['Easy', 'Medium', 'Hard'], `${where} difficulty`).toContain(problem.difficulty);
      expect(problem.summary.length, `${where} summary`).toBeGreaterThan(30);
      expect(problem.examples.length, `${where} examples`).toBeGreaterThanOrEqual(1);
      expect(problem.constraints.length, `${where} constraints`).toBeGreaterThanOrEqual(1);
      expect(problem.hints.length, `${where} hints`).toBeGreaterThanOrEqual(2);
      expect(problem.optimized.steps.length, `${where} steps`).toBeGreaterThanOrEqual(2);
      expect(problem.tests.length, `${where} tests`).toBeGreaterThanOrEqual(2);
      expect(problem.tests.some((test) => !test.hidden), `${where} visible test`).toBe(true);
      expect(problem.starter.trim().length, `${where} starter`).toBeGreaterThan(10);
      for (const related of problem.relatedIds) {
        expect(PROBLEM_BY_ID[related], `${where} related ${related} missing`).toBeTruthy();
      }
    }
  });

  it('every reference solution passes its tests in local Python', () => {
    const failures: string[] = [];
    for (const problem of PROBLEMS) {
      failures.push(...checkSolution(`problem ${problem.id} ${problem.slug}`, problem.solution, problem.harness, problem.tests));
    }
    expect(failures, failures.join('\n')).toEqual([]);
  }, 120_000);

  it('every guided exercise reference solution passes its tests in local Python', () => {
    const failures: string[] = [];
    for (const lesson of LESSONS) {
      for (const exercise of lesson.exercises) {
        failures.push(...checkSolution(`lesson ${lesson.slug} exercise ${exercise.id}`, exercise.solution, exercise.harness, exercise.tests));
      }
    }
    expect(failures, failures.join('\n')).toEqual([]);
  }, 120_000);
});

describe('schedule', () => {
  it('builds a 90-day plan with core tasks first', () => {
    const schedule = getSchedule();
    expect(schedule).toHaveLength(90);
    expect(schedule.map((day) => day.day)).toEqual(Array.from({ length: 90 }, (_, index) => index + 1));
    const core = schedule.filter((day) => day.kind === 'lesson' || day.kind === 'module-test');
    expect(core).toHaveLength(60);
    expect(core.filter((day) => day.kind === 'module-test')).toHaveLength(15);
    const weeks = getWeekModuleIds();
    expect(Object.keys(weeks)).toHaveLength(12);
    expect(schedule[89].kind).toBe('final-assessment');
  });
});
