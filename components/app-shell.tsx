'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Brain,
  CalendarCheck,
  Code2,
  Compass,
  GitBranch,
  Home,
  LayoutGrid,
  ListChecks,
  Menu,
  Repeat,
  Target,
  X,
} from 'lucide-react';
import { useProgress } from '@/components/progress-provider';
import { cn } from '@/lib/utils';

const NAV_SECTIONS: { label: string; items: { href: string; label: string; icon: typeof Home; exact?: boolean }[] }[] = [
  {
    label: 'Learn',
    items: [
      { href: '/', label: 'Dashboard', icon: Home, exact: true },
      { href: '/learn', label: 'Modules', icon: BookOpen },
      { href: '/patterns', label: 'Patterns', icon: Brain },
      { href: '/visualizers', label: 'Visualizers', icon: LayoutGrid },
    ],
  },
  {
    label: 'Practice',
    items: [
      { href: '/problems', label: 'Problem bank', icon: Code2 },
      { href: '/practice', label: 'Practice hub', icon: Target },
      { href: '/daily', label: 'Daily session', icon: CalendarCheck },
      { href: '/revision', label: 'Revision', icon: Repeat },
      { href: '/assessments', label: 'Assessments', icon: ListChecks },
    ],
  },
  {
    label: 'Track',
    items: [{ href: '/progress', label: 'Progress & data', icon: BarChart3 }],
  },
];

function isActive(pathname: string, href: string, exact?: boolean): boolean {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { storageMessage, storageAvailable } = useProgress();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <aside className={cn('sidebar', open && 'sidebar-open')} aria-label="Primary navigation">
        <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="DSA Mastery 90 home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 text-[#fff7ed] shadow-lg shadow-orange-500/25">
              <GitBranch size={18} aria-hidden />
            </span>
            <span>
              <span className="block text-[0.95rem] font-bold leading-tight tracking-tight">DSA Mastery 90</span>
              <span className="block text-[0.68rem] font-medium tracking-wide text-[var(--faint)]">PYTHON · 90 DAYS</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="btn btn-sm btn-ghost sidebar-close lg:hidden"
            aria-label="Close navigation"
          >
            <X size={16} aria-hidden />
          </button>
        </div>

        <nav className="flex-1 px-3 pb-4">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label}>
              <p className="nav-section">{section.label}</p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(pathname, item.href, item.exact);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn('nav-link', active && 'nav-link-active')}
                        aria-current={active ? 'page' : undefined}
                      >
                        <Icon size={16} aria-hidden />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] p-3">
            <div className="flex items-center gap-2 text-[0.76rem] font-semibold text-[var(--accent-strong)]">
              <Compass size={14} aria-hidden />
              How to use this site
            </div>
            <p className="mt-1.5 text-[0.76rem] leading-relaxed text-[var(--muted)]">
              Open any module in any order. Each module hub holds the lessons, the patterns with pseudocode, the
              visualizers, and that topic’s problem bank together.
            </p>
          </div>
        </nav>

        <div className="border-t border-[var(--line)] px-4 py-3 text-[0.7rem] leading-relaxed text-[var(--faint)]">
          Progress stays in this browser. No account. No tracking.
        </div>
      </aside>

      {open ? (
        <button
          type="button"
          className="sidebar-backdrop lg:hidden"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div className="mobile-bar">
        <Link href="/" className="flex items-center gap-2" aria-label="DSA Mastery 90 home">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-400 text-[#fff7ed]">
            <GitBranch size={16} aria-hidden />
          </span>
          <span className="text-sm font-bold tracking-tight">DSA Mastery 90</span>
        </Link>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          aria-expanded={open}
        >
          <Menu size={16} aria-hidden />
          Menu
        </button>
      </div>

      <main id="main-content" className="shell-main">
        {!storageAvailable && storageMessage ? (
          <div
            role="status"
            className="mx-auto mb-4 flex max-w-[82rem] items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100"
          >
            <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden />
            <span>{storageMessage}</span>
          </div>
        ) : null}
        {children}
      </main>
    </>
  );
}
