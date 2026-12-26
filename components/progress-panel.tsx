'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Code2,
  Download,
  FileJson,
  History,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { LESSON_BY_SLUG } from '@/lib/curriculum';
import { PROBLEM_BY_ID } from '@/lib/problems';
import { useProgress } from '@/components/progress-provider';
import { getDashboardStats } from '@/lib/selectors';
import { PageSkeleton, ProgressBar } from '@/components/ui';
import { formatMinutes } from '@/lib/utils';

interface Notice {
  kind: 'ok' | 'error';
  text: string;
}

function bookmarkInfo(key: string): { label: string; href: string | null } {
  if (key.startsWith('lesson:')) {
    const slug = key.slice('lesson:'.length);
    return { label: LESSON_BY_SLUG[slug]?.title ?? slug, href: `/learn/${slug}` };
  }
  if (key.startsWith('problem:')) {
    const id = Number(key.slice('problem:'.length));
    const problem = PROBLEM_BY_ID[id];
    return problem ? { label: `#${problem.id} ${problem.title}`, href: `/problems/${problem.slug}` } : { label: key, href: null };
  }
  return { label: key, href: null };
}

export function ProgressPanel() {
  const { state, hydrated, storageAvailable, storageMessage, resetAll, exportJson, importJson, toggleBookmarkKey } = useProgress();
  const stats = useMemo(() => getDashboardStats(state, new Date()), [state]);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [pasted, setPasted] = useState('');
  const [importing, setImporting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!hydrated) return <PageSkeleton />;

  const handleExport = () => {
    try {
      const json = exportJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `dsa-mastery-90-progress-${stats.todayKey}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setNotice({ kind: 'ok', text: 'Progress exported. Keep the JSON file somewhere safe; it contains your learning data only.' });
    } catch {
      setNotice({ kind: 'error', text: 'The export could not be created in this browser. Try copying the exported JSON from another browser.' });
    }
  };

  const applyImport = (raw: string) => {
    const result = importJson(raw);
    if (result.ok) {
      setNotice({ kind: 'ok', text: 'Progress imported. Every page now uses the imported data.' });
      setPasted('');
      setConfirmReset(false);
      return true;
    }
    setNotice({ kind: 'error', text: result.error });
    return false;
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setImporting(true);
    try {
      if (file.size > 1_000_000) {
        setNotice({ kind: 'error', text: 'The file is larger than 1 MB. Choose a DSA Mastery 90 export file.' });
        return;
      }
      const text = await file.text();
      applyImport(text);
    } catch {
      setNotice({ kind: 'error', text: 'Could not read that file. Try again or paste the JSON instead.' });
    } finally {
      setImporting(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleReset = () => {
    resetAll();
    setConfirmReset(false);
    setNotice({ kind: 'ok', text: 'All local progress was reset. The 90-day plan starts again from today.' });
  };

  const totalProblems = Object.values(stats.totalsByDifficulty).reduce((sum, value) => sum + value, 0);

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Progress &amp; data</p>
          <h1 className="h1 mt-1">Your data, your browser, your control</h1>
          <p className="lead mt-2 max-w-3xl">
            DSA Mastery 90 has no accounts and no server-side profile. Everything you do is saved in this browser’s
            localStorage under one key. Export a JSON backup before clearing browser data or switching devices.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={handleExport}>
            <Download size={14} aria-hidden /> Export progress (JSON)
          </button>
          <button type="button" className="btn" onClick={() => fileRef.current?.click()} disabled={importing}>
            <Upload size={14} aria-hidden /> Import progress
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            className="sr-only"
            aria-label="Choose a progress JSON file to import"
            onChange={(event) => void handleFile(event.target.files?.[0])}
          />
        </div>
      </div>

      {!storageAvailable ? (
        <div role="alert" className="flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/[0.08] px-4 py-3 text-[0.86rem] leading-relaxed text-amber-50">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            {storageMessage ?? 'Browser storage is unavailable.'} You can still use every feature in this visit, and Export
            works from memory, but nothing is written to localStorage.
          </span>
        </div>
      ) : null}

      {notice ? (
        <div
          role="status"
          className={`flex items-start gap-2 rounded-2xl border px-4 py-3 text-[0.86rem] leading-relaxed ${notice.kind === 'ok' ? 'border-emerald-400/30 bg-emerald-400/[0.07] text-emerald-50' : 'border-red-400/30 bg-red-400/[0.07] text-red-50'}`}
        >
          {notice.kind === 'ok' ? <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden /> : <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-300" aria-hidden />}
          <span className="flex-1">{notice.text}</span>
          <button type="button" className="btn btn-sm" onClick={() => setNotice(null)}>Dismiss</button>
        </div>
      ) : null}

      <section aria-label="Saved data summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card card-pad">
          <p className="eyebrow">Program day</p>
          <p className="mt-1.5 text-3xl font-bold">{stats.currentDay}<span className="text-base font-medium text-[var(--muted)]"> / 90</span></p>
          <p className="mt-1 text-[0.78rem] text-[var(--muted)]">Started {state.startedAt}</p>
        </div>
        <div className="card card-pad">
          <p className="eyebrow">Lessons completed</p>
          <p className="mt-1.5 text-3xl font-bold">{stats.completedLessons}<span className="text-base font-medium text-[var(--muted)]"> / {stats.totalLessons}</span></p>
          <ProgressBar className="mt-2" value={(stats.completedLessons / stats.totalLessons) * 100} label="Lessons completed" />
        </div>
        <div className="card card-pad">
          <p className="eyebrow">Problems solved</p>
          <p className="mt-1.5 text-3xl font-bold">{stats.solvedProblems}<span className="text-base font-medium text-[var(--muted)]"> / {totalProblems}</span></p>
          <p className="mt-1 text-[0.78rem] text-[var(--muted)]">E {stats.solvedByDifficulty.Easy} · M {stats.solvedByDifficulty.Medium} · H {stats.solvedByDifficulty.Hard}</p>
        </div>
        <div className="card card-pad">
          <p className="eyebrow">Active study time</p>
          <p className="mt-1.5 text-3xl font-bold">{formatMinutes(stats.totalStudySeconds)}</p>
          <p className="mt-1 text-[0.78rem] text-[var(--muted)]">Since {state.startedAt}</p>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">Backup &amp; restore</p>
              <h2 className="h2 mt-0.5">Import a progress backup</h2>
            </div>
            <FileJson size={18} className="text-[var(--muted)]" aria-hidden />
          </div>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-[var(--muted)]">
            Import accepts files exported by DSA Mastery 90 (JSON, at most 1 MB, version {state.version}). The file is
            validated field by field: unknown or malformed entries are ignored instead of crashing the app. Importing
            replaces the progress currently saved in this browser.
          </p>
          <button type="button" className="btn mt-3" onClick={() => fileRef.current?.click()} disabled={importing}>
            <Upload size={14} aria-hidden /> {importing ? 'Reading file…' : 'Choose JSON file'}
          </button>
          <details className="mt-3 rounded-xl border border-[var(--line)] px-3.5 py-2.5">
            <summary className="cursor-pointer text-[0.84rem] font-semibold text-[var(--body)]">Or paste exported JSON</summary>
            <label htmlFor="paste-json" className="label mt-3">Progress JSON</label>
            <textarea
              id="paste-json"
              className="textarea min-h-[140px] font-mono text-[0.76rem]"
              placeholder='{"app":"dsa-mastery-90","version":1,"progress":{…}}'
              value={pasted}
              onChange={(event) => setPasted(event.target.value)}
              spellCheck={false}
            />
            <button
              type="button"
              className="btn btn-primary btn-sm mt-2"
              disabled={pasted.trim().length === 0}
              onClick={() => applyImport(pasted)}
            >
              Import pasted JSON
            </button>
          </details>
        </section>

        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">Danger zone</p>
              <h2 className="h2 mt-0.5">Reset all progress</h2>
            </div>
            <Trash2 size={18} className="text-red-300" aria-hidden />
          </div>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-[var(--muted)]">
            This deletes completed lessons, module test results, solved problems, quiz attempts, bookmarks, revision
            schedules, streaks, and study activity from this browser. Export a backup first; a reset cannot be undone.
          </p>
          <ul className="mt-3 space-y-1.5 text-[0.83rem] text-[var(--body)]">
            <li>• Saved answers: {stats.accuracySample} · Attempts: {state.attempts.length}</li>
            <li>• Submissions: {state.submissions.length} · Revision items: {state.revision.length}</li>
            <li>• Bookmarks: {state.bookmarks.length}</li>
          </ul>
          {!confirmReset ? (
            <button type="button" className="btn btn-danger mt-4" onClick={() => setConfirmReset(true)}>
              <RotateCcw size={14} aria-hidden /> Reset progress…
            </button>
          ) : (
            <div className="mt-4 rounded-2xl border border-red-400/35 bg-red-400/[0.07] p-3.5">
              <p className="text-[0.86rem] font-semibold text-red-100">Delete all local progress now?</p>
              <p className="mt-1 text-[0.8rem] text-red-100/75">This cannot be undone. Export a backup if you might want it back.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="btn btn-danger btn-sm" onClick={handleReset}>
                  <Trash2 size={13} aria-hidden /> Yes, reset everything
                </button>
                <button type="button" className="btn btn-sm" onClick={() => setConfirmReset(false)}>Cancel</button>
              </div>
            </div>
          )}
        </section>
      </div>

      <section className="card card-pad">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="eyebrow">Revision data</p>
            <h2 className="h2 mt-0.5">Module results and spaced-repetition queue</h2>
          </div>
          <ShieldCheck size={18} className="text-[var(--muted)]" aria-hidden />
        </div>
        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-[0.78rem] font-semibold text-[var(--muted)]">Module tests</p>
            <div className="flex flex-wrap gap-1.5">
              {stats.moduleStats.map((item) => (
                <span key={item.module.id} className={item.testPassed ? 'chip chip-green' : 'chip'}>
                  M{item.module.order} {item.module.shortTitle}: {item.testPassed ? `${item.testBestScore}/${item.testBestTotal}` : 'not passed'}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-[0.78rem] font-semibold text-[var(--muted)]">Revision items ({state.revision.length})</p>
            {state.revision.length === 0 ? (
              <p className="text-[0.83rem] text-[var(--muted)]">No revision items yet. Complete lessons, miss questions, or use hints to build the queue.</p>
            ) : (
              <ul className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
                {state.revision.slice(0, 12).map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-2 rounded-lg border border-[var(--line)] px-2.5 py-1.5 text-[0.78rem]">
                    <span className="line-clamp-1 text-[var(--body)]">{item.label}</span>
                    <span className="shrink-0 font-mono text-[0.7rem] text-[var(--faint)]">{item.dueAt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">History</p>
              <h2 className="h2 mt-0.5">Quiz &amp; assessment attempts</h2>
            </div>
            <History size={17} className="text-[var(--muted)]" aria-hidden />
          </div>
          {state.attempts.length === 0 ? (
            <p className="mt-3 text-[0.85rem] text-[var(--muted)]">No attempts saved yet. Finish a lesson assessment, daily quiz, or module test and it appears here.</p>
          ) : (
            <div className="table-wrap mt-3">
              <table className="table-base">
                <thead>
                  <tr><th scope="col">Attempt</th><th scope="col">Type</th><th scope="col">Score</th><th scope="col">Date</th></tr>
                </thead>
                <tbody>
                  {state.attempts.slice(0, 15).map((attempt) => (
                    <tr key={attempt.id}>
                      <td className="max-w-[220px] truncate text-[var(--body)]">{attempt.title}</td>
                      <td className="whitespace-nowrap text-[var(--muted)]">{attempt.kind.replace('-', ' ')}</td>
                      <td className="whitespace-nowrap">
                        <span className={attempt.passed ? 'chip chip-green' : 'chip chip-amber'}>{attempt.score}/{attempt.total}</span>
                      </td>
                      <td className="whitespace-nowrap text-[0.76rem] text-[var(--faint)]">{new Date(attempt.timestamp).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">History</p>
              <h2 className="h2 mt-0.5">Coding submissions</h2>
            </div>
            <Code2 size={17} className="text-[var(--muted)]" aria-hidden />
          </div>
          {state.submissions.length === 0 ? (
            <p className="mt-3 text-[0.85rem] text-[var(--muted)]">No lab submissions saved yet. Run or submit code in any Python lab and the result appears here.</p>
          ) : (
            <div className="table-wrap mt-3">
              <table className="table-base">
                <thead>
                  <tr><th scope="col">Problem / lab</th><th scope="col">Mode</th><th scope="col">Tests</th><th scope="col">Date</th></tr>
                </thead>
                <tbody>
                  {state.submissions.slice(0, 12).map((entry) => {
                    const match = /^problem:(\d+)$/.exec(entry.problemId);
                    const problem = match ? PROBLEM_BY_ID[Number(match[1])] : undefined;
                    return (
                      <tr key={entry.id}>
                        <td className="max-w-[200px] truncate text-[var(--body)]">{problem ? `#${problem.id} ${problem.title}` : entry.problemId}</td>
                        <td className="whitespace-nowrap text-[var(--muted)]">{entry.mode === 'submit' ? 'Submit' : 'Run'}{entry.usedHints ? ' · hints' : ''}</td>
                        <td className="whitespace-nowrap">
                          <span className={entry.passed ? 'chip chip-green' : 'chip chip-amber'}>{entry.passedCount}/{entry.total}</span>
                        </td>
                        <td className="whitespace-nowrap text-[0.76rem] text-[var(--faint)]">{new Date(entry.timestamp).toLocaleDateString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <section className="card card-pad">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="eyebrow">Saved for later</p>
            <h2 className="h2 mt-0.5">Bookmarks</h2>
          </div>
          <Bookmark size={17} className="text-[var(--muted)]" aria-hidden />
        </div>
        {state.bookmarks.length === 0 ? (
          <p className="mt-3 text-[0.85rem] text-[var(--muted)]">
            No bookmarks yet. Use the Bookmark button on any lesson or problem to save it here.
          </p>
        ) : (
          <ul className="mt-3 grid gap-2 md:grid-cols-2">
            {state.bookmarks.map((key) => {
              const info = bookmarkInfo(key);
              return (
                <li key={key} className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2.5">
                  <span className="flex min-w-0 items-center gap-2">
                    <Bookmark size={14} className="shrink-0 text-violet-300" aria-hidden />
                    {info.href ? (
                      <Link href={info.href} className="truncate text-[0.85rem] font-medium text-[var(--text)] hover:text-violet-200">{info.label}</Link>
                    ) : (
                      <span className="truncate text-[0.85rem] text-[var(--text)]">{info.label}</span>
                    )}
                  </span>
                  <button type="button" className="btn btn-sm" onClick={() => toggleBookmarkKey(key)} aria-label={`Remove bookmark: ${info.label}`}>
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4 text-[0.82rem] leading-relaxed text-[var(--muted)]">
        <span className="font-semibold text-[var(--body)]">Privacy note: </span>
        saved data includes completed lessons, module results, solved problem IDs, quiz scores, daily challenge progress,
        bookmarks, revision schedules, streaks, study seconds, attempt records, and recent submission code (last 100
        entries, kept so submission history works). It never leaves your browser. The only network request that contains
        your code is the call to <code className="inline-code">/api/execute</code> when you press Run or Submit, and that
        request is forwarded to the isolated Judge0 service without logging your code. There are no analytics scripts,
        no cookies, no accounts, and no tracking pixels.
      </section>
    </div>
  );
}
