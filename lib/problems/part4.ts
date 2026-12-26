import { method, p } from './helpers';

export const problemsPart4 = [
  p({
    id: 543, slug: 'diameter-of-binary-tree', title: 'Diameter of Binary Tree', difficulty: 'Easy', moduleId: 'm7', patterns: ['dfs'], stage: 7, interviewPick: true,
    summary: 'Return the length (number of edges) of the longest path between any two nodes in a binary tree. The path does not need to pass through the root.',
    examples: [{ input: 'root = [1,2,3,4,5]', output: '3', explanation: 'Path 4 → 2 → 1 → 3 has 3 edges.' }, { input: 'root = [1,2]', output: '1' }],
    constraints: ['1 ≤ nodes ≤ 10⁴', '-100 ≤ values ≤ 100'],
    hints: ['At each node, the best path through it has length left_height + right_height.', 'Return the height to the parent so it can compute its own candidate.'],
    bruteForce: { idea: 'For every node, compute left and right heights and take the maximum sum.', complexity: 'O(n²) time on a skewed tree' },
    optimized: { idea: 'One postorder pass that returns height while updating a best value.', steps: ['height(None) = 0.', 'Get left and right heights.', 'best = max(best, left + right).', 'Return 1 + max(left, right).'], complexity: 'O(n) time, O(h) stack space' },
    solution: `class Solution:
    def diameterOfBinaryTree(self, root) -> int:
        best = 0
        def height(node):
            nonlocal best
            if node is None:
                return 0
            left = height(node.left)
            right = height(node.right)
            best = max(best, left + right)
            return 1 + max(left, right)
        height(root)
        return best
`,
    harness: method('diameterOfBinaryTree', ['TreeNode']),
    tests: [{ name: 'classic', input: [[1, 2, 3, 4, 5]], expected: 3 }, { name: 'two nodes', input: [[1, 2]], expected: 1 }, { name: 'single', input: [[1]], expected: 0, hidden: true }, { name: 'two children of left', input: [[1, 2, null, 3, 4]], expected: 2, hidden: true }, { name: 'balanced', input: [[1, 2, 3, 4, 5, 6, 7]], expected: 4, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Every node computes its height once; recursion depth equals tree height.' },
    relatedIds: [104, 236],
  }),
  p({
    id: 547, slug: 'number-of-provinces', title: 'Number of Provinces', difficulty: 'Medium', moduleId: 'm9', patterns: ['union-find', 'dfs'], stage: 9, interviewPick: true,
    summary: 'An n×n matrix isConnected describes direct connections between cities. Return the number of provinces: groups of directly or indirectly connected cities.',
    examples: [{ input: 'isConnected = [[1,1,0],[1,1,0],[0,0,1]]', output: '2' }, { input: 'isConnected = [[1,0,0],[0,1,0],[0,0,1]]', output: '3' }],
    constraints: ['1 ≤ n ≤ 200', 'isConnected[i][i] = 1 and the matrix is symmetric'],
    hints: ['Treat cities as vertices and isConnected[i][j] = 1 as an undirected edge.', 'Union connected cities or flood fill each unvisited city.'],
    bruteForce: { idea: 'Repeatedly scan and merge city groups in the matrix until stable.', complexity: 'O(n³) time' },
    optimized: { idea: 'Union-find counting successful merges.', steps: ['Start with groups = n.', 'For i < j with isConnected[i][j] = 1, union their roots.', 'Each successful union reduces groups by one.'], complexity: 'O(n² · α(n)) time, O(n) space' },
    solution: `class Solution:
    def findCircleNum(self, isConnected: list[list[int]]) -> int:
        n = len(isConnected)
        parent = list(range(n))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        groups = n
        for i in range(n):
            for j in range(i + 1, n):
                if isConnected[i][j]:
                    ri, rj = find(i), find(j)
                    if ri != rj:
                        parent[ri] = rj
                        groups -= 1
        return groups
`,
    harness: method('findCircleNum', ['int[][]']),
    tests: [{ name: 'two provinces', input: [[[1, 1, 0], [1, 1, 0], [0, 0, 1]]], expected: 2 }, { name: 'three provinces', input: [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]], expected: 3 }, { name: 'one province', input: [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]], expected: 1, hidden: true }, { name: 'chain', input: [[[1, 1, 0, 0], [1, 1, 1, 0], [0, 1, 1, 1], [0, 0, 1, 1]]], expected: 1, hidden: true }],
    complexity: { time: 'O(n² · α(n))', space: 'O(n)', why: 'The matrix is scanned once; each union or find is almost constant time.' },
    relatedIds: [684, 200],
  }),
  p({
    id: 560, slug: 'subarray-sum-equals-k', title: 'Subarray Sum Equals K', difficulty: 'Medium', moduleId: 'm2', patterns: ['prefix-sum', 'hashing'], stage: 2, interviewPick: true,
    summary: 'Return the number of contiguous subarrays whose sum equals k. Values can be negative.',
    examples: [{ input: 'nums = [1,1,1], k = 2', output: '2' }, { input: 'nums = [1,2,3], k = 3', output: '2' }],
    constraints: ['1 ≤ nums.length ≤ 2 × 10⁴', '-1000 ≤ nums[i] ≤ 1000', '-10⁷ ≤ k ≤ 10⁷'],
    hints: ['A subarray ending at i sums to k if an earlier prefix equals current_prefix - k.', 'Start the prefix count map with {0: 1}.'],
    bruteForce: { idea: 'Try every start index and extend the end, adding to a running sum.', complexity: 'O(n²) time, O(1) space' },
    optimized: { idea: 'Prefix sum + count map.', steps: ['counts = {0: 1}, prefix = 0, answer = 0.', 'For each value: prefix += value.', 'answer += counts[prefix - k]; increment counts[prefix].'], complexity: 'O(n) average time, O(n) space' },
    solution: `class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        counts = {0: 1}
        prefix = 0
        answer = 0
        for value in nums:
            prefix += value
            answer += counts.get(prefix - k, 0)
            counts[prefix] = counts.get(prefix, 0) + 1
        return answer
`,
    harness: method('subarraySum', ['int[]', 'int']),
    tests: [{ name: 'classic', input: [[1, 1, 1], 2], expected: 2 }, { name: 'second', input: [[1, 2, 3], 3], expected: 2 }, { name: 'negatives and zero', input: [[1, -1, 0], 0], expected: 3, hidden: true }, { name: 'single match', input: [[5], 5], expected: 1, hidden: true }, { name: 'absent', input: [[1, 2], 7], expected: 0, hidden: true }],
    complexity: { time: 'O(n) average', space: 'O(n)', why: 'One pass with average O(1) map operations; repeated prefix sums are stored as counts.' },
    relatedIds: [53, 128],
  }),
  p({
    id: 684, slug: 'redundant-connection', title: 'Redundant Connection', difficulty: 'Medium', moduleId: 'm9', patterns: ['union-find'], stage: 9, interviewPick: true,
    summary: 'A graph started as a tree with n nodes labelled 1 to n, then one extra edge was added. Return the edge that closes a cycle. If several answers exist, return the one appearing last in the input.',
    examples: [{ input: 'edges = [[1,2],[1,3],[2,3]]', output: '[2,3]' }, { input: 'edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]', output: '[1,4]' }],
    constraints: ['3 ≤ n ≤ 1000', 'edges.length = n', 'No repeated edges and no self-loops'],
    hints: ['Process edges in order with union-find.', 'The first edge whose endpoints already share a root is the redundant edge.'],
    bruteForce: { idea: 'For each edge, remove it and check with BFS/DFS whether all nodes stay connected.', complexity: 'O(n²) time' },
    optimized: { idea: 'Union-find in input order.', steps: ['parent[i] = i for 1..n.', 'For each [u, v], find their roots.', 'If roots match, return [u, v]; otherwise union them.'], complexity: 'O(n · α(n)) time, O(n) space' },
    solution: `class Solution:
    def findRedundantConnection(self, edges: list[list[int]]) -> list[int]:
        parent = list(range(len(edges) + 1))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        for u, v in edges:
            ru, rv = find(u), find(v)
            if ru == rv:
                return [u, v]
            parent[ru] = rv
        return []
`,
    harness: method('findRedundantConnection', ['int[][]']),
    tests: [{ name: 'triangle', input: [[[1, 2], [1, 3], [2, 3]]], expected: [2, 3] }, { name: 'later edge', input: [[[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]], expected: [1, 4] }, { name: 'duplicate edge', input: [[[1, 2], [1, 2]]], expected: [1, 2], hidden: true }, { name: 'last edge closes', input: [[[1, 2], [2, 3], [3, 1]]], expected: [3, 1], hidden: true }],
    complexity: { time: 'O(n · α(n))', space: 'O(n)', why: 'There are n edges; each does at most two near-constant-time find operations.' },
    relatedIds: [547, 207],
  }),
  p({
    id: 704, slug: 'binary-search', title: 'Binary Search', difficulty: 'Easy', moduleId: 'm6', patterns: ['binary-search'], stage: 6, interviewPick: true,
    summary: 'Given a sorted array of distinct integers and a target, return the target’s index or -1 if it is absent. Aim for O(log n) time.',
    examples: [{ input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' }, { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1' }],
    constraints: ['1 ≤ nums.length ≤ 10⁴', 'nums is sorted in strictly increasing order'],
    hints: ['Use inclusive lo and hi, or half-open [lo, hi).', 'Discard the half that cannot contain target after comparing with the middle.'],
    bruteForce: { idea: 'Scan from left to right until the target is found.', complexity: 'O(n) time, O(1) space' },
    optimized: { idea: 'Standard binary search.', steps: ['lo = 0, hi = n - 1.', 'While lo <= hi, compare target with nums[mid].', 'Return mid on equality; move lo or hi to remove the impossible half.'], complexity: 'O(log n) time, O(1) space' },
    solution: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        lo, hi = 0, len(nums) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if nums[mid] == target:
                return mid
            if nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid - 1
        return -1
`,
    harness: method('search', ['int[]', 'int']),
    tests: [{ name: 'found', input: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 }, { name: 'absent', input: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 }, { name: 'single found', input: [[5], 5], expected: 0, hidden: true }, { name: 'single absent', input: [[5], 3], expected: -1, hidden: true }, { name: 'first', input: [[1, 2, 3, 4], 1], expected: 0, hidden: true }, { name: 'last', input: [[1, 2, 3, 4], 4], expected: 3, hidden: true }],
    complexity: { time: 'O(log n)', space: 'O(1)', why: 'The search interval halves on every iteration.' },
    relatedIds: [33, 153],
  }),
  p({
    id: 739, slug: 'daily-temperatures', title: 'Daily Temperatures', difficulty: 'Medium', moduleId: 'm4', patterns: ['monotonic-stack'], stage: 4, interviewPick: true,
    summary: 'For each day, return how many days you must wait for a warmer temperature. If no warmer day exists later, put 0.',
    examples: [{ input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]' }],
    constraints: ['1 ≤ temperatures.length ≤ 10⁵', '30 ≤ temperatures[i] ≤ 100'],
    hints: ['Keep a stack of days still waiting for a warmer day.', 'When today is warmer than the top day, pop and fill its answer.'],
    bruteForce: { idea: 'For each day, scan forward until a warmer day appears.', complexity: 'O(n²) time, O(1) space' },
    optimized: { idea: 'Monotonic decreasing stack of indices.', steps: ['For each day and temperature, while stack top is colder, pop and set answer[top] = day - top.', 'Push the current day.', 'Unresolved days stay 0.'], complexity: 'O(n) time, O(n) space' },
    solution: `class Solution:
    def dailyTemperatures(self, temperatures: list[int]) -> list[int]:
        answer = [0] * len(temperatures)
        stack = []
        for day, temp in enumerate(temperatures):
            while stack and temperatures[stack[-1]] < temp:
                previous = stack.pop()
                answer[previous] = day - previous
            stack.append(day)
        return answer
`,
    harness: method('dailyTemperatures', ['int[]']),
    tests: [{ name: 'classic', input: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0] }, { name: 'decreasing', input: [[30, 60, 90]], expected: [1, 1, 0], hidden: true }, { name: 'same', input: [[50, 50, 50]], expected: [0, 0, 0], hidden: true }, { name: 'single', input: [[70]], expected: [0], hidden: true }, { name: 'late warmth', input: [[55, 50, 60]], expected: [2, 1, 0], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(n)', why: 'Each day is pushed once and popped at most once.' },
    relatedIds: [155, 239],
  }),
  p({
    id: 743, slug: 'network-delay-time', title: 'Network Delay Time', difficulty: 'Medium', moduleId: 'm9', patterns: ['dijkstra', 'shortest-path'], stage: 9, interviewPick: true,
    summary: 'Directed travel times are given as [u, v, w] edges between 1-indexed nodes. Starting from node k, return the time for every node to receive the signal, or -1 if some node is unreachable.',
    examples: [{ input: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2', output: '2' }, { input: 'times = [[1,2,1]], n = 2, k = 2', output: '-1' }],
    constraints: ['1 ≤ k ≤ n ≤ 100', '1 ≤ times.length ≤ 6000', 'Edge weights are non-negative'],
    hints: ['This is single-source shortest paths with non-negative weights: use Dijkstra.', 'If any node keeps distance infinity, return -1; otherwise return the maximum finite distance.'],
    bruteForce: { idea: 'Bellman-Ford relaxes all edges n - 1 times.', complexity: 'O(n · E) time, O(n + E) space' },
    optimized: { idea: 'Dijkstra with a min heap.', steps: ['dist[k] = 0, heap = [(0, k)].', 'Pop the closest node; skip stale entries; relax outgoing edges.', 'Take max(dist[1:]); return -1 if it is infinite.'], complexity: 'O((V + E) log V) time, O(V + E) space' },
    solution: `class Solution:
    def networkDelayTime(self, times: list[list[int]], n: int, k: int) -> int:
        import heapq
        graph = [[] for _ in range(n + 1)]
        for u, v, w in times:
            graph[u].append((v, w))
        INF = float("inf")
        dist = [INF] * (n + 1)
        dist[k] = 0
        heap = [(0, k)]
        while heap:
            d, node = heapq.heappop(heap)
            if d > dist[node]:
                continue
            for v, w in graph[node]:
                if d + w < dist[v]:
                    dist[v] = d + w
                    heapq.heappush(heap, (d + w, v))
        answer = max(dist[1:])
        return -1 if answer == INF else answer
`,
    harness: method('networkDelayTime', ['int[][]', 'int', 'int']),
    tests: [{ name: 'classic', input: [[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2], expected: 2 }, { name: 'unreachable', input: [[[1, 2, 1]], 2, 2], expected: -1 }, { name: 'single node', input: [[], 1, 1], expected: 0, hidden: true }, { name: 'indirect faster', input: [[[1, 2, 5], [1, 3, 2], [3, 2, 1]], 3, 1], expected: 3, hidden: true }],
    complexity: { time: 'O((V + E) log V)', space: 'O(V + E)', why: 'Each edge causes at most one heap push; each heap operation costs O(log V).' },
    relatedIds: [1584, 207],
  }),
  p({
    id: 763, slug: 'partition-labels', title: 'Partition Labels', difficulty: 'Medium', moduleId: 'm10', patterns: ['greedy', 'intervals'], stage: 10, interviewPick: true,
    summary: 'Partition a lowercase string into as many parts as possible so that every letter appears in at most one part. Return the sizes of the parts in order.',
    examples: [{ input: 's = "ababcbacadefegdehijhklij"', output: '[9,7,8]', explanation: '"ababcbaca", "defegde", "hijhklij"' }, { input: 's = "eccbbbbdec"', output: '[10]' }],
    constraints: ['1 ≤ s.length ≤ 500', 'Lowercase English letters'],
    hints: ['Record each letter’s last occurrence index.', 'While scanning, extend the current part’s end to the last occurrence of every letter you meet.', 'Cut when the scan index reaches the current end.'],
    bruteForce: { idea: 'Try every possible first cut, validate that no letter crosses it, and recurse on the rest.', complexity: 'Exponential without memoisation' },
    optimized: { idea: 'Greedy one-pass sweep using last positions.', steps: ['Build last[char] = index.', 'Scan i; update end = max(end, last[s[i]]).', 'When i == end, record end - start + 1 and set start = i + 1.'], complexity: 'O(n) time, O(alphabet) space' },
    solution: `class Solution:
    def partitionLabels(self, s: str) -> list[int]:
        last = {}
        for index, char in enumerate(s):
            last[char] = index
        result = []
        start = end = 0
        for index, char in enumerate(s):
            end = max(end, last[char])
            if index == end:
                result.append(end - start + 1)
                start = index + 1
        return result
`,
    harness: method('partitionLabels', ['string']),
    tests: [{ name: 'classic', input: ['ababcbacadefegdehijhklij'], expected: [9, 7, 8] }, { name: 'one part', input: ['eccbbbbdec'], expected: [10] }, { name: 'all distinct', input: ['abcd'], expected: [1, 1, 1, 1], hidden: true }, { name: 'single', input: ['z'], expected: [1], hidden: true }, { name: 'pairs', input: ['abac'], expected: [3, 1], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1) for a fixed alphabet', why: 'Two linear scans and a map with at most 26 entries.' },
    relatedIds: [56, 435],
  }),
  p({
    id: 876, slug: 'middle-of-the-linked-list', title: 'Middle of the Linked List', difficulty: 'Easy', moduleId: 'm3', patterns: ['fast-slow-pointers', 'linked-list'], stage: 3, interviewPick: true,
    summary: 'Return the middle node of a linked list. If there are two middle nodes, return the second one.',
    examples: [{ input: 'head = [1,2,3,4,5]', output: '[3,4,5]' }, { input: 'head = [1,2,3,4,5,6]', output: '[4,5,6]' }],
    constraints: ['1 ≤ nodes ≤ 100'],
    hints: ['Move slow one step and fast two steps.', 'When fast reaches the end, slow is at the middle.'],
    bruteForce: { idea: 'Count nodes, then walk n // 2 steps from the head.', complexity: 'O(n) time, O(1) space' },
    optimized: { idea: 'Fast and slow pointers in one pass.', steps: ['slow = fast = head.', 'While fast and fast.next: slow = slow.next, fast = fast.next.next.', 'Return slow.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def middleNode(self, head):
        slow = fast = head
        while fast is not None and fast.next is not None:
            slow = slow.next
            fast = fast.next.next
        return slow
`,
    harness: method('middleNode', ['ListNode'], 'listNode'),
    tests: [{ name: 'odd', input: [[1, 2, 3, 4, 5]], expected: [3, 4, 5] }, { name: 'even', input: [[1, 2, 3, 4, 5, 6]], expected: [4, 5, 6] }, { name: 'single', input: [[1]], expected: [1], hidden: true }, { name: 'two', input: [[1, 2]], expected: [2], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'The fast pointer visits every node once; only two references are stored.' },
    relatedIds: [141, 234],
  }),
  p({
    id: 912, slug: 'sort-an-array', title: 'Sort an Array', difficulty: 'Medium', moduleId: 'm6', patterns: ['divide-and-conquer', 'sorting'], stage: 6, interviewPick: true,
    summary: 'Sort an integer array in ascending order in O(n log n) time without using the built-in sort. Merge sort or quick sort are expected.',
    examples: [{ input: 'nums = [5,2,3,1]', output: '[1,2,3,5]' }, { input: 'nums = [5,1,1,2,0,0]', output: '[0,0,1,1,2,5]' }],
    constraints: ['1 ≤ nums.length ≤ 5 × 10⁴', '-5 × 10⁴ ≤ nums[i] ≤ 5 × 10⁴'],
    hints: ['Split at the middle, sort both halves, then merge.', 'In the merge step, compare the front items and append the smaller one.' ],
    bruteForce: { idea: 'Use a quadratic sort such as insertion sort.', complexity: 'O(n²) time, O(1) space' },
    optimized: { idea: 'Merge sort.', steps: ['Base: length 0 or 1 is sorted.', 'Recursively sort the left and right halves.', 'Merge two sorted halves using two indices and return the result.'], complexity: 'O(n log n) time, O(n) space' },
    solution: `class Solution:
    def sortArray(self, nums: list[int]) -> list[int]:
        def merge_sort(arr):
            if len(arr) <= 1:
                return arr[:]
            mid = len(arr) // 2
            left = merge_sort(arr[:mid])
            right = merge_sort(arr[mid:])
            merged = []
            i = j = 0
            while i < len(left) and j < len(right):
                if left[i] <= right[j]:
                    merged.append(left[i]); i += 1
                else:
                    merged.append(right[j]); j += 1
            merged.extend(left[i:])
            merged.extend(right[j:])
            return merged
        return merge_sort(nums)
`,
    harness: method('sortArray', ['int[]']),
    tests: [{ name: 'classic', input: [[5, 2, 3, 1]], expected: [1, 2, 3, 5] }, { name: 'duplicates', input: [[5, 1, 1, 2, 0, 0]], expected: [0, 0, 1, 1, 2, 5] }, { name: 'single', input: [[3]], expected: [3], hidden: true }, { name: 'negative', input: [[-2, 5, -9, 0]], expected: [-9, -2, 0, 5], hidden: true }, { name: 'already sorted', input: [[1, 2, 3]], expected: [1, 2, 3], hidden: true }],
    complexity: { time: 'O(n log n)', space: 'O(n)', why: 'There are log n levels, each merging O(n) items in total; temporary lists use O(n) space.' },
    relatedIds: [75, 215],
  }),
  p({
    id: 973, slug: 'k-closest-points-to-origin', title: 'K Closest Points to Origin', difficulty: 'Medium', moduleId: 'm8', patterns: ['heap', 'sorting'], stage: 8, interviewPick: true,
    summary: 'Return the k points closest to (0, 0) by Euclidean distance. This lab returns them sorted by squared distance ascending, then x, then y.',
    examples: [{ input: 'points = [[1,3],[-2,2]], k = 1', output: '[[-2,2]]' }, { input: 'points = [[3,3],[5,-1],[-2,4]], k = 2', output: '[[3,3],[-2,4]]' }],
    constraints: ['1 ≤ k ≤ points.length ≤ 10⁴', '-10⁴ ≤ x, y ≤ 10⁴'],
    hints: ['Use squared distance x² + y² to avoid square roots.', 'Keep a max heap of size k: push (-distance, -x, -y), pop when size exceeds k.', 'Sort the final k points for a deterministic answer.'],
    bruteForce: { idea: 'Compute every distance, sort all points, and take the first k.', complexity: 'O(n log n) time, O(n) space' },
    optimized: { idea: 'Size-k max heap keyed by squared distance.', steps: ['For each point, push its negated distance and negated coordinates.', 'If heap size exceeds k, pop the farthest (largest distance = smallest negative).', 'Convert back to points, sort, and return.'], complexity: 'O(n log k) time, O(k) space' },
    solution: `class Solution:
    def kClosest(self, points: list[list[int]], k: int) -> list[list[int]]:
        import heapq
        heap = []
        for x, y in points:
            distance = x * x + y * y
            heapq.heappush(heap, (-distance, -x, -y))
            if len(heap) > k:
                heapq.heappop(heap)
        result = [[-x, -y] for _, x, y in heap]
        result.sort(key=lambda p: (p[0] ** 2 + p[1] ** 2, p[0], p[1]))
        return result
`,
    harness: method('kClosest', ['int[][]', 'int']),
    tests: [{ name: 'classic', input: [[[1, 3], [-2, 2]], 1], expected: [[-2, 2]] }, { name: 'two closest', input: [[[3, 3], [5, -1], [-2, 4]], 2], expected: [[3, 3], [-2, 4]] }, { name: 'all', input: [[[0, 1], [1, 0]], 2], expected: [[0, 1], [1, 0]], hidden: true }, { name: 'single', input: [[[1, 1]], 1], expected: [[1, 1]], hidden: true }, { name: 'origin', input: [[[0, 0], [2, 2]], 1], expected: [[0, 0]], hidden: true }],
    complexity: { time: 'O(n log k + k log k)', space: 'O(k)', why: 'Each point does heap operations on at most k entries; sorting k answers costs k log k.' },
    relatedIds: [215, 347],
  }),
  p({
    id: 1143, slug: 'longest-common-subsequence', title: 'Longest Common Subsequence', difficulty: 'Medium', moduleId: 'm12', patterns: ['dynamic-programming'], stage: 12, interviewPick: true,
    summary: 'Return the length of the longest subsequence that appears in both strings. A subsequence keeps order but may skip characters.',
    examples: [{ input: 'text1 = "abcde", text2 = "ace"', output: '3', explanation: '"ace"' }, { input: 'text1 = "abc", text2 = "def"', output: '0' }],
    constraints: ['1 ≤ text1.length, text2.length ≤ 1000', 'Lowercase English letters'],
    hints: ['State: LCS of prefixes text1[:i] and text2[:j].', 'If the last characters match, add 1 to the diagonal; otherwise take the max of skipping one character from either string.'],
    bruteForce: { idea: 'Generate all subsequences of one string and check each in the other.', complexity: 'O(2ᵐ · n)' },
    optimized: { idea: '2D DP compressed to one row.', steps: ['prev = zeros of length n + 1.', 'For each char1 in text1, build current.', 'Match: current[j] = prev[j-1] + 1. Mismatch: max(prev[j], current[j-1]).', 'Return prev[n].'], complexity: 'O(m·n) time, O(n) space' },
    solution: `class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        prev = [0] * (len(text2) + 1)
        for char1 in text1:
            current = [0] * (len(text2) + 1)
            for j, char2 in enumerate(text2, 1):
                if char1 == char2:
                    current[j] = prev[j - 1] + 1
                else:
                    current[j] = max(prev[j], current[j - 1])
            prev = current
        return prev[-1]
`,
    harness: method('longestCommonSubsequence', ['string', 'string']),
    tests: [{ name: 'classic', input: ['abcde', 'ace'], expected: 3 }, { name: 'identical', input: ['abc', 'abc'], expected: 3 }, { name: 'none', input: ['abc', 'def'], expected: 0, hidden: true }, { name: 'repeated', input: ['bsbininm', 'jmjkbkjkv'], expected: 1, hidden: true }, { name: 'one empty', input: ['', 'abc'], expected: 0, hidden: true }],
    complexity: { time: 'O(m·n)', space: 'O(n)', why: 'Each prefix pair is computed once; only two rows of length n + 1 are stored.' },
    relatedIds: [72, 300],
  }),
  p({
    id: 1584, slug: 'min-cost-to-connect-all-points', title: 'Min Cost to Connect All Points', difficulty: 'Medium', moduleId: 'm9', patterns: ['minimum-spanning-tree', 'union-find'], stage: 9, interviewPick: true,
    summary: 'Connect all points on a 2D plane with minimum total cost. The cost between two points is their Manhattan distance |x1 - x2| + |y1 - y2|. Return the minimum total cost.',
    examples: [{ input: 'points = [[0,0],[2,2],[3,10],[5,2],[7,0]]', output: '20' }, { input: 'points = [[3,12],[-2,5],[-4,1]]', output: '18' }],
    constraints: ['1 ≤ points.length ≤ 1000', '-10⁶ ≤ x, y ≤ 10⁶'],
    hints: ['This is a minimum spanning tree on a complete graph.', 'Prim’s algorithm: keep the cheapest edge from the growing tree to each outside point.', 'Pick the outside point with the smallest such cost and add it to the tree.'],
    bruteForce: { idea: 'Enumerate spanning trees and take the minimum weight.', complexity: 'Exponential (Cayley’s formula: n^(n-2) trees)' },
    optimized: { idea: 'Prim’s algorithm in O(n²) without building all edges.', steps: ['best[0] = 0, others infinity.', 'Repeat n times: choose the outside point with minimum best.', 'Add best[node] to total, mark it inside, and relax distances to all other outside points.'], complexity: 'O(n²) time, O(n) space' },
    solution: `class Solution:
    def minCostConnectPoints(self, points: list[list[int]]) -> int:
        n = len(points)
        in_tree = [False] * n
        best = [float("inf")] * n
        best[0] = 0
        total = 0
        for _ in range(n):
            node = -1
            for i in range(n):
                if not in_tree[i] and (node == -1 or best[i] < best[node]):
                    node = i
            in_tree[node] = True
            total += best[node]
            x1, y1 = points[node]
            for j in range(n):
                if not in_tree[j]:
                    distance = abs(x1 - points[j][0]) + abs(y1 - points[j][1])
                    if distance < best[j]:
                        best[j] = distance
        return total
`,
    harness: method('minCostConnectPoints', ['int[][]']),
    tests: [{ name: 'classic', input: [[[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]], expected: 20 }, { name: 'three points', input: [[[3, 12], [-2, 5], [-4, 1]]], expected: 18 }, { name: 'single', input: [[[0, 0]]], expected: 0, hidden: true }, { name: 'line', input: [[[0, 0], [1, 0], [2, 0], [3, 0]]], expected: 3, hidden: true }, { name: 'square', input: [[[0, 0], [0, 2], [2, 0], [2, 2]]], expected: 6, hidden: true }],
    complexity: { time: 'O(n²)', space: 'O(n)', why: 'Each of n rounds scans all n points twice; no edge list is built.' },
    relatedIds: [743, 684],
  }),
];
