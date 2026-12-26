'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  CircleHelp,
  Clock,
  Code2,
  Layers,
  RefreshCw,
  Repeat,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { QuizQuestion } from '@/lib/types';
import { QUESTION_BY_ID } from '@/lib/curriculum';
import { localDateKey, REVIEW_INTERVALS, type RevisionItem, type RevisionKind } from '@/lib/progress';
import { dueRevisionItems, getDashboardStats, upcomingRevisionItems } from '@/lib/selectors';
import { useProgress } from '@/components/progress-provider';
import { PageSkeleton, ProgressBar } from '@/components/ui';
import { cn } from '@/lib/utils';

const KIND_META: Record<RevisionKind, { label: string; icon: typeof BookOpen }> = {
  question: { label: 'Question', icon: CircleHelp },
  lesson: { label: 'Lesson', icon: BookOpen },
  problem: { label: 'Problem', icon: Code2 },
  topic: { label: 'Topic', icon: Brain },
};

const REASON_LABEL: Record<RevisionItem['reason'], string> = {
  incorrect: 'Missed question',
  hint: 'Solved with hints',
  completed: 'Completed lesson',
  reinforce: 'Reinforce / weak topic',
};

interface LastResult {
  label: string;
  correct: boolean;
  explanation: string;
}

function RevisionQuestionCard({
  item,
  question,
  onGraded,
}: {
  item: RevisionItem;
  question: QuizQuestion;
  onGraded: (result: { correct: boolean; explanation: string }) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const correct = selected === question.answer;

  const check = () => {
    if (selected === null || checked) return;
    setChecked(true);
    onGraded({ correct, explanation: question.explanation });
  };

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip chip-red">{REASON_LABEL[item.reason]}</span>
        <span className="text-[0.72rem] text-[var(--faint)]">Lapses: {item.lapses}</span>
      </div>
      <p className="mt-2.5 text-[0.93rem] font-semibold leading-relaxed text-[var(--text)]">{question.prompt}</p>
      <fieldset className="mt-3 grid gap-2" disabled={checked}>
        <legend className="sr-only">{question.prompt}</legend>
        {question.options.map((option, index) => {
          const isSelected = selected === index;
          return (
            <label
              key={index}
              className={cn(
                'flex cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2 text-[0.85rem] leading-relaxed transition',
                isSelected ? 'border-violet-400/50 bg-violet-400/[0.09] text-[var(--text)]' : 'border-[var(--line)] text-[var(--body)] hover:border-[var(--line-strong)]',
              )}
            >
              <input
                type="radio"
                name={`rev-${item.id}`}
                checked={isSelected}
                onChange={() => setSelected(index)}
                className="mt-1 h-4 w-4 shrink-0 accent-violet-500"
              />
              <span>
                <span className="mr-1.5 font-mono text-[0.7rem] text-[var(--faint)]">{String.fromCharCode(65 + index)}.</span>
                {option}
              </span>
            </label>
          );
        })}
      </fieldset>
      {checked ? (
        <div className={cn('mt-3 rounded-xl border px-3 py-2.5 text-[0.83rem] leading-relaxed', correct ? 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-50' : 'border-amber-400/25 bg-amber-400/[0.06] text-amber-50')}>
          <span className="font-semibold">{correct ? 'Correct. ' : 'Not quite. '}</span>
          {question.explanation}
          <p className="mt-1 text-[0.74rem] opacity-75">This item leaves today’s due queue and returns on its new date.</p>
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2">
          <button type="button" className="btn btn-primary btn-sm" onClick={check} disabled={selected === null}>
            Check answer
          </button>
          {selected === null ? <span className="text-[0.76rem] text-[var(--faint)]">Choose an option, then check.</span> : null}
        </div>
      )}
    </div>
  );
}

function RecallCard({
  item,
  onGraded,
}: {
  item: RevisionItem;
  onGraded: (recalled: boolean) => void;
}) {
  const meta = KIND_META[item.kind];
  const Icon = meta.icon;
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-tint)] p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip"><Icon size={11} aria-hidden /> {meta.label}</span>
        <span className="chip chip-amber">{REASON_LABEL[item.reason]}</span>
        <span className="text-[0.72rem] text-[var(--faint)]">Lapses: {item.lapses} · interval day {REVIEW_INTERVALS[item.interval] ?? 1}</span>
      </div>
      <p className="mt-2.5 text-[0.93rem] font-semibold leading-relaxed text-[var(--text)]">{item.label}</p>
      <p className="mt-1.5 text-[0.84rem] leading-relaxed text-[var(--muted)]">
        {item.kind === 'lesson'
          ? 'Close your notes and explain the main idea, one example, and one common mistake out loud. Then open the lesson only if something felt unclear.'
          : item.kind === 'problem'
            ? 'Re-solve this problem from scratch without hints. Say the pattern, the brute force, and the optimized approach before coding.'
            : 'Explain the key idea without notes. Try one example by hand. If you stumble, open the linked practice and review the explanations.'}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Link href={item.href} className="btn btn-sm">
          Open source <ArrowRight size={12} aria-hidden />
        </Link>
        <button type="button" className="btn btn-sm btn-primary" onClick={() => onGraded(true)}>
          <CheckCircle2 size={13} aria-hidden /> I recalled it
        </button>
        <button type="button" className="btn btn-sm btn-danger" onClick={() => onGraded(false)}>
          <RotateCcw size={13} aria-hidden /> Review again tomorrow
        </button>
      </div>
    </div>
  );
}

export function RevisionHub() {
  const { state, hydrated, reviewItem } = useProgress();
  const todayKey = localDateKey();
  const [lastResult, setLastResult] = useState<LastResult | null>(null);

  const stats = useMemo(() => getDashboardStats(state, new Date()), [state]);
  const due = useMemo(() => dueRevisionItems(state, todayKey), [state, todayKey]);
  const upcoming = useMemo(() => upcomingRevisionItems(state, todayKey, 12), [state, todayKey]);

  if (!hydrated) return <PageSkeleton />;

  const totalItems = state.revision.length;
  const reviewedToday = state.revision.filter((item) => item.lastReviewedAt?.slice(0, 10) === todayKey).length;
  const dueQuestions = due.filter((item) => item.kind === 'question');
  const dueOther = due.filter((item) => item.kind !== 'question');
  const upcomingQuestionCount = upcoming.filter((item) => item.kind === 'question').length;

  const handleQuestionGraded = (item: RevisionItem, result: { correct: boolean; explanation: string }) => {
    reviewItem(item.id, result.correct);
    setLastResult({ label: `Question · ${item.label}`, ...result });
  };

  const handleRecallGraded = (item: RevisionItem, recalled: boolean) => {
    reviewItem(item.id, recalled);
    setLastResult({
      label: item.label,
      correct: recalled,
      explanation: recalled
        ? 'Nice. The item moves to the next interval and will come back later.'
        : 'No problem: a miss resets the interval to one day. Open the source, review it briefly, and try again tomorrow.',
    });
  };

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Spaced repetition</p>
          <h1 className="h1 mt-1">Revision dashboard</h1>
          <p className="lead mt-2 max-w-3xl">
            Missed questions, hinted solves, completed lessons, solved problems, and weak topics come back on a spaced
            schedule. Clear what is due today, honestly mark what you recalled, and let the intervals do the rest.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/assessments/revision-test" className="btn btn-primary"><Layers size={14} aria-hidden /> Take a revision test</Link>
          <Link href="/practice" className="btn"><Code2 size={14} aria-hidden /> Practice hub</Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card card-pad">
          <p className="eyebrow">Due today</p>
          <p className="mt-1.5 text-3xl font-bold text-amber-200">{due.length}</p>
          <p className="mt-1 text-[0.78rem] text-[var(--muted)]">{dueQuestions.length} questions · {dueOther.length} recall cards</p>
        </div>
        <div className="card card-pad">
          <p className="eyebrow">Reviewed today</p>
          <p className="mt-1.5 text-3xl font-bold text-emerald-200">{reviewedToday}</p>
          <p className="mt-1 text-[0.78rem] text-[var(--muted)]">Items whose schedule moved forward</p>
        </div>
        <div className="card card-pad">
          <p className="eyebrow">Scheduled ahead</p>
          <p className="mt-1.5 text-3xl font-bold text-violet-200">{upcoming.length}</p>
          <p className="mt-1 text-[0.78rem] text-[var(--muted)]">Next due: {upcoming[0]?.dueAt ?? 'nothing yet'}</p>
        </div>
        <div className="card card-pad">
          <p className="eyebrow">Total queue</p>
          <p className="mt-1.5 text-3xl font-bold">{totalItems}</p>
          <p className="mt-1 text-[0.78rem] text-[var(--muted)]">Due at or before {todayKey}</p>
        </div>
      </div>

      <div className="card card-pad">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="h3">Today’s queue</p>
            <p className="mt-0.5 text-[0.82rem] text-[var(--muted)]">
              {due.length === 0 ? 'Nothing is due. New items appear here as you miss questions, use hints, or finish lessons.' : `Clear all ${due.length} items to keep the schedule healthy.`}
            </p>
          </div>
          <ProgressBar
            className="w-full sm:w-48"
            value={due.length + reviewedToday > 0 ? (reviewedToday / (due.length + reviewedToday)) * 100 : reviewedToday > 0 ? 100 : 0}
            label="Today's revision completion"
          />
        </div>

        {lastResult ? (
          <div
            role="status"
            className={cn(
              'mt-4 rounded-2xl border px-4 py-3',
              lastResult.correct ? 'border-emerald-400/30 bg-emerald-400/[0.06]' : 'border-amber-400/30 bg-amber-400/[0.06]',
            )}
          >
            <p className="flex items-start gap-2 text-[0.86rem] font-semibold text-[var(--text)]">
              {lastResult.correct ? <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden /> : <XCircle size={16} className="mt-0.5 shrink-0 text-amber-300" aria-hidden />}
              <span>{lastResult.correct ? 'Recalled correctly' : 'Scheduled again soon'} · {lastResult.label}</span>
            </p>
            <p className="mt-1 text-[0.83rem] leading-relaxed text-[var(--body)]">{lastResult.explanation}</p>
          </div>
        ) : null}

        {due.length === 0 ? (
          <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-[var(--line-strong)] px-5 py-9 text-center">
            <Sparkles size={22} className="text-emerald-300" aria-hidden />
            <p className="h3 mt-2">Queue clear</p>
            <p className="mt-1 max-w-md text-[0.86rem] text-[var(--muted)]">
              Keep learning: complete today’s lesson, take a lesson final assessment, or solve the daily challenge. Missed
              questions and hinted solves enter the queue automatically.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Link href="/daily" className="btn btn-primary btn-sm">Daily session <ArrowRight size={13} aria-hidden /></Link>
              <Link href="/learn" className="btn btn-sm">Curriculum</Link>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {dueQuestions.length > 0 ? (
              <div>
                <p className="eyebrow mb-2 flex items-center gap-1.5"><CircleHelp size={13} aria-hidden /> Missed questions ({dueQuestions.length})</p>
                <div className="space-y-3">
                  {dueQuestions.map((item) => {
                    const question = QUESTION_BY_ID[item.refId];
                    return question ? (
                      <RevisionQuestionCard
                        key={item.id}
                        item={item}
                        question={question}
                        onGraded={(result) => handleQuestionGraded(item, result)}
                      />
                    ) : (
                      <RecallCard key={item.id} item={item} onGraded={(recalled) => handleRecallGraded(item, recalled)} />
                    );
                  })}
                </div>
              </div>
            ) : null}

            {dueOther.length > 0 ? (
              <div>
                <p className="eyebrow mb-2 flex items-center gap-1.5"><Repeat size={13} aria-hidden /> Recall &amp; re-solve ({dueOther.length})</p>
                <div className="space-y-3">
                  {dueOther.map((item) => (
                    <RecallCard key={item.id} item={item} onGraded={(recalled) => handleRecallGraded(item, recalled)} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">Coming up</p>
              <h2 className="h2 mt-0.5">Scheduled ahead</h2>
            </div>
            <Clock size={17} className="text-[var(--muted)]" aria-hidden />
          </div>
          {upcoming.length === 0 ? (
            <p className="mt-3 text-[0.85rem] leading-relaxed text-[var(--muted)]">
              No future items yet. As you complete lessons and solve problems, their review dates will show up here.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {upcoming.map((item) => {
                const meta = KIND_META[item.kind];
                const Icon = meta.icon;
                return (
                  <li key={item.id} className="flex items-start justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-[0.83rem] font-medium text-[var(--text)]">{item.label}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-[0.7rem] text-[var(--faint)]">
                        <Icon size={11} aria-hidden /> {meta.label} · {REASON_LABEL[item.reason]} · interval day {REVIEW_INTERVALS[item.interval] ?? 1}
                      </p>
                    </div>
                    <span className="chip shrink-0">{item.dueAt}</span>
                  </li>
                );
              })}
            </ul>
          )}
          {upcomingQuestionCount > 0 ? (
            <p className="mt-3 text-[0.74rem] text-[var(--faint)]">
              {upcomingQuestionCount} question{upcomingQuestionCount === 1 ? '' : 's'} will return in the next batch. A revision test draws from all modules any time.
            </p>
          ) : null}
        </section>

        <section className="card card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="h2 mt-0.5">Spaced repetition schedule</h2>
            </div>
            <RefreshCw size={17} className="text-[var(--muted)]" aria-hidden />
          </div>
          <div className="mt-3 space-y-3 text-[0.85rem] leading-relaxed text-[var(--body)]">
            <p>
              Each item moves through intervals of <span className="font-semibold text-[var(--text)]">{REVIEW_INTERVALS.join(', ')} days</span>. Recall it
              correctly and the interval moves one step forward. Miss it and the schedule resets to one day.
            </p>
            <ul className="space-y-1.5">
              <li className="flex gap-2"><span className="text-red-300">•</span> <span><span className="font-semibold">Missed question:</span> due in 1 day; misses increase the lapse count.</span></li>
              <li className="flex gap-2"><span className="text-amber-300">•</span> <span><span className="font-semibold">Solved with hints:</span> due in 1 day so the idea is re-solved without hints.</span></li>
              <li className="flex gap-2"><span className="text-violet-300">•</span> <span><span className="font-semibold">Completed lesson:</span> first review after 3 days, then the longer intervals.</span></li>
              <li className="flex gap-2"><span className="text-cyan-300">•</span> <span><span className="font-semibold">Weak topic:</span> accuracy under 70% over at least three questions adds a topic card.</span></li>
            </ul>
            <p className="text-[0.8rem] text-[var(--muted)]">
              Your weakest topics right now: {stats.weakTopics.length === 0 ? 'none detected.' : stats.weakTopics.slice(0, 3).map((topic) => `${topic.title} (${topic.accuracy}%)`).join(', ')}.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
