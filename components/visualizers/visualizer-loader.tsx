'use client';

import dynamic from 'next/dynamic';
import type { VisualizerId } from '@/lib/visualizers';

// The whole simulator lab (all 14 viewers) is a separate chunk loaded on demand.
const VisualizerLab = dynamic(() => import('@/components/visualizers/visualizer-lab').then((mod) => mod.VisualizerLab), {
  ssr: false,
  loading: () => (
    <div className="space-y-4" aria-busy="true" aria-label="Loading visualizers">
      <div className="skeleton h-24 w-full" />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="skeleton h-[520px] w-full" />
        <div className="skeleton h-64 w-full" />
      </div>
    </div>
  ),
});

export function VisualizerLoader({
  initialCategoryId,
  allowedCategories,
}: {
  initialCategoryId?: VisualizerId;
  allowedCategories?: VisualizerId[];
} = {}) {
  return <VisualizerLab initialCategoryId={initialCategoryId} allowedCategories={allowedCategories} />;
}
