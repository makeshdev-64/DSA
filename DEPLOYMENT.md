# Deployment guide - Vercel

This guide covers the full workflow from local code to a verified production deployment. It is written for the current architecture: **static Next.js app + browser localStorage + one Judge0 proxy function**. There is no database and no authentication to provision.

> No deployment is performed by the development environment. Follow the steps below with your own GitHub and Vercel accounts, then complete the verification checklist.

## 0. Architecture summary

```text
Browser
  ├── static pages from Vercel CDN (module hubs, lessons, patterns, problems, visualizers, dashboard)
  ├── localStorage: progress only (never sent to a server)
  └── POST /api/execute (JSON) ──► Vercel Function (Node.js, region chosen by you)
                                       └── HTTPS + secret header ──► Judge0 (RapidAPI or your server)
                                                                          └── isolated sandbox (CPU/RAM/time limits)
```

- **Vercel project:** one Next.js app at the repository root. Framework preset: Next.js (auto-detected). No `vercel.json` is needed; `next.config.ts` supplies headers.
- **Build command:** `npm run build` (default). **Install:** `npm install` (uses the committed `package-lock.json`). **Output:** Next.js default (`.next`).
- **Node.js:** `24.x` is pinned in `package.json` (`engines`) and `.nvmrc`. Select Node 24.x in Vercel Project Settings -> General -> Node.js Version if it is not auto-detected.
- **Routes that need a server:** only `/api/execute`. `/problems/[slug]` is dynamic because it reads the `?daily=` query parameter, but it reads only local static content and makes no network call at request time. All other routes are statically prerendered (178 pages at the time of writing, including 15 module hub pages).

## 1. Local: install, test, build

Requirements: Node.js 24.x, npm, git.

```bash
npm install
npm run check        # typecheck + lint + test + production build
npm run start        # serves the production build at http://localhost:3000
```

`npm run check` runs:

1. `tsc --noEmit`
2. `eslint .`
3. `vitest run` - content integrity (runs every Python reference solution with local `python3`), progress model, assessments/patterns/daily/visualizers, and `/api/execute` route tests with mocked Judge0.
4. `next build`

If any step fails, fix it before pushing. Do not commit `.env.local`.

Optional local Python execution:

```bash
cp .env.example .env.local
# Edit .env.local with Judge0 values (see section 4), then:
npm run dev
```

Check the configuration endpoint: `curl -s http://localhost:3000/api/execute` returns `{"configured":false}` or `{"configured":true}`.

## 2. Push code to GitHub

The repository is already on GitHub. From your own machine:

```bash
git status
git add -A
git commit -m "Build DSA Mastery 90"
git push -u origin <your-branch>
```

If you work in this workspace's branch, push it with `git push origin HEAD` (or merge it into `main` first if you want production to track `main`). Never commit `.env`, `.env.local`, `.vercel`, or `infra/judge0/judge0.conf` (all are in `.gitignore`).

## 3. Connect the repository to Vercel

1. Sign in at https://vercel.com with the GitHub account that owns the repository.
2. **Add New -> Project -> Import Git Repository** and choose the repository.
3. Settings:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./` (repository root; the app is not in a subfolder)
   - **Build Command:** leave default (`npm run build` / Next.js default)
   - **Output Directory:** leave default
   - **Install Command:** leave default (`npm install`)
   - **Node.js Version:** 24.x
4. Do not add a database, auth, or any integration. None are needed.
5. Click **Deploy**. The first deployment creates a preview/production URL.

No `vercel.json` is needed. The project relies on Vercel's Next.js preset. `next.config.ts` adds HTTP security headers and `Cache-Control: no-store` on `/api/*`.

### Branch behavior

- Pushes to the production branch (usually `main`) produce production deployments.
- Pushes to other branches produce Preview deployments with unique URLs. Use previews to test Judge0 before production.
- Pull requests get their own preview URL automatically.

## 4. Configure environment variables (only for Python labs)

Vercel Project -> **Settings -> Environment Variables**. Add them for the environments you need (Production and Preview). Do not use `NEXT_PUBLIC_` prefixes.

| Variable | Required? | Example | Notes |
| --- | --- | --- | --- |
| `JUDGE0_API_URL` | Yes for Python labs | `https://judge0-ce.p.rapidapi.com` or `https://judge.example.com` | Base URL, no trailing slash required. |
| `JUDGE0_API_HOST` | Only for RapidAPI-hosted Judge0 | `judge0-ce.p.rapidapi.com` | Leave **empty** for self-hosted Judge0. Setting it switches the adapter to RapidAPI headers. |
| `JUDGE0_API_KEY` | Usually | RapidAPI key, or self-hosted `AUTHN_TOKEN` | Server-only secret. Sent as `X-RapidAPI-Key` (when host is set) or `X-Auth-Token` (self-hosted). |
| `JUDGE0_PYTHON_LANGUAGE_ID` | No (default 71) | `71` | Check `GET /languages` on your instance. 71 = Python 3.8.1 on Judge0 CE, 92 = 3.11, 109 = 3.12 where available. |
| `JUDGE0_CPU_TIME_LIMIT` | No (default 3) | `3` | Seconds of CPU time per test, sent with every submission. |
| `JUDGE0_WALL_TIME_LIMIT` | No (default 8) | `8` | Wall-clock seconds per test. |
| `JUDGE0_MEMORY_LIMIT_KB` | No (default 128000) | `128000` | Memory limit in KB (128 MB). |

Hard limits enforced by the route/executor regardless of env: code <= 80,000 chars, tests <= 6 per request, stdin <= 20,000 chars, body <= 160 KB, 30 requests/minute per client per instance, 20 s upstream fetch timeout. The function has `maxDuration = 30` seconds.

**Redeploy after changing environment variables.** Vercel does not apply new env vars to an existing deployment automatically.

### Which Judge0 option?

| Option | Cost | Setup effort | Network restriction | Best for |
| --- | --- | --- | --- | --- |
| Judge0 Cloud on RapidAPI | Paid tiers; limited trial may exist. Check current pricing on RapidAPI. | Minutes. Requires account + payment method. | Provider-managed. | Fast start, low traffic. |
| Self-hosted Judge0 CE (`infra/judge0/`) | Free software + your VM cost (e.g. a small Linux VPS, typically paid). | 30-60 minutes. Needs Docker, privileged Linux containers, and HTTPS exposure. | You control `ALLOW_ENABLE_NETWORK=false`, `ENABLE_NETWORK=false`, CPU/RAM/process limits, auth token. | Full control, predictable cost, better privacy. |

The rest of the website is free to host on Vercel's free plan. There is no database, object storage, or auth provider to pay for.

Self-hosted quick outline (full steps in `infra/judge0/README.md`):

```bash
cd infra/judge0
cp judge0.conf.example judge0.conf    # set strong POSTGRES_PASSWORD, REDIS_PASSWORD, AUTHN_TOKEN
docker compose up -d
curl -s http://127.0.0.1:2358/about
```

Put an HTTPS reverse proxy or private tunnel in front of `127.0.0.1:2358`, keep port 2358 closed to the internet, then set in Vercel:

```text
JUDGE0_API_URL=https://judge.example.com
JUDGE0_API_HOST=
JUDGE0_API_KEY=<the same value as AUTHN_TOKEN>
```

### If Judge0 is not configured

Everything except code execution works. The code lab shows: "Python execution is not configured on this deployment. Set JUDGE0_API_URL...". `GET /api/execute` returns `{"configured":false}`. No page crashes.

### What about a database or auth?

Not used by design. Progress is stored only in the browser. If you clear site data or use another device, progress does not follow you. Use **Progress -> Export JSON / Import JSON** to move progress manually.

## 5. Deploy a preview and test it

1. Push a branch or open a pull request; Vercel builds a preview URL.
2. Run the checks in section 6 against the preview URL.
3. For a Python smoke test on the preview, solve any Easy problem (for example `/problems/two-sum`) and press **Run**:
   - Configured and healthy: tests pass or fail based on your code, with expected vs actual output.
   - Not configured: an amber "Python execution is not configured" panel (HTTP 503 from `/api/execute`). Check env vars and redeploy.
   - HTTP 502 with credential message: fix `JUDGE0_API_KEY` / `JUDGE0_API_HOST` for your Judge0 type and redeploy.
   - HTTP 504: Judge0 timed out or is overloaded; check the judge host.

## 6. Verification checklist after deployment

### Automated / command line

Replace `https://your-app.vercel.app` with your deployment URL.

```bash
# 1. Home page and key routes return 200
for path in / /learn /modules/arrays-and-strings /patterns /problems /practice /daily /assessments /revision /progress /visualizers /learn/m1-python-for-dsa /assessments/module-1-test /problems/two-sum; do
  printf '%s ' "$path"; curl -s -o /dev/null -w '%{http_code}\n' "https://your-app.vercel.app$path"
done

# 2. Executor configuration flag
curl -s https://your-app.vercel.app/api/execute

# 3. Security headers
curl -sI https://your-app.vercel.app/ | grep -iE 'x-content-type-options|x-frame-options|referrer-policy|permissions-policy|content-security-policy|cross-origin-opener-policy'

# 4. API validation and unconfigured behavior
curl -s -X POST https://your-app.vercel.app/api/execute -H 'Content-Type: application/json' -d '{}' -w '\n%{http_code}\n'
# Expect 400 with invalid_request when configured, or 503 not_configured before config

# 5. Real Python run when configured
curl -s -X POST https://your-app.vercel.app/api/execute \
  -H 'Content-Type: application/json' \
  -d '{"code":"print(6 * 7)","stdin":""}' -w '\n%{http_code}\n'
# Expect 200, ok: true, results[0].accepted true, stdout "42\n" (if you print 42 - here 6*7 is 42, so the program prints "42")
```

(Note: the last example's program is `print(6 * 7)`, so its stdout is `42\n`.)

### Browser

Run through this list on desktop and on a phone-width viewport:

- [ ] Home dashboard loads without console errors; starts at Day 1 with an empty state.
- [ ] A Module 1 lesson opens; the topic introduction comes first, then the topic's pattern cards with pseudocode and a visual trace, then the inline simulator, then the remaining lesson sections; the TOC scrolls; the visual stepper changes steps; knowledge-check answers submit; the final assessment grades and marks the lesson complete at 70%+.
- [ ] Guided exercise **Run** and **Submit** execute through `/api/execute` (or show the clear not-configured panel); expected vs actual output and errors are readable on mobile.
- [ ] `/modules/linked-lists` (any module hub) shows lessons, patterns with pseudocode and visual traces, interactive simulators, and that topic's problem bank together. No module, lesson, problem, or test shows a lock notice.
- [ ] `/problems` filters by module, pattern, difficulty, stage, and text; pagination works; any problem opens with the lab, hints, reference solution, and LeetCode link.
- [ ] `/patterns` shows 16 guides with pseudocode and a visual trace; the recognition quiz gives feedback and reveals explanations.
- [ ] `/visualizers`: all 14 categories render; play/pause, step forward/back, scrubber, speed, and input changes work; no layout overflow at 360 px width.
- [ ] `/daily` gives a quiz and a coding challenge; `/revision` lists due items and recall grading reschedules them.
- [ ] `/progress`: Export JSON downloads a file; Import of that file restores progress; Reset asks for confirmation and clears state; refreshing keeps progress; clearing `localStorage` and reloading returns to a clean Day 1.
- [ ] Disable storage (private window with storage blocked) and confirm the app still works with the visible storage notice.
- [ ] Keyboard and reduced-motion: pressing Tab reaches the skip link and editor; with OS "reduce motion" enabled, visualizers do not auto-play.

### Lighthouse

Run Lighthouse (Chrome DevTools -> Lighthouse, or PageSpeed Insights) against the production deployment for `/`, `/learn/m1-python-for-dsa`, `/problems`, and `/visualizers`. Targets are documented in `PERFORMANCE.md` (LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1). Record results; do not assume them.

### Performance and logging

- Vercel **Observability / Logs**: filter by `/api/execute`. Each failure logs a structured JSON line with `event: "python_execute_failed"`, an error code, duration, and test count only - no code, stdin, or client identifiers. Successful runs are logged in non-production only.
- Watch the 5xx rate on `/api/execute`; external Judge0 outage appears as 502/504, missing config as 503.
- Vercel's **Speed Insights** and **Web Analytics** can be enabled in the dashboard if desired. The app ships no analytics script and collects no user data; enabling Vercel's own analytics is your choice as the operator.

## 7. Deploy to production

1. Merge the tested branch into the repository's production branch (usually `main`).
2. Vercel builds and promotes the production deployment automatically.
3. Confirm Production environment variables are set (Preview variables do not carry over), then redeploy if you just added them.
4. Repeat section 6 against the production URL.
5. Optionally attach a custom domain in Vercel -> Settings -> Domains and update DNS.

Only after this checklist passes should you consider the site deployed and verified. The development environment did not perform these steps.

## 8. Monitoring, maintenance, and rollback

- **Rollback:** Vercel -> Deployments -> choose the last known good deployment -> **Promote to Production** (or **Instant Rollback**).
- **Dependency updates:** update with npm, run `npm run check`, then deploy a preview. Keep Next.js, React, and ESLint config versions aligned.
- **Vulnerability scan:** `npm audit --omit=dev` for production dependencies; `npm audit` for all. There are only three runtime dependencies (`next`, `react`, `react-dom`, `lucide-react`).
- **Judge0 maintenance:** see `infra/judge0/README.md` (pinned images, logs, worker scale, health checks).
- **Rotating secrets:** change `AUTHN_TOKEN` on Judge0 and `JUDGE0_API_KEY` in Vercel together, then redeploy. Rotate RapidAPI keys in the RapidAPI dashboard.
- **Vercel function limits:** `/api/execute` is a single Node.js function with `maxDuration = 30`. It holds no state except a best-effort rate-limit map, which is per instance and resets on cold starts. Serverless instances do not share that map, so a client can exceed 30 requests/minute by hitting different instances. The real cost and abuse guard is Judge0-side authentication, rate limits, and quotas. For stricter global rate limiting, add a provider such as Vercel WAF/Attack Challenge Mode or a shared store (which would reintroduce a small backend), or keep Judge0 behind your own authenticated proxy.
- **Cold starts:** the first request to `/api/execute` after idle can take a moment in addition to Judge0 time. The lab shows a loading state.

## 9. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Build fails on Vercel but passes locally | Wrong Node version or lockfile mismatch | Set Node 24.x, commit `package-lock.json`, run `npm ci && npm run build` locally with Node 24. |
| `GET /api/execute` shows `configured:false` | `JUDGE0_API_URL` missing in the current Vercel environment | Add it for Production/Preview and redeploy. |
| Lab shows "rejected the server credentials" | Wrong key/host pairing | RapidAPI: URL + HOST + key. Self-hosted: URL + empty HOST + `AUTHN_TOKEN`. |
| HTTP 502 "Could not reach" | HTTPS endpoint down, DNS/TLS error, or firewall | `curl` the health endpoint from outside; check reverse proxy logs. |
| HTTP 504 | Judge0 slow or fetch exceeded 20 s | Check worker logs; use fewer/shorter tests; scale workers. |
| Tests time out inside Judge0 | Student code loops, or CPU limit too low | Expected for infinite loops; the lab shows Time Limit Exceeded. Adjust only with reason. |
| Progress missing on another device | localStorage is per browser | Use Export JSON / Import JSON. |
| Wrong problem tests pass locally but not in production | Custom harness issue or changed solution | Reproduce with `npm run validate:content`; check expected vs actual output. |

## 10. External service checklist

| Service / item | Required? | Free tier? | Paid? | Where configured |
| --- | --- | --- | --- | --- |
| GitHub repository | Yes | Free for public/private repos | No | github.com |
| Vercel account + project | Yes | Hobby/free tier is enough for the static app and light function use | Pro if required by your usage/team | vercel.com |
| Custom domain | No | - | Usually paid | Vercel Domains + your registrar |
| Judge0 Cloud (RapidAPI) | Pick one execution option | Limited trial only (check current terms) | Yes, subscription tiers | rapidapi.com + Vercel env |
| Self-hosted Judge0 CE | Alternative to RapidAPI | Software is free (GPLv3) | Linux VM/host, possibly paid | Your server + `infra/judge0/` + Vercel env |
| DNS / TLS for Judge0 host | Only for self-hosted | Let's Encrypt certificates are free; some tunnels have free tiers | Possible | Your host/reverse proxy |
| Database | No | - | - | Not used |
| Auth provider | No | - | - | Not used |
| Analytics / error tracking | No | Optional | Optional | Not included; enable in Vercel if you want operator metrics |

Environment variables to create (only if Python labs should work): `JUDGE0_API_URL`, `JUDGE0_API_KEY`, optionally `JUDGE0_API_HOST`, `JUDGE0_PYTHON_LANGUAGE_ID`, `JUDGE0_CPU_TIME_LIMIT`, `JUDGE0_WALL_TIME_LIMIT`, `JUDGE0_MEMORY_LIMIT_KB`.

Files that must never be committed: `.env`, `.env.local`, `.vercel/`, `infra/judge0/judge0.conf`, any RapidAPI key, any `AUTHN_TOKEN`, any private key. `.gitignore` already covers them.
