# Performance notes

Performance is a product requirement for this site: navigation should feel fast, lessons should open without freezing, and visualizers should animate smoothly on normal devices. This document describes the design, the targets, and how to measure them on a real deployment. Measured numbers are **not** claimed here; run Lighthouse and Vercel observability on the deployed site.

## Targets

| Metric | Target |
| --- | --- |
| Largest Contentful Paint (LCP) | <= 2.5 s (mobile, 75th percentile) |
| Interaction to Next Paint (INP) | <= 200 ms |
| Cumulative Layout Shift (CLS) | <= 0.1 |
| Visualizer animation | ~60 FPS during normal interactive use on supported devices |
| Initial JS per content page | Keep well below the Next.js defaults; no heavy editor or chart/animation library |

These are objectives, not guarantees for every device or network.

## Rendering and caching

- **Static generation everywhere possible.** `/`, `/learn`, `/learn/[slug]` (45), `/assessments/[slug]` (34), `/patterns`, `/daily`, `/practice`, `/revision`, `/progress`, `/visualizers`, and `/problems` are prerendered at build time and served from Vercel's CDN. There is no database and no per-request data fetch for content.
- **`/problems/[slug]`** is a dynamic server route only because it reads the `?daily=` query flag. It reads purely local static content and does no network I/O. Expected latency is similar to a static route; if you want it fully static, move the daily flag to client-side `useSearchParams` under a Suspense boundary (the page would need to pass all data to a small client wrapper).
- **Server Components by default.** Lesson pages, the patterns page, the daily page, and route shells are Server Components. Client Components exist only where state or browser APIs are required (progress provider, filter forms, quiz runner, code lab, assessment runner, visualizer loader).
- **Caching:** public curriculum HTML is CDN-cached by Vercel. The only API route returns `Cache-Control: no-store` and is never cached; no private user data is ever cached publicly (progress is not on the server at all).
- **Small island hydration:** interactive quizzes, labs, assessment runners, and visualizers are separate client chunks; static lesson prose is not hydrated as one large tree.

## JavaScript bundle

- **Runtime dependencies:** `next`, `react`, `react-dom`, and `lucide-react` only. No Monaco, no animation library, no chart library, no date library, no state library.
- **No Monaco:** the code editor is a lightweight `<textarea>` over a `<pre>` syntax-highlighted layer (`components/code-lab.tsx` uses a small Python tokenizer). This avoids a multi-megabyte editor bundle and keeps the lab usable on mobile; it supports Tab indentation and Ctrl/Cmd+Enter to run.
- **Dynamic imports (lazy loading):**
  - `components/exercise-card.tsx` dynamically loads `CodeLab` so lesson pages without an open exercise do not pay for the lab.
  - `CodeLab` is dynamically loaded on `/daily`, `/assessments/[slug]`, and the problem detail page.
  - `components/visualizers/visualizer-loader.tsx` dynamically loads the entire visualizer lab with `ssr: false` so `/visualizers` ships the controls first and the renderers as a separate chunk. On other pages the visualizers are not loaded at all.
- **Suspense boundaries:** pages using `useSearchParams` (`/problems`, `/practice`) are wrapped in Suspense so the static shell builds without error and filtering hydrates on the client.
- **Problem pagination:** 12 problems per page; filtering runs over 72 items in memory, which is negligible. Content is not fetched per row.
- **Icons:** individual `lucide-react` icon imports (tree-shaken SVGs). No icon font.
- **Fonts:** system font stack only; no Google Fonts request, no next/font network fetch, no FOIT/FOUT, no font layout shift.

## Rendering and interaction strategy

- **Visualizers (`lib/visualizers.ts` + `components/visualizers/visualizer-lab.tsx`):**
  - Each run precomputes a list of immutable steps (snapshots) for the chosen input, then playback just indexes the step list. No algorithm recomputation per animation frame.
  - Tree/graph/index visualizations use lightweight SVG and DOM elements; lists and stacks use CSS cards. No Canvas/WebGL or animation library.
  - Playback uses a single `setTimeout` tied to the current step and speed (0.5x / 1x / 2x), with cleanup on pause, unmount, input change, or step scrub. There are no leaked intervals/listeners.
  - Reduced motion: when `prefers-reduced-motion: reduce` matches, autoplay is disabled and step transitions do not animate; users still step manually. A user can explicitly press Play if they want playback.
  - Inputs are validated with helpful errors instead of throwing; a failed build never leaves a stale timer.
  - Changing input or mode resets to step 0; heavy computations are bounded by input caps in `lib/visualizers.ts`.
- **Progress provider (`components/progress-provider.tsx`):**
  - State is loaded from `localStorage` once after mount (avoids hydration mismatch); writes happen in an effect only when state changes.
  - Study time is counted with one 30-second interval that skips hidden tabs; no per-second renders.
  - Context callbacks are `useCallback`-stabilized and the context value is `useMemo`-ized to limit re-renders of consumers.
  - A `storage` listener syncs progress across tabs.
  - All mutations are functional updates over immutable state, so React batches rapid interactions.
- **Layout stability:** app shell, sidebar, cards, and tables use fixed-height/placeholder skeletons (`PageSkeleton`, card progress) while hydration completes; the dashboard shows a skeleton until progress is hydrated so server and client markup do not shift. Scrollbars are styled with stable widths; code blocks are horizontally scrollable rather than resizing the page.
- **No blocking network requests:** pages make no third-party requests. The only network call is `/api/execute` after the user presses Run/Submit.
- **Request-level efficiency:** `/api/execute` sends multiple test inputs in one batch request to Judge0 when there is more than one test, so a Submit triggers one function invocation and one round trip instead of N.
- **Memory:** submissions stored in progress are capped (100 records, code truncated to 20,000 chars); attempts capped at 300; revision items at 600; bookmarks at 500. Imported files are capped at 1 MB. This keeps `localStorage` writes bounded.

## Accessibility and motion (performance-adjacent)

- `@media (prefers-reduced-motion: reduce)` in `app/globals.css` disables transitions/animations and smooth scrolling; the visualizer player also checks `matchMedia` in JS.
- Skip-to-content link, semantic landmarks, focus-visible styles, labeled controls, and touch-sized buttons.
- Code editor supports keyboard Tab insertion and Ctrl/Cmd+Enter; visualizer slider is a real range input.

## How to measure

1. **Production build only:** deploy to Vercel (or run `npm run build && npm run start`) and test that, not `next dev`.
2. **Lighthouse (Chrome DevTools -> Lighthouse):** Mobile preset, run on `/`, `/learn/m1-python-for-dsa`, `/problems`, `/problems/two-sum`, `/visualizers`. Record Performance, Accessibility, Best Practices, and Core Web Vitals (LCP, CLS, TBT as INP proxy).
3. **PageSpeed Insights:** use the public production URL for field/lab data.
4. **Vercel Speed Insights / Web Analytics** (optional, operator-enabled): real-user LCP/INP/CLS and route timing.
5. **Bundle inspection:** `npm run build` prints first-load JS per route; verify the visualizer chunk is not part of lesson or problem routes.
6. **Interaction checks:** in Chrome Performance panel, record visualizer autoplay at 2x on a tree with ~15 nodes and on sorting with ~12 items; look for dropped frames and long tasks. Use the Performance monitor / memory snapshot to confirm no growth after pausing, stepping, and changing input repeatedly.
7. **Low-end phone check:** Chrome DevTools device emulation with 4x CPU slowdown; verify the editor remains usable, inputs do not zoom on focus (viewport + 16px font sizing), and horizontal overflow does not occur on tables/code blocks.
8. **API timing:** inspect Vercel function logs for `/api/execute` (`elapsedMs` in structured events). Judge0 execution dominates this time; compare batch vs single.

## Possible future improvements

- Move `/problems/[slug]` to full static generation by reading `?daily=` client-side.
- Add nonce-based CSP (see `SECURITY.md`); note it requires dynamic rendering for affected routes and must be re-benchmarked.
- Precompute visualizer step lists for default inputs at module load only if profiling shows idle time is noticeable; otherwise on-demand is better for initial load.
- Add real-user monitoring through Vercel Speed Insights (operator opt-in) to validate field Core Web Vitals.
