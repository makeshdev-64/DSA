import type { ModuleId, Pattern, Problem } from './types';
import { PATTERNS } from './patterns';
import { PROBLEMS } from './problems';
import { VISUALIZER_CATEGORIES, type VisualizerId } from './visualizers';
import { MODULES, MODULE_BY_ID } from './curriculum/modules';

/** Patterns that belong to a module, directly or as a related technique. */
export function modulePatterns(moduleId: ModuleId): Pattern[] {
  return PATTERNS.filter(
    (pattern) => pattern.moduleId === moduleId || Boolean(pattern.relatedModuleIds?.includes(moduleId)),
  );
}

/** Problems in the bank that belong to a module. */
export function moduleProblems(moduleId: ModuleId): Problem[] {
  return PROBLEMS.filter((problem) => problem.moduleId === moduleId);
}

/** Extra simulators that fit a module but are not tied to one of its patterns. */
const EXTRA_VISUALIZERS: Partial<Record<ModuleId, VisualizerId[]>> = {
  m1: ['recursion', 'arrays'],
  m2: ['sorting'],
  m5: ['hash-tables'],
  m6: ['searching', 'sorting'],
  m7: ['bst', 'binary-trees'],
  m8: ['heaps', 'sorting'],
  m9: ['graphs'],
  m13: ['graphs', 'backtracking'],
  m14: ['arrays'],
  m15: ['graphs', 'heaps', 'dynamic-programming'],
};

/** Simulators shown in a module hub and lesson page, in a stable order. */
export function moduleVisualizers(moduleId: ModuleId): VisualizerId[] {
  const ids: VisualizerId[] = [];
  for (const pattern of modulePatterns(moduleId)) {
    if (!ids.includes(pattern.visualizerId)) ids.push(pattern.visualizerId);
  }
  for (const id of EXTRA_VISUALIZERS[moduleId] ?? []) {
    if (!ids.includes(id)) ids.push(id);
  }
  if (ids.length === 0) ids.push('arrays');
  const order = VISUALIZER_CATEGORIES.map((category) => category.id);
  return ids.sort((a, b) => order.indexOf(a) - order.indexOf(b));
}

export function moduleBySlug(slug: string) {
  return MODULES.find((item) => item.slug === slug);
}

export function moduleHubHref(moduleId: ModuleId): string {
  const mod = MODULE_BY_ID[moduleId];
  return mod ? `/modules/${mod.slug}` : '/learn';
}

export function visualizerTitle(id: VisualizerId): string {
  return VISUALIZER_CATEGORIES.find((category) => category.id === id)?.title ?? id;
}
