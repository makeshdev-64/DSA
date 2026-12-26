import type { VisualizerId } from './visualizers';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type ModuleId =
  | 'm1'
  | 'm2'
  | 'm3'
  | 'm4'
  | 'm5'
  | 'm6'
  | 'm7'
  | 'm8'
  | 'm9'
  | 'm10'
  | 'm11'
  | 'm12'
  | 'm13'
  | 'm14'
  | 'm15';

export type ArgType =
  | 'json'
  | 'int'
  | 'int[]'
  | 'int[][]'
  | 'string'
  | 'string[]'
  | 'string[][]'
  | 'char[][]'
  | 'ListNode'
  | 'ListNode[]'
  | 'cycleList'
  | 'TreeNode';

export type ReturnType = 'json' | 'listNode' | 'treeNode' | 'firstArg' | 'lastArg' | 'none';

export interface Harness {
  kind: 'method' | 'design' | 'function';
  /** Method name for "method", class name for "design", function name for "function". */
  name: string;
  argTypes?: ArgType[];
  returnType?: ReturnType;
}

export interface TestCase {
  name: string;
  /** Arguments for method/function labs, or [operations, arguments] for design labs. */
  input: unknown[];
  expected: unknown;
  hidden?: boolean;
}

export interface QuizQuestion {
  id: string;
  moduleId: ModuleId;
  lessonSlug: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface GuidedExercise {
  id: string;
  title: string;
  prompt: string;
  harness: Harness;
  starter: string;
  solution: string;
  hints: string[];
  tests: TestCase[];
}

export interface Lesson {
  id: string;
  slug: string;
  moduleId: ModuleId;
  title: string;
  summary: string;
  minutes: number;
  objectives: string[];
  beginner: string[];
  analogy?: { title: string; text: string };
  visual: { caption: string; steps: { label: string; text: string }[] };
  walkthrough: { title: string; text: string }[];
  code: {
    title: string;
    code: string;
    lineByLine: { line: string; explain: string }[];
  };
  complexity: { time: string; timeWhy: string; space: string; spaceWhy: string };
  mistakes: string[];
  recognize: { when: string; signals: string[]; avoid: string };
  quiz: QuizQuestion[];
  exercises: GuidedExercise[];
  practice: { problemId: number; note: string }[];
  finalAssessment: QuizQuestion[];
}

export interface Module {
  id: ModuleId;
  order: number;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  outcomes: string[];
  lessonSlugs: string[];
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface Problem {
  id: number;
  slug: string;
  title: string;
  difficulty: Difficulty;
  moduleId: ModuleId;
  patterns: string[];
  stage: number;
  interviewPick: boolean;
  summary: string;
  examples: ProblemExample[];
  constraints: string[];
  hints: string[];
  bruteForce: { idea: string; complexity: string };
  optimized: { idea: string; steps: string[]; complexity: string };
  solution: string;
  starter: string;
  harness: Harness;
  tests: TestCase[];
  complexity: { time: string; space: string; why: string };
  relatedIds: number[];
  companyNote?: string;
}

export interface PatternVisualStep {
  label: string;
  text: string;
  /** Compact state line, for example the array plus the pointer positions. */
  state?: string;
}

export interface Pattern {
  slug: string;
  title: string;
  order: number;
  /** The module this pattern belongs to. */
  moduleId: ModuleId;
  /** Other modules where this pattern also appears. */
  relatedModuleIds?: ModuleId[];
  /** The interactive simulator that best matches this pattern. */
  visualizerId: VisualizerId;
  short: string;
  what: string;
  why: string;
  recognize: string[];
  clues: string[];
  avoid: string[];
  variations: string[];
  bruteForce: string;
  optimized: string;
  steps: string[];
  /** Language-neutral pseudocode with one statement per line. */
  pseudocode: string;
  /** A short visual trace of the method on a small example. */
  visual: { caption: string; steps: PatternVisualStep[] };
  practiceIds: number[];
}

export interface PatternQuizItem {
  id: string;
  statement: string;
  answer: string;
  explanation: string;
  options?: string[];
  problemId?: number;
}

export type AssessmentKind =
  | 'module-test'
  | 'weekly'
  | 'timed-coding'
  | 'mixed'
  | 'mock'
  | 'final';

export interface Assessment {
  slug: string;
  title: string;
  kind: AssessmentKind;
  description: string;
  durationMinutes: number;
  passPercent: number;
  moduleId?: ModuleId;
  week?: number;
  order: number;
  questions: QuizQuestion[];
  problemIds: number[];
  timed: boolean;
}

export interface DailyTask {
  day: number;
  kind:
    | 'lesson'
    | 'module-test'
    | 'weekly-assessment'
    | 'review-lab'
    | 'mixed-challenge'
    | 'mock-interview'
    | 'repair-lab'
    | 'final-review'
    | 'final-assessment';
  title: string;
  description: string;
  lessonSlug?: string;
  moduleId?: ModuleId;
  assessmentSlug?: string;
  minutes: number;
}
