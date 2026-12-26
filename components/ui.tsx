import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Difficulty, Module } from '@/lib/types';
import { MODULE_BY_ID } from '@/lib/curriculum';
import { cn } from '@/lib/utils';

export function ProgressBar({
  value,
  className,
  label,
}: {
  value: number;
  className?: string;
  label?: string;
}) {
  const safe = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className={cn('progress-track', className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safe}
      aria-label={label ?? 'Progress'}
    >
      <div className="progress-fill" style={{ width: `${safe}%` }} />
    </div>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const cls =
    difficulty === 'Easy' ? 'chip-green' : difficulty === 'Medium' ? 'chip-amber' : 'chip-red';
  return <span className={cn('chip', cls)}>{difficulty}</span>;
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = 'violet',
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  accent?: 'violet' | 'cyan' | 'green' | 'amber';
}) {
  const accentClass =
    accent === 'cyan'
      ? 'text-cyan-300 bg-cyan-400/10 border-cyan-400/20'
      : accent === 'green'
        ? 'text-emerald-300 bg-emerald-400/10 border-emerald-400/20'
        : accent === 'amber'
          ? 'text-amber-300 bg-amber-400/10 border-amber-400/20'
          : 'text-violet-300 bg-violet-400/10 border-violet-400/20';
  return (
    <div className="card card-pad">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow">{label}</p>
          <div className="mt-1.5 text-[1.65rem] font-bold leading-none tracking-tight">{value}</div>
          {hint ? <div className="mt-2 text-[0.78rem] leading-snug text-[var(--muted)]">{hint}</div> : null}
        </div>
        {icon ? <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-xl border', accentClass)}>{icon}</span> : null}
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className="h1 mt-1">
          {title}
        </h2>
        {description ? <p className="lead mt-2 max-w-3xl">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function ModuleChip({ moduleId }: { moduleId: string }) {
  const mod: Module | undefined = MODULE_BY_ID[moduleId];
  return (
    <span className="chip">
      M{mod?.order ?? '?'} · {mod?.shortTitle ?? moduleId}
    </span>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn('skeleton', className)} aria-hidden />;
}

export function PageSkeleton() {
  return (
    <div className="page space-y-5" aria-busy="true" aria-label="Loading">
      <SkeletonBlock className="h-8 w-56" />
      <SkeletonBlock className="h-40 w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SkeletonBlock className="h-28 w-full" />
        <SkeletonBlock className="h-28 w-full" />
        <SkeletonBlock className="h-28 w-full" />
        <SkeletonBlock className="h-28 w-full" />
      </div>
      <SkeletonBlock className="h-64 w-full" />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-[0.78rem] text-[var(--muted)]">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
          {index > 0 ? <span aria-hidden className="text-[var(--faint)]">/</span> : null}
          {item.href ? (
            <Link href={item.href} className="transition hover:text-[var(--text)]">
              {item.label}
            </Link>
          ) : (
            <span className="text-[var(--body)]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--line-strong)] px-5 py-10 text-center">
      {icon ? <div className="mb-3 text-[var(--muted)]">{icon}</div> : null}
      <p className="h3">{title}</p>
      <p className="mt-1 max-w-md text-sm text-[var(--muted)]">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function LeetCodeLink({ slug, label = 'Open on LeetCode' }: { slug: string; label?: string }) {
  return (
    <a
      href={`https://leetcode.com/problems/${slug}/`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-[0.78rem] font-semibold text-cyan-300 transition hover:text-cyan-200"
    >
      {label}
      <span aria-hidden>↗</span>
    </a>
  );
}

export function LockBadge() {
  return <span className="chip chip-amber">Locked</span>;
}
