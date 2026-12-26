# Security model

DSA Mastery 90 is a personal, account-free learning site. It holds no user database, sets no cookies, has no login, and collects no personal data. Its security surface is deliberately small: static content, browser-local progress, and one API route that forwards Python programs to an isolated Judge0 service.

## What is trusted and what is not

| Input | Trust | Controls |
| --- | --- | --- |
| Curriculum, problems, patterns, assessments | Trusted; compiled into the app | TypeScript types and `tests/content.test.ts` |
| `localStorage` progress | **Untrusted** (a user or browser extension can edit it) | `sanitizeProgress` validates every field, drops unknown fields, skips unsafe keys (`__proto__`, `constructor`, `prototype`), clamps ranges, and rejects wrong versions |
| Imported JSON file / pasted JSON | **Untrusted** | Size limit 1 MB, JSON parse, app/version checks, same sanitizer; errors shown to the user |
| Request body to `/api/execute` | **Untrusted** | Method, content type, body size, field types, length, and count checks |
| Student Python code | **Untrusted, hostile** | Never executed by Next.js, Vercel, or the browser. Sent only to Judge0 with limits |
| Judge0 response | Treated as data | Mapped to a fixed result shape; rendered as text only |

## Python execution isolation

The core rule: **untrusted Python never runs inside Next.js or an ordinary Vercel Function.**

1. The browser builds the program with the test harness and sends the code plus test inputs to `/api/execute`.
2. `/api/execute` (`runtime = 'nodejs'`, `dynamic = 'force-dynamic'`, `maxDuration = 30`) validates the request and calls Judge0 over HTTPS.
3. Judge0 runs each program in an isolated sandbox container with CPU time, wall time, memory, process/thread, and file limits. For self-hosted Judge0, `infra/judge0/judge0.conf.example` sets:
   - CPU time limit 3 s and wall time 8 s (per submission limits are also sent by the app)
   - memory limit 128000 KB
   - max processes/threads 30, per-process/thread time and memory limits enabled
   - `ENABLE_NETWORK=false` and `ALLOW_ENABLE_NETWORK=false` (clients cannot turn networking on)
   - `ENABLE_ADDITIONAL_FILES=false` and `ALLOW_ENABLE_ADDITIONAL_FILES=false`
   - `AUTHN_TOKEN` required on every request
4. Expected outputs are **not** sent to Judge0. The app compares stdout with expected JSON in the browser, so test answers cannot be read from the execution request.
5. No submission is stored on the server. Logs contain no code, stdin, or client identifiers - only error codes, timings, and counts.

### Limits enforced by `/api/execute`

| Limit | Value |
| --- | --- |
| Code length | 80,000 characters |
| Tests per request | 1 to 6 (strings) |
| stdin per test | 20,000 characters |
| Request body | 160 KB declared / checked after parsing fields |
| Request rate | 30 requests per 60 s per client key, per serverless instance |
| Upstream Judge0 fetch | 20 s timeout (`AbortController`) |
| Function duration | `maxDuration = 30` seconds |

Error mapping: `400 invalid_request` for bad input, `413` for oversized declared body, `415` for non-JSON content type, `429 rate_limited` with `Retry-After`, `503 not_configured` when `JUDGE0_API_URL` is missing, `504 timeout` if Judge0 does not answer, `502 upstream_error` for Judge0 HTTP or network failures. In production, upstream error details are omitted from responses.

### Rate limiting caveat

The rate limiter is an in-memory `Map` in the function instance. Vercel serverless instances do not share memory, so the limit is best-effort per instance. It raises the cost of casual abuse but is not a global quota. The primary abuse controls are:

- Judge0 authentication (`AUTHN_TOKEN` or RapidAPI key) - only the server knows it.
- Judge0 CPU/memory limits and Judge0's own rate limits/queue caps.
- RapidAPI plan quotas or your judge host's firewall and proxy limits.
- Optionally, Vercel WAF / Attack Challenge Mode on the project if stronger edge protection is needed.

If you need a strict global rate limit, put it in front of `/api/execute` (for example at your reverse proxy for Judge0, or a WAF rule). No shared store is included because adding one would reintroduce a backend and contradict the no-database design.

## Secrets

- Server-only variables: `JUDGE0_API_URL`, `JUDGE0_API_HOST`, `JUDGE0_API_KEY`, `JUDGE0_PYTHON_LANGUAGE_ID`, `JUDGE0_CPU_TIME_LIMIT`, `JUDGE0_WALL_TIME_LIMIT`, `JUDGE0_MEMORY_LIMIT_KB`.
- None is prefixed with `NEXT_PUBLIC_`. None is referenced in client components (`components/**`, `lib/progress.ts`, etc.). Credentials are read only in `lib/executor.ts` on the server.
- `.env`, `.env.local`, `.vercel/`, and `infra/judge0/judge0.conf` are git-ignored. `.env.example` contains placeholders only.
- The browser never talks to Judge0 directly and never sees its URL, key, token, or headers. All code runs go through same-origin `/api/execute`.
- If a secret is exposed, rotate it immediately in the provider and update Vercel env vars, then redeploy.

## Input validation and output safety

- **No SQL and no database**, so SQL injection is not applicable.
- **No `dangerouslySetInnerHTML`** anywhere in the UI. React escapes all rendered strings. Student code and outputs are shown as text in `<pre>`/`<code>` blocks, never interpreted as HTML.
- Imported progress is validated field by field; `__proto__`/`constructor`/`prototype` keys are dropped (prototype pollution guard), arrays are capped, numbers are clamped, and strings are truncated.
- Class names and harness identifiers are fixed content; the test harness escapes strings with JSON and passes test inputs via stdin rather than source interpolation, so a test input cannot break generated Python.
- API errors use fixed messages and codes. In production, raw upstream response bodies are not included.
- CORS: no `Access-Control-Allow-Origin` headers are returned. The API accepts same-origin browser requests; it is a POST-only JSON endpoint with no cookies or credentials. A cross-origin site can still send a "simple" form POST only with `text/plain`/`application/x-www-form-urlencoded`, which the route rejects with 415; JSON requests trigger a CORS preflight that is not granted. No CSRF token is required because there is no authenticated session and no state-changing server action.

## HTTP security headers

Set in `next.config.ts` for all routes:

- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline' ...; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `/api/*` responses also carry `Cache-Control: no-store, max-age=0`; the route itself sets `no-store` on every JSON response.
- `poweredByHeader: false` removes `X-Powered-By`.

CSP note: `script-src` currently allows `'unsafe-inline'` and `'unsafe-eval'` because Next.js hydration and development tooling use inline/eval code. `connect-src 'self'` means the browser can only send data to the same origin - never directly to Judge0 or any third party. Tightening CSP with per-request nonces would require switching the affected pages to dynamic rendering and is a possible future hardening step; if you do it, retest every page and the visualizers.

## Privacy and data handling

- No accounts, cookies, fingerprinting, analytics, ads, or third-party scripts.
- Progress stays in `localStorage` in the user's browser. It is never transmitted.
- The only outbound request from the browser during normal use is the same-origin `POST /api/execute` when the student runs code. That request contains the program text, test inputs (not expected outputs), and the code length.
- The server logs structured events for failures (error code, elapsed time, test count, timestamp) and, outside production, for successful runs. No raw IP addresses are logged. IP addresses are hashed in memory only for the per-instance rate limiter and are not persisted.
- User code, stdin, stdout, and stderr are not written to application logs or stored anywhere by the app.

## Judge0 hardening checklist (self-hosted)

- [ ] Strong random `AUTHN_TOKEN`, `POSTGRES_PASSWORD`, and `REDIS_PASSWORD` in `judge0.conf`.
- [ ] `ALLOW_ENABLE_NETWORK=false`, `ENABLE_NETWORK=false`, `ALLOW_ENABLE_ADDITIONAL_FILES=false`, `ENABLE_ADDITIONAL_FILES=false`.
- [ ] Small CPU/wall/memory/process limits.
- [ ] API published only on loopback behind an HTTPS reverse proxy; firewall blocks 2358 from the internet.
- [ ] Containers kept up to date from the official Judge0 images; logs capped.
- [ ] Verify with a real submission that network access fails and an infinite loop is stopped by the time limit.
- [ ] Judge0 host holds no other secrets or services that student code could reach if isolation failed.

If you use RapidAPI-hosted Judge0, those sandbox controls are the provider's responsibility; this app still never sends `enable_network` or extra files.

## Dependency and supply-chain hygiene

- Runtime dependencies are limited to `next`, `react`, `react-dom`, and `lucide-react`; versions are pinned and `package-lock.json` is committed.
- Run `npm audit --omit=dev` and `npm audit` periodically. GitHub Dependabot alerts/updates can be enabled on the repository at no cost.
- `npm run check` runs typecheck, lint, Vitest suites, and a production build before deployment.
- `tests/execute-route.test.ts` covers input validation, header/credential pairing, batch vs single endpoint selection, result mapping, error mapping (including that upstream body text is hidden in production), and the rate limiter, with Judge0 mocked.

## Reporting a vulnerability

This is a personal project without a dedicated security team or bug bounty. If you find a vulnerability, open a private report through GitHub's "Report a vulnerability" (Security -> Advisories) for the repository, or contact the repository owner directly. Include steps to reproduce and the affected route. Do not include real credentials or personal data in reports.

## Known limitations

- Real Judge0 execution was not verified in the development environment (no credentials, no Docker). The adapter is covered by mocked tests only. Validate against a real instance before relying on it.
- The per-instance rate limiter is not a global quota (see above).
- `localStorage` progress is tied to one browser profile. It is not encrypted and can be read by anyone with access to that browser profile; do not store secrets in it.
- The app is a static educational site. It does not collect data, so there is no data-deletion or privacy-request process.
