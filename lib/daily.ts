import type { Problem, QuizQuestion } from './types';
import { getQuestionPool } from './curriculum';
import { PROBLEM_BY_ID, PROBLEMS } from './problems';

/** Small deterministic string hash (FNV-1a style) so every date gets the same quiz. */
function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededRandom(seed: number): () => number {
  let state = seed || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: T[], seed: number): T[] {
  const result = [...items];
  const random = seededRandom(seed);
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const DAILY_QUIZ_SIZE = 5;

export function dailyQuizKey(dateKey: string): string {
  return `daily:${dateKey}`;
}

/** Five deterministic questions for a local date key (YYYY-MM-DD). */
export function getDailyQuiz(dateKey: string): QuizQuestion[] {
  const pool = getQuestionPool();
  const seed = hashString(`quiz:${dateKey}`);
  return shuffled(pool, seed).slice(0, DAILY_QUIZ_SIZE);
}

const DAILY_CHALLENGE_IDS = [
  1, 121, 217, 704, 20, 125, 206, 283, 242, 104, 136, 21, 70, 141, 226, 3, 53, 217, 383, 268, 876, 234, 338, 543,
].filter((id, index, all) => all.indexOf(id) === index);

/** The daily coding challenge is fixed per date, so solving it early does not change it. */
export function getDailyChallenge(dateKey: string): Problem | undefined {
  const index = hashString(`challenge:${dateKey}`) % DAILY_CHALLENGE_IDS.length;
  return PROBLEM_BY_ID[DAILY_CHALLENGE_IDS[index]];
}

export function dailyChallengeHref(problem: Problem): string {
  return `/problems/${problem.slug}?daily=${problem.id}`;
}

/** A deterministic revision test from a set of candidate questions. */
export function buildRevisionQuiz(questions: QuizQuestion[], count = 10, seedKey = 'revision'): QuizQuestion[] {
  if (questions.length === 0) return [];
  const seed = hashString(seedKey);
  const chosen = shuffled(questions, seed).slice(0, Math.min(count, questions.length));
  return chosen;
}

export function allProblemIds(): number[] {
  return PROBLEMS.map((problem) => problem.id);
}
