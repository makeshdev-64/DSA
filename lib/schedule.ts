import type { DailyTask, Module } from './types';
import { LESSONS, MODULES, MODULE_BY_ID, moduleTestSlug, moduleTestTitle } from './curriculum';

export const TOTAL_DAYS = 90;
export const WEEKS = 12;

interface CoreTask {
  kind: 'lesson' | 'module-test';
  lessonSlug?: string;
  moduleId: string;
  title: string;
  description: string;
  minutes: number;
}

function buildCoreTasks(): CoreTask[] {
  const tasks: CoreTask[] = [];
  for (const mod of MODULES) {
    const lessons = LESSONS.filter((lesson) => lesson.moduleId === mod.id);
    for (const lesson of lessons) {
      tasks.push({
        kind: 'lesson',
        lessonSlug: lesson.slug,
        moduleId: mod.id,
        title: lesson.title,
        description: `Lesson ${mod.order} · ${lesson.summary}`,
        minutes: lesson.minutes,
      });
    }
    tasks.push({
      kind: 'module-test',
      moduleId: mod.id,
      title: moduleTestTitle(mod),
      description: `End-of-topic test for ${mod.title}. Score ${'70%'} or more to unlock the next module.`,
      minutes: 25,
    });
  }
  return tasks;
}

let cached: DailyTask[] | null = null;

/**
 * The 90-day plan:
 * - 12 weeks x 5 learning days = 60 core slots (45 lessons + 15 module tests)
 * - Day 6 of each week: weekly assessment
 * - Day 7 of each week: review lab
 * - Days 85-90: mixed challenge, timed coding, two mock interviews, final review, final assessment
 */
export function getSchedule(): DailyTask[] {
  if (cached) return cached;
  const core = buildCoreTasks();
  const days: DailyTask[] = [];
  let cursor = 0;

  for (let week = 1; week <= WEEKS; week += 1) {
    const startDay = (week - 1) * 7 + 1;
    for (let slot = 0; slot < 5; slot += 1) {
      const day = (week - 1) * 7 + slot + 1;
      const task = core[cursor];
      if (task) {
        cursor += 1;
        days.push({
          day,
          kind: task.kind,
          title: task.title,
          description: task.description,
          lessonSlug: task.lessonSlug,
          moduleId: task.moduleId as DailyTask['moduleId'],
          assessmentSlug: task.kind === 'module-test' ? moduleTestSlug(Number(task.moduleId.slice(1))) : undefined,
          minutes: task.minutes,
        });
      } else {
        days.push({
          day,
          kind: 'review-lab',
          title: 'Consolidation practice',
          description: 'Re-solve one problem from the last module without hints and clear your due revision items.',
          minutes: 90,
        });
      }
    }
    days.push({
      day: startDay + 5,
      kind: 'weekly-assessment',
      title: `Week ${week} assessment`,
      description: `A short mixed test covering the lessons from week ${week}. Attempt it without notes first.`,
      assessmentSlug: `week-${week}-test`,
      minutes: 25,
    });
    days.push({
      day: startDay + 6,
      kind: 'review-lab',
      title: `Week ${week} review lab`,
      description: 'Clear due revision items. Re-solve one problem from this week without hints. Update your notes on one weak topic.',
      minutes: 60,
    });
  }

  days.push(
    {
      day: 85,
      kind: 'mixed-challenge',
      title: 'Mixed-topic challenge',
      description: 'A timed set of coding problems that mixes arrays, graphs, and dynamic programming.',
      assessmentSlug: 'mixed-challenge',
      minutes: 45,
    },
    {
      day: 86,
      kind: 'mixed-challenge',
      title: 'Timed coding challenge',
      description: 'Three problems in 30 minutes. Practise explaining your approach before coding.',
      assessmentSlug: 'timed-coding-1',
      minutes: 30,
    },
    {
      day: 87,
      kind: 'mock-interview',
      title: 'Mock interview 1',
      description: 'Answer five concept questions and solve one coding problem while explaining your reasoning out loud.',
      assessmentSlug: 'mock-interview-1',
      minutes: 45,
    },
    {
      day: 88,
      kind: 'mock-interview',
      title: 'Mock interview 2',
      description: 'A second mock interview focused on graphs, DP, and complexity analysis.',
      assessmentSlug: 'mock-interview-2',
      minutes: 45,
    },
    {
      day: 89,
      kind: 'final-review',
      title: 'Final review',
      description: 'Clear every due revision item, review your weak topics, and skim the pattern checklist.',
      minutes: 90,
    },
    {
      day: 90,
      kind: 'final-assessment',
      title: 'Final 90-day assessment',
      description: 'A 30-question cumulative test. Score 70% or more to complete the program.',
      assessmentSlug: 'final-assessment',
      minutes: 60,
    },
  );

  cached = days.sort((a, b) => a.day - b.day);
  return cached;
}

export function getDayTask(day: number): DailyTask | undefined {
  const safeDay = Math.min(TOTAL_DAYS, Math.max(1, day));
  return getSchedule()[safeDay - 1];
}

/** Map each week to the modules whose lessons/tests appear in its learning slots. */
export function getWeekModuleIds(): Record<number, Module['id'][]> {
  const schedule = getSchedule();
  const result: Record<number, Module['id'][]> = {};
  for (let week = 1; week <= WEEKS; week += 1) {
    const ids = new Set<Module['id']>();
    for (const task of schedule) {
      if (task.day > (week - 1) * 7 && task.day <= week * 7 && task.moduleId) {
        ids.add(task.moduleId);
      }
    }
    result[week] = Array.from(ids);
  }
  return result;
}

export function moduleForTestSlug(slug: string): Module | undefined {
  const match = /^module-(\d+)-test$/.exec(slug);
  if (!match) return undefined;
  return MODULES.find((mod) => mod.order === Number(match[1]));
}

export function moduleTitleById(moduleId: string): string {
  return MODULE_BY_ID[moduleId]?.title ?? moduleId.toUpperCase();
}
