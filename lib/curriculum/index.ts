import type { Lesson, Module, ModuleId, QuizQuestion } from '../types';
import { MODULES, MODULE_BY_ID, MODULE_BY_SLUG } from './modules';
import { lessonsM1M2 } from './lessons-m1-m2';
import { lessonsM3M5 } from './lessons-m3-m5';
import { lessonsM6M8 } from './lessons-m6-m8';
import { lessonsM7M8 } from './lessons-m7-m8';
import { lessonsM9M11 } from './lessons-m9-m11';
import { lessonsM12M15 } from './lessons-m12-m15';

export const LESSONS: Lesson[] = [
  ...lessonsM1M2,
  ...lessonsM3M5,
  ...lessonsM6M8,
  ...lessonsM7M8,
  ...lessonsM9M11,
  ...lessonsM12M15,
];

export const LESSON_BY_SLUG: Record<string, Lesson> = Object.fromEntries(LESSONS.map((lesson) => [lesson.slug, lesson]));

export { MODULES, MODULE_BY_ID, MODULE_BY_SLUG };

export function getModuleLessons(moduleId: ModuleId): Lesson[] {
  return LESSONS.filter((lesson) => lesson.moduleId === moduleId);
}

export function getModuleBySlug(slug: string): Module | undefined {
  return MODULE_BY_SLUG[slug];
}

export function getLessonIndex(slug: string): number {
  return LESSONS.findIndex((lesson) => lesson.slug === slug);
}

export function getAdjacentLessons(slug: string): { previous?: Lesson; next?: Lesson } {
  const index = getLessonIndex(slug);
  if (index < 0) return {};
  return { previous: LESSONS[index - 1], next: LESSONS[index + 1] };
}

export function getCoreTaskCount(): number {
  return LESSONS.length + MODULES.length;
}

/** Every unique question that can appear in an assessment or the revision queue. */
export function getQuestionPool(): QuizQuestion[] {
  const seen = new Set<string>();
  const pool: QuizQuestion[] = [];
  for (const lesson of LESSONS) {
    for (const question of [...lesson.quiz, ...lesson.finalAssessment]) {
      if (!seen.has(question.id)) {
        seen.add(question.id);
        pool.push(question);
      }
    }
  }
  return pool;
}

export const QUESTION_BY_ID: Record<string, QuizQuestion> = Object.fromEntries(getQuestionPool().map((question) => [question.id, question]));

export function moduleTestSlug(module: Module | number): string {
  const order = typeof module === 'number' ? module : module.order;
  return `module-${order}-test`;
}

export function moduleTestTitle(module: Module | number): string {
  const item = typeof module === 'number' ? MODULES.find((m) => m.order === module) : module;
  return `${item ? item.shortTitle : `Module ${module}`} test`;
}

export type { Module, ModuleId, Lesson };
