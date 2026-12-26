import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GET, POST } from '../app/api/execute/route';

const originalEnv = { ...process.env };

function request(body: unknown, ip: string, contentType = 'application/json'): Request {
  return new Request('http://localhost/api/execute', {
    method: 'POST',
    headers: { 'content-type': contentType, 'x-forwarded-for': ip },
    body: JSON.stringify(body),
  });
}

function judgeResult(stdout: string, statusId = 3): Record<string, unknown> {
  return {
    stdout,
    stderr: statusId === 3 ? '' : 'boom',
    compile_output: '',
    message: '',
    status: { id: statusId, description: statusId === 3 ? 'Accepted' : 'Runtime Error (NZEC)' },
    time: '0.02',
    memory: 12000,
  };
}

describe('POST /api/execute', () => {
  beforeEach(() => {
    delete process.env.JUDGE0_API_URL;
    delete process.env.JUDGE0_API_KEY;
    delete process.env.JUDGE0_API_HOST;
    process.env.JUDGE0_API_URL = '';
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    for (const key of Object.keys(process.env)) {
      if (!(key in originalEnv)) delete process.env[key];
    }
    Object.assign(process.env, originalEnv);
    delete process.env.JUDGE0_API_URL;
  });

  it('reports a clear 503 error when Judge0 is not configured', async () => {
    const response = await POST(request({ code: 'print(1)', stdin: '[]' }, 'unconfigured-ip'));
    expect(response.status).toBe(503);
    const data = (await response.json()) as { ok: boolean; code: string; error: string };
    expect(data.ok).toBe(false);
    expect(data.code).toBe('not_configured');
    expect(data.error).toContain('JUDGE0_API_URL');
  });

  it('GET reports whether the executor is configured', async () => {
    const before = (await (await GET()).json()) as { configured: boolean };
    expect(before.configured).toBe(false);
    process.env.JUDGE0_API_URL = 'https://judge0.example.com';
    const after = (await (await GET()).json()) as { configured: boolean };
    expect(after.configured).toBe(true);
  });

  it('validates the request body before calling Judge0', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    process.env.JUDGE0_API_URL = 'https://judge0.example.com';

    expect((await POST(request({}, 'validation-ip'))).status).toBe(400);
    expect((await POST(request({ code: '   ' }, 'validation-ip'))).status).toBe(400);
    expect((await POST(request({ code: 'print(1)', tests: [] }, 'validation-ip'))).status).toBe(400);
    expect((await POST(request({ code: 'print(1)', tests: ['a', 'b', 'c', 'd', 'e', 'f', 'g'] }, 'validation-ip'))).status).toBe(400);
    expect((await POST(request({ code: 'print(1)', tests: [1, 2] }, 'validation-ip'))).status).toBe(400);
    expect((await POST(request({ code: 'print(1)', stdin: 5 }, 'validation-ip'))).status).toBe(400);
    expect((await POST(request({ code: 'x'.repeat(80_001) }, 'validation-ip'))).status).toBe(400);
    expect((await POST(request({ code: 'print(1)', tests: ['x'.repeat(20_001)] }, 'validation-ip'))).status).toBe(400);
    const wrongType = await POST(new Request('http://localhost/api/execute', { method: 'POST', headers: { 'content-type': 'text/plain', 'x-forwarded-for': 'validation-ip' }, body: 'code=1' }));
    expect(wrongType.status).toBe(415);
    const badJson = await POST(new Request('http://localhost/api/execute', { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': 'validation-ip' }, body: '{bad' }));
    expect(badJson.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('forwards a batch to Judge0 with limits and returns mapped results', async () => {
    process.env.JUDGE0_API_URL = 'https://judge0.example.com/';
    process.env.JUDGE0_API_KEY = 'test-secret-token';
    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify({ submissions: [judgeResult('2\n'), judgeResult('', 4)] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const response = await POST(request({ code: 'print(2)', tests: ['[]', '[1, 2]'] }, 'batch-ip'));
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    const data = (await response.json()) as { ok: boolean; results: { accepted: boolean; stdout: string; status: string; stderr: string }[] };
    expect(data.ok).toBe(true);
    expect(data.results).toHaveLength(2);
    expect(data.results[0]).toMatchObject({ accepted: true, stdout: '2\n', status: 'Accepted' });
    expect(data.results[1]).toMatchObject({ accepted: false, status: 'Runtime Error (NZEC)', stderr: 'boom' });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://judge0.example.com/submissions/batch?base64_encoded=false&wait=true');
    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['X-Auth-Token']).toBe('test-secret-token');
    expect(headers['Content-Type']).toBe('application/json');
    expect(headers['X-RapidAPI-Key']).toBeUndefined();
    const body = JSON.parse(String(init.body)) as { submissions: Record<string, unknown>[] };
    expect(body.submissions).toHaveLength(2);
    for (const submission of body.submissions) {
      expect(submission.language_id).toBe(71);
      expect(submission.source_code).toBe('print(2)');
      expect(submission.cpu_time_limit).toBeLessThanOrEqual(3);
      expect(submission.wall_time_limit).toBeLessThanOrEqual(8);
      expect(submission.memory_limit).toBeLessThanOrEqual(128000);
      expect(submission).not.toHaveProperty('enable_network');
    }
    expect(body.submissions[0].stdin).toBe('[]');
    expect(body.submissions[1].stdin).toBe('[1, 2]');
  });

  it('uses single submission endpoint for one test and RapidAPI headers when a host is set', async () => {
    process.env.JUDGE0_API_URL = 'https://judge0.p.rapidapi.com';
    process.env.JUDGE0_API_KEY = 'rapid-key';
    process.env.JUDGE0_API_HOST = 'judge0.p.rapidapi.com';
    process.env.JUDGE0_PYTHON_LANGUAGE_ID = '72';
    const fetchMock = vi.fn(async () => new Response(JSON.stringify(judgeResult('null\n')), { status: 200, headers: { 'content-type': 'application/json' } }));
    vi.stubGlobal('fetch', fetchMock);

    const response = await POST(request({ code: 'x = 1', stdin: '[]' }, 'single-ip'));
    expect(response.status).toBe(200);
    const data = (await response.json()) as { results: { accepted: boolean }[] };
    expect(data.results[0].accepted).toBe(true);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://judge0.p.rapidapi.com/submissions?base64_encoded=false&wait=true');
    const headers = init.headers as Record<string, string>;
    expect(headers['X-RapidAPI-Key']).toBe('rapid-key');
    expect(headers['X-RapidAPI-Host']).toBe('judge0.p.rapidapi.com');
    expect(headers['X-Auth-Token']).toBeUndefined();
    const body = JSON.parse(String(init.body)) as { language_id: number; stdin: string };
    expect(body.language_id).toBe(72);
    expect(body.stdin).toBe('[]');
  });

  it('maps upstream failures and timeouts to clear errors without leaking details in production', async () => {
    process.env.JUDGE0_API_URL = 'https://judge0.example.com';
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubGlobal('fetch', vi.fn(async () => new Response('internal stack trace with secrets', { status: 500 })));
    const failed = await POST(request({ code: 'print(1)' }, 'upstream-ip'));
    expect(failed.status).toBe(502);
    const failedData = (await failed.json()) as { code: string; error: string };
    expect(failedData.code).toBe('upstream_error');
    expect(failedData.error).not.toContain('secrets');

    vi.stubGlobal('fetch', vi.fn(async () => new Response('unauthorized', { status: 401 })));
    const unauthorized = await POST(request({ code: 'print(1)' }, 'upstream-ip'));
    expect(unauthorized.status).toBe(502);
    expect(((await unauthorized.json()) as { error: string }).error).toContain('credentials');

    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('connect ECONNREFUSED 10.0.0.5:2358'); }));
    const refused = await POST(request({ code: 'print(1)' }, 'upstream-ip'));
    expect(refused.status).toBe(502);
    const refusedText = await refused.text();
    expect(refusedText).not.toContain('10.0.0.5');

    vi.stubGlobal('fetch', vi.fn(async () => {
      const error = new Error('aborted');
      error.name = 'AbortError';
      throw error;
    }));
    const timedOut = await POST(request({ code: 'print(1)' }, 'upstream-ip'));
    expect(timedOut.status).toBe(504);
    expect(((await timedOut.json()) as { code: string }).code).toBe('timeout');
  });

  it('returns 502 when Judge0 sends an unexpected number of results', async () => {
    process.env.JUDGE0_API_URL = 'https://judge0.example.com';
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ submissions: [] }), { status: 200, headers: { 'content-type': 'application/json' } })));
    const response = await POST(request({ code: 'print(1)', tests: ['[]', '[]'] }, 'mismatch-ip'));
    expect(response.status).toBe(502);
    expect(((await response.json()) as { code: string }).code).toBe('upstream_error');
  });

  it('rate limits a client after 30 requests in a minute', async () => {
    process.env.JUDGE0_API_URL = 'https://judge0.example.com';
    const fetchMock = vi.fn(async () => new Response(JSON.stringify(judgeResult('null\n')), { status: 200, headers: { 'content-type': 'application/json' } }));
    vi.stubGlobal('fetch', fetchMock);
    for (let count = 0; count < 30; count += 1) {
      const ok = await POST(request({ code: 'x = 1' }, 'rate-limit-ip'));
      expect(ok.status).toBe(200);
    }
    const limited = await POST(request({ code: 'x = 1' }, 'rate-limit-ip'));
    expect(limited.status).toBe(429);
    expect(((await limited.json()) as { code: string }).code).toBe('rate_limited');
    expect(limited.headers.get('retry-after')).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(30);
    // A different client is unaffected.
    const otherClient = await POST(request({ code: 'x = 1' }, 'another-client-ip'));
    expect(otherClient.status).toBe(200);
  });
});
