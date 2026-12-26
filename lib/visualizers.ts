/**
 * Pure snapshot builders for the 14 interactive algorithm visualizers.
 * Each builder turns user input into a list of steps. UI components only render
 * the snapshots; they never mutate algorithm state during animation.
 */

export type VisualizerId =
  | 'arrays'
  | 'linked-list'
  | 'stacks'
  | 'queues'
  | 'hash-tables'
  | 'binary-trees'
  | 'bst'
  | 'heaps'
  | 'graphs'
  | 'sorting'
  | 'searching'
  | 'recursion'
  | 'backtracking'
  | 'dynamic-programming';

export interface VisualizerCategory {
  id: VisualizerId;
  title: string;
  short: string;
  description: string;
  defaultInput: string;
  inputLabel: string;
  options?: { value: string; label: string }[];
  defaultOption?: string;
  targetLabel?: string;
  defaultTarget?: string;
}

export const VISUALIZER_CATEGORIES: VisualizerCategory[] = [
  {
    id: 'arrays', title: 'Arrays', short: 'Traverse and track a running maximum.',
    description: 'Watch the current index pointer and the best index update as an array is scanned once from left to right.',
    defaultInput: '3, 1, 4, 1, 5, 9, 2, 6', inputLabel: 'Array values (comma separated, 1–12 numbers)',
  },
  {
    id: 'linked-list', title: 'Linked Lists', short: 'Reverse, find the middle, or delete with a dummy node.',
    description: 'See nodes, next pointers, prev/current/next pointers, a dummy node, and fast/slow pointers update in place.',
    defaultInput: '1, 2, 3, 4, 5', inputLabel: 'Node values in order (1–8 numbers)',
    options: [{ value: 'reverse', label: 'Reverse the list' }, { value: 'middle', label: 'Middle with fast & slow' }, { value: 'delete', label: 'Delete a value (dummy node)' }],
    defaultOption: 'reverse', targetLabel: 'Value to delete', defaultTarget: '3',
  },
  {
    id: 'stacks', title: 'Stacks', short: 'LIFO push and pop with a top pointer.',
    description: 'Push values, then pop them from the top. The top pointer always marks the next item to leave.',
    defaultInput: '4, 7, 2, 9, 1', inputLabel: 'Values to push (1–9 numbers)',
  },
  {
    id: 'queues', title: 'Queues', short: 'FIFO enqueue and dequeue with front and rear pointers.',
    description: 'Enqueue values at the rear, then dequeue from the front. Front leaves first, rear joins last.',
    defaultInput: '4, 7, 2, 9, 1', inputLabel: 'Values to enqueue (1–9 numbers)',
  },
  {
    id: 'hash-tables', title: 'Hash Tables', short: 'Hash, bucket, and chain collisions.',
    description: 'Keys are hashed with key % 7 into buckets. Collisions chain in the same bucket; a lookup scans that chain.',
    defaultInput: '12, 5, 19, 7, 25, 33, 14', inputLabel: 'Keys to insert (1–10 integers)',
  },
  {
    id: 'binary-trees', title: 'Binary Trees', short: 'Level-order construction and BFS traversal.',
    description: 'Build the tree from a level-order array (use null for gaps), then traverse it breadth-first with a queue.',
    defaultInput: '1, 2, 3, 4, 5, null, 6, 7', inputLabel: 'Level-order values (numbers or null)',
  },
  {
    id: 'bst', title: 'Binary Search Trees', short: 'Insert values while following comparisons.',
    description: 'Insert each value from the root: smaller goes left, larger goes right. The highlighted path shows every comparison.',
    defaultInput: '5, 3, 8, 1, 4, 7, 9, 2, 6', inputLabel: 'Values to insert (2–9 distinct integers)',
  },
  {
    id: 'heaps', title: 'Heaps', short: 'Min-heap insertion with bubble-up swaps.',
    description: 'Append each value at the next array slot, then swap it upward with its parent until the min-heap order is restored.',
    defaultInput: '5, 3, 8, 1, 9, 2, 7', inputLabel: 'Values to insert (1–10 integers)',
  },
  {
    id: 'graphs', title: 'Graphs', short: 'BFS and DFS on an undirected graph.',
    description: 'Enter edges as A-B pairs. Traversal shows the active node, the frontier (queue or stack), and the visit order.',
    defaultInput: 'A-B, A-C, B-D, C-D, D-E, E-F, C-G', inputLabel: 'Edges as X-Y pairs, comma separated',
    options: [{ value: 'bfs', label: 'Breadth-first search (queue)' }, { value: 'dfs', label: 'Depth-first search (stack)' }],
    defaultOption: 'bfs',
  },
  {
    id: 'sorting', title: 'Sorting', short: 'Bubble, selection, and insertion sort step by step.',
    description: 'Compare and swap adjacent values. The green region is final; amber marks the items being compared.',
    defaultInput: '5, 2, 9, 1, 5, 6, 3', inputLabel: 'Numbers to sort (2–10 integers)',
    options: [{ value: 'bubble', label: 'Bubble sort' }, { value: 'selection', label: 'Selection sort' }, { value: 'insertion', label: 'Insertion sort' }],
    defaultOption: 'bubble',
  },
  {
    id: 'searching', title: 'Searching', short: 'Binary search narrowing a sorted range.',
    description: 'Watch lo, hi, and mid move. Dimmed cells are outside the search range and can never contain the target.',
    defaultInput: '1, 3, 5, 7, 9, 11, 13, 15', inputLabel: 'Sorted numbers (2–12 integers, ascending)',
    targetLabel: 'Target value', defaultTarget: '11',
  },
  {
    id: 'recursion', title: 'Recursion', short: 'Call stack and unwinding for factorial.',
    description: 'Each recursive call waits on a stack frame. When the base case returns, frames unwind one by one with their results.',
    defaultInput: '5', inputLabel: 'n (integer 1–8)',
  },
  {
    id: 'backtracking', title: 'Backtracking', short: 'Include / exclude decision tree for subsets.',
    description: 'Follow the path, choose to include or exclude each value, record complete subsets, and see the path restore as recursion returns.',
    defaultInput: '1, 2, 3', inputLabel: 'Distinct values (2–4 integers)',
  },
  {
    id: 'dynamic-programming', title: 'Dynamic Programming', short: 'Coin change table, amount by amount.',
    description: 'dp[a] is the fewest coins needed for amount a using coins 1, 3, and 4. Watch each candidate improve the cell.',
    defaultInput: '11', inputLabel: 'Target amount (integer 1–15)',
  },
];

export interface VisualStep {
  title: string;
  detail: string;
  data: unknown;
}

export interface BuildResult {
  steps: VisualStep[];
  error?: string;
}

/* ------------------------------ data shapes ------------------------------ */

export interface ArrayData { cells: number[]; current: number | null; best: number | null; done: number[]; maxValue: number | null }
export interface ListData {
  mode: 'reverse' | 'middle' | 'delete';
  nodes: { id: number; value: number | string; next: number | null; removed?: boolean; dummy?: boolean }[];
  head: number | null; prev: number | null; current: number | null; next?: number | null; slow?: number | null; fast?: number | null;
  result: string; target?: number;
}
export interface StackData { cells: number[]; top: number; action: 'push' | 'pop' | 'done'; value: number | null }
export interface QueueData { cells: number[]; action: 'enqueue' | 'dequeue' | 'done'; value: number | null }
export interface HashData { buckets: number[][]; activeBucket: number | null; activeKey: number | null; collision: boolean; phase: 'insert' | 'lookup' | 'done'; chainIndex?: number }
export interface TreeData { nodes: { id: number; value: number; left: number | null; right: number | null }[]; root: number | null; current: number | null; path: number[]; visited: number[]; frontier: number[]; output: number[] }
export interface HeapData { cells: number[]; active: number | null; parent: number | null; swapped: boolean; action: string }
export interface GraphData { nodes: string[]; edges: { from: string; to: string }[]; tones: Record<string, 'default' | 'active' | 'visited' | 'frontier'>; current: string | null; output: string[]; frontier: string[]; mode: 'bfs' | 'dfs' }
export interface SortData { cells: number[]; compare: number[]; sorted: number[]; action: string; minIndex?: number; keyValue?: number }
export interface SearchData { cells: number[]; lo: number; hi: number; mid: number | null; target: number; found: boolean; eliminated: number[]; done: boolean; action: string }
export interface RecursionData { stack: { label: string; note: string }[]; phase: 'call' | 'return' | 'done'; result: number | null }
export interface BacktrackData { path: number[]; results: number[][]; index: number; action: string; actionKind: 'include' | 'exclude' | 'record'; remaining: number[] }
export interface DpData { cells: (number | string)[]; current: number | null; coin: number | null; candidate: number | null; improved: boolean; done: boolean; target: number }

/* -------------------------------- helpers -------------------------------- */

function parseNumbers(input: string): { values: number[]; error?: string } {
  const tokens = input.split(/[,\s]+/).map((token) => token.trim()).filter(Boolean);
  if (tokens.length === 0) return { values: [], error: 'Enter at least one number.' };
  const values: number[] = [];
  for (const token of tokens) {
    if (!/^-?\d+$/.test(token)) return { values: [], error: `"${token}" is not a whole number. Use digits separated by commas.` };
    values.push(Number(token));
  }
  return { values };
}

function checkLength(count: number, min: number, max: number, noun: string): string | undefined {
  if (count < min) return `Enter at least ${min} ${noun}.`;
  if (count > max) return `Use at most ${max} ${noun} so the visualization stays readable.`;
  return undefined;
}

function cloneNodes<T extends object>(nodes: T[]): T[] {
  return nodes.map((node) => ({ ...node }));
}

const fmt = (value: number | null | undefined): string => (value === null || value === undefined ? '—' : String(value));

/* -------------------------------- builders -------------------------------- */

function buildArrays(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 1, 12, 'numbers');
  if (lengthError) return { steps: [], error: lengthError };
  const steps: VisualStep[] = [];
  let best = 0;
  steps.push({
    title: 'Start traversal', detail: `best = index 0 (value ${values[0]}). The array is scanned once from left to right.`,
    data: { cells: [...values], current: 0, best: 0, done: [], maxValue: values[0] } satisfies ArrayData,
  });
  for (let i = 1; i < values.length; i += 1) {
    const previousBest = best;
    const improved = values[i] > values[best];
    if (improved) best = i;
    steps.push({
      title: improved ? `New maximum at index ${i}` : `Index ${i}: not larger`,
      detail: improved ? `${values[i]} > ${values[previousBest]} — update best to index ${i}.` : `${values[i]} is not greater than the current best ${values[best]}, so best stays at index ${best}.`,
      data: { cells: [...values], current: i, best, done: Array.from({ length: i }, (_, index) => index), maxValue: values[best] } satisfies ArrayData,
    });
  }
  steps.push({
    title: 'Done', detail: `The maximum is ${values[best]} at index ${best}. Every element was inspected once: O(n).`,
    data: { cells: [...values], current: null, best, done: values.map((_, index) => index), maxValue: values[best] } satisfies ArrayData,
  });
  return { steps };
}

function buildLinkedList(input: string, option: string, targetRaw: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 1, 8, 'nodes');
  if (lengthError) return { steps: [], error: lengthError };
  const mode = option === 'middle' || option === 'delete' ? option : 'reverse';
  const steps: VisualStep[] = [];

  if (mode === 'middle') {
    const nodes = values.map((value, index) => ({ id: index, value, next: index + 1 < values.length ? index + 1 : null }));
    let slow = 0;
    let fast: number | null = 0;
    steps.push({
      title: 'Start fast and slow at head', detail: 'slow moves 1 step per round; fast moves 2. When fast cannot move two steps, slow is at the middle.',
      data: { mode, nodes: cloneNodes(nodes), head: 0, prev: null, current: 0, slow, fast, result: '' } satisfies ListData,
    });
    while (fast !== null && nodes[fast].next !== null) {
      slow = nodes[slow].next as number;
      const first = nodes[fast].next as number;
      fast = nodes[first].next;
      steps.push({
        title: `Advance: slow → node ${nodes[slow].id + 1}, fast → ${fast === null ? 'null' : `node ${fast + 1}`}`,
        detail: fast === null ? 'fast fell off the end. slow is the middle (second middle for even-length lists).' : `${values.length} nodes: slow moved ${slow} step(s) from the head.`,
        data: { mode, nodes: cloneNodes(nodes), head: 0, prev: null, current: slow, slow, fast, result: '' } satisfies ListData,
      });
    }
    steps.push({
      title: `Middle found: node with value ${values[slow]}`, detail: `Return the node at index ${slow} (value ${values[slow]}). One pass, O(1) extra space.`,
      data: { mode, nodes: cloneNodes(nodes), head: 0, prev: null, current: slow, slow, fast, result: `middle = ${values[slow]}` } satisfies ListData,
    });
    return { steps };
  }

  if (mode === 'delete') {
    const { values: targets, error: targetError } = parseNumbers(targetRaw || '3');
    if (targetError) return { steps: [], error: targetError };
    const target = targets[0];
    const nodes: { id: number; value: number | string; next: number | null; removed?: boolean; dummy?: boolean }[] = [
      { id: 0, value: 'dummy', next: 1, dummy: true },
      ...values.map((value, index) => ({ id: index + 1, value, next: index + 2 <= values.length ? index + 2 : null, removed: false })),
    ];
    let prev = 0;
    let current: number | null = nodes[prev].next;
    steps.push({
      title: 'Create a dummy node', detail: 'dummy.next points to the head. Now deleting the head is the same as deleting any other node: prev always exists.',
      data: { mode, nodes: cloneNodes(nodes), head: 0, prev, current, target, result: '' } satisfies ListData,
    });
    let removedAny = false;
    while (current !== null) {
      if (nodes[current].value === target) {
        const nextId = nodes[current].next;
        nodes[prev].next = nextId;
        nodes[current].removed = true;
        removedAny = true;
        steps.push({
          title: `Delete node with value ${target}`, detail: `prev (${nodes[prev].value}) now points to ${nextId === null ? 'null' : `node ${nodes[nextId].value}`}. The removed node is detached.`,
          data: { mode, nodes: cloneNodes(nodes), head: 0, prev, current, next: nextId, target, result: '' } satisfies ListData,
        });
        current = nextId;
      } else {
        steps.push({
          title: `Compare ${nodes[current].value} with ${target}`, detail: `${nodes[current].value} ≠ ${target}, so advance both pointers: prev = current, current = current.next.`,
          data: { mode, nodes: cloneNodes(nodes), head: 0, prev, current, next: nodes[current].next, target, result: '' } satisfies ListData,
        });
        const nextId = nodes[current].next;
        prev = current;
        current = nextId;
      }
    }
    steps.push({
      title: 'Return dummy.next', detail: removedAny ? 'All matching nodes are gone. dummy.next is the real head.' : `No node had value ${target}; the list is unchanged. dummy.next is the original head.`,
      data: { mode, nodes: cloneNodes(nodes), head: 0, prev, current: null, target, result: 'return dummy.next' } satisfies ListData,
    });
    return { steps };
  }

  // Reverse the list in place.
  const nodes = values.map((value, index) => ({ id: index, value, next: index + 1 < values.length ? index + 1 : null }));
  let prev: number | null = null;
  let current: number | null = 0;
  steps.push({
    title: 'Start with prev = null, current = head', detail: 'prev is the already-reversed part. current is the node whose pointer we are about to flip.',
    data: { mode, nodes: cloneNodes(nodes), head: 0, prev, current, result: '' } satisfies ListData,
  });
  while (current !== null) {
    const nextId: number | null = nodes[current].next;
    nodes[current].next = prev;
    steps.push({
      title: `Flip node ${current + 1}.next → ${prev === null ? 'null' : `node ${prev + 1}`}`,
      detail: `Save next = ${nextId === null ? 'null' : `node ${nextId + 1}`}, then set current.next to prev. The pointer has been reversed.`,
      data: { mode, nodes: cloneNodes(nodes), head: null, prev, current, next: nextId, result: '' } satisfies ListData,
    });
    prev = current;
    current = nextId;
    steps.push({
      title: 'Advance both pointers', detail: `prev = node ${prev + 1}; current = ${current === null ? 'null' : `node ${current + 1}`}. ${current === null ? 'The loop is finished.' : 'Repeat for the next node.'}`,
      data: { mode, nodes: cloneNodes(nodes), head: null, prev, current, next: current === null ? null : nodes[current].next, result: '' } satisfies ListData,
    });
  }
  steps.push({
    title: 'Return prev as the new head', detail: `prev is node ${(prev ?? 0) + 1} (value ${values[prev ?? 0]}). Its next chain now follows the reversed order.`,
    data: { mode, nodes: cloneNodes(nodes), head: prev, prev, current: null, result: 'return prev' } satisfies ListData,
  });
  return { steps };
}

function buildStacks(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 1, 9, 'numbers');
  if (lengthError) return { steps: [], error: lengthError };
  const steps: VisualStep[] = [];
  let stack: number[] = [];
  steps.push({ title: 'Empty stack', detail: 'top = -1. A stack removes the most recently added item first (LIFO).', data: { cells: [], top: -1, action: 'done', value: null } satisfies StackData });
  for (const value of values) {
    stack = [...stack, value];
    steps.push({ title: `Push ${value}`, detail: `Place ${value} on top. The new top index is ${stack.length - 1}.`, data: { cells: [...stack], top: stack.length - 1, action: 'push', value } satisfies StackData });
  }
  while (stack.length > 0) {
    const topValue = stack[stack.length - 1];
    stack = stack.slice(0, -1);
    steps.push({
      title: `Pop ${topValue}`, detail: stack.length > 0 ? `${topValue} leaves from the top. The new top is ${stack[stack.length - 1]} at index ${stack.length - 1}.` : `${topValue} leaves from the top. The stack is empty: top = -1.`,
      data: { cells: [...stack], top: stack.length - 1, action: 'pop', value: topValue } satisfies StackData,
    });
  }
  steps.push({ title: 'Stack empty', detail: 'Every push is matched by one pop. Total work is O(n) for n items.', data: { cells: [], top: -1, action: 'done', value: null } satisfies StackData });
  return { steps };
}

function buildQueues(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 1, 9, 'numbers');
  if (lengthError) return { steps: [], error: lengthError };
  const steps: VisualStep[] = [];
  let queue: number[] = [];
  steps.push({ title: 'Empty queue', detail: 'front and rear are both empty. A queue removes the oldest item first (FIFO).', data: { cells: [], action: 'done', value: null } satisfies QueueData });
  for (const value of values) {
    queue = [...queue, value];
    steps.push({ title: `Enqueue ${value}`, detail: `${value} joins at the rear. front = 0, rear = ${queue.length - 1}.`, data: { cells: [...queue], action: 'enqueue', value } satisfies QueueData });
  }
  const dequeued = Math.max(1, Math.floor(values.length / 2));
  for (let count = 0; count < dequeued; count += 1) {
    const value = queue[0];
    queue = queue.slice(1);
    steps.push({
      title: `Dequeue ${value}`, detail: queue.length > 0 ? `${value} leaves from the front. ${queue[0]} is now at the front; rear stays index ${queue.length - 1}.` : `${value} leaves from the front. The queue is empty.`,
      data: { cells: [...queue], action: 'dequeue', value } satisfies QueueData,
    });
  }
  if (queue.length > 0) {
    const value = 99;
    queue = [...queue, value];
    steps.push({ title: `Enqueue ${value}`, detail: 'New items always join at the rear, behind everything still waiting.', data: { cells: [...queue], action: 'enqueue', value } satisfies QueueData });
  }
  steps.push({ title: 'Done', detail: 'Each item was enqueued once and dequeued at most once: O(n) total.', data: { cells: [...queue], action: 'done', value: null } satisfies QueueData });
  return { steps };
}

function buildHash(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 1, 10, 'keys');
  if (lengthError) return { steps: [], error: lengthError };
  const size = 7;
  const buckets: number[][] = Array.from({ length: size }, () => []);
  const steps: VisualStep[] = [];
  steps.push({ title: 'Empty hash table', detail: `Seven buckets. The hash function is key % ${size}; keys with the same remainder collide and form a chain.`, data: { buckets: buckets.map((bucket) => [...bucket]), activeBucket: null, activeKey: null, collision: false, phase: 'insert' } satisfies HashData });
  for (const key of values) {
    const bucket = ((key % size) + size) % size;
    const collision = buckets[bucket].length > 0;
    buckets[bucket].push(key);
    steps.push({
      title: `Insert ${key} → bucket ${bucket}`, detail: collision ? `${key} % ${size} = ${bucket}. Bucket ${bucket} already holds [${buckets[bucket].slice(0, -1).join(', ')}], so ${key} is chained at the end: a collision.` : `${key} % ${size} = ${bucket}. Bucket ${bucket} was empty, so ${key} goes in with no collision.`,
      data: { buckets: buckets.map((item) => [...item]), activeBucket: bucket, activeKey: key, collision, phase: 'insert' } satisfies HashData,
    });
  }
  const lookupKey = values[Math.floor(values.length / 2)];
  const lookupBucket = ((lookupKey % size) + size) % size;
  steps.push({ title: `Lookup ${lookupKey}`, detail: `Hash ${lookupKey} % ${size} = ${lookupBucket}. Go directly to bucket ${lookupBucket}; average O(1) bucket access.`, data: { buckets: buckets.map((bucket) => [...bucket]), activeBucket: lookupBucket, activeKey: lookupKey, collision: buckets[lookupBucket].length > 1, phase: 'lookup', chainIndex: 0 } satisfies HashData });
  buckets[lookupBucket].forEach((key, index) => {
    steps.push({
      title: key === lookupKey ? `Found ${lookupKey}` : `Compare chain node ${key}`, detail: key === lookupKey ? `Chain index ${index} equals ${lookupKey}. Return True.` : `${key} ≠ ${lookupKey}, move to the next node in the chain.`,
      data: { buckets: buckets.map((bucket) => [...bucket]), activeBucket: lookupBucket, activeKey: lookupKey, collision: buckets[lookupBucket].length > 1, phase: 'lookup', chainIndex: index } satisfies HashData,
    });
  });
  steps.push({ title: 'Done', detail: 'Insert and lookup are O(1) on average. A long collision chain can make lookup O(n).', data: { buckets: buckets.map((bucket) => [...bucket]), activeBucket: null, activeKey: null, collision: false, phase: 'done' } satisfies HashData });
  return { steps };
}

interface TreeNodeRaw { id: number; value: number; left: number | null; right: number | null }

function cloneTree(nodes: TreeNodeRaw[]): TreeNodeRaw[] {
  return nodes.map((node) => ({ ...node }));
}

function buildTreeFromLevel(input: string): { nodes: TreeNodeRaw[]; root: number | null; error?: string } {
  const tokens = input.split(/[,\s]+/).map((token) => token.trim()).filter(Boolean);
  if (tokens.length === 0) return { nodes: [], root: null, error: 'Enter level-order values, for example: 1, 2, 3, null, 4' };
  if (tokens.length > 15) return { nodes: [], root: null, error: 'Use at most 15 tokens so the tree stays readable.' };
  const parsed: (number | null)[] = [];
  for (const token of tokens) {
    if (token === 'null' || token === 'None' || token === 'N' || token === '#') {
      parsed.push(null);
    } else if (/^-?\d+$/.test(token)) {
      parsed.push(Number(token));
    } else {
      return { nodes: [], root: null, error: `"${token}" is not a number or null.` };
    }
  }
  if (parsed[0] === null) return { nodes: [], root: null, error: 'The first level-order value (the root) must be a number.' };
  const nodes: TreeNodeRaw[] = [{ id: 0, value: parsed[0] as number, left: null, right: null }];
  const queue: number[] = [0];
  let cursor = 1;
  while (queue.length > 0 && cursor < parsed.length) {
    const parentId = queue.shift() as number;
    const leftValue = parsed[cursor];
    cursor += 1;
    if (leftValue !== null && leftValue !== undefined) {
      const id = nodes.length;
      nodes.push({ id, value: leftValue, left: null, right: null });
      nodes[parentId].left = id;
      queue.push(id);
    }
    if (cursor >= parsed.length) break;
    const rightValue = parsed[cursor];
    cursor += 1;
    if (rightValue !== null && rightValue !== undefined) {
      const id = nodes.length;
      nodes.push({ id, value: rightValue, left: null, right: null });
      nodes[parentId].right = id;
      queue.push(id);
    }
  }
  return { nodes, root: 0 };
}

function buildBinaryTree(input: string): BuildResult {
  const { nodes, root, error } = buildTreeFromLevel(input);
  if (error || root === null) return { steps: [], error: error ?? 'Could not build the tree.' };
  const steps: VisualStep[] = [];
  const queue: number[] = [root];
  const visited: number[] = [];
  const output: number[] = [];
  steps.push({ title: 'Start BFS', detail: `Put the root (${nodes[root].value}) in the queue. BFS processes nodes level by level.`, data: { nodes: cloneTree(nodes), root, current: null, path: [], visited: [], frontier: [...queue], output: [] } satisfies TreeData });
  while (queue.length > 0) {
    const id = queue.shift() as number;
    const node = nodes[id];
    visited.push(id);
    output.push(node.value);
    const children = [node.left, node.right].filter((child): child is number => child !== null);
    queue.push(...children);
    steps.push({
      title: `Visit ${node.value}`, detail: `Remove ${node.value} from the queue and record it. ${children.length > 0 ? `Enqueue its children: ${children.map((child) => nodes[child].value).join(', ')}.` : 'It has no children to enqueue.'}`,
      data: { nodes: cloneTree(nodes), root, current: id, path: [], visited: [...visited], frontier: [...queue], output: [...output] } satisfies TreeData,
    });
  }
  steps.push({ title: 'Traversal complete', detail: `Level-order output: [${output.join(', ')}]. Each node enters and leaves the queue once: O(n).`, data: { nodes: cloneTree(nodes), root, current: null, path: [], visited: [...visited], frontier: [], output: [...output] } satisfies TreeData });
  return { steps };
}

function buildBst(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 2, 9, 'values');
  if (lengthError) return { steps: [], error: lengthError };
  if (new Set(values).size !== values.length) return { steps: [], error: 'Use distinct values: duplicates need an extra rule in a BST.' };
  const nodes: TreeNodeRaw[] = [{ id: 0, value: values[0], left: null, right: null }];
  const steps: VisualStep[] = [{
    title: `Insert ${values[0]} as the root`, detail: 'The first value becomes the root of the BST.',
    data: { nodes: cloneTree(nodes), root: 0, current: 0, path: [0], visited: [], frontier: [], output: [] } satisfies TreeData,
  }];
  for (let index = 1; index < values.length; index += 1) {
    const value = values[index];
    let current = 0;
    const path: number[] = [0];
    const comparisons: string[] = [];
    while (true) {
      const node = nodes[current];
      if (value < node.value) {
        comparisons.push(`${value} < ${node.value} → left`);
        if (node.left === null) {
          const id = nodes.length;
          nodes.push({ id, value, left: null, right: null });
          node.left = id;
          path.push(id);
          steps.push({ title: `Insert ${value}`, detail: `${comparisons.join('; ')}. Left is empty, so ${value} becomes the left child of ${node.value}.`, data: { nodes: cloneTree(nodes), root: 0, current: id, path: [...path], visited: [], frontier: [], output: [] } satisfies TreeData });
          break;
        }
        current = node.left;
        path.push(current);
      } else {
        comparisons.push(`${value} > ${node.value} → right`);
        if (node.right === null) {
          const id = nodes.length;
          nodes.push({ id, value, left: null, right: null });
          node.right = id;
          path.push(id);
          steps.push({ title: `Insert ${value}`, detail: `${comparisons.join('; ')}. Right is empty, so ${value} becomes the right child of ${node.value}.`, data: { nodes: cloneTree(nodes), root: 0, current: id, path: [...path], visited: [], frontier: [], output: [] } satisfies TreeData });
          break;
        }
        current = node.right;
        path.push(current);
      }
    }
  }
  steps.push({ title: 'BST built', detail: `Inserted [${values.join(', ')}]. Inorder traversal would visit the values in sorted order; search, insert, and delete cost O(h).`, data: { nodes: cloneTree(nodes), root: 0, current: null, path: [], visited: [], frontier: [], output: [] } satisfies TreeData });
  return { steps };
}

function buildHeaps(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 1, 10, 'numbers');
  if (lengthError) return { steps: [], error: lengthError };
  const heap: number[] = [];
  const steps: VisualStep[] = [];
  steps.push({ title: 'Empty min-heap', detail: 'Children live at indices 2i + 1 and 2i + 2; the parent of i is (i - 1) // 2. The smallest value stays at index 0.', data: { cells: [], active: null, parent: null, swapped: false, action: 'empty' } satisfies HeapData });
  for (const value of values) {
    heap.push(value);
    let index = heap.length - 1;
    steps.push({ title: `Append ${value} at index ${index}`, detail: `Put ${value} in the next free array slot, then bubble up while it is smaller than its parent.`, data: { cells: [...heap], active: index, parent: index > 0 ? Math.floor((index - 1) / 2) : null, swapped: false, action: 'append' } satisfies HeapData });
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (heap[parent] <= heap[index]) {
        steps.push({ title: `Heap property holds at index ${index}`, detail: `Parent ${heap[parent]} ≤ ${heap[index]}, so no swap is needed. Insertion is complete.`, data: { cells: [...heap], active: index, parent, swapped: false, action: 'stop' } satisfies HeapData });
        break;
      }
      steps.push({ title: `Compare ${heap[index]} with parent ${heap[parent]}`, detail: `${heap[index]} < ${heap[parent]}, so the min-heap property is broken. Swap child and parent.`, data: { cells: [...heap], active: index, parent, swapped: true, action: 'compare' } satisfies HeapData });
      [heap[index], heap[parent]] = [heap[parent], heap[index]];
      index = parent;
      steps.push({ title: `Swap → ${heap[index]} bubbles up to index ${index}`, detail: index === 0 ? 'It reached the root, so insertion is complete.' : `Continue comparing ${heap[index]} with its new parent at index ${Math.floor((index - 1) / 2)}.`, data: { cells: [...heap], active: index, parent: index > 0 ? Math.floor((index - 1) / 2) : null, swapped: true, action: 'swap' } satisfies HeapData });
    }
  }
  steps.push({ title: 'Min-heap built', detail: `Array: [${heap.join(', ')}]. The minimum ${heap[0]} is at index 0; every parent is ≤ its children.`, data: { cells: [...heap], active: 0, parent: null, swapped: false, action: 'done' } satisfies HeapData });
  return { steps };
}

function parseEdges(input: string): { nodes: string[]; edges: { from: string; to: string }[]; error?: string } {
  const parts = input.split(',').map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) return { nodes: [], edges: [], error: 'Enter at least one edge, for example: A-B, B-C' };
  if (parts.length > 14) return { nodes: [], edges: [], error: 'Use at most 14 edges so the graph stays readable.' };
  const nodes: string[] = [];
  const edges: { from: string; to: string }[] = [];
  const seenEdges = new Set<string>();
  for (const part of parts) {
    const match = /^([A-Za-z0-9]+)\s*-\s*([A-Za-z0-9]+)$/.exec(part);
    if (!match) return { nodes: [], edges: [], error: `"${part}" is not an edge. Use X-Y, for example A-B.` };
    const [, from, to] = match;
    if (from === to) return { nodes: [], edges: [], error: `Self-loop "${part}" is not supported here.` };
    for (const node of [from, to]) if (!nodes.includes(node)) nodes.push(node);
    const key = [from, to].sort().join('|');
    if (!seenEdges.has(key)) {
      seenEdges.add(key);
      edges.push({ from, to });
    }
  }
  if (nodes.length > 10) return { nodes: [], edges: [], error: 'Use at most 10 different nodes.' };
  return { nodes, edges };
}

function buildGraph(input: string, option: string): BuildResult {
  const { nodes, edges, error } = parseEdges(input);
  if (error) return { steps: [], error };
  const mode: 'bfs' | 'dfs' = option === 'dfs' ? 'dfs' : 'bfs';
  const adjacency: Record<string, string[]> = {};
  for (const node of nodes) adjacency[node] = [];
  for (const edge of edges) {
    adjacency[edge.from].push(edge.to);
    adjacency[edge.to].push(edge.from);
  }
  for (const node of nodes) adjacency[node].sort();
  const start = nodes[0];
  const tones: Record<string, 'default' | 'active' | 'visited' | 'frontier'> = {};
  for (const node of nodes) tones[node] = 'default';
  const steps: VisualStep[] = [];
  const output: string[] = [];
  const frontier: string[] = [start];
  tones[start] = 'frontier';
  steps.push({
    title: `Start ${mode.toUpperCase()} at ${start}`, detail: mode === 'bfs' ? `${start} enters the queue. BFS explores nodes in order of distance from the start.` : `${start} enters the stack. DFS goes as deep as possible along one path first.`,
    data: { nodes: [...nodes], edges: edges.map((edge) => ({ ...edge })), tones: { ...tones }, current: null, output: [], frontier: [...frontier], mode } satisfies GraphData,
  });
  while (frontier.length > 0) {
    const node = mode === 'bfs' ? (frontier.shift() as string) : (frontier.pop() as string);
    tones[node] = 'active';
    output.push(node);
    const neighbours = adjacency[node].filter((neighbour) => tones[neighbour] === 'default');
    if (mode === 'bfs') {
      for (const neighbour of neighbours) {
        tones[neighbour] = 'frontier';
        frontier.push(neighbour);
      }
    } else {
      for (const neighbour of [...neighbours].reverse()) {
        tones[neighbour] = 'frontier';
        frontier.push(neighbour);
      }
    }
    steps.push({
      title: `Visit ${node}`, detail: `${node} is removed from the ${mode === 'bfs' ? 'queue' : 'stack'} and added to the visit order. ${neighbours.length > 0 ? `Unvisited neighbours ${neighbours.join(', ')} are added to the ${mode === 'bfs' ? 'rear' : 'top'}.` : 'It has no unvisited neighbours.'}`,
      data: { nodes: [...nodes], edges: edges.map((edge) => ({ ...edge })), tones: { ...tones }, current: node, output: [...output], frontier: [...frontier], mode } satisfies GraphData,
    });
    tones[node] = 'visited';
  }
  steps.push({
    title: 'Traversal complete', detail: `${mode.toUpperCase()} order: ${output.join(' → ')}. Every edge is inspected at most twice: O(V + E).`,
    data: { nodes: [...nodes], edges: edges.map((edge) => ({ ...edge })), tones: { ...tones }, current: null, output: [...output], frontier: [], mode } satisfies GraphData,
  });
  return { steps };
}

function buildSorting(input: string, option: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 2, 10, 'numbers');
  if (lengthError) return { steps: [], error: lengthError };
  const cells = [...values];
  const steps: VisualStep[] = [];
  const sorted = new Set<number>();
  const algorithm = option === 'selection' || option === 'insertion' ? option : 'bubble';
  const push = (title: string, detail: string, compare: number[], action: string, extra: Partial<SortData> = {}) => {
    steps.push({ title, detail, data: { cells: [...cells], compare, sorted: [...sorted].sort((a, b) => a - b), action, ...extra } satisfies SortData });
  };
  push('Initial array', `Run ${algorithm} sort on [${values.join(', ')}]. Compare positions are amber; the green region is final.`, [], 'start');

  if (algorithm === 'bubble') {
    for (let pass = 0; pass < cells.length - 1; pass += 1) {
      let swapped = false;
      for (let j = 0; j < cells.length - 1 - pass; j += 1) {
        const left = cells[j];
        const right = cells[j + 1];
        const swap = left > right;
        push(`Compare ${left} and ${right}`, swap ? `${left} > ${right}: out of order, so swap them.` : `${left} ≤ ${right}: already in order.`, [j, j + 1], 'compare');
        if (swap) {
          [cells[j], cells[j + 1]] = [cells[j + 1], cells[j]];
          swapped = true;
          push(`Swap ${left} ↔ ${right}`, `${right} moves left and ${left} moves right.`, [j, j + 1], 'swap');
        }
      }
      sorted.add(cells.length - 1 - pass);
      push(`End of pass ${pass + 1}`, `The largest remaining value, ${cells[cells.length - 1 - pass]}, is fixed at index ${cells.length - 1 - pass}.`, [], 'done');
      if (!swapped) {
        for (let k = 0; k < cells.length; k += 1) sorted.add(k);
        push('No swaps in this pass', 'The array is already sorted, so bubble sort stops early.', [], 'done');
        break;
      }
    }
    for (let k = 0; k < cells.length; k += 1) sorted.add(k);
  } else if (algorithm === 'selection') {
    for (let i = 0; i < cells.length - 1; i += 1) {
      let minIndex = i;
      push(`Start position ${i}`, `Assume ${cells[i]} is the minimum of the unsorted suffix.`, [i], 'start', { minIndex });
      for (let j = i + 1; j < cells.length; j += 1) {
        const smaller = cells[j] < cells[minIndex];
        push(`Compare ${cells[j]} with current minimum ${cells[minIndex]}`, smaller ? `${cells[j]} < ${cells[minIndex]}, so ${cells[j]} becomes the new minimum.` : `${cells[j]} ≥ ${cells[minIndex]}, keep the current minimum.`, [j, minIndex], 'compare', { minIndex: smaller ? j : minIndex });
        if (smaller) minIndex = j;
      }
      if (minIndex !== i) {
        const before = cells[i];
        [cells[i], cells[minIndex]] = [cells[minIndex], cells[i]];
        push(`Swap minimum ${cells[i]} into position ${i}`, `${before} moves to index ${minIndex}.`, [i, minIndex], 'swap');
      } else {
        push(`${cells[i]} stays at position ${i}`, 'The smallest remaining value was already in place.', [i], 'done');
      }
      sorted.add(i);
    }
    for (let k = 0; k < cells.length; k += 1) sorted.add(k);
  } else {
    sorted.add(0);
    for (let i = 1; i < cells.length; i += 1) {
      const key = cells[i];
      let j = i - 1;
      push(`Pick up ${key} at index ${i}`, `${cells.slice(0, i).join(', ')} is sorted. Insert ${key} into its correct place.`, [i], 'start', { keyValue: key });
      while (j >= 0 && cells[j] > key) {
        push(`Shift ${cells[j]} right`, `${cells[j]} > ${key}, so shift ${cells[j]} from index ${j} to ${j + 1}.`, [j, j + 1], 'shift', { keyValue: key });
        cells[j + 1] = cells[j];
        j -= 1;
      }
      cells[j + 1] = key;
      push(`Place ${key} at index ${j + 1}`, `${key} is now in order; the sorted prefix has length ${i + 1}.`, [j + 1], 'place', { keyValue: key });
      sorted.add(i);
    }
    for (let k = 0; k < cells.length; k += 1) sorted.add(k);
  }
  push('Sorted', `[${cells.join(', ')}] is fully sorted. Comparison sorts like these do O(n²) comparisons in the worst case.`, [], 'done');
  return { steps };
}

function buildSearching(input: string, _option: string, targetRaw: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 2, 12, 'numbers');
  if (lengthError) return { steps: [], error: lengthError };
  for (let i = 1; i < values.length; i += 1) {
    if (values[i] < values[i - 1]) return { steps: [], error: 'Binary search needs sorted input. Sort the numbers in ascending order.' };
  }
  const { values: targets, error: targetError } = parseNumbers(targetRaw || '11');
  if (targetError) return { steps: [], error: targetError };
  const target = targets[0];
  let lo = 0;
  let hi = values.length - 1;
  const steps: VisualStep[] = [];
  let eliminated: number[] = [];
  const snapshot = (mid: number | null, found: boolean, done: boolean, action: string): SearchData => ({ cells: [...values], lo, hi, mid, target, found, eliminated: [...eliminated], done, action });
  steps.push({ title: 'Set the search range', detail: `lo = 0, hi = ${hi}. Only indices in [lo, hi] can contain ${target}; everything else is dimmed.`, data: snapshot(null, false, false, 'start') });
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (values[mid] === target) {
      steps.push({ title: `Found ${target} at index ${mid}`, detail: `nums[${mid}] = ${values[mid]} equals the target. Binary search used at most ⌈log₂ n⌉ + 1 comparisons.`, data: snapshot(mid, true, true, 'found') });
      return { steps };
    }
    if (values[mid] < target) {
      steps.push({ title: `mid = ${mid}: ${values[mid]} < ${target}`, detail: `The left half, indices ${lo}..${mid}, is too small. Move lo to ${mid + 1}.`, data: snapshot(mid, false, false, 'compare') });
      eliminated = eliminated.concat(Array.from({ length: mid - lo + 1 }, (_, index) => lo + index));
      lo = mid + 1;
    } else {
      steps.push({ title: `mid = ${mid}: ${values[mid]} > ${target}`, detail: `The right half, indices ${mid}..${hi}, is too large. Move hi to ${mid - 1}.`, data: snapshot(mid, false, false, 'compare') });
      eliminated = eliminated.concat(Array.from({ length: hi - mid + 1 }, (_, index) => mid + index));
      hi = mid - 1;
    }
    steps.push({ title: `New range [${lo}, ${hi}]`, detail: lo > hi ? 'The range is empty. The target is not in the array.' : `Discard the half that cannot contain ${target} and repeat on the remaining ${hi - lo + 1} values.`, data: snapshot(null, false, false, 'narrow') });
  }
  steps.push({ title: `${target} is not present`, detail: `lo (${lo}) passed hi (${hi}). Return -1. In the worst case binary search takes O(log n) time.`, data: snapshot(null, false, true, 'missing') });
  return { steps };
}

function buildRecursion(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  if (values.length !== 1) return { steps: [], error: 'Enter exactly one whole number for n.' };
  const n = values[0];
  if (n < 1 || n > 8) return { steps: [], error: 'Use n between 1 and 8 so the call stack stays readable.' };
  const steps: VisualStep[] = [];
  const frames: { k: number; note: string }[] = [];
  const snap = (): { label: string; note: string }[] => frames.map((frame) => ({ label: `fact(${frame.k})`, note: frame.note }));
  frames.push({ k: n, note: n === 1 ? 'base case → returns 1' : `waiting for fact(${n - 1})` });
  steps.push({ title: `Call fact(${n})`, detail: `Push a frame for fact(${n}). ${n === 1 ? 'n is 1, the base case returns immediately.' : `It cannot return yet; it needs fact(${n - 1}) first.`}`, data: { stack: snap(), phase: 'call', result: null } satisfies RecursionData });
  if (n > 1) {
    for (let k = n - 1; k >= 2; k -= 1) {
      frames[frames.length - 1].note = `waiting for fact(${k})`;
      frames.push({ k, note: `waiting for fact(${k - 1})` });
      steps.push({ title: `Call fact(${k})`, detail: `fact(${k + 1}) pauses. A new frame for fact(${k}) is pushed. Each frame keeps its own n.`, data: { stack: snap(), phase: 'call', result: null } satisfies RecursionData });
    }
    frames[frames.length - 1].note = 'waiting for fact(1)';
    frames.push({ k: 1, note: 'base case → returns 1' });
    steps.push({ title: 'Base case: fact(1)', detail: 'n = 1, so the recursion stops. fact(1) returns 1 to its caller.', data: { stack: snap(), phase: 'call', result: null } satisfies RecursionData });
  }
  let result = 1;
  if (n === 1) {
    steps.push({ title: 'Return 1', detail: 'fact(1) = 1. The call stack is empty and the answer is 1.', data: { stack: [{ label: 'fact(1)', note: 'returns 1' }], phase: 'done', result: 1 } satisfies RecursionData });
    return { steps };
  }
  // Collapse the base frame, then unwind the waiting callers.
  const base = frames.pop();
  void base;
  frames[frames.length - 1].note = `fact(1) = 1 → computing 2 × 1`;
  result = 2;
  frames[frames.length - 1].note = `returns ${result}`;
  steps.push({ title: `fact(2) returns ${result}`, detail: 'The base result 1 flows into fact(2): 2 × 1 = 2. The fact(2) frame is popped and its caller receives 2.', data: { stack: snap(), phase: 'return', result } satisfies RecursionData });
  // Pop fact(2) and unwind fact(3), fact(4), ... fact(n).
  frames.pop();
  for (let k = 3; k <= n; k += 1) {
    result *= k;
    frames[frames.length - 1].note = `returns ${result}`;
    steps.push({ title: `fact(${k}) returns ${result}`, detail: `fact(${k - 1}) returned ${result / k}; multiply by ${k}: ${result / k} × ${k} = ${result}. Pop this frame and pass ${result} upward.`, data: { stack: snap(), phase: k === n ? 'done' : 'return', result } satisfies RecursionData });
    if (k < n) frames.pop();
  }
  return { steps };
}

function buildBacktracking(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  const lengthError = checkLength(values.length, 2, 4, 'values');
  if (lengthError) return { steps: [], error: lengthError };
  if (new Set(values).size !== values.length) return { steps: [], error: 'Use distinct values so every subset is unique.' };
  const steps: VisualStep[] = [];
  const path: number[] = [];
  const results: number[][] = [];
  const snapshot = (index: number, action: string, actionKind: BacktrackData['actionKind']): BacktrackData => ({
    path: [...path], results: results.map((subset) => [...subset]), index, action, actionKind, remaining: values.slice(index),
  });
  steps.push({ title: 'Start backtracking', detail: `Decision tree for [${values.join(', ')}]. At each index choose include or exclude; at index ${values.length} record the current path.`, data: snapshot(0, 'ready', 'record') });
  const dfs = (index: number) => {
    if (index === values.length) {
      results.push([...path]);
      steps.push({
        title: `Record subset [${path.length ? path.join(', ') : 'empty'}]`, detail: `Reached index ${values.length}. Append a copy of path to the results and return to the caller.`,
        data: { path: [...path], results: results.map((subset) => [...subset]), index, action: 'record', actionKind: 'record', remaining: [] } satisfies BacktrackData,
      });
      return;
    }
    path.push(values[index]);
    steps.push({
      title: `Include ${values[index]}`, detail: `Append ${values[index]} to path, then recurse to index ${index + 1}. Path is now [${path.join(', ')}].`,
      data: snapshot(index, `include ${values[index]}`, 'include'),
    });
    dfs(index + 1);
    path.pop();
    steps.push({
      title: `Undo: remove ${values[index]}`, detail: `Back from the include branch: pop ${values[index]} so path is [${path.length ? path.join(', ') : 'empty'}] again. Now try excluding ${values[index]}.`,
      data: snapshot(index, `exclude ${values[index]}`, 'exclude'),
    });
    dfs(index + 1);
  };
  dfs(0);
  steps.push({ title: 'All subsets found', detail: `${results.length} subsets recorded: ${results.map((subset) => `[${subset.join(',')}]`).join(', ')}. The tree has 2^(n+1) - 1 nodes: O(2ⁿ) time per copy.`, data: { path: [], results: results.map((subset) => [...subset]), index: values.length, action: 'done', actionKind: 'record', remaining: [] } satisfies BacktrackData });
  return { steps };
}

function buildDp(input: string): BuildResult {
  const { values, error } = parseNumbers(input);
  if (error) return { steps: [], error };
  if (values.length !== 1) return { steps: [], error: 'Enter exactly one whole number for the target amount.' };
  const target = values[0];
  if (target < 1 || target > 15) return { steps: [], error: 'Use a target amount between 1 and 15.' };
  const coins = [1, 3, 4];
  const inf = Number.POSITIVE_INFINITY;
  const dp: number[] = Array.from({ length: target + 1 }, () => inf);
  dp[0] = 0;
  const steps: VisualStep[] = [];
  const cells = (): (number | string)[] => dp.map((value) => (value === inf ? '∞' : value));
  steps.push({ title: 'Initialise dp', detail: `dp[0] = 0 (zero coins make amount 0); every other amount starts at ∞. Coins available: ${coins.join(', ')} (unlimited uses).`, data: { cells: cells(), current: 0, coin: null, candidate: null, improved: false, done: false, target } satisfies DpData });
  for (let amount = 1; amount <= target; amount += 1) {
    for (const coin of coins) {
      if (coin > amount) continue;
      const previous = dp[amount - coin];
      const candidate = previous === inf ? inf : previous + 1;
      const improved = candidate < dp[amount];
      if (improved) dp[amount] = candidate;
      steps.push({
        title: `Amount ${amount} · try coin ${coin}`,
        detail: previous === inf ? `dp[${amount - coin}] is ∞, so coin ${coin} cannot make ${amount}.` : improved ? `Use one ${coin} after dp[${amount - coin}] = ${previous}: candidate = ${previous} + 1 = ${candidate} < previous best. Update dp[${amount}] to ${candidate}.` : `Use one ${coin} after dp[${amount - coin}] = ${previous}: candidate = ${candidate}, not better than the current dp[${amount}]. Keep it.`,
        data: { cells: cells(), current: amount, coin, candidate: candidate === inf ? null : candidate, improved, done: false, target } satisfies DpData,
      });
    }
    steps.push({ title: `dp[${amount}] is final: ${cells()[amount]}`, detail: `All coins ≤ ${amount} were tried. dp[${amount}] = ${cells()[amount]} is the fewest coins for amount ${amount}.`, data: { cells: cells(), current: amount, coin: null, candidate: null, improved: false, done: false, target } satisfies DpData });
  }
  steps.push({ title: `Answer: ${dp[target]} coins`, detail: `dp[${target}] = ${dp[target]}. Every cell was computed once, trying ${coins.length} coins: O(amount × coins) time and O(amount) space.`, data: { cells: cells(), current: target, coin: null, candidate: null, improved: false, done: true, target } satisfies DpData });
  return { steps };
}

export function buildVisualizerSteps(id: VisualizerId, input: string, option = '', target = ''): BuildResult {
  try {
    switch (id) {
      case 'arrays': return buildArrays(input);
      case 'linked-list': return buildLinkedList(input, option, target);
      case 'stacks': return buildStacks(input);
      case 'queues': return buildQueues(input);
      case 'hash-tables': return buildHash(input);
      case 'binary-trees': return buildBinaryTree(input);
      case 'bst': return buildBst(input);
      case 'heaps': return buildHeaps(input);
      case 'graphs': return buildGraph(input, option);
      case 'sorting': return buildSorting(input, option);
      case 'searching': return buildSearching(input, option, target);
      case 'recursion': return buildRecursion(input);
      case 'backtracking': return buildBacktracking(input);
      case 'dynamic-programming': return buildDp(input);
      default: return { steps: [], error: 'Unknown visualizer.' };
    }
  } catch (error) {
    return { steps: [], error: error instanceof Error ? `Could not build the visualization: ${error.message}` : 'Could not build the visualization.' };
  }
}

/** Small helper used by the player to show a compact summary of a pointer value. */
export function pointerText(value: number | null | undefined): string {
  return fmt(value);
}
