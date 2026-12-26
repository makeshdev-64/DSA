'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Send,
  Terminal,
  XCircle,
} from 'lucide-react';
import type { Harness, ModuleId, TestCase } from '@/lib/types';
import { buildProgram, deepEqual, parseActual, testToStdin } from '@/lib/harness';
import { highlightPython } from '@/components/python-code';
import { useProgress } from '@/components/progress-provider';
import { cn } from '@/lib/utils';

interface LabProblem {
  id: number;
  slug: string;
  title: string;
  moduleId: ModuleId;
  isDailyChallenge?: boolean;
}

interface CodeLabProps {
  labId: string;
  harness: Harness;
  starter: string;
  tests: TestCase[];
  hints: string[];
  title?: string;
  problem?: LabProblem;
  editorHeight?: number;
}

interface CaseResult {
  name: string;
  input: unknown;
  expected: unknown;
  actual?: unknown;
  error?: string;
  passed: boolean;
  hidden: boolean;
  status?: string;
}

interface ExecResponse {
  ok?: boolean;
  code?: string;
  error?: string;
  results?: {
    stdout: string;
    stderr: string;
    compileOutput: string;
    message: string;
    accepted: boolean;
    statusId: number;
    status: string;
    time: string | null;
    memory: number | null;
  }[];
}

interface LocalHistoryEntry {
  id: string;
  timestamp: string;
  passed: boolean;
  passedCount: number;
  total: number;
  mode: 'run' | 'submit';
}

function pretty(value: unknown): string {
  if (typeof value === 'string') return JSON.stringify(value);
  return JSON.stringify(value);
}

function maskInput(value: unknown): string {
  const text = JSON.stringify(value) ?? '';
  return text.length > 140 ? `${text.slice(0, 137)}…` : text;
}

export function CodeLab({
  labId,
  harness,
  starter,
  tests,
  hints,
  title,
  problem,
  editorHeight = 380,
}: CodeLabProps) {
  const { state, hydrated, recordSubmission } = useProgress();
  const [code, setCode] = useState(starter);
  const [hintsShown, setHintsShown] = useState(0);
  const [usedHints, setUsedHints] = useState(false);
  const [running, setRunning] = useState<'run' | 'submit' | null>(null);
  const [results, setResults] = useState<CaseResult[]>([]);
  const [lastMode, setLastMode] = useState<'run' | 'submit' | null>(null);
  const [requestError, setRequestError] = useState<{ code: string; message: string } | null>(null);
  const [localHistory, setLocalHistory] = useState<LocalHistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Reset the workspace when the lab changes (for example, navigating between problems).
  const firstLab = useRef(labId);
  useEffect(() => {
    if (firstLab.current === labId) return;
    firstLab.current = labId;
    setCode(starter);
    setResults([]);
    setRequestError(null);
    setHintsShown(0);
    setUsedHints(false);
    setLocalHistory([]);
    setLastMode(null);
  }, [labId, starter]);

  const highlighted = useMemo(() => highlightPython(code), [code]);
  const visibleTests = useMemo(() => tests.filter((test) => !test.hidden), [tests]);
  const hasHidden = useMemo(() => tests.some((test) => test.hidden), [tests]);
  const lineCount = useMemo(() => code.split('\n').length, [code]);

  const problemHistory = problem
    ? state.submissions.filter((entry) => entry.problemId === `problem:${problem.id}`).slice(0, 8)
    : [];

  const syncScroll = () => {
    const textarea = textareaRef.current;
    const pre = preRef.current;
    if (textarea && pre) {
      pre.scrollTop = textarea.scrollTop;
      pre.scrollLeft = textarea.scrollLeft;
    }
  };

  const handleEditorKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const target = event.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${code.slice(0, start)}    ${code.slice(end)}`;
      setCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      void execute('run');
    }
  };

  const execute = useCallback(
    async (mode: 'run' | 'submit') => {
      if (running) return;
      const selected = mode === 'run' ? visibleTests : tests;
      if (selected.length === 0) return;
      const capped = selected.slice(0, 6);
      setRunning(mode);
      setRequestError(null);
      setResults([]);
      setLastMode(mode);
      try {
        const program = buildProgram(code, harness);
        const response = await fetch('/api/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: program, tests: capped.map(testToStdin) }),
        });
        let data: ExecResponse;
        try {
          data = (await response.json()) as ExecResponse;
        } catch {
          data = { ok: false, code: 'bad_response', error: `The server returned an unreadable response (HTTP ${response.status}).` };
        }
        if (!response.ok || !data.ok || !Array.isArray(data.results)) {
          setRequestError({
            code: data.code ?? 'error',
            message: data.error ?? `Code execution failed (HTTP ${response.status}).`,
          });
          return;
        }
        const mapped: CaseResult[] = capped.map((test, index) => {
          const raw = data.results![index];
          const hidden = Boolean(test.hidden);
          if (!raw) {
            return { name: hidden ? 'Hidden test' : test.name, input: test.input, expected: test.expected, passed: false, error: 'No result was returned for this test.', hidden };
          }
          let error = '';
          if (!raw.accepted) {
            error = raw.stderr || raw.compileOutput || raw.message || raw.status || 'Execution failed.';
          }
          let actual: unknown;
          let passed = false;
          if (!error) {
            const parsed = parseActual(raw.stdout);
            if (parsed.ok) {
              actual = parsed.value;
              passed = deepEqual(parsed.value, test.expected);
              if (!passed) error = '';
            } else {
              error = parsed.error;
            }
          }
          return {
            name: hidden ? 'Hidden test' : test.name,
            input: test.input,
            expected: test.expected,
            actual,
            error: error || undefined,
            passed,
            hidden,
            status: raw.status,
          };
        });
        setResults(mapped);
        const passedCount = mapped.filter((item) => item.passed).length;
        const allPassed = passedCount === mapped.length;
        if (problem) {
          recordSubmission({
            problemKey: `problem:${problem.id}`,
            problemId: problem.id,
            title: problem.title,
            moduleId: problem.moduleId,
            code,
            passed: allPassed,
            passedCount,
            total: mapped.length,
            usedHints,
            mode,
            isDailyChallenge: problem.isDailyChallenge,
          });
        } else {
          setLocalHistory((previous) => [
            {
              id: `${Date.now()}`,
              timestamp: new Date().toISOString(),
              passed: allPassed,
              passedCount,
              total: mapped.length,
              mode,
            },
            ...previous,
          ].slice(0, 8));
        }
      } catch {
        setRequestError({
          code: 'network_error',
          message: 'Could not reach the code runner. Check your internet connection and try again.',
        });
      } finally {
        setRunning(null);
      }
    },
    [code, harness, problem, recordSubmission, running, tests, usedHints, visibleTests],
  );

  const revealNextHint = () => {
    if (hintsShown >= hints.length) return;
    setHintsShown((count) => Math.min(hints.length, count + 1));
    setUsedHints(true);
  };

  const resetCode = () => {
    setCode(starter);
    setResults([]);
    setRequestError(null);
    window.requestAnimationFrame(() => textareaRef.current?.focus());
  };

  const passedCount = results.filter((item) => item.passed).length;
  const allPassed = results.length > 0 && passedCount === results.length;
  const history = problem ? problemHistory : localHistory;
  const showHistoryPanel = hydrated || !problem;
  const hintsRemaining = hints.length - hintsShown;

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <Terminal size={15} className="shrink-0 text-cyan-300" aria-hidden />
          <span className="truncate text-[0.8rem] font-semibold text-[var(--text)]">
            {title ?? 'Python lab'}
          </span>
          <span className="hidden text-[0.7rem] text-[var(--faint)] sm:inline">Python 3 · isolated runner</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" className="btn btn-sm" onClick={resetCode} disabled={running !== null || code === starter} title="Reset code to the starter template">
            <RotateCcw size={13} aria-hidden />
            Reset code
          </button>
        </div>
      </div>

      <div className="code-editor-wrap" style={{ height: editorHeight }}>
        <pre ref={preRef} aria-hidden="true">
          <code dangerouslySetInnerHTML={{ __html: highlighted }} />
        </pre>
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          onScroll={syncScroll}
          onKeyDown={handleEditorKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          wrap="off"
          aria-label={title ? `Python editor for ${title}` : 'Python code editor'}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--line)] bg-[var(--sand-soft)] px-3 py-2.5 sm:px-4">
        <button type="button" className="btn btn-primary btn-sm" onClick={() => void execute('run')} disabled={running !== null}>
          {running === 'run' ? <Loader2 size={14} className="animate-spin" aria-hidden /> : <Play size={14} aria-hidden />}
          Run visible tests
        </button>
        <button type="button" className="btn btn-cyan btn-sm" onClick={() => void execute('submit')} disabled={running !== null}>
          {running === 'submit' ? <Loader2 size={14} className="animate-spin" aria-hidden /> : <Send size={14} aria-hidden />}
          Submit {tests.length > 0 ? `(${tests.length} tests)` : ''}
        </button>
        <button type="button" className="btn btn-sm" onClick={revealNextHint} disabled={hintsRemaining <= 0}>
          <Lightbulb size={13} aria-hidden />
          {hintsRemaining > 0 ? `Show hint (${hintsRemaining})` : 'All hints shown'}
        </button>
        <span className="ml-auto hidden text-[0.7rem] text-[var(--faint)] sm:inline">
          {lineCount} {lineCount === 1 ? 'line' : 'lines'} · Ctrl/⌘ + Enter runs visible tests
        </span>
      </div>

      {hintsShown > 0 ? (
        <div className="border-b border-[var(--line)] bg-amber-400/[0.045] px-3 py-3 sm:px-4">
          <p className="flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-wider text-amber-300">
            <Lightbulb size={13} aria-hidden /> Hints used: {hintsShown}/{hints.length}
          </p>
          <ul className="mt-2 space-y-1.5">
            {hints.slice(0, hintsShown).map((hint, index) => (
              <li key={index} className="text-[0.84rem] leading-relaxed text-amber-50/90">
                <span className="mr-1.5 font-semibold text-amber-300">{index + 1}.</span>
                {hint}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[0.72rem] text-amber-200/70">
            Tip: hints are there to unblock you. A hinted solve is scheduled for an earlier revision.
          </p>
        </div>
      ) : null}

      {requestError ? (
        <div role="alert" className="m-3 rounded-xl border border-red-400/30 bg-red-400/[0.07] p-3.5 sm:m-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-red-200">
            <AlertTriangle size={15} aria-hidden />
            {requestError.code === 'not_configured' ? 'Python runner not connected' : 'Could not run the tests'}
          </p>
          <p className="mt-1.5 text-[0.83rem] leading-relaxed text-red-100/85">{requestError.message}</p>
          {requestError.code === 'not_configured' ? (
            <p className="mt-1.5 text-[0.83rem] leading-relaxed text-red-100/70">
              Your code is safe in the editor. The site owner needs to deploy Judge0 and set <code className="inline-code">JUDGE0_API_URL</code> and{' '}
              <code className="inline-code">JUDGE0_API_KEY</code> on the server. See DEPLOYMENT.md.
            </p>
          ) : null}
          {requestError.code === 'rate_limited' ? (
            <p className="mt-1.5 text-[0.83rem] text-red-100/70">Wait a few seconds before running again.</p>
          ) : null}
        </div>
      ) : null}

      {results.length > 0 ? (
        <div className="border-b border-[var(--line)] px-3 py-4 sm:px-4">
          <div
            role="status"
            className={cn(
              'flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5',
              allPassed ? 'border-emerald-400/30 bg-emerald-400/[0.07]' : 'border-amber-400/30 bg-amber-400/[0.07]',
            )}
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              {allPassed ? (
                <CheckCircle2 size={16} className="text-emerald-300" aria-hidden />
              ) : (
                <XCircle size={16} className="text-amber-300" aria-hidden />
              )}
              {lastMode === 'run' ? 'Visible tests' : 'Submission'}: {passedCount}/{results.length} passed
            </div>
            <div className="text-[0.76rem] text-[var(--muted)]">
              {allPassed
                ? lastMode === 'submit'
                  ? problem
                    ? 'Accepted. The problem is marked as solved.'
                    : 'All tests passed. Well done.'
                  : hasHidden
                    ? 'Visible tests passed. Submit to run the hidden tests and mark the problem solved.'
                    : 'Tests passed.'
                : 'Compare expected and actual output, then fix the cause and run again.'}
            </div>
          </div>

          <ul className="mt-3 space-y-2">
            {results.map((item, index) => (
              <li key={`${item.name}-${index}`} className={cn('rounded-xl border px-3 py-2.5', item.passed ? 'test-pass' : 'test-fail')}>
                <div className="flex flex-wrap items-center gap-2 text-[0.82rem] font-semibold text-[var(--text)]">
                  {item.passed ? (
                    <CheckCircle2 size={15} className="text-emerald-300" aria-hidden />
                  ) : (
                    <XCircle size={15} className="text-red-300" aria-hidden />
                  )}
                  <span>{item.name}</span>
                  <span className={cn('chip', item.passed ? 'chip-green' : 'chip-red')}>{item.passed ? 'Passed' : 'Failed'}</span>
                  {item.status && !item.passed && item.status !== 'Wrong Answer' ? (
                    <span className="chip chip-amber">{item.status}</span>
                  ) : null}
                </div>
                {item.hidden ? (
                  <p className="mt-1.5 text-[0.78rem] text-[var(--muted)]">
                    Hidden test input and expected output are not shown. {item.passed ? 'Your output matched.' : 'Check edge cases and re-read the constraints.'}
                  </p>
                ) : (
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-lg bg-[var(--sand-soft)] px-2.5 py-2">
                      <p className="text-[0.66rem] font-bold uppercase tracking-wider text-[var(--faint)]">Input</p>
                      <code className="mt-0.5 block break-all font-mono text-[0.76rem] text-[var(--body)]">{maskInput(item.input)}</code>
                    </div>
                    <div className="rounded-lg bg-[var(--sand-soft)] px-2.5 py-2">
                      <p className="text-[0.66rem] font-bold uppercase tracking-wider text-[var(--faint)]">Expected</p>
                      <code className="mt-0.5 block break-all font-mono text-[0.76rem] text-emerald-200">{pretty(item.expected)}</code>
                    </div>
                    <div className="rounded-lg bg-[var(--sand-soft)] px-2.5 py-2 sm:col-span-2">
                      <p className="text-[0.66rem] font-bold uppercase tracking-wider text-[var(--faint)]">
                        {item.error ? 'Error' : 'Actual output'}
                      </p>
                      <code className={cn('mt-0.5 block whitespace-pre-wrap break-words font-mono text-[0.76rem]', item.error ? 'text-red-200' : item.passed ? 'text-emerald-200' : 'text-amber-200')}>
                        {item.error ?? (item.actual === undefined ? '(no output)' : pretty(item.actual))}
                      </code>
                    </div>
                  </div>
                )}
                {item.hidden && !item.passed && item.error ? (
                  <code className="mt-2 block whitespace-pre-wrap break-words rounded-lg bg-[var(--sand-soft)] px-2.5 py-2 font-mono text-[0.74rem] text-red-200">{item.error}</code>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {showHistoryPanel ? (
        <div className="px-3 py-2 sm:px-4">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 py-1.5 text-left text-[0.78rem] font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
            onClick={() => setShowHistory((value) => !value)}
            aria-expanded={showHistory}
          >
            <span className="flex items-center gap-1.5">
              <Clock size={13} aria-hidden />
              Submission history
              {history.length > 0 ? <span className="chip">{history.length}</span> : null}
            </span>
            <ChevronRight size={14} className={cn('transition', showHistory && 'rotate-90')} aria-hidden />
          </button>
          {showHistory ? (
            history.length === 0 ? (
              <p className="pb-2 text-[0.8rem] text-[var(--faint)]">No runs yet. Run or submit your code to see history here.</p>
            ) : (
              <ul className="space-y-1.5 pb-2">
                {history.map((entry) => {
                  const passed = entry.passed ?? (entry.passedCount === entry.total);
                  return (
                    <li key={entry.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--line)] px-2.5 py-1.5 text-[0.76rem]">
                      <span className="flex items-center gap-1.5">
                        {passed ? <CheckCircle2 size={13} className="text-emerald-300" aria-hidden /> : <XCircle size={13} className="text-red-300" aria-hidden />}
                        <span className="font-medium">{entry.mode === 'submit' ? 'Submit' : 'Run'}</span>
                        <span className="text-[var(--muted)]">
                          {entry.passedCount}/{entry.total} tests
                        </span>
                      </span>
                      <span className="text-[var(--faint)]">{new Date(entry.timestamp).toLocaleString()}</span>
                    </li>
                  );
                })}
              </ul>
            )
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
