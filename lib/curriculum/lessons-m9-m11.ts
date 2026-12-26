import { ex, final, lesson, q, t } from './helpers';

const m9l1Quiz = [
  q('m9-rep-q1', 'm9', 'm9-graph-traversal', 'Which representation uses O(V + E) space and makes “neighbours of u” fast?', ['Adjacency list', 'Adjacency matrix', 'Edge list only', 'A stack'], 0, 'Each vertex stores only its neighbours: V lists and 2E entries for an undirected graph.'),
  q('m9-rep-q2', 'm9', 'm9-graph-traversal', 'Which traversal uses a queue and visits nodes in increasing edge distance from the start?', ['BFS', 'DFS', 'Heapify', 'Binary search'], 0, 'BFS processes nodes level by level with a FIFO queue.'),
  q('m9-rep-q3', 'm9', 'm9-graph-traversal', 'Why mark a vertex as visited when you enqueue it, not when you dequeue it?', ['To avoid adding the same vertex many times', 'To sort the queue', 'To make BFS recursive', 'To remove edges'], 0, 'Marking on enqueue prevents duplicate queue entries and keeps the cost at O(V + E).'),
];
const m9l2Quiz = [
  q('m9-comp-q1', 'm9', 'm9-components-cycles', 'How do you find all connected components of an undirected graph?', ['Run BFS or DFS from each unvisited vertex', 'Sort the vertices', 'Run binary search on edges', 'Use a hash map only'], 0, 'Each new traversal from an unvisited vertex reaches exactly one component.'),
  q('m9-comp-q2', 'm9', 'm9-components-cycles', 'In an undirected DFS, which edge indicates a cycle?', ['An edge to a neighbour other than the parent that is already visited', 'Any edge to a new vertex', 'The first edge from the start', 'An edge with weight 0'], 0, 'A visited non-parent neighbour closes a loop.'),
  q('m9-comp-q3', 'm9', 'm9-components-cycles', 'For a directed graph, when does DFS detect a cycle?', ['When an edge goes to a node in the current recursion path (gray)', 'When an edge goes to any finished node', 'When a node has two outgoing edges', 'When the graph is connected'], 0, 'A back edge to the active stack means a directed loop.'),
];
const m9l3Quiz = [
  q('m9-topo-q1', 'm9', 'm9-topological-sort', 'Which graph types have a topological ordering?', ['Directed acyclic graphs', 'All undirected graphs', 'Graphs with positive weights only', 'Graphs with a cycle'], 0, 'A cycle creates a dependency loop, so no linear order can respect every edge.'),
  q('m9-topo-q2', 'm9', 'm9-topological-sort', 'What does Kahn’s algorithm store in its queue?', ['Nodes with in-degree zero', 'Nodes with out-degree zero', 'The heaviest edges', 'Visited nodes with a cycle'], 0, 'Nodes with no remaining prerequisites can be placed next.'),
  q('m9-topo-q3', 'm9', 'm9-topological-sort', 'If Kahn’s algorithm outputs fewer than n nodes, what does that mean?', ['The graph has a cycle', 'The graph is disconnected but acyclic', 'The graph is undirected', 'The queue was too small'], 0, 'Nodes in a cycle never reach in-degree zero.'),
];
const m9l4Quiz = [
  q('m9-dsu-q1', 'm9', 'm9-union-find', 'What does union-find support efficiently?', ['Joining two sets and checking whether two items share a set', 'Finding the shortest path by weight', 'Sorting edges', 'Traversing a tree in order'], 0, 'find returns a set representative; union joins two sets.'),
  q('m9-dsu-q2', 'm9', 'm9-union-find', 'What does path compression do?', ['Points visited nodes directly at the root', 'Sorts the parent array', 'Removes all cycles', 'Doubles the rank'], 0, 'After find(x), every node on the path points closer to the root, flattening future lookups.'),
  q('m9-dsu-q3', 'm9', 'm9-union-find', 'With union by rank and path compression, what is the amortised cost per operation?', ['Almost constant, O(α(n))', 'O(n)', 'O(log² n)', 'O(2ⁿ)'], 0, 'The inverse Ackermann function α(n) grows extremely slowly.'),
];
const m9l5Quiz = [
  q('m9-path-q1', 'm9', 'm9-shortest-paths-mst', 'Dijkstra’s algorithm fails with which edge weights?', ['Negative weights', 'Zero weights', 'Large positive weights', 'Undirected edges'], 0, 'Once a node is finalised, Dijkstra assumes no later path can become shorter; negative edges can break that.'),
  q('m9-path-q2', 'm9', 'm9-shortest-paths-mst', 'Which algorithm finds shortest paths with negative edges but no negative cycles?', ['Bellman-Ford', 'Dijkstra with a queue', 'Kruskal', 'BFS'], 0, 'Bellman-Ford relaxes every edge V - 1 times and detects a negative cycle on one more pass.'),
  q('m9-path-q3', 'm9', 'm9-shortest-paths-mst', 'What does Kruskal’s minimum spanning tree algorithm use to avoid cycles?', ['Union-find on edges sorted by weight', 'BFS levels', 'A monotonic stack', 'Dynamic programming over subsets'], 0, 'Add the cheapest edge that connects two different components.'),
];
const m10l1Quiz = [
  q('m10-greedy-q1', 'm10', 'm10-greedy-foundations', 'What must be true for a greedy algorithm to be correct?', ['A locally best choice can be extended to a globally best solution', 'It always sorts the input', 'It tries every possible choice', 'It uses no extra memory'], 0, 'The greedy-choice property must hold, often shown by an exchange argument.'),
  q('m10-greedy-q2', 'm10', 'm10-greedy-foundations', 'In Jump Game, what does the greedy scan track?', ['The farthest index reachable so far', 'The smallest jump value', 'The number of zeros', 'The index of the largest value'], 0, 'If the current index is beyond the farthest reach, the end is unreachable.'),
  q('m10-greedy-q3', 'm10', 'm10-greedy-foundations', 'A coin system has coins 1, 3, 4 and amount 6. What does greedy return, and what is optimal?', ['Greedy uses 4+1+1 (3 coins); optimal is 3+3 (2 coins)', 'Greedy uses 3+3; optimal is 4+1+1', 'Both use 2 coins', 'Greedy fails to terminate'], 0, 'This coin system is not canonical, so taking the largest coin first is not always optimal.'),
];
const m10l2Quiz = [
  q('m10-int-q1', 'm10', 'm10-intervals', 'To merge overlapping intervals, how should you sort them?', ['By start ascending', 'By length descending', 'By end descending', 'By value sum'], 0, 'Sorting by start lets you sweep left to right and merge into the current interval.'),
  q('m10-int-q2', 'm10', 'm10-intervals', 'To keep the maximum number of non-overlapping intervals, how should you sort?', ['By end ascending', 'By start descending', 'By length descending', 'Randomly'], 0, 'Choosing the earliest finishing interval leaves the most room for later intervals.'),
  q('m10-int-q3', 'm10', 'm10-intervals', 'When counting meeting rooms, when can a new meeting reuse a room?', ['When its start time is greater than or equal to the earliest ending time', 'When it starts before the current meeting ends', 'Only when rooms are empty for an hour', 'Never'], 0, 'If the previous meeting ends at or before the new start, the room is free.'),
];
const m11l1Quiz = [
  q('m11-sub-q1', 'm11', 'm11-subsets-decision-trees', 'How many subsets does a set of n distinct elements have?', ['2ⁿ', 'n²', 'n!', '2n'], 0, 'Each element is either included or excluded.'),
  q('m11-sub-q2', 'm11', 'm11-subsets-decision-trees', 'In the include/exclude recursion tree, what happens at each leaf?', ['A complete subset is recorded', 'The input is sorted', 'A cycle is detected', 'The depth doubles'], 0, 'A leaf occurs after every element has been decided.'),
  q('m11-sub-q3', 'm11', 'm11-subsets-decision-trees', 'Why do we call `path.pop()` after the recursive call?', ['To undo the choice before trying the next branch', 'To sort path', 'To copy the subset', 'To make the result immutable'], 0, 'Backtracking must restore the shared state.'),
];
const m11l2Quiz = [
  q('m11-perm-q1', 'm11', 'm11-permutations-combinations', 'How many permutations of n distinct elements are there?', ['n!', '2ⁿ', 'n²', 'n log n'], 0, 'There are n choices for the first position, n - 1 for the next, and so on.'),
  q('m11-perm-q2', 'm11', 'm11-permutations-combinations', 'What does a `used` array track in permutation backtracking?', ['Which values are already in the current path', 'Which values are sorted', 'How many subsets exist', 'The recursion depth only'], 0, 'A value marked used cannot be chosen again in the same permutation.'),
  q('m11-perm-q3', 'm11', 'm11-permutations-combinations', 'Why can Combination Sum reuse the same candidate?', ['The recursive call starts at the same index instead of i + 1', 'It removes candidates from the list', 'It uses a used array', 'It sorts the output'], 0, 'Starting at i allows choosing the same candidate again; subsets must use i + 1.'),
];
const m11l3Quiz = [
  q('m11-con-q1', 'm11', 'm11-constraint-search', 'In N-Queens, what three sets detect attacks efficiently?', ['Columns, main diagonals (r - c), anti-diagonals (r + c)', 'Rows, columns, and values', 'Subsets, paths, and counts', 'Stacks, queues, and heaps'], 0, 'A queen attacks its column, its r - c diagonal, and its r + c diagonal.'),
  q('m11-con-q2', 'm11', 'm11-constraint-search', 'What is the main way backtracking improves over brute force?', ['It abandons a branch as soon as a constraint is violated', 'It sorts the input first', 'It uses a hash map for every answer', 'It avoids recursion'], 0, 'Pruning removes entire subtrees that cannot lead to a valid answer.'),
  q('m11-con-q3', 'm11', 'm11-constraint-search', 'In Word Search, what must happen after exploring a cell?', ['Restore the cell’s original character so other paths can reuse it', 'Delete the cell from the board', 'Sort the board', 'Mark the whole row visited'], 0, 'Backtracking undoes the temporary mark before trying another direction.'),
];

export const lessonsM9M11 = [
  lesson({
    slug: 'm9-graph-traversal', moduleId: 'm9', title: 'Graph Representations, BFS, and DFS', summary: 'Store connections efficiently and visit every reachable vertex.',
    minutes: 75,
    objectives: ['Choose an adjacency list or adjacency matrix.', 'Write BFS and DFS and explain their costs.', 'Use a visited set to avoid revisiting vertices.'],
    beginner: [
      'A graph is a set of vertices and edges. Edges may be directed or undirected and may have weights. A grid is an implicit graph: each cell connects to its valid neighbours, and you do not need to build an adjacency list.',
      'An adjacency list maps each vertex to a list of its neighbours. It uses O(V + E) space and is best for sparse graphs. An adjacency matrix is a V×V table where cell [u][v] is 1 or a weight if an edge exists. It uses O(V²) space, gives O(1) edge checks, and is good for dense graphs or small V.',
      'BFS uses a queue. It explores vertices in order of distance from the start, so it finds shortest paths in unweighted graphs. DFS uses recursion or a stack. It goes deep along one path before backing up, which suits reachability, components, and cycle detection. Both mark a vertex visited as soon as it is discovered and run in O(V + E) with adjacency lists.',
    ],
    analogy: { title: 'A city map', text: 'Vertices are intersections and edges are roads. BFS is a ripple spreading outward one block at a time. DFS is following one road until it ends, then backtracking to the last junction.' },
    visual: { caption: 'BFS from 0 on 0–1, 0–2, 1–2, 2–3.', steps: [{ label: 'Start', text: 'Queue [0]. Visited {0}. Order [0].' }, { label: 'Pop 0', text: 'Neighbours 1, 2 unvisited. Queue [1, 2]. Order [0, 1, 2]' }, { label: 'Pop 1', text: 'Neighbour 2 already visited. Queue [2].' }, { label: 'Pop 2', text: 'Neighbour 3 unvisited. Queue [3]. Pop 3 next. Final BFS order [0, 1, 2, 3].' }] },
    walkthrough: [
      { title: 'BFS', text: 'Create a queue with the start and a visited set containing the start. While the queue has items, pop the front, append it to the order, and enqueue each unvisited neighbour while immediately marking it visited.' },
      { title: 'DFS, recursive', text: 'Mark the node visited and append it. For each neighbour, if unvisited, recurse. The call stack handles backtracking.' },
      { title: 'Disconnected graphs', text: 'A single traversal reaches only one connected component. To visit the whole graph, loop over every vertex and start a traversal from each unvisited vertex.' },
    ],
    code: { title: 'BFS with an adjacency list', code: `from collections import deque


def bfs_order(adj: list[list[int]], start: int) -> list[int]:
    visited = {start}
    queue = deque([start])
    order: list[int] = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbour in adj[node]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)
    return order
`, lineByLine: [{ line: 'visited = {start}', explain: 'A set of discovered vertices. Starting with the start prevents re-enqueueing it.' }, { line: 'queue = deque([start])', explain: 'BFS needs FIFO order; deque gives O(1) pops from the front.' }, { line: 'node = queue.popleft()', explain: 'Takes the oldest discovered vertex, which is the closest unprocessed one.' }, { line: 'order.append(node)', explain: 'Records the visit order. For shortest paths, store distances instead.' }, { line: 'if neighbour not in visited:', explain: 'Checks before enqueueing, so each vertex enters the queue once.' }, { line: 'visited.add(neighbour); queue.append(neighbour)', explain: 'Marks and enqueues together. Forgetting to mark here causes duplicates.' }] },
    complexity: { time: 'O(V + E)', timeWhy: 'Each vertex is queued or called once. With an adjacency list, each edge is inspected at most twice in an undirected graph.', space: 'O(V)', spaceWhy: 'The visited set, queue, and order hold at most V vertices.' },
    mistakes: ['Marking a vertex visited only when popped, which can enqueue it many times.', 'Using recursion for DFS on a graph with 10⁵ vertices; use an explicit stack or iterative code.', 'Assuming BFS finds shortest paths in weighted graphs; it does not.'],
    recognize: { when: 'Use BFS for shortest path in an unweighted graph, level-order spreading, multi-source distance, and topological sorting. Use DFS for reachability, components, cycle detection, and path exploration.', signals: ['“Fewest edges/steps”, “minimum moves”', 'Grid with 4-direction movement', '“Connected components”, “number of islands”', '“Can you reach…”, “path exists”'], avoid: 'Do not build a full adjacency list for a huge grid; use neighbour calculations. Do not use BFS when DFS is simpler and distance is irrelevant.' },
    quiz: m9l1Quiz,
    exercises: [
      ex({ id: 'm9-rep-e1', title: 'DFS visit order', prompt: 'Return the order in which DFS visits vertices starting at `start`, exploring neighbours in the given order. Use an explicit stack or recursion.', method: 'dfs_order', signature: 'self, adj: list[list[int]], start: int', argTypes: ['json', 'int'], solution: `class Solution:
    def dfs_order(self, adj, start: int) -> list[int]:
        visited = set()
        order = []
        def dfs(node):
            visited.add(node)
            order.append(node)
            for neighbour in adj[node]:
                if neighbour not in visited:
                    dfs(neighbour)
        dfs(start)
        return order
`, hints: ['Mark a node when it is first visited.', 'Append before exploring its neighbours.', 'Recurse only into unvisited neighbours.'], tests: [t('chain', [[[1, 2], [0, 2], [0, 1, 3], [2]], 0], [0, 1, 2, 3]), t('disconnected start', [[[1], [0], [3], [2]], 2], [2, 3]), t('single', [[[]], 0], [0])] }),
      ex({ id: 'm9-rep-e2', title: 'Path exists', prompt: 'Return True if there is a path from `start` to `end` in an undirected graph given as an adjacency list.', method: 'has_path', signature: 'self, adj: list[list[int]], start: int, end: int', argTypes: ['json', 'int', 'int'], solution: `class Solution:
    def has_path(self, adj, start: int, end: int) -> bool:
        from collections import deque
        queue = deque([start])
        seen = {start}
        while queue:
            node = queue.popleft()
            if node == end:
                return True
            for neighbour in adj[node]:
                if neighbour not in seen:
                    seen.add(neighbour)
                    queue.append(neighbour)
        return False
`, hints: ['Use BFS or DFS from start.', 'Return True when you reach end.', 'If the search finishes, return False.'], tests: [t('connected', [[[1], [0, 2], [1, 3], [2]], 0, 3], true), t('different components', [[[1], [0], [3], [2]], 0, 3], false), t('same node', [[[]], 0, 0], true)] }),
    ],
    practice: [{ problemId: 200, note: 'Treat each land cell as a vertex with up to four neighbours.' }, { problemId: 684, note: 'Add edges one at a time with union-find and stop at the first edge that closes a cycle.' }, { problemId: 207, note: 'Course prerequisites form a directed graph. Can you finish all courses?' }],
    finalAssessment: final(m9l1Quiz, [q('m9-rep-f1', 'm9', 'm9-graph-traversal', 'For a sparse graph with V = 10000 and E = 20000, which representation is better?', ['Adjacency list', 'Adjacency matrix', 'Both use the same space', 'Neither can represent it'], 0, 'The list uses O(V + E) ≈ 30000 entries; the matrix uses V² = 100,000,000 cells.'), q('m9-rep-f2', 'm9', 'm9-graph-traversal', 'What is the BFS order if 0 connects to 2 then 1, and both connect to 3?', ['0, 2, 1, 3', '0, 1, 2, 3', '0, 3, 1, 2', '3, 2, 1, 0'], 0, 'Neighbours of 0 enter the queue in the order listed: 2, then 1. Both add 3 only once.')]),
  }),

  lesson({
    slug: 'm9-components-cycles', moduleId: 'm9', title: 'Connected Components and Cycle Detection', summary: 'Count regions and detect loops in undirected and directed graphs.',
    minutes: 70,
    objectives: ['Count connected components by restarting traversal.', 'Detect cycles in undirected graphs using parent tracking.', 'Detect cycles in directed graphs using three-state DFS.'],
    beginner: [
      'An undirected graph is connected if every pair of vertices has a path between them. A connected component is a maximal connected piece. To count components, loop over all vertices. When you find an unvisited vertex, start a DFS or BFS to mark its entire component and increase the count by one.',
      'For an undirected cycle, run DFS while remembering the parent of each node. If you see an already-visited neighbour that is not the parent, you have found a cycle. Parallel edges and self-loops are special cases: a self-loop is always a cycle.',
      'For a directed graph, the undirected trick is wrong because an edge to a finished node is not a cycle. Use three states: 0 = unvisited, 1 = in the current recursion path (visiting), 2 = fully processed. If DFS reaches a state-1 node, a directed cycle exists.',
      'Grid problems such as Number of Islands are component counting on an implicit graph. Each unvisited land cell starts a flood fill that marks its whole island. The same BFS/DFS engine applies with four-direction neighbour checks.',
    ],
    analogy: { title: 'Islands on a map', text: 'Connected land cells form one island. Walking from every unvisited land cell until no more land is reachable counts the islands. A cycle is a loop in the road network that lets you return to a junction without reusing the same road.' },
    visual: { caption: 'Components of 0–1, 2–3–4, isolated 5.', steps: [{ label: 'Visit 0', text: 'BFS reaches {0, 1}. Count = 1.' }, { label: 'Next unvisited', text: 'Start at 2: reaches {2, 3, 4}. Count = 2.' }, { label: 'Next unvisited', text: 'Start at 5: reaches {5}. Count = 3.' }, { label: 'Done', text: 'Three components. Each edge is checked a constant number of times.' }] },
    walkthrough: [
      { title: 'Count components', text: 'Create `visited = [False] * n`. For each vertex i not visited, increment count and run DFS/BFS from i to mark every reachable vertex.' },
      { title: 'Undirected cycle', text: 'Call `dfs(node, parent)`. For each neighbour, skip it if it equals parent. If visited, return True. Otherwise recurse. Start from every unvisited vertex for disconnected graphs.' },
      { title: 'Directed cycle', text: 'Use state 0/1/2. Set state[node] = 1 when entering. For each neighbour: if state is 1 return True; if 0, recurse. Set state[node] = 2 before returning False.' },
    ],
    code: { title: 'Count connected components in an undirected graph', code: `def count_components(n: int, edges: list[list[int]]) -> int:
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    visited = [False] * n
    components = 0
    def dfs(node: int) -> None:
        visited[node] = True
        for neighbour in graph[node]:
            if not visited[neighbour]:
                dfs(neighbour)
    for node in range(n):
        if not visited[node]:
            components += 1
            dfs(node)
    return components
`, lineByLine: [{ line: 'graph = [[] for _ in range(n)]', explain: 'Builds an adjacency list. The comprehension creates a separate list for each vertex.' }, { line: 'graph[u].append(v); graph[v].append(u)', explain: 'Undirected edges are stored in both directions.' }, { line: 'visited[node] = True', explain: 'Marks the vertex as soon as DFS enters it.' }, { line: 'for node in range(n):', explain: 'Ensures disconnected components are found. A single DFS from 0 would miss them.' }, { line: 'components += 1; dfs(node)', explain: 'Each DFS from an unvisited vertex marks exactly one new component.' }] },
    complexity: { time: 'O(V + E)', timeWhy: 'Building the adjacency list takes O(E), and each vertex and edge is processed once during traversal.', space: 'O(V + E)', spaceWhy: 'The adjacency list stores V lists and 2E entries for undirected edges. Recursion adds O(V) stack space.' },
    mistakes: ['Starting from only vertex 0 and missing disconnected components.', 'Forgetting to skip the parent in undirected cycle detection, which reports every edge as a cycle.', 'Using a visited set instead of active/finished states for directed cycles.', 'Recursing too deeply on a long chain; use an iterative stack for large graphs.'],
    recognize: { when: 'Use components for “number of islands”, “number of provinces”, “connected groups”, and “friend circles”. Use cycle detection for course schedules, dependency loops, and “is this graph a tree?”.', signals: ['“Number of connected groups/islands/provinces”', '“Does a cycle exist?”', 'A valid tree has no cycle and is connected', 'Prerequisites or dependency loops'], avoid: 'Do not use union-find for directed cycle detection unless you use a specific variant; three-state DFS is simpler. Do not count diagonal neighbours in a grid unless the problem says they connect.' },
    quiz: m9l2Quiz,
    exercises: [
      ex({ id: 'm9-comp-e1', title: 'Count connected components', prompt: 'Given n vertices (0 to n - 1) and undirected `edges`, return the number of connected components.', method: 'count_components', signature: 'self, n: int, edges: list[list[int]]', argTypes: ['int', 'int[][]'], solution: `class Solution:
    def count_components(self, n: int, edges: list[list[int]]) -> int:
        graph = [[] for _ in range(n)]
        for u, v in edges:
            graph[u].append(v)
            graph[v].append(u)
        visited = [False] * n
        def dfs(node):
            visited[node] = True
            for neighbour in graph[node]:
                if not visited[neighbour]:
                    dfs(neighbour)
        count = 0
        for node in range(n):
            if not visited[node]:
                count += 1
                dfs(node)
        return count
`, hints: ['Build an adjacency list.', 'Loop over all vertices.', 'Each unvisited vertex starts a new component.'], tests: [t('two components', [5, [[0, 1], [1, 2], [3, 4]]], 2), t('all isolated', [4, []], 4), t('cycle', [3, [[0, 1], [1, 2], [2, 0]]], 1), t('empty', [0, []], 0)] }),
      ex({ id: 'm9-comp-e2', title: 'Undirected cycle detection', prompt: 'Return True if an undirected graph with n vertices and `edges` contains a cycle.', method: 'has_cycle', signature: 'self, n: int, edges: list[list[int]]', argTypes: ['int', 'int[][]'], solution: `class Solution:
    def has_cycle(self, n: int, edges: list[list[int]]) -> bool:
        graph = [[] for _ in range(n)]
        for u, v in edges:
            graph[u].append(v)
            graph[v].append(u)
        visited = [False] * n
        def dfs(node, parent) -> bool:
            visited[node] = True
            for neighbour in graph[node]:
                if neighbour == parent:
                    continue
                if visited[neighbour] or dfs(neighbour, node):
                    return True
            return False
        for node in range(n):
            if not visited[node] and dfs(node, -1):
                return True
        return False
`, hints: ['Skip the neighbour that is the parent.', 'A visited non-parent neighbour means a cycle.', 'Start DFS from every unvisited node.'], tests: [t('has cycle', [3, [[0, 1], [1, 2], [2, 0]]], true), t('tree', [4, [[0, 1], [1, 2], [2, 3]]], false), t('triangle plus isolated', [5, [[0, 1], [1, 2], [2, 0]]], true), t('empty', [1, []], false)] }),
    ],
    practice: [{ problemId: 200, note: 'Flood fill each unvisited “1” and count how many fills you start.' }, { problemId: 547, note: 'Treat the matrix as an adjacency matrix of an undirected graph.' }, { problemId: 684, note: 'Union-find or DFS: the first edge that closes a cycle is the answer.' }],
    finalAssessment: final(m9l2Quiz, [q('m9-comp-f1', 'm9', 'm9-components-cycles', 'Why is a graph with n vertices and n - 1 edges not always a tree?', ['It may be disconnected and contain a cycle', 'It must have a cycle and be connected', 'It has too few edges to be connected', 'It must be directed'], 0, 'For example, a triangle plus an isolated vertex has 3 edges and 4 vertices but is not a tree.'), q('m9-comp-f2', 'm9', 'm9-components-cycles', 'In directed cycle detection, what does state 2 mean?', ['Fully processed; all descendants are finished', 'In the current recursion path', 'Not yet discovered', 'Part of every cycle'], 0, 'An edge to a state-2 node cannot form a new cycle with the current path.')]),
  }),

  lesson({
    slug: 'm9-topological-sort', moduleId: 'm9', title: 'Topological Sorting', summary: 'Order tasks so every dependency comes first, and detect impossible cycles.',
    minutes: 65,
    objectives: ['Explain what a topological order is.', 'Implement Kahn’s BFS algorithm with in-degrees.', 'Detect a cycle when the output is shorter than n.'],
    beginner: [
      'A directed edge u → v means u must come before v. A topological ordering lists every vertex once so that every edge points from an earlier vertex to a later one. Only directed acyclic graphs (DAGs) have such an order. If there is a cycle, the tasks in it depend on each other and no order satisfies all edges.',
      'Kahn’s algorithm builds the order from the front. Compute the in-degree of every vertex (how many edges point into it). Vertices with in-degree 0 have no unmet prerequisites and can be placed next. Remove one from the queue, append it to the order, and decrease the in-degree of each outgoing neighbour. When a neighbour’s in-degree reaches 0, enqueue it.',
      'If the final order contains all n vertices, it is a valid topological order. If it contains fewer, the remaining vertices form or depend on cycles. This is also the cleanest cycle test for a directed graph.',
      'Topological sort answers scheduling and dependency questions: course prerequisites, build order, task ordering, and detecting deadlocks. For Course Schedule II, return any valid order; using a min-heap instead of a queue gives the lexicographically smallest order, which is handy for deterministic tests.',
    ],
    analogy: { title: 'Getting dressed', text: 'Socks before shoes, shirt before jacket. Each item is a vertex and each rule is a directed edge. Items with no remaining prerequisites go first. If “jacket before shirt” and “shirt before jacket” were both rules, you could never finish dressing: that is a cycle.' },
    visual: { caption: 'Courses: 0 → 1, 0 → 2, 1 → 2. In-degrees: [0, 1, 2].', steps: [{ label: 'Queue', text: 'Only 0 has in-degree 0. Queue [0]. Order [].' }, { label: 'Process 0', text: 'Decrease in-degree of 1 and 2: [0, 0, 1]. Enqueue 1. Queue [1]. Order [0].' }, { label: 'Process 1', text: 'Decrease in-degree of 2 to 0. Enqueue 2. Queue [2]. Order [0, 1].' }, { label: 'Process 2', text: 'No outgoing edges. Order [0, 1, 2]. All 3 vertices placed, so no cycle.' }] },
    walkthrough: [
      { title: 'Build graph and in-degrees', text: 'For each prerequisite pair [a, b] meaning b → a in LeetCode’s Course Schedule (b before a), add edge b → a and increment in_degree[a]. Be careful about edge direction: the earlier course points to the later one.' },
      { title: 'Seed and process', text: 'Enqueue all vertices with in-degree 0. Pop a vertex, append to the order, and for each neighbour decrement its in-degree. If it becomes 0, enqueue it.' },
      { title: 'Check the count', text: 'After the queue is empty, compare `len(order)` with n. Equal means a valid order exists. Smaller means a cycle blocked the remaining vertices.' },
    ],
    code: { title: 'Topological sort with Kahn’s algorithm', code: `from collections import deque


def topological_order(n: int, edges: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(n)]
    indegree = [0] * n
    for before, after in edges:
        graph[before].append(after)
        indegree[after] += 1
    queue = deque(i for i in range(n) if indegree[i] == 0)
    order: list[int] = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbour in graph[node]:
            indegree[neighbour] -= 1
            if indegree[neighbour] == 0:
                queue.append(neighbour)
    return order if len(order) == n else []
`, lineByLine: [{ line: 'indegree = [0] * n', explain: 'Counts how many prerequisites each task has.' }, { line: 'for before, after in edges:', explain: 'Each edge means before must come earlier than after.' }, { line: 'indegree[after] += 1', explain: 'The later task gains one prerequisite.' }, { line: 'queue = deque(i for i in range(n) if indegree[i] == 0)', explain: 'Tasks with no prerequisites are ready to start.' }, { line: 'indegree[neighbour] -= 1', explain: 'Removing node satisfies one prerequisite of each neighbour.' }, { line: 'return order if len(order) == n else []', explain: 'A short order means a cycle blocked some tasks, so no full ordering exists.' }] },
    complexity: { time: 'O(V + E)', timeWhy: 'Each vertex is enqueued once, and each edge is inspected once when its source is removed.', space: 'O(V + E)', spaceWhy: 'The adjacency list stores all edges; the queue, in-degree array, and order store O(V).' },
    mistakes: ['Reversing the edge direction for Course Schedule; [a, b] means b must come before a.', 'Forgetting to check that the order length equals n.', 'Using a plain list queue and paying O(n) for pop(0).', 'Trying to topologically sort an undirected graph.'],
    recognize: { when: 'Use topological sort for ordering with prerequisites, build systems, course schedules, and any “can all tasks finish?” question on directed dependencies.', signals: ['“Prerequisites”, “must come before”', '“Build order”, “task scheduling with dependencies”', '“Detect a cycle in a directed graph”', '“Alien dictionary” ordering'], avoid: 'Do not use topological sort when there are no dependency directions or when cycles are allowed and you need some other order. For shortest paths with weights, use Dijkstra instead.' },
    quiz: m9l3Quiz,
    exercises: [
      ex({ id: 'm9-topo-e1', title: 'Course schedule feasibility', prompt: 'There are `num_courses` courses labelled 0 to num_courses - 1. Each prerequisite [a, b] means b must be taken before a. Return True if all courses can be finished.', method: 'can_finish', signature: 'self, num_courses: int, prerequisites: list[list[int]]', argTypes: ['int', 'int[][]'], solution: `class Solution:
    def can_finish(self, num_courses: int, prerequisites: list[list[int]]) -> bool:
        from collections import deque
        graph = [[] for _ in range(num_courses)]
        indegree = [0] * num_courses
        for after, before in prerequisites:
            graph[before].append(after)
            indegree[after] += 1
        queue = deque(i for i in range(num_courses) if indegree[i] == 0)
        seen = 0
        while queue:
            node = queue.popleft()
            seen += 1
            for neighbour in graph[node]:
                indegree[neighbour] -= 1
                if indegree[neighbour] == 0:
                    queue.append(neighbour)
        return seen == num_courses
`, hints: ['Build an edge from the prerequisite to the course that depends on it.', 'Count how many courses are processed by Kahn’s algorithm.', 'All courses finish exactly when there is no cycle.'], tests: [t('possible', [2, [[1, 0]]], true), t('cycle', [2, [[1, 0], [0, 1]]], false), t('no prerequisites', [3, []], true), t('three cycle', [3, [[1, 0], [2, 1], [0, 2]]], false)] }),
      ex({ id: 'm9-topo-e2', title: 'Course schedule order', prompt: 'Return an order to finish all courses, choosing the smallest available course first. Return an empty list if no order exists.', method: 'find_order', signature: 'self, num_courses: int, prerequisites: list[list[int]]', argTypes: ['int', 'int[][]'], solution: `class Solution:
    def find_order(self, num_courses: int, prerequisites: list[list[int]]) -> list[int]:
        import heapq
        graph = [[] for _ in range(num_courses)]
        indegree = [0] * num_courses
        for after, before in prerequisites:
            graph[before].append(after)
            indegree[after] += 1
        heap = [i for i in range(num_courses) if indegree[i] == 0]
        heapq.heapify(heap)
        order = []
        while heap:
            node = heapq.heappop(heap)
            order.append(node)
            for neighbour in graph[node]:
                indegree[neighbour] -= 1
                if indegree[neighbour] == 0:
                    heapq.heappush(heap, neighbour)
        return order if len(order) == num_courses else []
`, hints: ['Use a min-heap instead of a queue for deterministic smallest-first order.', 'Same in-degree updates as Kahn’s algorithm.', 'Return [] if any course remains unprocessed.'], tests: [t('two orders', [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], [0, 1, 2, 3]), t('simple', [2, [[1, 0]]], [0, 1]), t('cycle', [2, [[1, 0], [0, 1]]], []), t('no edges', [3, []], [0, 1, 2])] }),
    ],
    practice: [{ problemId: 207, note: 'Only a Boolean is needed; Kahn’s count or three-state DFS both work.' }, { problemId: 210, note: 'Return the order. Any valid order is accepted on LeetCode; our lab checks one valid order.' }, { problemId: 684, note: 'Undirected cycles are different: union-find finds the edge that closes the loop.' }],
    finalAssessment: final(m9l3Quiz, [q('m9-topo-f1', 'm9', 'm9-topological-sort', 'A DAG has an edge 0 → 1 and 0 → 2. Which of these is NOT a valid topological order?', ['1, 0, 2', '0, 1, 2', '0, 2, 1', 'All three are valid'], 0, '1 cannot appear before its prerequisite 0.'), q('m9-topo-f2', 'm9', 'm9-topological-sort', 'What is the in-degree of a vertex?', ['The number of edges pointing into it', 'The number of edges leaving it', 'Its position in the order', 'The number of paths from the start'], 0, 'In-degree counts incoming dependencies.')]),
  }),

  lesson({
    slug: 'm9-union-find', moduleId: 'm9', title: 'Union-Find (Disjoint Set Union)', summary: 'Join groups and test connectivity in almost constant time.',
    minutes: 65,
    objectives: ['Implement find with path compression and union by rank/size.', 'Use DSU for dynamic connectivity and cycle detection.', 'Count components after unions.'],
    beginner: [
      'Union-Find (also called Disjoint Set Union, DSU) stores a collection of disjoint sets. It supports two operations. `find(x)` returns the representative of the set that contains x. `union(a, b)` merges the sets containing a and b. It is the right tool when edges arrive one at a time and you need to know whether two nodes are already connected.',
      'The simple implementation stores `parent[x]`. A root points to itself. `find` follows parent pointers to the root. Without optimisation, a chain can make `find` O(n). Path compression makes every visited node point directly to the root, flattening the tree for future calls. Union by rank or size attaches the shorter tree under the taller one.',
      'With both optimisations, any sequence of m operations on n elements costs O(m α(n)), where α is the inverse Ackermann function and is effectively constant. For interviews, state this as “almost O(1)” and know that the code is short.',
      'Common uses: count connected components, find the redundant edge that closes a cycle in an undirected graph, number of provinces, Kruskal’s minimum spanning tree, and checking whether adding an edge connects two previously separate groups.',
    ],
    analogy: { title: 'Merging clubs', text: 'Each club has a president. To check whether two students are in the same club, follow the “my president is…” chain until you reach a president who is their own president. Merging two clubs makes one president report to the other. Path compression makes every member point straight to the current president.' },
    visual: { caption: 'Union-find on edges [0,1], [2,3], [1,2].', steps: [{ label: 'Start', text: 'parent = [0, 1, 2, 3]. Every node is its own root.' }, { label: 'union(0,1)', text: 'Root of 1 points to root 0. parent = [0, 0, 2, 3].' }, { label: 'union(2,3)', text: 'parent = [0, 0, 2, 2].' }, { label: 'union(1,2)', text: 'find(1) = 0, find(2) = 2. Attach 2 under 0. parent = [0, 0, 0, 2]. With compression, find(3) → 0.' }, { label: 'Cycle check', text: 'An edge [0,3] now finds the same root for both ends, so it closes a cycle.' }] },
    walkthrough: [
      { title: 'find with path compression', text: 'If parent[x] is not x, recursively set `parent[x] = find(parent[x])`. Return parent[x]. Every node on the path now points to the root.' },
      { title: 'union by rank', text: 'Find the roots ra and rb. If they are equal, the nodes are already connected. Otherwise attach the lower-rank root to the higher-rank root. If ranks tie, attach one to the other and increase the new root’s rank.' },
      { title: 'Redundant connection', text: 'Process edges in order. If find(u) == find(v), this edge creates a cycle, so return it. Otherwise union them. This works because all previous edges formed a forest.' },
    ],
    code: { title: 'Disjoint Set Union', code: `class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True
`, lineByLine: [{ line: 'self.parent = list(range(n))', explain: 'Each node starts as its own root.' }, { line: 'if self.parent[x] != x:', explain: 'A root points to itself. Any other node must follow its parent.' }, { line: 'self.parent[x] = self.find(self.parent[x])', explain: 'Path compression: links x directly to the root returned by the recursive call.' }, { line: 'if ra == rb: return False', explain: 'The nodes are already in the same set, so no merge is needed. In redundant-connection problems this means a cycle.' }, { line: 'if self.rank[ra] < self.rank[rb]: ra, rb = rb, ra', explain: 'Makes ra the taller tree so the shorter tree can be attached below it.' }, { line: 'self.parent[rb] = ra', explain: 'Merges the two sets by making one root a child of the other.' }] },
    complexity: { time: 'O(α(n)) amortised per find/union', timeWhy: 'Path compression and union by rank keep trees very shallow. α(n) is at most 4 for realistic input sizes.', space: 'O(n)', spaceWhy: 'parent and rank arrays each have n entries. Recursive find uses O(α(n)) stack depth.' },
    mistakes: ['Comparing `parent[a] == parent[b]` instead of `find(a) == find(b)`; parents may differ even when the roots match.', 'Forgetting path compression, which can make repeated finds linear on a long chain.', 'Using 1-based node labels with a 0-based parent array without shifting. LeetCode’s redundant-connection edges are 1-based.' ],
    recognize: { when: 'Use DSU when connections are added over time and you need to know if two nodes are connected, count components, or find the edge that creates a cycle.', signals: ['“Number of connected components/provinces”', '“Redundant connection”, “extra edge in a tree”', '“Accounts merge”, “smallest string with swaps”', 'Kruskal’s MST', 'Edges given as a list, added incrementally'], avoid: 'Do not use DSU for directed reachability or shortest paths; it ignores edge direction and weight. Do not use it for static connectivity if one BFS is simpler.' },
    quiz: m9l4Quiz,
    exercises: [
      ex({ id: 'm9-dsu-e1', title: 'Number of provinces', prompt: '`is_connected` is an n×n matrix where is_connected[i][j] = 1 means cities i and j are directly connected. Return the number of provinces (connected groups).', method: 'find_circle_num', signature: 'self, is_connected: list[list[int]]', argTypes: ['int[][]'], solution: `class Solution:
    def find_circle_num(self, is_connected: list[list[int]]) -> int:
        n = len(is_connected)
        parent = list(range(n))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        groups = n
        for i in range(n):
            for j in range(i + 1, n):
                if is_connected[i][j]:
                    ri, rj = find(i), find(j)
                    if ri != rj:
                        parent[ri] = rj
                        groups -= 1
        return groups
`, hints: ['Start with every city in its own group.', 'Each successful union reduces the group count by one.', 'Only scan j > i for undirected edges.'], tests: [t('two groups', [[[1, 1, 0], [1, 1, 0], [0, 0, 1]]], 2), t('three groups', [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]], 3), t('one group', [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]], 1), t('empty', [[]], 0)] }),
      ex({ id: 'm9-dsu-e2', title: 'Redundant connection', prompt: 'A graph started as a tree with n nodes labelled 1 to n and one extra edge was added. Return the extra edge `[u, v]` that closes a cycle. If several answers exist, return the one appearing last in the input.', method: 'find_redundant', signature: 'self, edges: list[list[int]]', argTypes: ['int[][]'], solution: `class Solution:
    def find_redundant(self, edges: list[list[int]]) -> list[int]:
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
`, hints: ['Nodes are 1-based, so allocate len(edges) + 1 parents.', 'If both endpoints already have the same root, this edge closes a cycle.', 'Otherwise union their roots.'], tests: [t('triangle', [[[1, 2], [1, 3], [2, 3]]], [2, 3]), t('extra edge later', [[[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]], [1, 4]), t('duplicate edge', [[[1, 2], [1, 2]]], [1, 2]), t('last closes', [[[1, 2], [2, 3], [3, 1]]], [3, 1])] }),
    ],
    practice: [{ problemId: 684, note: 'Return the first edge whose endpoints already share a root.' }, { problemId: 547, note: 'Union connected city pairs and count the remaining groups.' }, { problemId: 1584, note: 'Kruskal’s MST uses DSU after sorting all point pairs by distance.' }],
    finalAssessment: final(m9l4Quiz, [q('m9-dsu-f1', 'm9', 'm9-union-find', 'What is returned by find(x) after full path compression?', ['The root representative of x’s set', 'The parent of x before compression', 'The number of elements in the set', 'The minimum node in the set'], 0, 'find returns the representative; compression only shortens the path to it.'), q('m9-dsu-f2', 'm9', 'm9-union-find', 'If union returns False, what do you know?', ['The two nodes were already in the same set', 'The sets were merged successfully', 'The graph is disconnected', 'The nodes are invalid'], 0, 'Equal roots mean no merge happened.')]),
  }),

  lesson({
    slug: 'm9-shortest-paths-mst', moduleId: 'm9', title: 'Shortest Paths and Minimum Spanning Trees', summary: 'Choose Dijkstra, Bellman-Ford, Prim, or Kruskal based on weights and limits.',
    minutes: 80,
    objectives: ['Trace Dijkstra’s algorithm with a heap.', 'Explain when Bellman-Ford is required and how it detects negative cycles.', 'Contrast Prim and Kruskal for minimum spanning trees.'],
    beginner: [
      'Dijkstra’s algorithm finds shortest paths from one source when all edge weights are non-negative. It keeps a min-heap of (distance, node). Repeatedly take the unvisited node with the smallest known distance, then relax each outgoing edge: if dist[u] + weight < dist[v], update dist[v]. Each node is finalised once with its true shortest distance.',
      'Bellman-Ford also handles negative edge weights. It relaxes every edge V - 1 times. After that, any further successful relaxation means a reachable negative cycle exists, so no finite shortest path is defined. Its cost is O(V × E). Use it for small graphs or when negative weights appear.',
      'A minimum spanning tree (MST) connects all vertices of a weighted undirected graph with the smallest total edge weight and no cycles. Kruskal’s algorithm sorts edges by weight and adds an edge only if union-find says it connects two different components. Prim’s algorithm grows one tree: start anywhere, and repeatedly add the cheapest edge that leaves the tree. Both produce an MST; total weight is the usual answer.',
      'All-pairs shortest paths? Consider running Dijkstra from each node for sparse graphs, or Floyd-Warshall O(V³) for dense small graphs. For unweighted graphs, BFS is enough. For 0-1 weights, a deque (0-1 BFS) is better.',
    ],
    analogy: { title: 'Cheapest routes on a road map', text: 'Dijkstra is like exploring outward from your city, always expanding the nearest known city next. Bellman-Ford keeps improving every route in rounds and can notice a loop that makes the trip cheaper forever. Kruskal builds a road network by buying the cheapest useful roads that do not create a loop.' },
    visual: { caption: 'Dijkstra from A: A→B 1, A→C 4, B→C 2, C→D 1.', steps: [{ label: 'Initial', text: 'dist = {A: 0, B: ∞, C: ∞, D: ∞}. Heap [(0, A)].' }, { label: 'Pop A', text: 'Relax B → 1, C → 4. Heap [(1, B), (4, C)].' }, { label: 'Pop B (1)', text: 'Relax C: 1 + 2 = 3 < 4 → dist[C] = 3. Heap [(3, C), (4, C)].' }, { label: 'Pop C (3)', text: 'The stale (4, C) is ignored. Relax D → 4. Heap [(4, D), (4, C)].' }, { label: 'Pop D (4)', text: 'Done. Shortest distances A:0, B:1, C:3, D:4.' }] },
    walkthrough: [
      { title: 'Dijkstra', text: 'Create `dist = [inf] * n`, set dist[source] = 0, and heap [(0, source)]. While heap: pop (d, u); if d > dist[u], skip this stale entry. For each (v, w), if d + w < dist[v], update and push (dist[v], v).' },
      { title: 'Kruskal', text: 'Sort all edges by weight ascending. Create a DSU over all vertices. For each edge, if union(u, v) succeeds, add its weight and count it. Stop after V - 1 edges. If fewer than V - 1 edges are chosen, the graph is disconnected.' },
      { title: 'Prim', text: 'Start with any vertex in the tree. Keep the minimum edge weight from the tree to every outside vertex. Repeatedly pick the outside vertex with the smallest such weight, add that weight, mark it inside, and update the best edge weights to its neighbours. On dense graphs an O(V²) array implementation is fine.' },
    ],
    code: { title: 'Dijkstra with a min heap', code: `import heapq


def dijkstra(n: int, graph: list[list[tuple[int, int]]], source: int) -> list[int]:
    INF = float("inf")
    dist = [INF] * n
    dist[source] = 0
    heap = [(0, source)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for neighbour, weight in graph[node]:
            candidate = d + weight
            if candidate < dist[neighbour]:
                dist[neighbour] = candidate
                heapq.heappush(heap, (candidate, neighbour))
    return dist
`, lineByLine: [{ line: 'dist = [INF] * n; dist[source] = 0', explain: 'No node is reachable yet. The source costs 0 to reach itself.' }, { line: 'heap = [(0, source)]', explain: 'The heap always gives the unsettled node with the smallest known distance.' }, { line: 'if d > dist[node]: continue', explain: 'The heap may contain older, larger entries for the same node. Skip them.' }, { line: 'candidate = d + weight', explain: 'Cost of reaching the neighbour through the current shortest path to node.' }, { line: 'if candidate < dist[neighbour]:', explain: 'Only improve a distance. Edge weights must be non-negative for finalisation to be correct.' }, { line: 'heapq.heappush(heap, (candidate, neighbour))', explain: 'Adds the improved path so the neighbour can be processed later.' }] },
    complexity: { time: 'Dijkstra O((V + E) log V), Bellman-Ford O(VE), Kruskal O(E log E), Prim O(V²) dense / O(E log V) heap', timeWhy: 'Dijkstra does at most E relaxations each costing heap operations. Bellman-Ford repeats E relaxations V - 1 times. Sorting dominates Kruskal.', space: 'O(V + E) for graphs and distance arrays', spaceWhy: 'The heap can hold O(E) entries, and adjacency lists store O(E) edges.' },
    mistakes: ['Using Dijkstra with negative edge weights; use Bellman-Ford or SPFA-style approaches instead.', 'Forgetting to skip stale heap entries, which still gives correct answers but wastes time if misused.', 'Returning -1 for unreachable nodes by forgetting INF.', 'In Prim’s MST problem on points, forgetting to mark vertices in the tree before updating best distances.'],
    recognize: { when: 'Use Dijkstra for non-negative weighted shortest paths. Use Bellman-Ford for negative weights, limited rounds (at most k edges), or negative-cycle detection. Use Prim/Kruskal for connecting all nodes at minimum total cost.', signals: ['“Shortest time/delay/network cost” with non-negative weights', '“At most k stops/edges” → Bellman-Ford-style DP', '“Connect all points with minimum cost” → MST', '“Minimum effort path”, “cheapest flights”'], avoid: 'Do not use Dijkstra for negative weights or for “at most k edges” unless you add a layer for each edge count. Do not confuse shortest path (one source to targets) with MST (connect everyone, not caring about a single source).' },
    quiz: m9l5Quiz,
    exercises: [
      ex({ id: 'm9-path-e1', title: 'Network delay time', prompt: 'Directed edges `times[i] = [u, v, w]` mean a signal takes w time from u to v. Starting from node k, return the time for all n nodes to receive the signal, or -1 if some node is unreachable. Nodes are 1-indexed.', method: 'network_delay_time', signature: 'self, times: list[list[int]], n: int, k: int', argTypes: ['int[][]', 'int', 'int'], solution: `class Solution:
    def network_delay_time(self, times: list[list[int]], n: int, k: int) -> int:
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
`, hints: ['Run Dijkstra from k on a 1-indexed graph.', 'Use dist[0] = 0 or ignore index 0 when taking the max.', 'If any node has INF distance, return -1.'], tests: [t('classic', [[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2], 2), t('unreachable', [[[1, 2, 1]], 2, 2], -1), t('one node', [[], 1, 1], 0), t('delayed direct', [[[1, 2, 5], [1, 3, 2], [3, 2, 1]], 3, 1], 3)] }),
      ex({ id: 'm9-path-e2', title: 'Minimum cost to connect all points', prompt: 'Given points on a plane, the cost to connect two points is their Manhattan distance. Return the minimum total cost to connect all points.', method: 'min_cost_connect_points', signature: 'self, points: list[list[int]]', argTypes: ['int[][]'], solution: `class Solution:
    def min_cost_connect_points(self, points: list[list[int]]) -> int:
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
`, hints: ['Use Prim’s algorithm on the complete graph.', 'best[i] is the cheapest edge from the current tree to point i.', 'Pick the outside point with the smallest best value and add it.'], tests: [t('classic', [[[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]], 20), t('three points', [[[3, 12], [-2, 5], [-4, 1]]], 18), t('single', [[[0, 0]]], 0), t('line', [[[0, 0], [1, 0], [2, 0], [3, 0]]], 3)] }),
    ],
    practice: [{ problemId: 743, note: 'Dijkstra from k. If any distance stays infinite, return -1.' }, { problemId: 1584, note: 'Prim in O(n²) or Kruskal with O(n²) edges. Both are accepted for n ≤ 1000.' }, { problemId: 200, note: 'Unweighted grid distance uses BFS, not Dijkstra.' }],
    finalAssessment: final(m9l5Quiz, [q('m9-path-f1', 'm9', 'm9-shortest-paths-mst', 'Why can’t Dijkstra finalise a node the first time it is popped when negative edges exist?', ['A later path through another node could have a smaller total cost', 'The heap cannot store negative numbers', 'It visits each node twice', 'It only works on directed graphs'], 0, 'Dijkstra relies on adding non-negative weights, so future detours cannot reduce a finalised distance.'), q('m9-path-f2', 'm9', 'm9-shortest-paths-mst', 'Which problem is an MST problem rather than a single-source shortest path problem?', ['Connect all cities with minimum total road cost', 'Find the fastest route from city A to city B', 'Find the shortest cycle through A', 'Count reachable cities from A'], 0, 'MST minimises the total weight of edges that connect everyone, with no single source.')]),
  }),

  lesson({
    slug: 'm10-greedy-foundations', moduleId: 'm10', title: 'Greedy Strategy and Correctness Intuition', summary: 'Make the best local choice and check that it is safe to keep.',
    minutes: 65,
    objectives: ['Recognise greedy-choice structure and optimal substructure.', 'Use exchange arguments to test a greedy rule.', 'Solve Jump Game, stock profit, and partition-style greedy problems.'],
    beginner: [
      'A greedy algorithm builds a solution one step at a time, always picking the choice that looks best right now. It never reconsiders earlier choices. This is fast, often O(n log n) with sorting or O(n) with a scan, but it is not always correct. For some problems, a locally best choice blocks a better global answer.',
      'Two properties support a greedy solution. The greedy-choice property says some optimal solution contains the locally best choice. Optimal substructure says that after making that choice, the remaining problem has the same form. To test a greedy rule, try small counterexamples first. To prove it, use an exchange argument: take an optimal solution that differs from greedy at the first step, swap in the greedy choice, and show the result is still valid and no worse.',
      'In Jump Game, scan from left to right and track the farthest index reachable so far. If the current index is beyond that farthest point, it cannot be reached; otherwise update the farthest with i + nums[i]. This is greedy because reaching farther can never reduce future options.',
      'In stock trading with one transaction allowed, track the minimum price seen so far and the best profit available today. Each day, either sell today or keep waiting. In Partition Labels, track the last occurrence of each letter, then cut a part as soon as the current position reaches the farthest last occurrence of every letter seen in that part.',
    ],
    analogy: { title: 'Choosing the shortest queue', text: 'At a supermarket, joining the shortest visible queue is greedy. It is often right, but a long queue may move faster, or the shortest queue may close. A greedy algorithm needs a reason why the local rule cannot hurt the final result.' },
    visual: { caption: 'Jump Game on [2, 3, 1, 1, 4].', steps: [{ label: 'i=0', text: 'farthest = max(0, 0 + 2) = 2. Current index 0 is reachable.' }, { label: 'i=1', text: 'farthest = max(2, 1 + 3) = 4. Last index is now reachable.' }, { label: 'i=2', text: 'farthest stays max(4, 2 + 1) = 4.' }, { label: 'Early exit', text: 'At i=3, farthest = max(4, 3 + 1) = 4 ≥ last index. Return True.' }, { label: 'Unreachable example', text: 'For [3, 2, 1, 0, 4], farthest stays 3 through i=3, and i=4 is beyond it, so return False.' }] },
    walkthrough: [
      { title: 'Find the greedy choice', text: 'Ask what decision is made at each step. For Jump Game it is “how far can I reach from the prefix I can already reach?” For profit it is “what is the cheapest buy so far?”' },
      { title: 'Maintain one or two values', text: 'Most one-pass greedy scans keep a running best: farthest reach, minimum price, maximum profit, or current part boundary.' },
      { title: 'Try to break it', text: 'Test zeros, ties, negative numbers, sorted input, and cases where the locally best choice uses a resource needed later. If you find a counterexample, greedy is not enough; consider dynamic programming or search.' },
    ],
    code: { title: 'Jump Game and best single stock profit', code: `def can_jump(nums: list[int]) -> bool:
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
        if farthest >= len(nums) - 1:
            return True
    return True


def max_profit(prices: list[int]) -> int:
    min_price = prices[0]
    best = 0
    for price in prices[1:]:
        best = max(best, price - min_price)
        min_price = min(min_price, price)
    return best
`, lineByLine: [{ line: 'farthest = 0', explain: 'The largest index reachable using the positions seen so far.' }, { line: 'if i > farthest: return False', explain: 'No earlier jump can reach this position, and every later one is even farther away.' }, { line: 'farthest = max(farthest, i + jump)', explain: 'From a reachable position i, you can reach i + jump.' }, { line: 'min_price = min(min_price, price)', explain: 'The best buy before today is the cheapest price so far.' }, { line: 'best = max(best, price - min_price)', explain: 'Selling today gives the best profit for a sale today. Keep the best over all days.' }] },
    complexity: { time: 'O(n)', timeWhy: 'Each greedy scan examines each element once and keeps constant state.', space: 'O(1)', spaceWhy: 'Only a few running values are stored. Sorting-based greedy algorithms cost O(n log n) time.' },
    mistakes: ['Assuming greedy is correct without a proof or counterexample check.', 'Sorting by the wrong key. For activity selection, sorting by start or duration is wrong; sort by end.', 'Forgetting that greedy can fail on coin-change systems that are not canonical.', 'Ignoring an early exit condition and doing unnecessary work.'],
    recognize: { when: 'Use greedy when a local rule is clearly safe, when sorting by a natural criterion gives an ordering, or when a single pass can track the best reachable/buyable state. Parents of greedy: intervals, scheduling, Huffman coding, minimum jumps.', signals: ['“Maximum number of non-overlapping activities”', '“Minimum number of jumps/refuels/arrows”', '“Buy and sell once”, “maximum profit”', '“Can you reach the end?”', 'A sorted order makes the next choice obvious'], avoid: 'Do not use greedy for 0/1 knapsack, coin change with arbitrary coins, or long path planning where early choices block better ones. Use dynamic programming when the choice affects overlapping future states.' },
    quiz: m10l1Quiz,
    exercises: [
      ex({ id: 'm10-greedy-e1', title: 'Jump Game', prompt: 'Each `nums[i]` is the maximum jump length from index i. Return True if you can reach the last index starting from index 0.', method: 'can_jump', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def can_jump(self, nums: list[int]) -> bool:
        farthest = 0
        for i, jump in enumerate(nums):
            if i > farthest:
                return False
            farthest = max(farthest, i + jump)
            if farthest >= len(nums) - 1:
                return True
        return True
`, hints: ['Track the farthest reachable index.', 'If i is beyond farthest, this position is unreachable.', 'Update farthest with i + nums[i].'], tests: [t('reachable', [[2, 3, 1, 1, 4]], true), t('blocked', [[3, 2, 1, 0, 4]], false), t('single', [[0]], true), t('zero start', [[0, 2]], false)] }),
      ex({ id: 'm10-greedy-e2', title: 'Best time to buy and sell stock', prompt: 'Given daily `prices`, return the maximum profit from one buy and one later sell. If no profit is possible, return 0.', method: 'max_profit', signature: 'self, prices: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def max_profit(self, prices: list[int]) -> int:
        min_price = prices[0]
        best = 0
        for price in prices[1:]:
            best = max(best, price - min_price)
            min_price = min(min_price, price)
        return best
`, hints: ['Remember the lowest price seen so far.', 'Check the profit from selling today before lowering the minimum.', 'Start best at 0 so no transaction is allowed.'], tests: [t('classic', [[7, 1, 5, 3, 6, 4]], 5), t('falling', [[7, 6, 4, 3, 1]], 0), t('single', [[5]], 0), t('rising', [[1, 2, 3]], 2)] }),
    ],
    practice: [{ problemId: 55, note: 'Track farthest reach and reject unreachable indices.' }, { problemId: 763, note: 'Track the last occurrence of each letter and close a part at the farthest last occurrence.' }, { problemId: 121, note: 'One pass with a running minimum buy price.' }],
    finalAssessment: final(m10l1Quiz, [q('m10-greedy-f1', 'm10', 'm10-greedy-foundations', 'What is an exchange argument used for?', ['Showing that replacing the first differing choice with the greedy choice keeps an optimal solution valid', 'Sorting the input in O(n log n)', 'Proving a loop terminates', 'Converting recursion to iteration'], 0, 'It justifies the greedy-choice property by transforming an optimal solution step by step.'), q('m10-greedy-f2', 'm10', 'm10-greedy-foundations', 'Which condition makes 0/1 knapsack a poor fit for a simple greedy algorithm?', ['A locally best item can use capacity needed by better items later', 'The weights are integers', 'The items are sorted', 'The capacity is large'], 0, 'That is why 0/1 knapsack needs dynamic programming, unlike fractional knapsack.')]),
  }),

  lesson({
    slug: 'm10-intervals', moduleId: 'm10', title: 'Intervals, Merging, and Meeting Rooms', summary: 'Sort intervals by the right endpoint and sweep to merge, schedule, or count rooms.',
    minutes: 70,
    objectives: ['Merge and insert overlapping intervals.', 'Select the maximum number of non-overlapping intervals.', 'Count resources needed for overlapping intervals.'],
    beginner: [
      'An interval [start, end] covers the range from start to end. Most interval problems become easy after sorting. The right sort key depends on the goal: sort by start to merge or count concurrent meetings; sort by end to select the most non-overlapping activities.',
      'Merging: after sorting by start, keep the current merged interval. If the next start is less than or equal to the current end, the intervals overlap or touch. Extend the current end to the maximum of both ends. Otherwise, save the current interval and start a new one. If you only need the number of merged intervals, count how many times no merge happens.',
      'Scheduling the maximum number of non-overlapping intervals: sort by end ascending and greedily take an interval if its start is at least the end of the last chosen one. Choosing the earliest finishing interval leaves the most room for the rest. This is the exchange-argument example for greedy.',
      'Counting meeting rooms: sort by start and keep a min heap of end times for rooms currently in use. Before assigning a new meeting, pop all ended rooms (end ≤ start). The heap size after pushing the new end is the number of rooms needed at that moment; the maximum over all meetings is the answer. Alternatively, sort starts and ends separately and use two pointers to count overlapping meetings.',
    ],
    analogy: { title: 'Booking a meeting room', text: 'Two meetings conflict if their times overlap. To book the most talks in one room, always pick the one that finishes earliest. To know how many rooms you need, count how many meetings are happening at the busiest moment.' },
    visual: { caption: 'Merge [[1,3], [2,6], [8,10], [15,18]].', steps: [{ label: 'Sorted', text: 'Already sorted by start.' }, { label: 'Current [1,3]', text: 'Next start 2 ≤ 3 → merge, end becomes max(3, 6) = 6. Current [1,6].' }, { label: 'Next [8,10]', text: '8 > 6 → save [1,6], current becomes [8,10].' }, { label: 'Next [15,18]', text: '15 > 10 → save [8,10], current becomes [15,18].' }, { label: 'Finish', text: 'Result [[1,6], [8,10], [15,18]].' }] },
    walkthrough: [
      { title: 'Merge intervals', text: 'Sort by start. Initialise `merged` with the first interval. For each next interval: if it starts after the last merged end, append it as a new block; otherwise update the last block’s end to `max(last_end, end)`.' },
      { title: 'Erase overlaps / activity selection', text: 'Sort by end. Let `last_end = -infinity` and count = 0. For each interval, if start >= last_end, choose it, set last_end = end, and increment count. The number to remove is n - count.' },
      { title: 'Meeting rooms', text: 'Sort by start. For each [start, end], while the heap is non-empty and heap[0] <= start, heappop (a room is free). Then heappush(end). Track the maximum heap size.' },
    ],
    code: { title: 'Merge overlapping intervals', code: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda pair: pair[0])
    merged: list[list[int]] = []
    for start, end in intervals:
        if not merged or merged[-1][1] < start:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)
    return merged
`, lineByLine: [{ line: 'intervals.sort(key=lambda pair: pair[0])', explain: 'Sorting by start lets one left-to-right pass see overlaps in order.' }, { line: 'if not merged or merged[-1][1] < start:', explain: 'No overlap when the last merged block ends strictly before this start. Touching intervals merge here.' }, { line: 'merged.append([start, end])', explain: 'Starts a new disjoint block.' }, { line: 'merged[-1][1] = max(merged[-1][1], end)', explain: 'Overlapping: keep the later end. The next interval may be contained inside the current block.' }] },
    complexity: { time: 'O(n log n) for sorting plus O(n) sweep', timeWhy: 'Sorting dominates. After sorting, each interval is processed once; each heap entry is pushed and popped at most once for meeting rooms.', space: 'O(n) for the output or heap, O(1) extra beyond that for merging', spaceWhy: 'The merged list can hold n intervals, and the meeting-room heap can hold up to n end times.' },
    mistakes: ['Sorting by end when you need to merge by start, which breaks the single-pass merge.', 'Treating touching intervals [1,2] and [2,3] as overlapping when the problem says one ends as the other begins; many meeting problems allow room reuse at equal times, but some problems define overlap differently.', 'Forgetting to take max of the current end and the next end when one interval contains another.', 'For “erase overlaps”, sorting by start and greedily dropping the next interval is wrong; sort by end.'],
    recognize: { when: 'Use interval patterns when the input is pairs [start, end] and the problem mentions overlap, merging, scheduling, minimum rooms, arrows, or non-overlapping selections.', signals: ['“Merge/insert intervals”', '“Minimum number of intervals to remove/arrows/rooms”', '“Maximum number of non-overlapping events”', 'Each input is a pair of endpoints'], avoid: 'Do not use greedy end-sorting when intervals have weights or profits; that becomes weighted interval scheduling, solved with DP + binary search. Do not assume all intervals are valid or sorted; validate or handle empty input first.' },
    quiz: m10l2Quiz,
    exercises: [
      ex({ id: 'm10-int-e1', title: 'Non-overlapping intervals', prompt: 'Return the minimum number of intervals to remove so the remaining intervals do not overlap. Intervals that only touch at an endpoint do not overlap.', method: 'erase_overlap_intervals', signature: 'self, intervals: list[list[int]]', argTypes: ['int[][]'], solution: `class Solution:
    def erase_overlap_intervals(self, intervals: list[list[int]]) -> int:
        intervals.sort(key=lambda pair: pair[1])
        kept = 0
        last_end = float("-inf")
        for start, end in intervals:
            if start >= last_end:
                kept += 1
                last_end = end
        return len(intervals) - kept
`, hints: ['Sort by end so the earliest finishing interval is considered first.', 'Keep an interval when its start is at least the last kept end.', 'The answer is total intervals minus kept intervals.'], tests: [t('classic', [[[1, 2], [2, 3], [3, 4], [1, 3]]], 1), t('all overlap', [[[1, 2], [1, 2], [1, 2]]], 2), t('touching allowed', [[[1, 2], [2, 3]]], 0), t('empty', [[]], 0)] }),
      ex({ id: 'm10-int-e2', title: 'Meeting rooms needed', prompt: 'Given meeting `intervals`, return the minimum number of rooms needed so no two meetings in the same room overlap. A room can be reused when one meeting ends at the same time another starts.', method: 'min_meeting_rooms', signature: 'self, intervals: list[list[int]]', argTypes: ['int[][]'], solution: `class Solution:
    def min_meeting_rooms(self, intervals: list[list[int]]) -> int:
        import heapq
        intervals.sort(key=lambda pair: pair[0])
        heap = []
        rooms = 0
        for start, end in intervals:
            while heap and heap[0] <= start:
                heapq.heappop(heap)
            heapq.heappush(heap, end)
            rooms = max(rooms, len(heap))
        return rooms
`, hints: ['Sort meetings by start time.', 'The heap stores end times of meetings in progress.', 'Remove meetings that end at or before the current start.'], tests: [t('two needed', [[[0, 30], [5, 10], [15, 20]]], 2), t('one room', [[[7, 10], [2, 4]]], 1), t('reuse at equal time', [[[1, 5], [5, 8], [8, 10]]], 1), t('empty', [[]], 0)] }),
    ],
    practice: [{ problemId: 56, note: 'Sort by start and merge into the last block.' }, { problemId: 435, note: 'Sort by end, keep the earliest finishing non-overlapping intervals.' }, { problemId: 763, note: 'Partition Labels is an interval sweep: each part must extend to the last occurrence of every letter inside it.' }],
    finalAssessment: final(m10l2Quiz, [q('m10-int-f1', 'm10', 'm10-intervals', 'Why is sorting by end correct for maximum non-overlapping intervals?', ['The earliest finishing choice leaves at least as much time for later intervals as any other choice', 'It puts the shortest intervals first', 'It avoids all ties', 'It makes every interval overlap'], 0, 'Replacing any first chosen interval with the earliest finishing one cannot reduce the options for later intervals.'), q('m10-int-f2', 'm10', 'm10-intervals', 'What does the heap size represent while scanning meetings by start time?', ['The number of rooms currently in use', 'The number of finished meetings', 'The total number of rooms ever built', 'The longest meeting duration'], 0, 'Each heap entry is an end time of an active meeting, so the size is concurrent demand.')]),
  }),

  lesson({
    slug: 'm11-subsets-decision-trees', moduleId: 'm11', title: 'Recursion Trees, Decision Trees, and Subsets', summary: 'Model choices as a tree and generate all subsets with backtracking.',
    minutes: 70,
    objectives: ['Draw a recursion/decision tree for a small input.', 'Generate all subsets with include/exclude choices.', 'Avoid duplicate subsets when values repeat.'],
    beginner: [
      'Backtracking explores all candidate solutions by building a partial solution, making a choice, recursing, then undoing the choice. The set of all recursive calls forms a recursion tree. A decision tree is a specific view: each level corresponds to one decision (include this item or not), and each root-to-leaf path is one complete set of decisions.',
      'For subsets, each of the n elements is either included or excluded. That gives 2ⁿ leaves. A simple recursive function takes an index i and a current path. If i equals n, record a copy of path. Otherwise exclude nums[i] and recurse on i + 1, then include it, recurse, and remove it.',
      'An alternative “for-loop” style records the current path at every node, then tries adding each later element. Both approaches generate the same subsets. The include/exclude version matches the binary decision tree; the for-loop version more naturally extends to combinations and permutations.',
      'Duplicates need special care. If the input is [1, 2, 2], choosing the first 2 or the second 2 produces the same subset. Sort the input, and at the same recursion level skip a value if it equals the value just tried at that level. This prevents duplicate branches without needing a set of results.',
    ],
    analogy: { title: 'Lights in a room', text: 'Each light switch is either on or off. For n switches there are 2ⁿ patterns. At each switch you branch: leave it off, or turn it on. At the end of the row, you record the pattern and flip back to explore the other branch.' },
    visual: { caption: 'Decision tree for subsets of [1, 2].', steps: [{ label: 'Start', text: 'path = [], index = 0.' }, { label: 'Exclude 1', text: 'Recurse with index 1. Exclude 2 → record []. Include 2 → record [2]. Undo 2.' }, { label: 'Include 1', text: 'path = [1], index = 1. Exclude 2 → record [1]. Include 2 → record [1, 2]. Undo 2, undo 1.' }, { label: 'Leaves', text: 'Four subsets: [], [2], [1], [1, 2]. Order depends on whether exclude or include is tried first.' }] },
    walkthrough: [
      { title: 'Include/exclude', text: 'Define `backtrack(i, path)`. Base case: if i == n, append `path[:]` and return. Recursive step: call backtrack(i + 1, path) without adding nums[i]; then append nums[i], call backtrack(i + 1, path), and pop.' },
      { title: 'Iterative alternative', text: 'Start with `subsets = [[]]`. For each value x, create a new subset `[subset + [x] for subset in subsets]` for every existing subset and add them. This mirrors each leaf splitting into two.' },
      { title: 'Duplicate values', text: 'Sort nums. Use the for-loop style: at index i, loop j from i to n - 1. If j > i and nums[j] == nums[j - 1], skip j. Add nums[j], recurse at j + 1, remove. Recording path at each call yields each distinct subset once.' },
    ],
    code: { title: 'Generate all subsets', code: `def subsets(nums: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    path: list[int] = []
    def backtrack(index: int) -> None:
        if index == len(nums):
            result.append(path[:])
            return
        backtrack(index + 1)
        path.append(nums[index])
        backtrack(index + 1)
        path.pop()
    backtrack(0)
    return result
`, lineByLine: [{ line: 'result: list[list[int]] = []', explain: 'Stores one list per complete decision path.' }, { line: 'if index == len(nums):', explain: 'Every element has been decided, so the current path is a full subset.' }, { line: 'result.append(path[:])', explain: 'A copy is essential. Appending path itself would store a reference that later backtracking changes.' }, { line: 'backtrack(index + 1)', explain: 'First branch: exclude nums[index].' }, { line: 'path.append(nums[index])', explain: 'Second branch: include the current value before recursing.' }, { line: 'path.pop()', explain: 'Undo the include choice so the caller sees the original path.' }] },
    complexity: { time: 'O(n · 2ⁿ)', timeWhy: 'There are 2ⁿ subsets, and copying each subset of average length n/2 costs O(n).', space: 'O(n) recursion depth plus O(n · 2ⁿ) for the output', spaceWhy: 'The path and call stack hold at most n elements. The result itself stores n · 2ⁿ values.' },
    mistakes: ['Appending `path` without copying, so every result becomes empty after backtracking.', 'Forgetting to pop after the recursive call.', 'Trying to deduplicate with a set of tuples but still exploring all 2ⁿ branches; skipping duplicates at the level is faster.', 'Using `if index == len(nums)` but never advancing index in one of the recursive calls.'],
    recognize: { when: 'Use subsets/decision-tree backtracking when every element has a small number of choices (include/exclude, assign to group) and you need all valid configurations.', signals: ['“All subsets”, “power set”', '“Generate all combinations of k elements”', '“Partition into equal-sum subsets”', 'n is small (typically ≤ 20)'], avoid: 'Do not use backtracking when the number of subsets is too large (n > 25) unless pruning is very strong. Do not use it for “number of subsets” if a formula or DP gives a faster count.' },
    quiz: m11l1Quiz,
    exercises: [
      ex({ id: 'm11-sub-e1', title: 'All subsets', prompt: 'Return all subsets of distinct integers `nums` in include-first order: [], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3] for [1,2,3].', method: 'subsets', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]:
        result = []
        path = []
        def backtrack(start: int) -> None:
            result.append(path[:])
            for index in range(start, len(nums)):
                path.append(nums[index])
                backtrack(index + 1)
                path.pop()
        backtrack(0)
        return result
`, hints: ['Record the current path at every node, not only at leaves.', 'Loop over choices from start onward.', 'Undo each choice before trying the next one.'], tests: [t('three', [[1, 2, 3]], [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]), t('two', [[1, 2]], [[], [1], [1, 2], [2]]), t('single', [[5]], [[], [5]]), t('empty', [[]], [[]])] }),
      ex({ id: 'm11-sub-e2', title: 'Subsets with duplicates', prompt: 'Return all distinct subsets of `nums`, which may contain duplicates. The result must not contain duplicate subsets; any order is accepted by the tests.', method: 'subsets_with_dup', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def subsets_with_dup(self, nums: list[int]) -> list[list[int]]:
        nums = sorted(nums)
        result = []
        path = []
        def backtrack(start: int) -> None:
            result.append(path[:])
            for i in range(start, len(nums)):
                if i > start and nums[i] == nums[i - 1]:
                    continue
                path.append(nums[i])
                backtrack(i + 1)
                path.pop()
        backtrack(0)
        return sorted(result)
`, hints: ['Sort first so equal values are adjacent.', 'Skip nums[i] if it equals the previous value at the same level.', 'Record path at every node, not only leaves.'], tests: [t('duplicates', [[1, 2, 2]], [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]), t('all same', [[2, 2]], [[], [2], [2, 2]]), t('distinct', [[1, 2]], [[], [1], [1, 2], [2]]), t('empty', [[]], [[]])] }),
    ],
    practice: [{ problemId: 78, note: 'Both include/exclude and for-loop styles work. The lab accepts the include-first order.' }, { problemId: 39, note: 'After subsets, try combinations that can reuse a candidate.' }, { problemId: 79, note: 'Backtracking on a grid uses the same choose → recurse → undo pattern.' }],
    finalAssessment: final(m11l1Quiz, [q('m11-sub-f1', 'm11', 'm11-subsets-decision-trees', 'What is the recursion-tree depth for subsets of n elements?', ['n', '2ⁿ', 'n²', 'log n'], 0, 'One level decides each element, so the depth is n and the number of leaves is 2ⁿ.'), q('m11-sub-f2', 'm11', 'm11-subsets-decision-trees', 'Why does the duplicate-skipping rule require sorting?', ['Equal values must be adjacent so duplicates can be detected at the same recursion level', 'Sorting makes the output lexicographic', 'Sorting doubles the number of subsets', 'Python sets require sorted input'], 0, 'The check nums[i] == nums[i - 1] only finds duplicates if equal values are next to each other.')]),
  }),

  lesson({
    slug: 'm11-permutations-combinations', moduleId: 'm11', title: 'Permutations, Combinations, and Sum Search', summary: 'Order matters for permutations; order does not for combinations. Track your choices accordingly.',
    minutes: 70,
    objectives: ['Generate all permutations with a used array or in-place swaps.', 'Generate fixed-size combinations with a start index.', 'Solve Combination Sum with reuse and pruning.'],
    beginner: [
      'A permutation is an ordered arrangement of all elements. For n distinct elements there are n! permutations. A combination chooses k elements without caring about order. The number is C(n, k) = n! / (k! (n-k)!). The difference changes what state the recursion must track.',
      'For permutations, at each depth choose any value not yet used. Keep a `used` boolean array. Mark the chosen value used, append it, recurse, then unmark and pop. At depth n, record the full permutation. Alternatively, swap position `depth` with each later position, recurse, and swap back.',
      'For combinations, pass a `start` index so later choices only come from positions after the chosen one. For “combinations of k numbers from 1..n”, the loop runs j from start to n, and the path is recorded when its length is k. This avoids generating different orders of the same set.',
      'Combination Sum asks for combinations from candidates that add to a target. A candidate may be reused any number of times. After choosing candidate i, recurse with the same index i, not i + 1. Subtract the value from the remaining target. If remaining is 0, record the path. If it becomes negative, stop. Sorting candidates lets you break out of the loop early when a value exceeds the remaining target.',
    ],
    analogy: { title: 'Seating and choosing a team', text: 'A permutation is a seating order: [A, B, C] and [B, A, C] are different. A combination is a team: {A, B, C} is the same team as {B, A, C}. For teams, choose in increasing index order so you never count the same team twice.' },
    visual: { caption: 'Permutation tree for [1, 2, 3].', steps: [{ label: 'Depth 0', text: 'Choose 1, 2, or 3.' }, { label: 'First 1', text: 'Remaining 2, 3. Branch 1 → 2 → 3 gives [1, 2, 3]; 1 → 3 → 2 gives [1, 3, 2].' }, { label: 'First 2', text: '[2, 1, 3] and [2, 3, 1].' }, { label: 'First 3', text: '[3, 1, 2] and [3, 2, 1].' }, { label: 'Total', text: '3 branches × 2 = 6 = 3! leaves.' }] },
    walkthrough: [
      { title: 'Permutation backtracking', text: 'Function `backtrack(path)`: if len(path) == n, append path[:] and return. For each index i, if not used[i]: set used[i] = True, append nums[i], recurse, pop, set used[i] = False.' },
      { title: 'Fixed-size combinations', text: 'Function `backtrack(start, path)`: if len(path) == k, append path[:] and return. For j in range(start, n): append nums[j], recurse with j + 1, pop. The start index guarantees each combination is generated in increasing index order once.' },
      { title: 'Combination Sum', text: 'Sort candidates. Function `backtrack(start, remaining, path)`: if remaining == 0, record. For j from start while candidates[j] <= remaining: append, recurse with the same j and remaining - candidates[j], pop. Using the same j allows reuse; using j + 1 would forbid it.' },
    ],
    code: { title: 'All permutations', code: `def permute(nums: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    used = [False] * len(nums)
    path: list[int] = []
    def backtrack() -> None:
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i, value in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(value)
            backtrack()
            path.pop()
            used[i] = False
    backtrack()
    return result
`, lineByLine: [{ line: 'used = [False] * len(nums)', explain: 'Tracks which values are already in the current partial permutation.' }, { line: 'if len(path) == len(nums):', explain: 'All positions are filled, so the current arrangement is complete.' }, { line: 'for i, value in enumerate(nums):', explain: 'At each depth, every unused value is a possible next choice.' }, { line: 'used[i] = True; path.append(value)', explain: 'Make the choice and record it before recursing.' }, { line: 'path.pop(); used[i] = False', explain: 'Undo both parts of the choice. Forgetting to unmark used[i] would lose valid permutations.' }] },
    complexity: { time: 'O(n · n!) for permutations, O(k · C(n,k)) for combinations, exponential for combination sum', timeWhy: 'Each complete result is copied and costs O(n) or O(k) to produce. The search tree has one leaf per result.', space: 'O(n) recursion depth plus the output size', spaceWhy: 'The path and used array are O(n). The result list dominates space.' },
    mistakes: ['Using a start index for permutations, which produces combinations instead.', 'Allowing reuse in combinations by recursing with the same index.', 'Forgetting to unmark used[i] after recursion.', 'Not pruning when remaining becomes negative in Combination Sum.'],
    recognize: { when: 'Use permutations when order matters and every element must appear. Use combinations when order does not matter or exactly k items are chosen. Use combination-sum style when values can repeat and a target must be met.', signals: ['“All permutations”, “arrangements”, “order matters”', '“All combinations of k numbers”', '“Combination sum”, “dice rolls”', 'n or k small enough for exponential output'], avoid: 'Do not use permutation backtracking for n > 10 unless there is heavy pruning or you only need a count via DP. Do not use combinations with a start index when reuse is allowed and the same index is needed.' },
    quiz: m11l2Quiz,
    exercises: [
      ex({ id: 'm11-perm-e1', title: 'Combinations of k numbers', prompt: 'Return all combinations of `k` numbers chosen from 1 to `n`, in increasing order.', method: 'combine', signature: 'self, n: int, k: int', argTypes: ['int', 'int'], solution: `class Solution:
    def combine(self, n: int, k: int) -> list[list[int]]:
        result = []
        path = []
        def backtrack(start: int) -> None:
            if len(path) == k:
                result.append(path[:])
                return
            for value in range(start, n + 1):
                path.append(value)
                backtrack(value + 1)
                path.pop()
        backtrack(1)
        return result
`, hints: ['1-indexed values from 1 to n.', 'Stop when path length is k.', 'Recurse with value + 1 to avoid reusing a number and avoid different orders.'], tests: [t('classic', [4, 2], [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]), t('single', [3, 1], [[1], [2], [3]]), t('all', [3, 3], [[1, 2, 3]]), t('k zero', [3, 0], [[]])] }),
      ex({ id: 'm11-perm-e2', title: 'Combination sum', prompt: 'Given distinct positive `candidates` and a `target`, return all unique combinations that sum to target. Each candidate may be used unlimited times. Tests expect combinations in non-decreasing order and the result sorted.', method: 'combination_sum', signature: 'self, candidates: list[int], target: int', argTypes: ['int[]', 'int'], solution: `class Solution:
    def combination_sum(self, candidates: list[int], target: int) -> list[list[int]]:
        candidates = sorted(candidates)
        result = []
        path = []
        def backtrack(start: int, remaining: int) -> None:
            if remaining == 0:
                result.append(path[:])
                return
            for i in range(start, len(candidates)):
                value = candidates[i]
                if value > remaining:
                    break
                path.append(value)
                backtrack(i, remaining - value)
                path.pop()
        backtrack(0, target)
        return result
`, hints: ['Sort candidates so you can break when value > remaining.', 'Stop when remaining is 0.', 'Recurse with i, not i + 1, to allow reuse.'], tests: [t('classic', [[2, 3, 6, 7], 7], [[2, 2, 3], [7]]), t('second', [[2, 3, 5], 8], [[2, 2, 2, 2], [2, 3, 3], [3, 5]]), t('none', [[2], 1], []), t('zero', [[1, 2], 0], [[]])] }),
    ],
    practice: [{ problemId: 46, note: 'Use a used array or in-place swaps. Make sure to undo every choice.' }, { problemId: 39, note: 'Sort candidates, recurse with the same index for reuse, and prune when remaining is too small.' }, { problemId: 78, note: 'Compare combination generation (start index) with subset generation (include/exclude).' }],
    finalAssessment: final(m11l2Quiz, [q('m11-perm-f1', 'm11', 'm11-permutations-combinations', 'Why does combination generation use `start = i + 1` instead of `start = i`?', ['i + 1 prevents reusing an element and removes different orders of the same set', 'It makes the path sorted automatically in descending order', 'It allows unlimited reuse', 'It changes the time complexity to O(n)'], 0, 'Starting after i ensures each element appears at most once and combinations are built in index order.'), q('m11-perm-f2', 'm11', 'm11-permutations-combinations', 'When does Combination Sum record a valid answer?', ['When remaining equals 0', 'When the loop ends', 'When remaining is negative', 'Every time a candidate is added'], 0, 'Reaching exactly 0 means the chosen values sum to the target.')]),
  }),

  lesson({
    slug: 'm11-constraint-search', moduleId: 'm11', title: 'Constraint Search: N-Queens, Sudoku, and Word Search', summary: 'Add validity checks and pruning to stop exploring dead branches early.',
    minutes: 75,
    objectives: ['Solve N-Queens with column and diagonal sets.', 'Explain pruning and constraint propagation in Sudoku.', 'Implement grid Word Search with temporary marks.'],
    beginner: [
      'Many backtracking problems ask for an arrangement that satisfies constraints. A valid partial arrangement can be extended only if the next choice does not violate any rule. Checking the rule early is called pruning: whole subtrees that already contain a conflict are never explored.',
      'In N-Queens, place one queen per row. A queen in column c attacks its column, its main diagonal (r - c constant), and its anti-diagonal (r + c constant). Keep three sets. When trying column c for row r, skip if c, r - c, or r + c is already used. If allowed, add all three, place the queen, recurse to row r + 1, then remove all three and clear the cell. Reaching row n means a valid board.',
      'Sudoku is solved the same way. Find an empty cell, try digits 1 through 9, and check the row, column, and 3×3 box. Place a valid digit and recurse; if it fails, erase and try the next digit. A few optimisations help: choose the empty cell with the fewest candidates, and track used digits with bit masks or sets. The key correctness idea is unchanged.',
      'Word Search on a grid uses DFS with backtracking. For each cell that matches the first letter, explore four neighbours for the next letter. Mark the cell temporarily so the same cell is not reused in one word, recurse, then restore it. If any path matches the whole word, return True.',
    ],
    analogy: { title: 'Seating guests with rules', text: 'You place guests one table at a time. As soon as a placement breaks a rule, you move that guest instead of filling the remaining tables first. Pruning avoids finishing an arrangement that is already invalid.' },
    visual: { caption: 'N-Queens for n = 4, first valid solution.', steps: [{ label: 'Row 0', text: 'Try column 0. Place queen at (0, 0). cols={0}, diag={0}, anti={0}.' }, { label: 'Row 1', text: 'Column 0 blocked. Column 1 attacked (1-1=0). Column 2 is safe: (1, 2).' }, { label: 'Row 2', text: 'Every column conflicts. Backtrack: remove (1, 2), no more columns → remove (0, 0).' }, { label: 'Row 0 again', text: 'Try column 1: (0, 1). Row 1: column 3 is safe. Row 2: column 0 is safe. Row 3: column 2 is safe.' }, { label: 'Solution', text: 'Board columns by row: [1, 3, 0, 2] → ".Q..", "...Q", "Q...", "..Q.".' }] },
    walkthrough: [
      { title: 'N-Queens', text: 'Call `backtrack(row)`. If row == n, save a copy of the board and return. For each column, check the three sets. Add, place, recurse, remove, erase. Small n (≤ 9 for the standard problem) keeps the search manageable.' },
      { title: 'Word search', text: 'Try each starting cell that matches word[0]. In `dfs(r, c, i)`: if i == len(word), return True. If out of bounds, mismatched, or already visited, return False. Save char, mark visited, try four directions for i + 1, then restore char. Return True if any direction worked.' },
      { title: 'Pruning and state', text: 'A good prune rejects an invalid choice as early as possible. Keep sets small and up-to-date so each check is O(1). Always restore shared state after each recursive call.' },
    ],
    code: { title: 'N-Queens: return all distinct boards', code: `def solve_n_queens(n: int) -> list[list[str]]:
    result: list[list[str]] = []
    board = [["."] * n for _ in range(n)]
    columns: set[int] = set()
    diag: set[int] = set()
    anti: set[int] = set()

    def backtrack(row: int) -> None:
        if row == n:
            result.append(["".join(r) for r in board])
            return
        for col in range(n):
            if col in columns or (row - col) in diag or (row + col) in anti:
                continue
            columns.add(col); diag.add(row - col); anti.add(row + col)
            board[row][col] = "Q"
            backtrack(row + 1)
            board[row][col] = "."
            columns.remove(col); diag.remove(row - col); anti.remove(row + col)

    backtrack(0)
    return result
`, lineByLine: [{ line: 'columns, diag, anti = set(), set(), set()', explain: 'Each set records attacked columns and diagonals in O(1) lookup time.' }, { line: 'if col in columns or (row - col) in diag or (row + col) in anti:', explain: 'Checks all three attack directions before placing a queen. Invalid branches are skipped immediately.' }, { line: 'columns.add(col); diag.add(row - col); anti.add(row + col)', explain: 'Marks the queen’s column and both diagonals as occupied.' }, { line: 'backtrack(row + 1)', explain: 'Moves to the next row. Only one recursive call is needed because each row gets exactly one queen.' }, { line: 'board[row][col] = "."', explain: 'Clears the cell when backtracking.' }, { line: 'columns.remove(col); ...', explain: 'Removes the markers so other branches can use this column and its diagonals.' }] },
    complexity: { time: 'N-Queens O(n!) upper bound, much less with pruning; Word Search O(m·n·4^L) worst case for board size m×n and word length L', timeWhy: 'At row r there are at most n - r choices, and diagonal checks prune many of them. Word search branches in four directions up to the word length.', space: 'O(n²) for the board and output plus O(n) sets in N-Queens; O(L) recursion in Word Search', spaceWhy: 'The board is n×n. Recursion depth is n for queens and L for word search.' },
    mistakes: ['Forgetting to remove column/diagonal markers after backtracking, which makes later branches fail incorrectly.', 'Word Search: not restoring the visited cell, so other paths cannot reuse it.', 'Generating duplicate solutions by starting in different columns without the row-by-row structure.', 'Sudoku: checking only the row and column but forgetting the 3×3 box.'],
    recognize: { when: 'Use constraint backtracking for puzzles and grids with local rules: place items without attacks, fill a board with digits, find a word path, or assign colours. The input is small and a complete answer is required.', signals: ['“N-Queens”, “Sudoku Solver”', '“Word Search”, “path spelling a word”', '“Generate parentheses / valid combinations under constraints”', 'Try choices, reject conflicts, undo'], avoid: 'Do not use naive backtracking on large boards without strong pruning. Do not confuse Word Search (paths, cells cannot repeat within a word) with Number of Islands (connected regions). Do not forget that Word Search paths can move in four directions, not diagonally unless stated.' },
    quiz: m11l3Quiz,
    exercises: [
      ex({ id: 'm11-con-e1', title: 'Total N-Queens solutions', prompt: 'Return the number of distinct ways to place n queens on an n×n board so no two attack each other.', method: 'total_n_queens', signature: 'self, n: int', argTypes: ['int'], solution: `class Solution:
    def total_n_queens(self, n: int) -> int:
        columns = set()
        diag = set()
        anti = set()
        count = 0
        def backtrack(row: int) -> None:
            nonlocal count
            if row == n:
                count += 1
                return
            for col in range(n):
                if col in columns or row - col in diag or row + col in anti:
                    continue
                columns.add(col); diag.add(row - col); anti.add(row + col)
                backtrack(row + 1)
                columns.remove(col); diag.remove(row - col); anti.remove(row + col)
        backtrack(0)
        return count
`, hints: ['One queen per row; recurse on the row number.', 'Track used columns and both diagonal identifiers.', 'Count every time row reaches n.'], tests: [t('n=4', [4], 2), t('n=1', [1], 1), t('n=2', [2], 0), t('n=5', [5], 10)] }),
      ex({ id: 'm11-con-e2', title: 'Word search', prompt: 'Given a 2D board of characters and a word, return True if the word can be built from cells connected horizontally or vertically, without reusing a cell in the same word.', method: 'exist', signature: 'self, board: list[list[str]], word: str', argTypes: ['char[][]', 'string'], solution: `class Solution:
    def exist(self, board: list[list[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0]) if board else 0
        def dfs(r: int, c: int, index: int) -> bool:
            if index == len(word):
                return True
            if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[index]:
                return False
            saved = board[r][c]
            board[r][c] = "#"
            found = (dfs(r + 1, c, index + 1) or dfs(r - 1, c, index + 1) or
                     dfs(r, c + 1, index + 1) or dfs(r, c - 1, index + 1))
            board[r][c] = saved
            return found
        for r in range(rows):
            for c in range(cols):
                if board[r][c] == word[0] and dfs(r, c, 0):
                    return True
        return False
`, hints: ['Start a DFS from every cell matching word[0].', 'Mark the current cell before exploring four directions.', 'Restore the cell after exploring so other paths can use it.'], tests: [t('found', [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCCED'], true), t('second', [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'SEE'], true), t('not found', [[['A', 'B'], ['C', 'D']], 'ABCB'], false), t('single', [[['A']], 'A'], true)] }),
    ],
    practice: [{ problemId: 51, note: 'Return all boards. Use column and diagonal sets for O(1) conflict checks.' }, { problemId: 79, note: 'Restore the visited cell after each DFS call.' }, { problemId: 46, note: 'Compare permutation backtracking with constraint backtracking: the choose/recurse/undo skeleton is the same.' }],
    finalAssessment: final(m11l3Quiz, [q('m11-con-f1', 'm11', 'm11-constraint-search', 'What does the diagonal identifier `row - col` represent?', ['A main diagonal where moving down-right keeps the value constant', 'The row number', 'The column number', 'The sum of row and column'], 0, 'Along a down-right diagonal both row and col increase, so their difference is constant.'), q('m11-con-f2', 'm11', 'm11-constraint-search', 'Why does Word Search mark a cell before recursing?', ['To prevent reusing that cell within the same word', 'To sort the board', 'To mark it visited forever', 'To avoid exploring neighbours'], 0, 'The word path cannot visit one cell twice. The mark is restored after the call.')]),
  }),
];
