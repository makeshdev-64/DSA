# DSA Mastery 90

A complete, static-first Data Structures and Algorithms learning platform in Python. It takes a student with basic Python knowledge through a structured 90-day program: 45 in-depth lessons in 15 modules, 16 problem-solving patterns with a recognition quiz, 14 interactive algorithm visualizers, a verified LeetCode practice bank with isolated Python labs, assessments, spaced revision, and a progress dashboard.

**No account. No database. No tracking.** Progress lives only in the browser's `localStorage`. The only server code is a single API route that forwards Python runs to an isolated Judge0 instance.

## Feature checklist

| Area | What is implemented |
| --- | --- |
| Curriculum | 15 modules, 45 lessons. Every lesson has 15 parts: objectives, beginner explanation, analogy, visual explanation, walkthrough, Python code, line-by-line explanation, time and space complexity, common mistakes, recognition guidance, 3 knowledge checks, 2 guided coding exercises, 3+ practice problems, and a final assessment. Nothing is locked: open any module, lesson, problem, or test in any order. |
| Module hubs | 15 module hub pages (`/modules/[slug]`). Each hub keeps one topic together in order: the topic introduction and lessons first, then that topic's patterns with pseudocode and a step-by-step visual trace, then the interactive simulators, then that topic's problem bank, plus the module test. Lessons also show the topic's pattern cards and simulators inline after the introduction. |
| Pattern training | 16 patterns (two pointers, fast and slow pointers, sliding window, prefix sum, binary search, hashing, dummy nodes, monotonic stack, monotonic queue, DFS, BFS, backtracking, greedy, DP, divide and conquer, topological sort) with what / why / recognize / clues / when not / variations / brute force vs optimized / pseudocode / visual trace / practice, plus a 16-question recognition quiz. Each pattern also appears in its module hub. |
| Problem bank | 72 real LeetCode problems with verified IDs, slugs, links, original summaries, examples, constraints, hints, brute force, optimized approach, Python solution, tests, complexity, related problems, difficulty, patterns, stage, and company-interview notes. Filter by topic, pattern, difficulty, stage, or text; paginate 12 per page. |
| Python labs | Highlighted code editor (textarea overlay, no heavy editor bundle), Run visible tests, Submit all tests, expected vs actual output, error display, hidden test masking, progressive hints, reset, submission history. Execution goes **only** through `/api/execute` to Judge0. |
| Visualizers | 14 categories (arrays, linked lists, stacks, queues, hash tables, binary trees, BSTs, heaps, graphs, sorting, searching, recursion, backtracking, DP) rendered with lightweight SVG/DOM. Play/pause, step forward/back, first step, scrubber, speed 0.5x/1x/2x, editable input, target/mode controls, pointers and highlights, reduced-motion support. |
| Assessments | 34 assessments: 15 module tests, 12 weekly tests, mixed challenge, 2 timed coding challenges, 2 mock interviews, revision test, and a 30-question final assessment. Timed tests have a start gate, countdown, and auto-submit on expiry. A score of 70%+ marks a module test as passed; a lower score locks nothing. |
| Daily practice | Deterministic daily 5-question quiz and daily coding challenge, seeded by local date. |
| Revision | Spaced repetition with intervals 1, 3, 7, 14, 30, 60 days for incorrect answers, hinted solves, completed lessons, and weak topics. Dedicated revision dashboard with question recall cards and a forecast. |
| Progress | Current day, daily target (120 minutes), streak, completed lessons, topic completion, solved problems, Easy/Medium/Hard breakdown, accuracy, weak topics, revision queue, weekly performance. Reset, Export JSON, and Import JSON. Storage failure falls back to in-memory state with a visible notice. |
| Design | Sunny beach theme: warm sand and cream surfaces, a vibrant orange sun as the primary colour, teal sea accents, soft animated sun glow, waves, and progress shimmer. Tailwind CSS v4, lucide-react icons, system fonts (no network font fetch), responsive sidebar and layout, reduced-motion support. |

## Tech stack and architecture decisions

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16.5.3 (App Router), React 19.3.1, TypeScript 5.9 | Server Components by default, static generation for all curriculum pages, small client islands. |
| Styling | Tailwind CSS v4 | No runtime CSS-in-JS; tokens and utility classes in one stylesheet. |
| Data | Static TypeScript content modules in `lib/curriculum`, `lib/problems`, `lib/patterns` | No database, no network fetch, no hydration mismatch; content is type-checked and unit-tested. |
| Progress | Browser `localStorage` under `dsa-mastery-90:progress` | The product is a personal learning site. No accounts, no personal data, no server storage. |
| Code execution | Judge0 CE through `app/api/execute/route.ts` | Must not execute untrusted code in the browser or ordinary Vercel Functions. Judge0 isolates runs with CPU, wall-clock, memory, process, and filesystem limits. |
| Tests | Vitest (unit and API route tests) and Playwright (browser e2e scaffolding) | Fast logic tests plus real browser checks. |
| Hosting | Vercel | Static pages on the CDN, one Node.js serverless function for `/api/execute`. |

### Deliberate deviations from the original brief

The brief first described accounts, PostgreSQL (Neon/Supabase), Prisma, and server-side progress. A later architectural change replaced those requirements with a **no-account, no-database, local-only** design. This repository follows the later change:

- No registration, login, logout, authentication, profiles, or user tracking.
- No PostgreSQL/Neon/Supabase/Prisma; no database migrations because there is no database.
- No FastAPI service; content is static, and the only backend is the Judge0 proxy route.
- Progress is optional and browser-local. Nothing about a student is sent to a server.
- There is no `.env` requirement to use the site. Only Python execution needs Judge0 credentials.

## Quick start

Requirements: Node.js 24.x (see `.nvmrc`) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The app works immediately; Python labs show a clear error until Judge0 is configured.

To enable Python execution locally, copy `.env.example` to `.env.local` and set either:

- **Judge0 Cloud (RapidAPI):** `JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com`, `JUDGE0_API_HOST=judge0-ce.p.rapidapi.com`, `JUDGE0_API_KEY=<your key>`.
- **Self-hosted Judge0 CE:** follow [`infra/judge0/README.md`](infra/judge0/README.md), then set `JUDGE0_API_URL=http://localhost:2358`, `JUDGE0_API_KEY=<AUTHN_TOKEN>`, `JUDGE0_API_HOST=` (empty).

Never prefix these with `NEXT_PUBLIC_`. They are server-only and must never reach the browser.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Production build (static generation + type check). |
| `npm run start` | Serve the production build. |
| `npm run typecheck` | `tsc --noEmit`. |
| `npm run lint` | ESLint with Next.js core-web-vitals and TypeScript rules. |
| `npm test` | All Vitest suites: content, progress, assessments/patterns/daily/visualizers, and `/api/execute` route. |
| `npm run validate:content` | Content integrity tests only (also runs every reference solution in local Python). |
| `npm run test:e2e` | Playwright tests in `e2e/` against a production server. |
| `npm run check` | typecheck + lint + test + build. |

## Routes

| Route | Rendering | Purpose |
| --- | --- | --- |
| `/` | Static | Dashboard: day, target, streak, progress, weak topics, revision queue, weekly performance. |
| `/learn` | Static | Curriculum overview for all 15 modules, each linking to its module hub, lessons, patterns, visualizers, and problems. |
| `/modules/[slug]` | SSG (15 pages) | Module hub: topic intro, lessons, patterns with pseudocode and visual trace, interactive visualizers, topic problem bank, module test. |
| `/learn/[slug]` | SSG (45 pages) | Full lesson with topic intro, pattern cards with pseudocode and visual trace, inline simulator, TOC, exercises, practice, final assessment. |
| `/problems` | Static shell + client filters | Searchable, paginated problem bank. |
| `/problems/[slug]` | Dynamic server route, all data local | Problem statement, approaches, CodeLab, reference solution, related problems. |
| `/practice` | Static shell + client filters | Practice hub by module, pattern, and stage; spaced review notes. |
| `/daily` | Static | Daily quiz and daily coding challenge. |
| `/assessments` | Static | All 34 assessments with best scores. Every test is open. |
| `/assessments/[slug]` | SSG (34 pages) | Timed quiz + coding assessment runner with grading and retake. |
| `/patterns` | Static | All 16 pattern guides plus the recognition quiz. |
| `/revision` | Static | Spaced-repetition dashboard. |
| `/progress` | Static | Export, import, reset, attempt and submission history, bookmarks. |
| `/visualizers` | Static | All 14 interactive visualizers. |
| `/api/execute` | Node.js function | `GET` config check; `POST` Python execution proxy to Judge0. |

## How Python labs work

1. The lab builds a complete Python program from the student's code and the problem's hidden test harness (`lib/harness.ts` generates JSON stdin/stdout driver code; design problems use operation arrays). The expected values never leave the browser inside the program sent for execution.
2. The browser sends `{ code, tests }` or `{ code, stdin }` to `POST /api/execute`. Tests are sent as input lists, at most 6 per request. The expected outputs are not sent to Judge0; comparisons happen in the browser.
3. `/api/execute` validates the request, rate-limits the caller (30 requests/minute, per instance), and forwards it to Judge0 using server-only credentials.
4. Judge0 runs each program in isolation with limits and returns stdout/stderr/status.
5. The lab compares trimmed stdout with expected JSON and shows passed/failed tests, expected vs actual, and errors.

Notable details:

- `POST /api/execute` accepts `{ code, stdin? }` or `{ code, tests? }` with JSON content type. It never accepts or returns secrets.
- The app never sends `enable_network` to Judge0. For self-hosted Judge0, `ALLOW_ENABLE_NETWORK=false` prevents any caller from enabling it.
- If Judge0 is not configured the route returns HTTP 503 with code `not_configured`; the lab shows a helpful message instead of crashing.
- See [`SECURITY.md`](SECURITY.md) for the threat model and [`DEPLOYMENT.md`](DEPLOYMENT.md) for deployment.

## Progress data

- Storage key: `dsa-mastery-90:progress` (versioned JSON, `version: 1`).
- Stored: completed lessons, module results, solved problem IDs, quiz scores/attempt summaries, daily challenge progress, bookmarks, revision schedule, streak, study seconds per day, topic accuracy, and recent submissions (last 100; code truncated to 20,000 chars).
- Not stored: names, emails, IP addresses, accounts, or any identifier. No analytics or third-party scripts.
- All reads are sanitized (`sanitizeProgress`): unknown fields are dropped, invalid entries are ignored, prototypes are not polluted, and oversized imports (> 1 MB) are rejected. Corrupted JSON falls back to a fresh state.
- If `localStorage` throws (private mode, disabled storage, quota), the app keeps working in memory for the visit and shows a notice.
- Export downloads a JSON file `{ app: "dsa-mastery-90", version: 1, exportedAt, progress }`. Import accepts that file or a bare progress object with the matching version.

## Project structure

```text
app/                       App Router pages and /api/execute
  api/execute/route.ts     Validated Judge0 proxy (Node.js runtime)
components/                Client UI: shell, dashboard, lessons, labs, assessments, visualizers
  visualizers/             Visualizer lab (dynamically imported, optional category filter) and loader
  module-hub.tsx           Module hub: lessons, patterns, visualizers, and problems in one page
  pattern-showcase.tsx     Pattern card with pseudocode and interactive visual trace
lib/
  curriculum/              15 modules, 45 lessons, question pools
  problems/                72 problems in four parts + helpers + index
  assessments.ts           34 assessments, scoring helpers, open-module check
  module-content.ts        Groups patterns, simulators, and problems by module
  patterns.ts              16 patterns (pseudocode + visual traces) and recognition quiz
  progress.ts              State model, scheduling, sanitize/import/export
  selectors.ts             Dashboard and revision selectors
  daily.ts                 Date-seeded daily quiz/challenge and revision quiz
  harness.ts               Python test harness generator
  executor.ts              Judge0 adapter (server only)
  visualizers.ts           Step builders for 14 visualizer categories
  schedule.ts              90-day plan
  types.ts, utils.ts
tests/                     Vitest suites
infra/judge0/              Self-hosted Judge0 docker-compose and config example
e2e/                       Playwright end-to-end tests
DEPLOYMENT.md              Complete Vercel deployment guide
SECURITY.md                Security model, headers, validation, hardening
PERFORMANCE.md             Performance design and measurement checklist
```

## Verification status

Checks that were run in the development environment:

- `npm run typecheck` - passed.
- `npm run lint` - passed.
- `npm test` - passed (content integrity, progress, assessments/patterns/daily/visualizers, API route).
- `npm run build` - passed; static generation produced 178 pages, including 15 new module hub pages.
- Local Python reference tests inside `tests/content.test.ts` pass all 72 problem solutions and 90 exercise solutions.

Not verified in the development environment, and therefore **not claimed**:

- A real Vercel deployment (requires your Vercel account; see `DEPLOYMENT.md`).
- A real Judge0 run (no credentials or self-hosted instance and no Docker daemon were available). The Judge0 adapter and API route are tested with mocked HTTP responses only. Validate once with a real instance using the checklist in `infra/judge0/README.md`.
- Lighthouse / Core Web Vitals measurements on production infrastructure.
- Cross-device manual visual review; see the browser checks in `DEPLOYMENT.md`.

## Documentation

- [DEPLOYMENT.md](DEPLOYMENT.md) - step-by-step GitHub to Vercel workflow, environment variables, Judge0 options, service checklist, go-live checks, and rollback.
- [SECURITY.md](SECURITY.md) - isolation model, input validation, rate limiting caveats, headers, secret handling, and reporting.
- [PERFORMANCE.md](PERFORMANCE.md) - static generation, bundle splitting, rendering strategy, accessibility/reduced motion, and how to measure Core Web Vitals.
- [infra/judge0/README.md](infra/judge0/README.md) - self-hosted Judge0 setup and hardening.

## License and content notes

Lesson text, pattern guides, assessments, and problem summaries are original educational content written for this project. LeetCode problem titles, IDs, and links refer to the official problems at `https://leetcode.com/problems/<slug>/`; problem statements are short original summaries, not copies. LeetCode is a trademark of its owner; this project is not affiliated with LeetCode.
