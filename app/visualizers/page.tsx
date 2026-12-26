import type { Metadata } from 'next';
import { VisualizerLoader } from '@/components/visualizers/visualizer-loader';

export const metadata: Metadata = {
  title: 'Algorithm visualizers',
  description: 'Interactive simulators for arrays, linked lists, stacks, queues, hash tables, trees, BSTs, heaps, graphs, sorting, searching, recursion, backtracking, and dynamic programming.',
};

export default function VisualizersPage() {
  return (
    <div className="page space-y-5">
      <div>
        <p className="eyebrow">Interactive visualizations · 14 simulators</p>
        <h1 className="h1 mt-1">Watch the algorithm think</h1>
        <p className="lead mt-2 max-w-3xl">
          Play, pause, step forward and back, scrub any step, change the input, and watch pointers and data structures
          change. Predict each step before you reveal it: that is where the learning happens.
        </p>
      </div>
      <VisualizerLoader />
    </div>
  );
}
