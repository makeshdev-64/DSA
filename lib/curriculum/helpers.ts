import type {
  ArgType,
  GuidedExercise,
  Harness,
  Lesson,
  ModuleId,
  QuizQuestion,
  ReturnType,
  TestCase,
} from '../types';

export function q(
  id: string,
  moduleId: ModuleId,
  lessonSlug: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
): QuizQuestion {
  return { id, moduleId, lessonSlug, prompt, options, answer, explanation };
}

export function t(name: string, input: unknown[], expected: unknown, hidden = false): TestCase {
  return { name, input, expected, ...(hidden ? { hidden: true } : {}) };
}

interface ExerciseInput {
  id: string;
  title: string;
  prompt: string;
  method: string;
  signature: string;
  starterBody?: string;
  argTypes: ArgType[];
  returnType?: ReturnType;
  solution: string;
  hints: string[];
  tests: TestCase[];
}

export function ex(input: ExerciseInput): GuidedExercise {
  const { method, signature, argTypes, returnType = 'json' } = input;
  const harness: Harness = { kind: 'method', name: method, argTypes, returnType };
  const starter =
    input.starterBody ??
    `class Solution:\n    def ${method}(${signature}) -> None:\n        # TODO: write your solution\n        pass\n`;
  return {
    id: input.id,
    title: input.title,
    prompt: input.prompt,
    harness,
    starter,
    solution: input.solution,
    hints: input.hints,
    tests: input.tests,
  };
}

export function designExercise(input: {
  id: string;
  title: string;
  prompt: string;
  className: string;
  starter: string;
  argTypes: ArgType[];
  solution: string;
  hints: string[];
  tests: TestCase[];
}): GuidedExercise {
  return {
    id: input.id,
    title: input.title,
    prompt: input.prompt,
    harness: { kind: 'design', name: input.className, argTypes: input.argTypes },
    starter: input.starter,
    solution: input.solution,
    hints: input.hints,
    tests: input.tests,
  };
}

/** A final assessment reuses the three knowledge checks and adds applied questions. */
export function final(quiz: QuizQuestion[], extras: QuizQuestion[]): QuizQuestion[] {
  return [...quiz, ...extras];
}

/** Lesson rows keep every required section visible to the type checker. */
export type LessonInput = Omit<Lesson, 'id'> & { id?: string };
export function lesson(input: LessonInput): Lesson {
  return { ...input, id: input.id ?? input.slug };
}
