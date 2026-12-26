import type { Assessment, Module, ModuleId, Problem, QuizQuestion } from './types';
import { LESSONS, MODULES, getModuleLessons, getQuestionPool, moduleTestSlug, moduleTestTitle } from './curriculum';
import { getWeekModuleIds, WEEKS } from './schedule';
import { PROBLEM_BY_ID, PROBLEMS } from './problems';

/** Pick up to `count` items spread evenly across a list, keeping order. */
export function takeSpread<T>(items: T[], count: number): T[] {
  if (count <= 0 || items.length === 0) return [];
  if (items.length <= count) return [...items];
  if (count === 1) return [items[Math.floor(items.length / 2)]];
  const result: T[] = [];
  for (let i = 0; i < count; i += 1) {
    const index = Math.round((i * (items.length - 1)) / (count - 1));
    result.push(items[index]);
  }
  return Array.from(new Set(result));
}

function uniqueQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  const seen = new Set<string>();
  return questions.filter((question) => {
    if (seen.has(question.id)) return false;
    seen.add(question.id);
    return true;
  });
}

function practiceIdsForModule(moduleId: ModuleId): number[] {
  const ids: number[] = [];
  for (const lesson of getModuleLessons(moduleId)) {
    for (const item of lesson.practice) {
      if (!ids.includes(item.problemId)) ids.push(item.problemId);
    }
  }
  return ids;
}

function pickProblems(ids: number[], count: number): number[] {
  const existing = ids.filter((id) => PROBLEM_BY_ID[id]);
  return takeSpread(existing, Math.min(count, existing.length));
}

function moduleTest(mod: Module): Assessment {
  const lessons = getModuleLessons(mod.id);
  // Finals first: they test whole-lesson understanding. Knowledge checks fill short modules.
  const questions = takeSpread(
    uniqueQuestions(lessons.flatMap((lesson) => [...lesson.finalAssessment, ...lesson.quiz])),
    10,
  );
  return {
    slug: moduleTestSlug(mod),
    title: moduleTestTitle(mod),
    kind: 'module-test',
    description: `Covers every lesson in ${mod.title}. Score 70% or more to mark the module complete and unlock the next module.`,
    durationMinutes: 25,
    passPercent: 70,
    moduleId: mod.id,
    order: mod.order,
    questions,
    problemIds: pickProblems(practiceIdsForModule(mod.id), 1),
    timed: false,
  };
}

function weekTest(week: number): Assessment {
  const moduleIds = getWeekModuleIds()[week] ?? [];
  const lessons = LESSONS.filter((lesson) => moduleIds.includes(lesson.moduleId));
  const questions = takeSpread(uniqueQuestions(lessons.flatMap((lesson) => lesson.finalAssessment)), 8);
  const practiceIds = lessons.flatMap((lesson) => lesson.practice.map((item) => item.problemId));
  return {
    slug: `week-${week}-test`,
    title: `Week ${week} assessment`,
    kind: 'weekly',
    description: `A timed mixed test of the lessons from week ${week}. Attempt it without notes first.`,
    durationMinutes: 15,
    passPercent: 70,
    week,
    order: 100 + week,
    questions,
    problemIds: pickProblems(practiceIds, 1),
    timed: true,
  };
}

const QUESTION_POOL = getQuestionPool();

function questionsForModules(moduleIds: ModuleId[], count: number): QuizQuestion[] {
  const questions = uniqueQuestions(
    LESSONS.filter((lesson) => moduleIds.includes(lesson.moduleId)).flatMap((lesson) => lesson.finalAssessment),
  );
  return takeSpread(questions, count);
}

const MODULE_TESTS = MODULES.map(moduleTest);
const WEEK_TESTS = Array.from({ length: WEEKS }, (_, index) => weekTest(index + 1));

const CAPSTONES: Assessment[] = [
  {
    slug: 'mixed-challenge',
    title: 'Mixed-topic challenge',
    kind: 'mixed',
    description: 'Eight mixed questions plus two coding problems from arrays, parsing, and dynamic programming. Pass with 70% or more.',
    durationMinutes: 45,
    passPercent: 70,
    order: 200,
    questions: takeSpread(QUESTION_POOL, 8),
    problemIds: [56, 300],
    timed: true,
  },
  {
    slug: 'timed-coding-1',
    title: 'Timed coding challenge 1',
    kind: 'timed-coding',
    description: 'Solve three problems inside the Python lab: Two Sum, Best Time to Buy and Sell Stock, and Contains Duplicate. Each solved problem counts as one point.',
    durationMinutes: 30,
    passPercent: 70,
    order: 201,
    questions: [],
    problemIds: [1, 121, 217],
    timed: true,
  },
  {
    slug: 'timed-coding-2',
    title: 'Timed coding challenge 2',
    kind: 'timed-coding',
    description: 'Solve three problems inside the Python lab: Number of Islands, Coin Change, and Binary Search. Each solved problem counts as one point.',
    durationMinutes: 35,
    passPercent: 70,
    order: 202,
    questions: [],
    problemIds: [200, 322, 704],
    timed: true,
  },
  {
    slug: 'mock-interview-1',
    title: 'Mock interview 1',
    kind: 'mock',
    description: 'Five concept questions and one coding problem (Best Time to Buy and Sell Stock). Explain your reasoning out loud before you code.',
    durationMinutes: 45,
    passPercent: 70,
    order: 203,
    questions: questionsForModules(['m1', 'm2', 'm3', 'm5'], 5),
    problemIds: [121],
    timed: true,
  },
  {
    slug: 'mock-interview-2',
    title: 'Mock interview 2',
    kind: 'mock',
    description: 'Five concept questions and one coding problem (Coin Change). Focus on graphs, dynamic programming, and complexity analysis.',
    durationMinutes: 45,
    passPercent: 70,
    order: 204,
    questions: questionsForModules(['m7', 'm8', 'm9', 'm12'], 5),
    problemIds: [322],
    timed: true,
  },
  {
    slug: 'revision-test',
    title: 'Revision test',
    kind: 'final',
    description: 'A ten-question cumulative test drawn from every module. Use it whenever your revision queue feels light.',
    durationMinutes: 20,
    passPercent: 70,
    order: 205,
    questions: takeSpread(QUESTION_POOL, 10),
    problemIds: [],
    timed: false,
  },
  {
    slug: 'final-assessment',
    title: 'Final 90-day assessment',
    kind: 'final',
    description: 'Thirty cumulative questions from all fifteen modules. Score 70% or more to complete the program.',
    durationMinutes: 60,
    passPercent: 70,
    order: 300,
    questions: takeSpread(QUESTION_POOL, 30),
    problemIds: [],
    timed: true,
  },
];

export const ALL_ASSESSMENTS: Assessment[] = [...MODULE_TESTS, ...WEEK_TESTS, ...CAPSTONES].sort((a, b) => a.order - b.order);

export const ASSESSMENT_BY_SLUG: Record<string, Assessment> = Object.fromEntries(
  ALL_ASSESSMENTS.map((assessment) => [assessment.slug, assessment]),
);

export function getAssessment(slug: string): Assessment | undefined {
  return ASSESSMENT_BY_SLUG[slug];
}

export function getAssessmentsByKind(kind: Assessment['kind']): Assessment[] {
  return ALL_ASSESSMENTS.filter((assessment) => assessment.kind === kind);
}

export function assessmentHref(slug: string): string {
  return `/assessments/${slug}`;
}

/** Every module is open. Lessons, patterns, visualizers, problems, and tests never wait for another module. */
export function isModuleUnlocked(
  moduleId: ModuleId,
  moduleResults: Record<string, { passed: boolean }>,
): boolean {
  void moduleId;
  void moduleResults;
  return true;
}

export function nextLockedModule(moduleResults: Record<string, { passed: boolean }>): Module | undefined {
  void moduleResults;
  return undefined;
}

export function problemsForAssessment(assessment: Assessment): Problem[] {
  return assessment.problemIds.map((id) => PROBLEM_BY_ID[id]).filter(Boolean);
}

/** Total points = quiz questions + coding problems. */
export function assessmentMaxScore(assessment: Assessment): number {
  return assessment.questions.length + assessment.problemIds.length;
}

export function problemHref(id: number): string {
  const problem = PROBLEMS.find((item) => item.id === id);
  return problem ? `/problems/${problem.slug}` : `/problems?focus=${id}`;
}
