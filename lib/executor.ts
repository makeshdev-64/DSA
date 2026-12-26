/**
 * Server-only Judge0 adapter.
 *
 * Student code is NEVER executed in Next.js, on Vercel, or in the browser.
 * Every run goes to a separate isolated Judge0 deployment that enforces CPU,
 * wall-clock, memory, process, and filesystem limits. Network access is disabled
 * in the Judge0 configuration (see infra/judge0/README.md).
 */

export interface Judge0Submission {
  source_code: string;
  language_id: number;
  stdin: string;
  cpu_time_limit: number;
  wall_time_limit: number;
  memory_limit: number;
}

export interface Judge0RawResult {
  stdout?: string | null;
  stderr?: string | null;
  compile_output?: string | null;
  message?: string | null;
  status?: { id?: number; description?: string } | null;
  time?: string | null;
  memory?: number | null;
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  compileOutput: string;
  message: string;
  accepted: boolean;
  statusId: number;
  status: string;
  time: string | null;
  memory: number | null;
}

export type ExecuteErrorCode = 'not_configured' | 'timeout' | 'upstream_error';

export type ExecuteOutcome =
  | { ok: true; results: ExecutionResult[] }
  | { ok: false; code: ExecuteErrorCode; error: string };

export const MAX_TESTS = 6;
export const MAX_CODE_LENGTH = 80_000;
export const MAX_STDIN_LENGTH = 20_000;
export const DEFAULT_LANGUAGE_ID = 71;

interface Judge0Config {
  url: string;
  languageId: number;
  headers: Record<string, string>;
}

export function getJudge0Config(): Judge0Config | null {
  const url = (process.env.JUDGE0_API_URL ?? '').trim().replace(/\/+$/, '');
  if (!url) return null;

  const apiKey = (process.env.JUDGE0_API_KEY ?? '').trim();
  const apiHost = (process.env.JUDGE0_API_HOST ?? '').trim();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (apiKey && apiHost) {
    // RapidAPI-hosted Judge0 (paid tiers / trials).
    headers['X-RapidAPI-Key'] = apiKey;
    headers['X-RapidAPI-Host'] = apiHost;
  } else if (apiHost) {
    headers['X-RapidAPI-Host'] = apiHost;
    if (apiKey) headers['X-RapidAPI-Key'] = apiKey;
  } else if (apiKey) {
    // Self-hosted Judge0 with AUTHN_TOKEN enabled.
    headers['X-Auth-Token'] = apiKey;
  }

  const parsedLanguage = Number(process.env.JUDGE0_PYTHON_LANGUAGE_ID ?? DEFAULT_LANGUAGE_ID);
  const languageId = Number.isFinite(parsedLanguage) && parsedLanguage > 0 ? parsedLanguage : DEFAULT_LANGUAGE_ID;
  return { url, languageId, headers };
}

export function isExecutorConfigured(): boolean {
  return getJudge0Config() !== null;
}

function limit(name: string, fallback: number): number {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function buildSubmission(code: string, stdin: string, languageId: number): Judge0Submission {
  return {
    source_code: code,
    language_id: languageId,
    stdin,
    cpu_time_limit: limit('JUDGE0_CPU_TIME_LIMIT', 3),
    wall_time_limit: limit('JUDGE0_WALL_TIME_LIMIT', 8),
    memory_limit: limit('JUDGE0_MEMORY_LIMIT_KB', 128_000),
  };
}

function toResult(raw: Judge0RawResult): ExecutionResult {
  const statusId = raw.status?.id ?? 0;
  return {
    stdout: raw.stdout ?? '',
    stderr: raw.stderr ?? '',
    compileOutput: raw.compile_output ?? '',
    message: raw.message ?? '',
    // Judge0 status 3 = Accepted. 1/2 are queue/processing and should not appear with wait=true.
    accepted: statusId === 3,
    statusId,
    status: raw.status?.description ?? 'Unknown status',
    time: raw.time ?? null,
    memory: raw.memory ?? null,
  };
}

/**
 * Run one or more Python programs in Judge0.
 * Uses the batch endpoint when there are several tests, so the student waits once.
 */
export async function executePython(
  code: string,
  stdinList: string[],
  options: { timeoutMs?: number } = {},
): Promise<ExecuteOutcome> {
  const config = getJudge0Config();
  if (!config) {
    return {
      ok: false,
      code: 'not_configured',
      error:
        'Python execution is not configured on this deployment. Set JUDGE0_API_URL (and JUDGE0_API_KEY if your Judge0 instance requires one) in the server environment. See DEPLOYMENT.md.',
    };
  }

  const inputs = stdinList.slice(0, MAX_TESTS);
  if (inputs.length === 0) return { ok: true, results: [] };

  const submissions = inputs.map((stdin) => buildSubmission(code, stdin, config.languageId));
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 20_000);

  try {
    let rawResults: Judge0RawResult[];
    if (submissions.length === 1) {
      const response = await fetch(`${config.url}/submissions?base64_encoded=false&wait=true`, {
        method: 'POST',
        headers: config.headers,
        body: JSON.stringify(submissions[0]),
        signal: controller.signal,
        cache: 'no-store',
      });
      if (!response.ok) return await upstreamError(response);
      rawResults = [(await response.json()) as Judge0RawResult];
    } else {
      const response = await fetch(`${config.url}/submissions/batch?base64_encoded=false&wait=true`, {
        method: 'POST',
        headers: config.headers,
        body: JSON.stringify({ submissions }),
        signal: controller.signal,
        cache: 'no-store',
      });
      if (!response.ok) return await upstreamError(response);
      const data = (await response.json()) as { submissions?: Judge0RawResult[] };
      rawResults = Array.isArray(data.submissions) ? data.submissions : [];
    }

    if (rawResults.length !== submissions.length) {
      return { ok: false, code: 'upstream_error', error: 'The execution service returned an unexpected number of results.' };
    }
    return { ok: true, results: rawResults.map(toResult) };
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return { ok: false, code: 'timeout', error: 'The execution service did not respond in time. Try again, or use fewer tests.' };
    }
    if (process.env.NODE_ENV !== 'test') {
      console.error('[execute] Judge0 request failed:', error instanceof Error ? error.message : 'unknown error');
    }
    return { ok: false, code: 'upstream_error', error: 'Could not reach the Python execution service. Check that it is running and configured.' };
  } finally {
    clearTimeout(timeout);
  }
}

async function upstreamError(response: Response): Promise<ExecuteOutcome> {
  let detail = '';
  try {
    const text = await response.text();
    detail = text.replace(/\s+/g, ' ').slice(0, 240);
  } catch {
    // Ignore body read failures; the status code is enough.
  }
  if (process.env.NODE_ENV !== 'test') {
    console.error('[execute] Judge0 returned HTTP', response.status);
  }
  const message =
    response.status === 401 || response.status === 403
      ? 'The Python execution service rejected the server credentials. Check JUDGE0_API_KEY / JUDGE0_API_HOST on the server.'
      : response.status === 429
        ? 'The Python execution service is rate limiting requests. Wait a moment and try again.'
        : 'The Python execution service returned an error.';
  return {
    ok: false,
    code: 'upstream_error',
    error: detail && process.env.NODE_ENV !== 'production' ? `${message} (HTTP ${response.status}: ${detail})` : `${message} (HTTP ${response.status})`,
  };
}
