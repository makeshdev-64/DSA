'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  VISUALIZER_CATEGORIES,
  buildVisualizerSteps,
  type ArrayData,
  type BacktrackData,
  type DpData,
  type GraphData,
  type HashData,
  type HeapData,
  type ListData,
  type QueueData,
  type RecursionData,
  type SearchData,
  type SortData,
  type StackData,
  type TreeData,
  type VisualizerId,
  type VisualStep,
} from '@/lib/visualizers';
import { cn } from '@/lib/utils';

const CELL = 'flex min-w-[2.4rem] flex-col items-center justify-center rounded-xl border px-2 py-1.5 font-mono text-[0.84rem] font-semibold transition-colors duration-150';
const TONE = {
  default: 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--text)]',
  active: 'border-violet-400/70 bg-violet-500/25 text-[var(--text)] shadow-lg shadow-violet-500/20',
  best: 'border-emerald-400/50 bg-emerald-400/15 text-emerald-100',
  compare: 'border-amber-400/60 bg-amber-400/15 text-amber-100',
  done: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-100',
  muted: 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--faint)]',
};
type Tone = keyof typeof TONE;

function Pointer({ label, value, tone = 'violet' }: { label: string; value: string; tone?: 'violet' | 'cyan' | 'amber' | 'emerald' | 'slate' }) {
  const cls =
    tone === 'cyan' ? 'border-cyan-400/35 bg-cyan-400/10 text-cyan-100'
      : tone === 'amber' ? 'border-amber-400/35 bg-amber-400/10 text-amber-100'
        : tone === 'emerald' ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-100'
          : tone === 'slate' ? 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--muted)]'
            : 'border-violet-400/35 bg-violet-400/10 text-violet-100';
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 font-mono text-[0.74rem]', cls)}>
      <span className="opacity-70">{label}</span>
      <span className="font-bold">{value}</span>
    </span>
  );
}

function IndexRow({ cells, tones, pointers = [] }: { cells: (string | number)[]; tones?: Tone[]; pointers?: { label: string; index: number; tone?: 'violet' | 'cyan' | 'amber' | 'emerald' }[] }) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex min-w-max items-end gap-2">
        {cells.map((value, index) => {
          const marks = pointers.filter((pointer) => pointer.index === index);
          return (
            <div key={index} className="flex flex-col items-center gap-1">
              <div className="flex h-5 flex-wrap justify-center gap-1">
                {marks.slice(0, 2).map((mark) => (
                  <span key={mark.label} className="text-[0.62rem] font-bold uppercase tracking-wide text-violet-200">{mark.label}</span>
                ))}
              </div>
              <div className={cn(CELL, 'min-w-[2.8rem] py-2.5', TONE[tones?.[index] ?? 'default'])}>{value}</div>
              <span className="font-mono text-[0.64rem] text-[var(--faint)]">{index}</span>
            </div>
          );
        })}
        {cells.length === 0 ? <span className="py-3 font-mono text-sm text-[var(--faint)]">empty</span> : null}
      </div>
    </div>
  );
}

/* --------------------------------- stages -------------------------------- */

function ArraysStage({ data }: { data: ArrayData }) {
  const done = new Set(data.done);
  const tones = data.cells.map((_, index): Tone => (index === data.current ? 'active' : index === data.best ? 'best' : done.has(index) ? 'muted' : 'default'));
  return (
    <div>
      <IndexRow cells={data.cells} tones={tones} pointers={[{ label: 'cur', index: data.current ?? -1 }, { label: 'best', index: data.best ?? -1 }]} />
      <div className="mt-3 flex flex-wrap gap-2">
        <Pointer label="current" value={data.current === null ? '—' : String(data.current)} />
        <Pointer label="best index" value={data.best === null ? '—' : String(data.best)} tone="emerald" />
        <Pointer label="max value" value={data.maxValue === null ? '—' : String(data.maxValue)} tone="emerald" />
      </div>
    </div>
  );
}

function LinkedListStage({ data }: { data: ListData }) {
  const label = (id: number | null | undefined): string => {
    if (id === null || id === undefined) return 'null';
    const node = data.nodes.find((item) => item.id === id);
    if (!node) return 'null';
    return node.dummy ? 'dummy' : String(node.value);
  };
  const isActive = (node: ListData['nodes'][number]): boolean => node.id === data.current || node.id === data.prev || node.id === data.slow || node.id === data.fast || node.id === data.head;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <Pointer label="head" value={label(data.head)} tone="cyan" />
        {data.mode === 'reverse' ? (
          <>
            <Pointer label="prev" value={label(data.prev)} />
            <Pointer label="current" value={label(data.current)} tone="amber" />
            <Pointer label="next" value={label(data.next)} tone="slate" />
          </>
        ) : null}
        {data.mode === 'middle' ? (
          <>
            <Pointer label="slow" value={label(data.slow)} tone="cyan" />
            <Pointer label="fast" value={label(data.fast)} tone="amber" />
          </>
        ) : null}
        {data.mode === 'delete' ? (
          <>
            <Pointer label="prev" value={label(data.prev)} />
            <Pointer label="current" value={label(data.current)} tone="amber" />
            <Pointer label="target" value={String(data.target ?? '—')} tone="emerald" />
          </>
        ) : null}
      </div>
      <div className="mt-4 overflow-x-auto pb-2">
        <div className="flex min-w-max items-stretch gap-2">
          {data.nodes.map((node, index) => (
            <div key={node.id} className="flex items-center gap-2">
              <div
                className={cn(
                  'min-w-[6.4rem] rounded-xl border px-3 py-2.5 font-mono text-[0.8rem] transition-colors',
                  node.dummy ? 'border-dashed border-[var(--line-strong)] bg-[var(--sand-tint)] text-[var(--muted)]' : TONE.default,
                  node.removed && 'border-red-400/25 bg-red-400/[0.05] text-red-200/60 line-through',
                  isActive(node) && !node.removed && 'border-violet-400/60 bg-violet-500/15 text-[var(--text)]',
                  node.id === data.current && !node.removed && 'border-amber-400/70 bg-amber-400/15 text-amber-100',
                  node.id === data.slow && node.id !== data.current && 'border-cyan-400/60 bg-cyan-400/10 text-cyan-100',
                  node.id === data.fast && 'border-amber-400/60 bg-amber-400/10 text-amber-100',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.62rem] uppercase tracking-wider opacity-60">{node.dummy ? 'sentinel' : node.id === data.head ? 'head' : `node ${index + 1}`}</span>
                  <span className="font-bold">{node.value}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 border-t border-[var(--line)] pt-1.5 text-[0.7rem]">
                  <span className="opacity-60">next →</span>
                  <span className={cn(node.next === null || data.nodes.find((item) => item.id === node.next)?.removed ? 'text-[var(--faint)]' : 'text-cyan-200')}>{label(node.next)}</span>
                </div>
              </div>
              {index < data.nodes.length - 1 ? <span className="text-[var(--faint)]" aria-hidden>·</span> : null}
            </div>
          ))}
        </div>
      </div>
      {data.result ? (
        <div className="mt-3 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] px-3 py-2 font-mono text-[0.8rem] text-emerald-100">{data.result}</div>
      ) : null}
      <p className="mt-3 text-[0.76rem] text-[var(--faint)]">
        Each card is a node. The “next →” field inside a card is the pointer being changed; it updates on every step.
      </p>
    </div>
  );
}

function StackStage({ data }: { data: StackData }) {
  const reversed = data.cells.map((value, index) => ({ value, index })).reverse();
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
      <div className="flex min-h-[180px] w-full max-w-[220px] flex-col items-stretch justify-end gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-3">
        {reversed.length === 0 ? <span className="py-8 text-center font-mono text-sm text-[var(--faint)]">empty stack</span> : null}
        {reversed.map(({ value, index }) => (
          <div key={`${index}-${value}`} className={cn('flex items-center justify-between rounded-xl border px-3 py-2 font-mono text-sm transition-colors', index === data.top ? TONE.active : TONE.default)}>
            <span>{value}</span>
            <span className="text-[0.66rem] opacity-60">index {index}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <Pointer label="top" value={data.top < 0 ? '-1 (empty)' : String(data.top)} tone="amber" />
        {data.value !== null ? (
          <Pointer label={data.action === 'pop' ? 'popped' : 'pushed'} value={String(data.value)} tone={data.action === 'pop' ? 'emerald' : 'cyan'} />
        ) : null}
        <p className="max-w-xs text-[0.78rem] leading-relaxed text-[var(--muted)]">
          The top of the stack is drawn at the top. Push and pop always touch only the top item.
        </p>
      </div>
    </div>
  );
}

function QueueStage({ data }: { data: QueueData }) {
  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max items-end gap-2">
          {data.cells.length === 0 ? <span className="py-3 font-mono text-sm text-[var(--faint)]">empty queue</span> : null}
          {data.cells.map((value, index) => (
            <div key={`${index}-${value}`} className="flex flex-col items-center gap-1">
              <div className="flex h-5 gap-1 text-[0.62rem] font-bold uppercase tracking-wide">
                {index === 0 ? <span className="text-cyan-200">front</span> : null}
                {index === data.cells.length - 1 ? <span className="text-amber-200">rear</span> : null}
              </div>
              <div className={cn(CELL, 'min-w-[2.8rem] py-2.5', index === 0 ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-100' : index === data.cells.length - 1 ? 'border-amber-400/50 bg-amber-400/10 text-amber-100' : TONE.default)}>{value}</div>
              <span className="font-mono text-[0.64rem] text-[var(--faint)]">{index}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Pointer label="front" value={data.cells.length ? '0' : '—'} tone="cyan" />
        <Pointer label="rear" value={data.cells.length ? String(data.cells.length - 1) : '—'} tone="amber" />
        {data.value !== null ? <Pointer label={data.action === 'dequeue' ? 'removed' : 'added'} value={String(data.value)} tone="emerald" /> : null}
      </div>
    </div>
  );
}

function HashStage({ data }: { data: HashData }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <Pointer label="hash" value="key % 7" tone="slate" />
        <Pointer label="key" value={data.activeKey === null ? '—' : String(data.activeKey)} />
        {data.activeBucket !== null ? <Pointer label="bucket" value={String(data.activeBucket)} tone="amber" /> : null}
        {data.collision ? <Pointer label="status" value="collision → chain" tone="amber" /> : <Pointer label="status" value="no collision" tone="emerald" />}
      </div>
      <div className="space-y-2">
        {data.buckets.map((bucket, index) => {
          const active = data.activeBucket === index;
          return (
            <div key={index} className={cn('flex items-center gap-2 rounded-xl border px-2.5 py-2 transition-colors', active ? 'border-violet-400/55 bg-violet-400/[0.07]' : 'border-[var(--line)] bg-[var(--sand-tint)]')}>
              <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-lg border font-mono text-[0.76rem] font-bold', active ? 'border-violet-400/50 bg-violet-400/15 text-violet-100' : 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--muted)]')}>
                {index}
              </span>
              <div className="flex min-h-[2rem] flex-1 flex-wrap items-center gap-1.5">
                {bucket.length === 0 ? <span className="font-mono text-[0.74rem] text-[var(--faint)]">∅</span> : null}
                {bucket.map((key, chainIndex) => (
                  <span key={`${key}-${chainIndex}`} className="flex items-center gap-1.5">
                    {chainIndex > 0 ? <span className="text-[var(--faint)]" aria-hidden>→</span> : null}
                    <span
                      className={cn(
                        'rounded-lg border px-2.5 py-1 font-mono text-[0.8rem] font-semibold',
                        data.phase === 'lookup' && data.chainIndex === chainIndex ? 'border-amber-400/60 bg-amber-400/15 text-amber-100' : 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--text)]',
                      )}
                    >
                      {key}
                    </span>
                  </span>
                ))}
              </div>
              {active ? <span className="chip chip-violet">{data.phase === 'lookup' ? 'lookup chain' : 'insert here'}</span> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function treeLayout(nodes: TreeData['nodes'], root: number | null): { positions: Map<number, { x: number; y: number }>; width: number; depth: number } {
  const positions = new Map<number, { x: number; y: number }>();
  let nextX = 0;
  let maxDepth = 0;
  const visit = (id: number | null, depth: number) => {
    if (id === null) return;
    const node = nodes.find((item) => item.id === id);
    if (!node) return;
    visit(node.left, depth + 1);
    positions.set(id, { x: nextX, y: depth });
    nextX += 1;
    maxDepth = Math.max(maxDepth, depth);
    visit(node.right, depth + 1);
  };
  visit(root, 0);
  return { positions, width: Math.max(1, nextX), depth: maxDepth };
}

function TreeStage({ data, mode }: { data: TreeData; mode: 'bfs' | 'bst' }) {
  const { positions, width, depth } = treeLayout(data.nodes, data.root);
  const gapX = 74;
  const gapY = 74;
  const svgWidth = Math.max(220, width * gapX + 30);
  const svgHeight = Math.max(120, depth * gapY + 80);
  const visited = new Set(data.visited);
  const path = new Set(data.path);
  const frontier = new Set(data.frontier);
  const centre = (id: number) => {
    const pos = positions.get(id);
    if (!pos) return { cx: 20, cy: 30 };
    return { cx: 15 + pos.x * gapX + gapX / 2 - 15, cy: 34 + pos.y * gapY };
  };
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-2">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="mx-auto h-auto w-full" style={{ maxHeight: 400, minWidth: Math.min(svgWidth, 520) }} role="img" aria-label={`Binary tree with ${data.nodes.length} nodes`}>
          {data.nodes.map((node) =>
            ([node.left, node.right] as (number | null)[]).map((childId, edgeIndex) => {
              if (childId === null) return null;
              const from = centre(node.id);
              const to = centre(childId);
              return (
                <line key={`${node.id}-${edgeIndex}`} x1={from.cx} y1={from.cy + 20} x2={to.cx} y2={to.cy - 20} stroke={path.has(node.id) && path.has(childId) ? 'rgba(167,139,250,0.7)' : 'rgba(255,255,255,0.18)'} strokeWidth={2} />
              );
            }),
          )}
          {data.nodes.map((node) => {
            const { cx, cy } = centre(node.id);
            const isCurrent = node.id === data.current;
            const inPath = path.has(node.id);
            const isVisited = visited.has(node.id);
            const isFrontier = frontier.has(node.id);
            const fill = isCurrent ? '#7c3aed' : inPath ? '#4c1d95' : isVisited ? '#065f46' : isFrontier ? '#0e7490' : '#1b2232';
            const stroke = isCurrent ? '#e9d5ff' : inPath ? '#c4b5fd' : isVisited ? '#6ee7b7' : isFrontier ? '#67e8f9' : 'rgba(255,255,255,0.22)';
            return (
              <g key={node.id}>
                <circle cx={cx} cy={cy} r={21} fill={fill} stroke={stroke} strokeWidth={isCurrent || inPath ? 2.5 : 1.5} />
                <text x={cx} y={cy + 5} textAnchor="middle" className="fill-white font-mono" style={{ fontSize: 13, fontWeight: 700 }}>{node.value}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Pointer label={mode === 'bfs' ? 'current' : 'inserted / at'} value={data.current === null ? '—' : String(data.nodes.find((node) => node.id === data.current)?.value ?? '—')} tone="amber" />
        {mode === 'bfs' ? (
          <>
            <Pointer label="queue" value={data.frontier.length ? data.frontier.map((id) => data.nodes.find((node) => node.id === id)?.value ?? id).join(', ') : 'empty'} tone="cyan" />
            <Pointer label="output" value={data.output.length ? data.output.join(', ') : '—'} tone="emerald" />
          </>
        ) : (
          <Pointer label="comparison path" value={data.path.length ? data.path.map((id) => data.nodes.find((node) => node.id === id)?.value ?? id).join(' → ') : '—'} tone="violet" />
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-3 text-[0.68rem] text-[var(--faint)]">
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> current</span>
        {mode === 'bfs' ? (
          <>
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-emerald-700" /> visited</span>
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-cyan-700" /> in queue</span>
          </>
        ) : <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-violet-900" /> on comparison path</span>}
      </div>
    </div>
  );
}

function HeapStage({ data }: { data: HeapData }) {
  const tones = data.cells.map((_, index): Tone => (index === data.active ? 'active' : index === data.parent ? 'compare' : 'default'));
  return (
    <div>
      <IndexRow cells={data.cells} tones={tones} pointers={[{ label: 'i', index: data.active ?? -1 }, { label: 'parent', index: data.parent ?? -1 }]} />
      <div className="mt-3 flex flex-wrap gap-2">
        <Pointer label="index" value={data.active === null ? '—' : String(data.active)} />
        <Pointer label="parent" value={data.parent === null ? '—' : String(data.parent)} tone="amber" />
        <Pointer label="action" value={data.action} tone={data.swapped ? 'amber' : 'slate'} />
      </div>
      <p className="mt-3 text-[0.76rem] text-[var(--faint)]">
        In array form, children of index i are 2i + 1 (left) and 2i + 2 (right); the parent is (i − 1) // 2.
      </p>
    </div>
  );
}

function GraphStage({ data }: { data: GraphData }) {
  const count = data.nodes.length;
  const width = 560;
  const height = 340;
  const centreX = width / 2;
  const centreY = height / 2 + 4;
  const rx = count <= 1 ? 0 : Math.min(210, 120 + count * 12);
  const ry = count <= 1 ? 0 : 118;
  const pos = (node: string) => {
    const index = data.nodes.indexOf(node);
    const angle = count <= 1 ? 0 : (Math.PI * 2 * index) / count - Math.PI / 2;
    return { x: centreX + rx * Math.cos(angle), y: centreY + ry * Math.sin(angle) };
  };
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="mx-auto h-auto w-full" style={{ maxHeight: 380, minWidth: 320 }} role="img" aria-label={`Graph with ${count} nodes`}>
          {data.edges.map((edge, index) => {
            const from = pos(edge.from);
            const to = pos(edge.to);
            const touched = data.current === edge.from || data.current === edge.to;
            return <line key={index} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={touched ? 'rgba(196,181,253,0.65)' : 'rgba(255,255,255,0.17)'} strokeWidth={touched ? 2.5 : 1.6} />;
          })}
          {data.nodes.map((node) => {
            const { x, y } = pos(node);
            const tone = data.tones[node] ?? 'default';
            const fill = data.current === node ? '#7c3aed' : tone === 'visited' ? '#065f46' : tone === 'frontier' ? '#0e7490' : '#1b2232';
            const stroke = data.current === node ? '#e9d5ff' : tone === 'visited' ? '#6ee7b7' : tone === 'frontier' ? '#67e8f9' : 'rgba(255,255,255,0.24)';
            return (
              <g key={node}>
                <circle cx={x} cy={y} r={21} fill={fill} stroke={stroke} strokeWidth={data.current === node ? 2.6 : 1.6} />
                <text x={x} y={y + 5} textAnchor="middle" className="fill-white font-mono" style={{ fontSize: 13, fontWeight: 700 }}>{node}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Pointer label="current" value={data.current ?? '—'} tone="amber" />
        <Pointer label={data.mode === 'bfs' ? 'queue' : 'stack (top first)'} value={data.frontier.length ? data.frontier.join(', ') : 'empty'} tone="cyan" />
        <Pointer label="visit order" value={data.output.length ? data.output.join(' → ') : '—'} tone="emerald" />
      </div>
      <div className="mt-2 flex flex-wrap gap-3 text-[0.68rem] text-[var(--faint)]">
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> active</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-cyan-700" /> frontier</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-emerald-700" /> visited</span>
      </div>
    </div>
  );
}

function SortingStage({ data }: { data: SortData }) {
  const compare = new Set(data.compare);
  const sorted = new Set(data.sorted);
  return (
    <div>
      <div className="flex min-h-[6.5rem] items-end justify-center gap-2 overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-4">
        {data.cells.map((value, index) => {
          const max = Math.max(...data.cells.map((item) => Math.abs(item)), 1);
          const height = 28 + Math.round((Math.abs(value) / max) * 64);
          return (
            <div key={`${index}-${value}`} className="flex w-11 shrink-0 flex-col items-center justify-end gap-1">
              <span className="font-mono text-[0.72rem] text-[var(--body)]">{value}</span>
              <div
                className={cn(
                  'w-full rounded-t-lg border transition-all duration-200',
                  compare.has(index) ? 'border-amber-300/60 bg-gradient-to-t from-amber-500/60 to-amber-300/80' : data.minIndex === index && !sorted.has(index) ? 'border-emerald-300/60 bg-gradient-to-t from-emerald-500/60 to-emerald-300/80' : sorted.has(index) ? 'border-emerald-400/35 bg-emerald-400/25' : 'border-violet-300/30 bg-gradient-to-t from-violet-600/60 to-violet-400/60',
                )}
                style={{ height }}
              />
              <span className="font-mono text-[0.62rem] text-[var(--faint)]">{index}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {data.keyValue !== undefined ? <Pointer label="key" value={String(data.keyValue)} tone="cyan" /> : null}
        {data.minIndex !== undefined ? <Pointer label="min index" value={String(data.minIndex)} tone="emerald" /> : null}
        <Pointer label="compare" value={data.compare.length ? data.compare.join(' ↔ ') : '—'} tone="amber" />
        <Pointer label="sorted" value={data.sorted.length ? `0..${data.sorted.length - 1}` : '—'} tone="emerald" />
      </div>
    </div>
  );
}

function SearchingStage({ data }: { data: SearchData }) {
  const eliminated = new Set(data.eliminated);
  const tones = data.cells.map((_, index): Tone => (data.found && index === data.mid ? 'best' : index === data.mid ? 'active' : eliminated.has(index) ? 'muted' : 'default'));
  const pointers = [
    { label: 'lo', index: data.lo, tone: 'cyan' as const },
    { label: 'hi', index: data.hi, tone: 'amber' as const },
    { label: 'mid', index: data.mid ?? -1, tone: 'violet' as const },
  ];
  return (
    <div>
      <IndexRow cells={data.cells} tones={tones} pointers={pointers.filter((pointer) => pointer.index >= 0)} />
      <div className="mt-3 flex flex-wrap gap-2">
        <Pointer label="target" value={String(data.target)} tone="emerald" />
        <Pointer label="lo" value={String(data.lo)} tone="cyan" />
        <Pointer label="hi" value={String(data.hi)} tone="amber" />
        <Pointer label="mid" value={data.mid === null ? '—' : String(data.mid)} />
        {data.found ? <Pointer label="result" value={`found at ${data.mid}`} tone="emerald" /> : data.done ? <Pointer label="result" value="-1 (not present)" tone="amber" /> : null}
      </div>
    </div>
  );
}

function RecursionStage({ data }: { data: RecursionData }) {
  const frames = [...data.stack].reverse();
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
      <div className="flex min-h-[180px] w-full max-w-sm flex-col gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-3">
        <p className="mb-1 text-[0.66rem] font-bold uppercase tracking-wider text-[var(--faint)]">Call stack (top first)</p>
        {frames.length === 0 ? <span className="py-8 text-center font-mono text-sm text-[var(--faint)]">stack empty</span> : null}
        {frames.map((frame, index) => (
          <div key={`${frame.label}-${index}`} className={cn('flex items-center justify-between gap-3 rounded-xl border px-3 py-2 font-mono text-[0.8rem]', index === 0 ? TONE.active : TONE.default)}>
            <span className="font-bold">{frame.label}</span>
            <span className="text-right text-[0.7rem] opacity-75">{frame.note}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <Pointer label="phase" value={data.phase === 'call' ? 'calling down' : data.phase === 'return' ? 'unwinding' : 'done'} tone={data.phase === 'done' ? 'emerald' : 'slate'} />
        {data.result !== null ? <Pointer label="result" value={String(data.result)} tone="emerald" /> : null}
        <p className="max-w-xs text-[0.8rem] leading-relaxed text-[var(--muted)]">
          Each frame remembers its own n and how far it got. The base case returns first, then frames pop one by one as the products flow back up.
        </p>
      </div>
    </div>
  );
}

function BacktrackingStage({ data }: { data: BacktrackData }) {
  const tone = data.actionKind === 'include' ? 'border-emerald-400/30 bg-emerald-400/[0.06]' : data.actionKind === 'exclude' ? 'border-amber-400/30 bg-amber-400/[0.06]' : 'border-violet-400/30 bg-violet-400/[0.06]';
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <Pointer label="index" value={String(data.index)} />
        <span className={cn('rounded-lg border px-2.5 py-1 font-mono text-[0.76rem] font-semibold', tone)}>{data.action}</span>
        <Pointer label="remaining" value={data.remaining.length ? data.remaining.join(', ') : 'none'} tone="slate" />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-3.5">
          <p className="text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Current path</p>
          <div className="mt-2 flex min-h-[2.4rem] flex-wrap items-center gap-1.5">
            {data.path.length === 0 ? <span className="font-mono text-sm text-[var(--faint)]">[ ]</span> : data.path.map((value, index) => (
              <span key={`${index}-${value}`} className="rounded-lg border border-violet-400/40 bg-violet-400/10 px-2.5 py-1 font-mono text-[0.82rem] font-semibold text-violet-100">{value}</span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--sand-soft)] p-3.5">
          <p className="text-[0.68rem] font-bold uppercase tracking-wider text-[var(--faint)]">Recorded subsets ({data.results.length})</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {data.results.length === 0 ? <span className="font-mono text-sm text-[var(--faint)]">none yet</span> : data.results.map((subset, index) => (
              <span key={index} className={cn('rounded-lg border px-2 py-1 font-mono text-[0.74rem]', index === data.results.length - 1 ? 'border-emerald-400/45 bg-emerald-400/10 text-emerald-100' : 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--muted)]')}>
                [{subset.join(', ')}]
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DpStage({ data }: { data: DpData }) {
  const tones = data.cells.map((_, index): Tone => (index === data.current ? (data.done ? 'best' : 'active') : 'default'));
  return (
    <div>
      <IndexRow cells={data.cells} tones={tones} pointers={[{ label: 'a', index: data.current ?? -1 }]} />
      <div className="mt-3 flex flex-wrap gap-2">
        <Pointer label="amount a" value={data.current === null ? '—' : String(data.current)} />
        <Pointer label="coin" value={data.coin === null ? '—' : String(data.coin)} tone="amber" />
        <Pointer label="candidate" value={data.candidate === null ? '∞ (impossible)' : String(data.candidate)} tone={data.improved ? 'emerald' : 'slate'} />
        {data.improved ? <Pointer label="update" value={`dp[${data.current}] ↓ ${data.candidate}`} tone="emerald" /> : null}
      </div>
      <p className="mt-3 text-[0.76rem] text-[var(--faint)]">
        dp[a] = 1 + min(dp[a − coin]) over coins 1, 3, 4 that are ≤ a. Each cell uses already-computed smaller amounts, so the table fills left to right.
      </p>
    </div>
  );
}

function Stage({ category, step }: { category: VisualizerId; step: VisualStep }) {
  switch (category) {
    case 'arrays': return <ArraysStage data={step.data as ArrayData} />;
    case 'linked-list': return <LinkedListStage data={step.data as ListData} />;
    case 'stacks': return <StackStage data={step.data as StackData} />;
    case 'queues': return <QueueStage data={step.data as QueueData} />;
    case 'hash-tables': return <HashStage data={step.data as HashData} />;
    case 'binary-trees': return <TreeStage data={step.data as TreeData} mode="bfs" />;
    case 'bst': return <TreeStage data={step.data as TreeData} mode="bst" />;
    case 'heaps': return <HeapStage data={step.data as HeapData} />;
    case 'graphs': return <GraphStage data={step.data as GraphData} />;
    case 'sorting': return <SortingStage data={step.data as SortData} />;
    case 'searching': return <SearchingStage data={step.data as SearchData} />;
    case 'recursion': return <RecursionStage data={step.data as RecursionData} />;
    case 'backtracking': return <BacktrackingStage data={step.data as BacktrackData} />;
    case 'dynamic-programming': return <DpStage data={step.data as DpData} />;
    default: return null;
  }
}

/* --------------------------------- shell --------------------------------- */

export function VisualizerLab({
  initialCategoryId,
  allowedCategories,
}: {
  initialCategoryId?: VisualizerId;
  allowedCategories?: VisualizerId[];
} = {}) {
  const categories = useMemo(
    () => (allowedCategories && allowedCategories.length > 0 ? VISUALIZER_CATEGORIES.filter((item) => allowedCategories.includes(item.id)) : VISUALIZER_CATEGORIES),
    [allowedCategories],
  );
  const initial = categories.find((item) => item.id === initialCategoryId) ?? categories[0] ?? VISUALIZER_CATEGORIES[0];
  const [categoryId, setCategoryId] = useState<VisualizerId>(initial.id);
  const [input, setInput] = useState(initial.defaultInput);
  const [option, setOption] = useState(initial.defaultOption ?? '');
  const [target, setTarget] = useState(initial.defaultTarget ?? '');
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const category = categories.find((item) => item.id === categoryId) ?? initial;
  const result = useMemo(() => buildVisualizerSteps(categoryId, input, option, target), [categoryId, input, option, target]);
  const steps = result.steps;
  const safeIndex = steps.length > 0 ? Math.min(index, steps.length - 1) : 0;
  const step = steps[safeIndex];

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReducedMotion(query.matches);
      if (query.matches) setPlaying(false);
    };
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion || steps.length === 0) return;
    if (safeIndex >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setIndex((value) => Math.min(steps.length - 1, value + 1));
    }, Math.round(1200 / speed));
    return () => window.clearTimeout(timer);
  }, [playing, safeIndex, steps.length, speed, reducedMotion]);

  const selectCategory = (id: VisualizerId) => {
    const next = categories.find((item) => item.id === id) ?? VISUALIZER_CATEGORIES.find((item) => item.id === id);
    if (!next) return;
    setCategoryId(id);
    setInput(next.defaultInput);
    setOption(next.defaultOption ?? '');
    setTarget(next.defaultTarget ?? '');
    setIndex(0);
    setPlaying(false);
  };

  const changeInput = (value: string) => {
    setInput(value);
    setIndex(0);
    setPlaying(false);
  };
  const changeOption = (value: string) => {
    setOption(value);
    setIndex(0);
    setPlaying(false);
  };
  const changeTarget = (value: string) => {
    setTarget(value);
    setIndex(0);
    setPlaying(false);
  };

  const goTo = (next: number) => {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(steps.length - 1, next)));
  };

  const togglePlay = () => {
    if (steps.length === 0) return;
    if (safeIndex >= steps.length - 1) setIndex(0);
    setPlaying((value) => !value);
  };

  return (
    <div className="space-y-4">
      <div className="card card-pad">
        <p className="eyebrow">Choose a simulator</p>
        <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Visualizer categories">
          {categories.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === categoryId}
              onClick={() => selectCategory(item.id)}
              className={cn(
                'flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[0.8rem] font-semibold transition',
                item.id === categoryId
                  ? 'border-violet-400/55 bg-violet-500/15 text-[var(--text)] shadow-lg shadow-violet-500/10'
                  : 'border-[var(--line)] bg-[var(--sand-tint)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]',
              )}
            >
              <span className="font-mono text-[0.66rem] opacity-60">{String(itemIndex + 1).padStart(2, '0')}</span>
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          <div className="card card-pad">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow">Interactive simulator</p>
                <h2 className="h1 mt-0.5">{category.title}</h2>
                <p className="mt-1.5 max-w-2xl text-[0.88rem] leading-relaxed text-[var(--muted)]">{category.description}</p>
              </div>
              <span className="chip chip-violet">Step {steps.length ? safeIndex + 1 : 0} / {steps.length}</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className={category.options ? '' : 'sm:col-span-2'}>
                <label htmlFor="viz-input" className="label">{category.inputLabel}</label>
                <input
                  id="viz-input"
                  className="input font-mono"
                  value={input}
                  onChange={(event) => changeInput(event.target.value)}
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
              {category.options ? (
                <div>
                  <label htmlFor="viz-option" className="label">Algorithm / mode</label>
                  <select id="viz-option" className="select" value={option} onChange={(event) => changeOption(event.target.value)}>
                    {category.options.map((item) => (
                      <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                  </select>
                </div>
              ) : null}
              {category.targetLabel ? (
                <div>
                  <label htmlFor="viz-target" className="label">{category.targetLabel}</label>
                  <input
                    id="viz-target"
                    className="input font-mono"
                    value={target}
                    onChange={(event) => changeTarget(event.target.value)}
                    inputMode="numeric"
                    spellCheck={false}
                    autoComplete="off"
                  />
                </div>
              ) : null}
            </div>
            <p className="mt-2 text-[0.74rem] text-[var(--faint)]">
              Change the input at any time. The simulator rebuilds every step from scratch; invalid input explains what to fix.
            </p>
            {result.error ? (
              <div role="alert" className="mt-3 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/[0.07] px-3 py-2.5 text-[0.84rem] text-red-100">
                <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden />
                <span>{result.error}</span>
              </div>
            ) : null}
          </div>

          <div className="card overflow-hidden">
            <div className="flex flex-wrap items-center gap-2 border-b border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2.5 sm:px-4">
              <button type="button" className="btn btn-sm" onClick={() => goTo(0)} disabled={steps.length === 0 || safeIndex === 0} aria-label="Reset to first step">
                <RotateCcw size={13} aria-hidden /> First
              </button>
              <button type="button" className="btn btn-sm" onClick={() => goTo(safeIndex - 1)} disabled={steps.length === 0 || safeIndex === 0} aria-label="Step backward">
                <ChevronLeft size={14} aria-hidden /> Back
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={togglePlay} disabled={steps.length === 0 || reducedMotion} aria-label={playing ? 'Pause animation' : 'Play animation'}>
                {playing ? <Pause size={13} aria-hidden /> : <Play size={13} aria-hidden />}
                {playing ? 'Pause' : safeIndex >= steps.length - 1 && steps.length > 0 ? 'Replay' : 'Play'}
              </button>
              <button type="button" className="btn btn-sm" onClick={() => goTo(safeIndex + 1)} disabled={steps.length === 0 || safeIndex >= steps.length - 1} aria-label="Step forward">
                Next <ChevronRight size={14} aria-hidden />
              </button>
              <div className="ml-auto flex items-center gap-2">
                <label htmlFor="viz-speed" className="hidden items-center gap-1 text-[0.72rem] text-[var(--muted)] sm:flex">
                  <Gauge size={13} aria-hidden /> Speed
                </label>
                <select id="viz-speed" className="select !min-h-[2rem] !w-auto !py-1 text-[0.76rem]" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
                  <option value={0.5}>0.5× slow</option>
                  <option value={1}>1× normal</option>
                  <option value={2}>2× fast</option>
                </select>
              </div>
            </div>

            <div className="px-3 pt-3 sm:px-4">
              <label htmlFor="viz-scrub" className="sr-only">Step position</label>
              <input
                id="viz-scrub"
                type="range"
                min={0}
                max={Math.max(0, steps.length - 1)}
                value={safeIndex}
                onChange={(event) => goTo(Number(event.target.value))}
                disabled={steps.length === 0}
                className="w-full accent-violet-500"
              />
              {reducedMotion ? (
                <p className="mt-1 text-[0.72rem] text-cyan-200/80">
                  Reduced motion is on, so autoplay is off. Use Back and Next to step through at your own pace.
                </p>
              ) : null}
            </div>

            <div ref={stageRef} className="min-h-[280px] px-3 py-4 sm:px-4">
              {step ? <Stage category={categoryId} step={step} /> : (
                <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-dashed border-[var(--line-strong)] px-4 text-center text-[0.85rem] text-[var(--muted)]">
                  Fix the input above to see the visualization.
                </div>
              )}
            </div>

            {step ? (
              <div aria-live="polite" className="border-t border-[var(--line)] bg-violet-400/[0.045] px-4 py-3.5">
                <p className="text-[0.86rem] font-semibold text-[var(--text)]">
                  <span className="mr-2 font-mono text-[0.72rem] text-violet-300">Step {safeIndex + 1}</span>
                  {step.title}
                </p>
                <p className="mt-1 text-[0.85rem] leading-relaxed text-[var(--body)]">{step.detail}</p>
              </div>
            ) : null}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card card-pad">
            <p className="eyebrow">How to use this lab</p>
            <ul className="mt-2.5 space-y-2 text-[0.84rem] leading-relaxed text-[var(--body)]">
              <li className="flex gap-2"><span className="text-violet-300">1.</span> Predict the next step before you press Next.</li>
              <li className="flex gap-2"><span className="text-violet-300">2.</span> Change the input to an edge case: one item, already sorted, duplicates, or empty buckets.</li>
              <li className="flex gap-2"><span className="text-violet-300">3.</span> Scrub the slider to jump to any step, or press Play to watch the pointers move.</li>
              <li className="flex gap-2"><span className="text-violet-300">4.</span> Explain out loud why each pointer moves. If you cannot, re-read the matching lesson.</li>
            </ul>
          </div>
          <div className="card card-pad">
            <p className="eyebrow">Accessibility &amp; performance</p>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--muted)]">
              Every simulator renders snapshots with plain DOM and SVG. No animation library is loaded. If your device
              prefers reduced motion, autoplay is disabled and you can step manually. Playback stops automatically at
              the last step.
            </p>
          </div>
          <div className="card card-pad">
            <p className="eyebrow">All simulators in this view</p>
            <ul className="mt-2 grid grid-cols-2 gap-1.5">
              {categories.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => selectCategory(item.id)}
                    className={cn('w-full rounded-lg px-2 py-1.5 text-left text-[0.77rem] transition', item.id === categoryId ? 'bg-violet-400/10 font-semibold text-violet-100' : 'text-[var(--muted)] hover:bg-[var(--sand-tint)] hover:text-[var(--text)]')}
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
