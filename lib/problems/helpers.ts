import type { ArgType, Harness, Problem, ReturnType } from '../types';

export type RawProblem = Omit<Problem, 'starter'> & { starter?: string };

export function method(name: string, argTypes: ArgType[], returnType: ReturnType = 'json'): Harness {
  return { kind: 'method', name, argTypes, returnType };
}

export function design(name: string, argTypes: ArgType[] = []): Harness {
  return { kind: 'design', name, argTypes };
}

export function defaultStarter(harness: Harness): string {
  if (harness.kind === 'design') {
    return `class ${harness.name}:\n    # TODO: implement the class methods\n    pass\n`;
  }
  const args = (harness.argTypes ?? []).map((_, index) => `arg${index + 1}`).join(', ');
  return `class Solution:\n    def ${harness.name}(self${args ? `, ${args}` : ''}):\n        # TODO: write your solution\n        pass\n`;
}

export function withStarter(problem: RawProblem): Problem {
  return { ...problem, starter: problem.starter ?? defaultStarter(problem.harness) };
}

export function p(problem: RawProblem): RawProblem {
  return problem;
}
