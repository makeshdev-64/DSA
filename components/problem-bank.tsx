'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Filter,
  Search,
  Star,
  X,
} from 'lucide-react';
import { MODULES, MODULE_BY_ID } from '@/lib/curriculum';
import { ALL_PATTERNS, ALL_STAGES, DIFFICULTIES, PROBLEMS, filterProblems } from '@/lib/problems';
import { patternTitle } from '@/lib/patterns';
import { useProgress } from '@/components/progress-provider';
import { isProblemSolved } from '@/lib/selectors';
import { DifficultyBadge, LeetCodeLink, PageSkeleton } from '@/components/ui';
import { cn } from '@/lib/utils';
import type { ModuleId } from '@/lib/types';

const PAGE_SIZE = 12;

export function ProblemBank() {
  const searchParams = useSearchParams();
  const paramsModule = searchParams.get('module') ?? 'all';
  const paramsDifficulty = searchParams.get('difficulty') ?? 'all';
  const paramsPattern = searchParams.get('pattern') ?? 'all';
  const paramsStage = searchParams.get('stage') ?? 'all';
  const paramsQuery = searchParams.get('q') ?? '';

  const { state, hydrated, toggleBookmarkKey } = useProgress();
  const [moduleFilter, setModuleFilter] = useState(paramsModule);
  const [difficultyFilter, setDifficultyFilter] = useState(paramsDifficulty);
  const [patternFilter, setPatternFilter] = useState(paramsPattern);
  const [stageFilter, setStageFilter] = useState(paramsStage);
  const [query, setQuery] = useState(paramsQuery);
  const [interviewsOnly, setInterviewsOnly] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setModuleFilter(paramsModule);
    setDifficultyFilter(paramsDifficulty);
    setPatternFilter(paramsPattern);
    setStageFilter(paramsStage);
    setQuery(paramsQuery);
    setPage(1);
  }, [paramsModule, paramsDifficulty, paramsPattern, paramsStage, paramsQuery]);

  const filtered = useMemo(() => {
    const base = filterProblems({
      moduleId: MODULE_BY_ID[moduleFilter] ? (moduleFilter as ModuleId) : 'all',
      difficulty: DIFFICULTIES.includes(difficultyFilter as (typeof DIFFICULTIES)[number])
        ? (difficultyFilter as (typeof DIFFICULTIES)[number])
        : 'all',
      pattern: patternFilter,
      stage: stageFilter === 'all' ? 'all' : Number(stageFilter),
      query,
    });
    return interviewsOnly ? base.filter((problem) => problem.interviewPick) : base;
  }, [moduleFilter, difficultyFilter, patternFilter, stageFilter, query, interviewsOnly]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const filtersActive =
    moduleFilter !== 'all' || difficultyFilter !== 'all' || patternFilter !== 'all' || stageFilter !== 'all' || query.trim() !== '' || interviewsOnly;

  const resetFilters = () => {
    setModuleFilter('all');
    setDifficultyFilter('all');
    setPatternFilter('all');
    setStageFilter('all');
    setQuery('');
    setInterviewsOnly(false);
    setPage(1);
  };

  const changePage = (next: number) => {
    setPage(Math.max(1, Math.min(totalPages, next)));
    if (typeof window !== 'undefined') {
      document.getElementById('problem-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!hydrated) return <PageSkeleton />;

  return (
    <div className="page space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Practice bank</p>
          <h1 className="h1 mt-1">Verified LeetCode problem bank</h1>
          <p className="lead mt-2 max-w-3xl">
            {PROBLEMS.length} interview favourites and pattern builders, each with an original summary, verified
            LeetCode link, multiple approaches, a tested Python solution, and hidden tests. Filter by topic, pattern,
            difficulty, or learning stage.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip chip-green">Easy {PROBLEMS.filter((p) => p.difficulty === 'Easy').length}</span>
          <span className="chip chip-amber">Medium {PROBLEMS.filter((p) => p.difficulty === 'Medium').length}</span>
          <span className="chip chip-red">Hard {PROBLEMS.filter((p) => p.difficulty === 'Hard').length}</span>
        </div>
      </div>

      <section className="card card-pad" aria-label="Problem filters">
        <div className="flex items-center gap-2 text-[0.8rem] font-semibold text-[var(--text)]">
          <Filter size={14} className="text-violet-300" aria-hidden /> Filters
          {filtersActive ? <span className="chip chip-violet">Active</span> : null}
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative md:col-span-2 xl:col-span-1">
            <label htmlFor="problem-search" className="label">Search</label>
            <Search size={14} className="pointer-events-none absolute left-3 top-[2.12rem] text-[var(--faint)]" aria-hidden />
            <input
              id="problem-search"
              className="input pl-8"
              placeholder="Title, number, pattern…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
          </div>
          <div>
            <label htmlFor="filter-difficulty" className="label">Difficulty</label>
            <select
              id="filter-difficulty"
              className="select"
              value={difficultyFilter}
              onChange={(event) => {
                setDifficultyFilter(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">All difficulties</option>
              {DIFFICULTIES.map((difficulty) => (
                <option key={difficulty} value={difficulty}>{difficulty}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-module" className="label">Topic / module</label>
            <select
              id="filter-module"
              className="select"
              value={MODULE_BY_ID[moduleFilter] ? moduleFilter : 'all'}
              onChange={(event) => {
                setModuleFilter(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">All modules</option>
              {MODULES.map((mod) => (
                <option key={mod.id} value={mod.id}>
                  {mod.order}. {mod.shortTitle}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-pattern" className="label">Pattern</label>
            <select
              id="filter-pattern"
              className="select"
              value={patternFilter}
              onChange={(event) => {
                setPatternFilter(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">All patterns</option>
              {ALL_PATTERNS.map((pattern) => (
                <option key={pattern} value={pattern}>{patternTitle(pattern)}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-stage" className="label">Learning stage</label>
            <select
              id="filter-stage"
              className="select"
              value={stageFilter}
              onChange={(event) => {
                setStageFilter(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">All stages</option>
              {ALL_STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  Stage {stage} · {MODULES.find((mod) => mod.order === stage)?.shortTitle ?? 'Advanced'}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-3">
            <label className="flex min-h-[2.4rem] cursor-pointer items-center gap-2 text-[0.84rem] text-[var(--body)]">
              <input
                type="checkbox"
                checked={interviewsOnly}
                onChange={(event) => {
                  setInterviewsOnly(event.target.checked);
                  setPage(1);
                }}
                className="h-4 w-4 accent-violet-500"
              />
              <Star size={13} className="text-amber-300" aria-hidden /> Interview picks only
            </label>
          </div>
          <div className="flex items-end">
            <button type="button" className="btn" onClick={resetFilters} disabled={!filtersActive}>
              <X size={14} aria-hidden /> Clear filters
            </button>
          </div>
        </div>
      </section>

      <div id="problem-results" className="flex scroll-mt-6 flex-wrap items-center justify-between gap-2">
        <p className="text-[0.86rem] text-[var(--muted)]">
          Showing <span className="font-semibold text-[var(--text)]">{filtered.length}</span> {filtered.length === 1 ? 'problem' : 'problems'}
          {filtersActive ? ' with the selected filters' : ''}
          {filtered.length > 0 ? ` · page ${safePage} of ${totalPages}` : ''}
        </p>
        <p className="text-[0.75rem] text-[var(--faint)]">Solved problems hide nothing: you can re-solve any problem at any time.</p>
      </div>

      {filtered.length === 0 ? (
        <div className="card card-pad py-10 text-center">
          <p className="h3">No problems match those filters</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Try a different difficulty, pattern, or search term.</p>
          <button type="button" className="btn mt-4" onClick={resetFilters}>Clear filters</button>
        </div>
      ) : (
        <>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((problem) => {
              const solved = isProblemSolved(state, problem.id);
              const bookmarkKey = `problem:${problem.id}`;
              const bookmarked = state.bookmarks.includes(bookmarkKey);
              return (
                <li key={problem.id} className="card card-hover card-pad flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.72rem] text-[var(--faint)]">#{problem.id}</span>
                    <DifficultyBadge difficulty={problem.difficulty} />
                    {problem.interviewPick ? (
                      <span className="chip chip-violet"><Star size={11} aria-hidden /> Interview pick</span>
                    ) : null}
                    {solved ? (
                      <span className="chip chip-green"><CheckCircle2 size={11} aria-hidden /> Solved</span>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => toggleBookmarkKey(bookmarkKey)}
                      className="ml-auto grid h-8 w-8 place-items-center rounded-lg border border-[var(--line)] text-[var(--muted)] transition hover:border-violet-400/40 hover:text-violet-200"
                      aria-label={bookmarked ? `Remove bookmark from ${problem.title}` : `Bookmark ${problem.title}`}
                      aria-pressed={bookmarked}
                    >
                      {bookmarked ? <BookmarkCheck size={15} aria-hidden /> : <Bookmark size={15} aria-hidden />}
                    </button>
                  </div>
                  <Link href={`/problems/${problem.slug}`} className="mt-2 block text-[1.02rem] font-semibold leading-snug text-[var(--text)] transition hover:text-violet-200">
                    {problem.title}
                  </Link>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-[0.83rem] leading-relaxed text-[var(--muted)]">{problem.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {problem.patterns.slice(0, 3).map((pattern) => (
                      <span key={pattern} className="chip">{patternTitle(pattern)}</span>
                    ))}
                    <span className="chip">Stage {problem.stage}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
                    <LeetCodeLink slug={problem.slug} label="LeetCode" />
                    <Link href={`/problems/${problem.slug}${solved ? '' : '#lab'}`} className={cn('btn btn-sm', !solved && 'btn-primary')}>
                      {solved ? 'Review problem' : 'Open Python lab'} <ArrowRight size={13} aria-hidden />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          {totalPages > 1 ? (
            <nav aria-label="Problem pagination" className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button type="button" className="btn btn-sm" onClick={() => changePage(safePage - 1)} disabled={safePage <= 1}>
                <ArrowLeft size={13} aria-hidden /> Previous
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1)
                .filter((number) => number === 1 || number === totalPages || Math.abs(number - safePage) <= 1)
                .map((number, index, list) => (
                  <span key={number} className="flex items-center gap-2">
                    {index > 0 && number - list[index - 1] > 1 ? <span className="text-[var(--faint)]">…</span> : null}
                    <button
                      type="button"
                      onClick={() => changePage(number)}
                      aria-current={number === safePage ? 'page' : undefined}
                      className={cn('btn btn-sm min-w-[2.2rem]', number === safePage && 'btn-primary')}
                    >
                      {number}
                    </button>
                  </span>
                ))}
              <button type="button" className="btn btn-sm" onClick={() => changePage(safePage + 1)} disabled={safePage >= totalPages}>
                Next <ArrowRight size={13} aria-hidden />
              </button>
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}
