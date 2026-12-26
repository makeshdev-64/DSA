import type { Difficulty, ModuleId, Problem } from '../types';
import { withStarter } from './helpers';
import { problemsPart1 } from './part1';
import { problemsPart2 } from './part2';
import { problemsPart3 } from './part3';
import { problemsPart4 } from './part4';

export const PROBLEMS: Problem[] = [
  ...problemsPart1,
  ...problemsPart2,
  ...problemsPart3,
  ...problemsPart4,
].map(withStarter);

export const PROBLEM_BY_ID: Record<number, Problem> = Object.fromEntries(
  PROBLEMS.map((problem) => [problem.id, problem]),
);

export const PROBLEM_BY_SLUG: Record<string, Problem> = Object.fromEntries(
  PROBLEMS.map((problem) => [problem.slug, problem]),
);

export const PROBLEM_IDS = PROBLEMS.map((problem) => problem.id);

export function getProblem(id: number): Problem | undefined {
  return PROBLEM_BY_ID[id];
}

export const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard'];

export interface ProblemFilters {
  moduleId?: ModuleId | 'all';
  difficulty?: Difficulty | 'all';
  pattern?: string | 'all';
  stage?: number | 'all';
  query?: string;
}

export function filterProblems(filters: ProblemFilters): Problem[] {
  const query = (filters.query ?? '').trim().toLowerCase();
  return PROBLEMS.filter((problem) => {
    if (filters.moduleId && filters.moduleId !== 'all' && problem.moduleId !== filters.moduleId) return false;
    if (filters.difficulty && filters.difficulty !== 'all' && problem.difficulty !== filters.difficulty) return false;
    if (filters.pattern && filters.pattern !== 'all' && !problem.patterns.includes(filters.pattern)) return false;
    if (filters.stage && filters.stage !== 'all' && problem.stage !== filters.stage) return false;
    if (query) {
      const haystack = `${problem.id} ${problem.title} ${problem.slug} ${problem.patterns.join(' ')}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export const ALL_PATTERNS = Array.from(new Set(PROBLEMS.flatMap((problem) => problem.patterns))).sort();

export const ALL_STAGES = Array.from(new Set(PROBLEMS.map((problem) => problem.stage))).sort((a, b) => a - b);

export function problemKey(id: number | string): string {
  return `problem:${id}`;
}
