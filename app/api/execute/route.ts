import { NextResponse } from 'next/server';
import {
  MAX_CODE_LENGTH,
  MAX_STDIN_LENGTH,
  MAX_TESTS,
  executePython,
  isExecutorConfigured,
} from '@/lib/executor';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 60_000;
const MAX_BODY_BYTES = 160_000;

interface Bucket {
  count: number;
  resetAt: number;
}

// Best-effort, per-instance rate limiter. Serverless instances do not share it;
// see DEPLOYMENT.md for the production note. Counts only, no IP is stored.
const buckets = new Map<string, Bucket>();
let lastSweep = 0;

function sweep(now: number): void {
  if (now - lastSweep < RATE_WINDOW_MS) return;
  lastSweep = now;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

function hashIp(ip: string): string {
  let hash = 2166136261;
  for (let i = 0; i < ip.length; i += 1) {
    hash ^= ip.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'local';
  return hashIp(ip);
}

function jsonError(code: string, error: string, status: number, extraHeaders: Record<string, string> = {}): NextResponse {
  return NextResponse.json({ ok: false, code, error }, { status, headers: { 'Cache-Control': 'no-store', ...extraHeaders } });
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    { configured: isExecutorConfigured() },
    { status: 200, headers: { 'Cache-Control': 'no-store' } },
  );
}

export async function POST(request: Request): Promise<NextResponse> {
  const now = Date.now();
  sweep(now);
  const key = clientKey(request);
  const bucket = buckets.get(key);
  if (bucket && bucket.resetAt > now && bucket.count >= RATE_LIMIT) {
    const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    return jsonError('rate_limited', 'Too many code runs. Wait a few seconds and try again.', 429, {
      'Retry-After': String(retryAfter),
    });
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonError('invalid_request', 'Send JSON with content-type application/json.', 415);
  }
  const declaredLength = Number(request.headers.get('content-length') ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonError('invalid_request', 'The request body is too large.', 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError('invalid_request', 'The request body is not valid JSON.', 400);
  }
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return jsonError('invalid_request', 'The request body must be an object.', 400);
  }

  const { code, stdin, tests } = body as { code?: unknown; stdin?: unknown; tests?: unknown };
  if (typeof code !== 'string' || code.trim().length === 0) {
    return jsonError('invalid_request', '`code` must be a non-empty string.', 400);
  }
  if (code.length > MAX_CODE_LENGTH) {
    return jsonError('invalid_request', `Code is too long. The limit is ${MAX_CODE_LENGTH} characters.`, 400);
  }

  let stdinList: string[];
  if (Array.isArray(tests)) {
    if (tests.length === 0) return jsonError('invalid_request', 'Send at least one test input.', 400);
    if (tests.length > MAX_TESTS) {
      return jsonError('invalid_request', `At most ${MAX_TESTS} test inputs can be sent in one request.`, 400);
    }
    if (!tests.every((item) => typeof item === 'string')) {
      return jsonError('invalid_request', 'Each test input must be a string.', 400);
    }
    stdinList = tests as string[];
  } else {
    if (stdin !== undefined && stdin !== null && typeof stdin !== 'string') {
      return jsonError('invalid_request', '`stdin` must be a string.', 400);
    }
    stdinList = [typeof stdin === 'string' ? stdin : ''];
  }

  if (stdinList.some((item) => item.length > MAX_STDIN_LENGTH)) {
    return jsonError('invalid_request', `Each test input must be at most ${MAX_STDIN_LENGTH} characters.`, 400);
  }

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
  } else {
    bucket.count += 1;
  }

  const started = Date.now();
  const outcome = await executePython(code, stdinList);
  const elapsed = Date.now() - started;

  if (!outcome.ok) {
    // Structured log without code, stdin, or client identifiers.
    console.warn(
      JSON.stringify({
        event: 'python_execute_failed',
        code: outcome.code,
        elapsedMs: elapsed,
        tests: stdinList.length,
        at: new Date().toISOString(),
      }),
    );
    if (outcome.code === 'not_configured') return jsonError('not_configured', outcome.error, 503);
    if (outcome.code === 'timeout') return jsonError('timeout', outcome.error, 504);
    return jsonError('upstream_error', outcome.error, 502);
  }

  if (process.env.NODE_ENV !== 'production') {
    console.info(
      JSON.stringify({
        event: 'python_execute',
        elapsedMs: elapsed,
        tests: outcome.results.length,
        accepted: outcome.results.filter((result) => result.accepted).length,
      }),
    );
  }

  return NextResponse.json(
    { ok: true, results: outcome.results },
    { status: 200, headers: { 'Cache-Control': 'no-store' } },
  );
}
