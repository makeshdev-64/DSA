'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  Ban,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  FileCode2,
  Lightbulb,
  ListOrdered,
  Search,
  Sparkles,
  Swords,
} from 'lucide-react';
import type { Pattern } from '@/lib/types';
import { PROBLEM_BY_ID } from '@/lib/problems';
import { moduleHubHref, visualizerTitle } from '@/lib/module-content';
import { MODULE_BY_ID } from '@/lib/curriculum/modules';
import { DifficultyBadge } from '@/components/ui';
import { cn } from '@/lib/utils';

export function PatternTrace({ pattern }: { pattern: Pattern }) {
  const [index, setIndex] = useState(0);
  const steps = pattern.visual.steps;
  const safeIndex = Math.min(index, steps.length - 1);
  const step = steps[safeIndex];
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-[0.82rem] font-semibold text-[var(--text)]">
          <Eye size={14} aria-hidden /> {pattern.visual.caption}
        </p>
        <span className="chip chip-cyan">Step {safeIndex + 1} / {steps.length}</span>
      </div>
      <div className="mt-3 min-h-[96px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5" aria-live="polite">
        {step.state ? (
          <pre className="mb-2.5 overflow-x-auto rounded-lg bg-[var(--code-bg)] px-3 py-2 font-mono text-[0.76rem] leading-relaxed text-[var(--code-text)]">{step.state}</pre>
        ) : null}
        <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent-strong)]">{step.label}</p>
        <p className="mt-1 text-[0.9rem] leading-relaxed text-[var(--text)]">{step.text}</p>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" aria-hidden>
          {steps.map((item, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              tabIndex={-1}
              onClick={() => setIndex(dotIndex)}
              className={cn('h-2 rounded-full transition-all', dotIndex === safeIndex ? 'w-6 bg-[var(--primary)]' : 'w-2 bg-[var(--line-strong)] hover:bg-[var(--muted)]')}
              aria-label={`Go to step ${dotIndex + 1}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" className="btn btn-sm" onClick={() => setIndex(Math.max(0, safeIndex - 1))} disabled={safeIndex === 0}>
            <ChevronLeft size={14} aria-hidden /> Back
          </button>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => setIndex(Math.min(steps.length - 1, safeIndex + 1))} disabled={safeIndex >= steps.length - 1}>
            Next <ChevronRight size={14} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

export function PatternShowcase({ pattern }: { pattern: Pattern }) {
  const mod = MODULE_BY_ID[pattern.moduleId];
  return (
    <article id={pattern.slug} className="card card-pad scroll-mt-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--line-strong)] bg-[var(--primary-soft)] font-mono text-[0.9rem] font-bold text-[var(--accent-strong)]" aria-hidden>
            {String(pattern.order).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <h2 className="h2">{pattern.title}</h2>
            <p className="mt-1 text-[0.9rem] text-[var(--muted)]">{pattern.short}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {mod ? (
            <Link href={moduleHubHref(mod.id)} className="chip chip-violet transition hover:border-[var(--line-strong)]">
              Module {mod.order} · {mod.shortTitle}
            </Link>
          ) : null}
          <span className="chip chip-violet"><Compass size={11} aria-hidden /> Pattern {pattern.order} / 16</span>
        </div>
      </header>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
          <p className="eyebrow flex items-center gap-1.5"><Search size={13} aria-hidden /> What it is</p>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--body)]">{pattern.what}</p>
        </section>
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
          <p className="eyebrow flex items-center gap-1.5"><Lightbulb size={13} aria-hidden /> Why it works</p>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--body)]">{pattern.why}</p>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
          <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent-strong)]"><FileCode2 size={13} aria-hidden /> Pseudocode</p>
          <pre className="mt-2.5 overflow-x-auto rounded-xl bg-[var(--code-bg)] p-3.5 font-mono text-[0.8rem] leading-relaxed text-[var(--code-text)]"><code>{pattern.pseudocode}</code></pre>
          <p className="mt-2 text-[0.74rem] text-[var(--faint)]">Language-neutral steps. Translate each line into Python as you write the code.</p>
        </section>
        <section>
          <PatternTrace pattern={pattern} />
          <Link href={`${moduleHubHref(pattern.moduleId)}#visualizers`} className="btn btn-sm btn-wrap mt-2.5">
            <Eye size={13} aria-hidden /> Open the interactive {visualizerTitle(pattern.visualizerId)} visualizer <ArrowRight size={12} aria-hidden />
          </Link>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
          <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent-strong)]">How to recognize it</p>
          <ul className="mt-2 space-y-1.5">
            {pattern.recognize.map((line, index) => (
              <li key={index} className="flex items-start gap-2 text-[0.86rem] leading-relaxed text-[var(--body)]">
                <Check size={14} className="mt-1 shrink-0 text-[var(--accent-strong)]" aria-hidden />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent-strong)]">Keywords &amp; clues</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {pattern.clues.map((clue) => (
              <span key={clue} className="chip chip-green chip-wrap">{clue}</span>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
          <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-[var(--danger)]"><Ban size={13} aria-hidden /> When not to use it</p>
          <ul className="mt-2 space-y-1.5">
            {pattern.avoid.map((line, index) => (
              <li key={index} className="flex items-start gap-2 text-[0.86rem] leading-relaxed text-[var(--body)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--danger)]" aria-hidden />
                {line}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
          <p className="eyebrow">Common variations</p>
          <ul className="mt-2 space-y-1.5">
            {pattern.variations.map((line, index) => (
              <li key={index} className="flex items-start gap-2 text-[0.85rem] leading-relaxed text-[var(--body)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden />
                {line}
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
          <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent-strong)]"><Swords size={13} aria-hidden /> Brute force</p>
          <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--body)]">{pattern.bruteForce}</p>
          <p className="mt-3 flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent-strong)]"><Sparkles size={13} aria-hidden /> Optimized</p>
          <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--body)]">{pattern.optimized}</p>
        </section>
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
          <p className="eyebrow flex items-center gap-1.5"><ListOrdered size={13} aria-hidden /> How to apply it</p>
          <ol className="mt-2 space-y-2">
            {pattern.steps.map((step, index) => (
              <li key={index} className="flex items-start gap-2 text-[0.85rem] leading-relaxed text-[var(--body)]">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--primary-soft)] text-[0.65rem] font-bold text-[var(--accent-strong)]">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="mt-4 border-t border-[var(--line)] pt-4">
        <p className="eyebrow">Practice problems for this pattern</p>
        <ul className="mt-2 grid gap-2 md:grid-cols-2">
          {pattern.practiceIds.map((id) => {
            const problem = PROBLEM_BY_ID[id];
            if (!problem) return null;
            return (
              <li key={id}>
                <Link href={`/problems/${problem.slug}`} className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2.5 transition hover:border-[var(--line-strong)] hover:bg-[var(--primary-soft)]">
                  <span className="min-w-0">
                    <span className="mr-1.5 font-mono text-[0.7rem] text-[var(--faint)]">#{problem.id}</span>
                    <span className="text-[0.87rem] font-semibold text-[var(--text)]">{problem.title}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <DifficultyBadge difficulty={problem.difficulty} />
                    <ArrowRight size={13} className="text-[var(--faint)]" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </article>
  );
}
