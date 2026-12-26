import { ex, final, lesson, q, t } from './helpers';

const m7l1Quiz = [
  q('m7-dfs-q1', 'm7', 'm7-tree-basics-dfs', 'Which traversal visits left subtree, then node, then right subtree?', ['Inorder', 'Preorder', 'Postorder', 'Level order'], 0, 'Inorder is left → node → right.'),
  q('m7-dfs-q2', 'm7', 'm7-tree-basics-dfs', 'What is the base case for most recursive tree functions?', ['The node is None', 'The node has no children', 'The node value is 0', 'The tree has one level'], 0, 'An empty subtree is the smallest case and returns a neutral value.'),
  q('m7-dfs-q3', 'm7', 'm7-tree-basics-dfs', 'Why can recursion use O(h) stack space on a tree?', ['One frame stays active for each level of the current path', 'It copies the whole tree', 'It stores every node twice', 'It uses a queue'], 0, 'Tree recursion is depth-first, so the stack height equals the tree height h.'),
];
const m7l2Quiz = [
  q('m7-bfs-q1', 'm7', 'm7-tree-bfs-recursion', 'Which data structure does BFS use?', ['Queue', 'Stack', 'Heap', 'Hash map'], 0, 'BFS processes nodes in arrival order, so it uses a first-in-first-out queue.'),
  q('m7-bfs-q2', 'm7', 'm7-tree-bfs-recursion', 'Why take `level_size = len(queue)` at the start of each level?', ['To process exactly the nodes of that level while adding children for the next level', 'To sort the queue', 'To avoid using a loop', 'To make the queue a stack'], 0, 'New children enter the queue during the loop, so the original size marks the level boundary.'),
  q('m7-bfs-q3', 'm7', 'm7-tree-bfs-recursion', 'What does `invert_tree` do at a node?', ['Swaps its left and right children, then inverts both', 'Reverses the node values', 'Deletes one child', 'Sorts the tree'], 0, 'Inversion mirrors the whole tree by swapping children at every node.'),
];
const m7l3Quiz = [
  q('m7-bst-q1', 'm7', 'm7-binary-search-trees', 'In a valid BST, where are all values in the left subtree of a node?', ['Strictly smaller than the node', 'Anywhere, as long as the immediate left child is smaller', 'Larger than the root only', 'Equal to the node'], 0, 'The BST property applies to the entire subtree, not only direct children.'),
  q('m7-bst-q2', 'm7', 'm7-binary-search-trees', 'What is the worst-case height of a BST with n nodes?', ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'], 0, 'A chain of sorted insertions creates a tree as tall as n.'),
  q('m7-bst-q3', 'm7', 'm7-binary-search-trees', 'Which traversal gives BST values in sorted ascending order?', ['Inorder', 'Preorder', 'Postorder', 'Reverse level order'], 0, 'Left subtree, node, right subtree visits smaller, current, larger values.'),
];
const m7l4Quiz = [
  q('m7-struct-q1', 'm7', 'm7-tree-structure-problems', 'What is the diameter of a tree?', ['The longest path between any two nodes, counted in edges', 'The number of leaves', 'The height of the root only', 'The sum of all node values'], 0, 'It is the length in edges of the longest path anywhere in the tree.'),
  q('m7-struct-q2', 'm7', 'm7-tree-structure-problems', 'A tree is height-balanced when which condition holds at every node?', ['Left and right subtree heights differ by at most 1', 'Both subtrees have equal height', 'The tree is complete', 'Every node has two children'], 0, 'The AVL-style balance condition allows a difference of at most one.'),
  q('m7-struct-q3', 'm7', 'm7-tree-structure-problems', 'For LCA in a general binary tree, what do left and right return values tell you?', ['If both sides find a target, the current node is the LCA', 'The tree is a BST', 'The node values are sorted', 'The path length'], 0, 'Targets in different subtrees mean their paths meet at the current node.'),
];
const m8l1Quiz = [
  q('m8-heap-q1', 'm8', 'm8-heap-internals', 'In a 0-indexed binary min heap, who are the children of index i?', ['2i + 1 and 2i + 2', 'i + 1 and i + 2', 'i // 2 and i // 2 + 1', '2i and 2i - 1'], 0, 'Left child = 2i + 1; right child = 2i + 2. Parent = (i - 1) // 2.'),
  q('m8-heap-q2', 'm8', 'm8-heap-internals', 'What is the time cost of pushing into a heap of size n?', ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'], 0, 'At most one swap per level while sifting up the tree.'),
  q('m8-heap-q3', 'm8', 'm8-heap-internals', 'How do you use heapq as a max heap?', ['Push negated values and negate them back when popped', 'Call heapq.max_heap()', 'Pass reverse=True to heappush', 'Sort after every push'], 0, 'The smallest negated value is the largest original value.'),
];
const m8l2Quiz = [
  q('m8-patterns-q1', 'm8', 'm8-heap-patterns', 'To find the k largest values with a heap, which heap do you keep?', ['A min heap of size k', 'A max heap of all n values', 'A min heap of all n values', 'A max heap of size k'], 0, 'Keep the k largest candidates; the smallest of them is at the top and can be evicted.'),
  q('m8-patterns-q2', 'm8', 'm8-heap-patterns', 'What does the two-heap median structure maintain?', ['A max heap for the lower half and a min heap for the upper half', 'Two max heaps', 'One sorted list', 'A queue and a stack'], 0, 'The median sits between the two halves, and their sizes differ by at most one.'),
  q('m8-patterns-q3', 'm8', 'm8-heap-patterns', 'Why is Top K Frequent O(n log k) with a heap instead of O(n log n)?', ['The heap holds at most k distinct values, so each push/pop is O(log k)', 'It avoids counting', 'It sorts only once', 'It uses constant space'], 0, 'Counting is O(n), and at most distict-value heap operations cost log k each.'),
];
export const lessonsM7M8 = [
  lesson({
    slug: 'm7-tree-basics-dfs', moduleId: 'm7', title: 'Trees, Terminology, and Depth-First Traversal', summary: 'Learn tree words and the three recursive DFS orders.',
    minutes: 70,
    objectives: ['Use root, leaf, edge, height, depth, and subtree correctly.', 'Write preorder, inorder, and postorder traversal recursively.', 'Explain DFS stack space.'],
    beginner: [
      'A binary tree is a set of nodes where each node has at most two children, called left and right. The top node is the root. A node with no children is a leaf. The depth of a node is the number of edges from the root to it. The height of a tree is the number of edges on the longest path from the root to a leaf. An empty tree has height -1 by convention; a single node has height 0.',
      'A subtree is a node together with all its descendants. This makes trees naturally recursive: an empty tree is the base case, and a non-empty tree is a root plus a left subtree and a right subtree. Most tree code follows the shape “handle None; otherwise solve left, solve right, combine”.',
      'Depth-first search (DFS) follows one branch as far as possible before backing up. The three DFS orders differ only in when the node is visited: preorder visits node-left-right, inorder visits left-node-right, and postorder visits left-right-node. Each visits every node once and uses stack space proportional to the height.',
    ],
    analogy: { title: 'A family tree', text: 'A root is the oldest ancestor. Children are branches below a person. A subtree is one person and all of that person’s descendants. Preorder lists a person before the family branches; postorder lists the branches before the person.' },
    visual: { caption: 'Tree: 1 with left 2 (children 4, 5) and right 3.', steps: [{ label: 'Preorder', text: 'Visit 1, go left: 2, 4, 5, then right: 3 → [1, 2, 4, 5, 3].' }, { label: 'Inorder', text: 'Left of 1: 4, 2, 5, then 1, then 3 → [4, 2, 5, 1, 3].' }, { label: 'Postorder', text: '4, 5, 2, then 3, then 1 → [4, 5, 2, 3, 1].' }, { label: 'Takeaway', text: 'The route is the same. Only the moment you append the node changes.' }] },
    walkthrough: [
      { title: 'Base case', text: 'If `node is None`, return. An empty subtree contributes no values.' },
      { title: 'Choose the visit time', text: 'Append `node.val` before the recursive calls for preorder, between them for inorder, or after both for postorder.' },
      { title: 'Recurse on both children', text: 'Call the same function on `node.left` and `node.right`. The result list is shared and appended to in traversal order.' },
    ],
    code: { title: 'Preorder traversal', code: `def preorder(root) -> list[int]:
    result: list[int] = []
    def dfs(node) -> None:
        if node is None:
            return
        result.append(node.val)
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return result
`, lineByLine: [{ line: 'result: list[int] = []', explain: 'Collects node values in visit order. It lives outside the helper so all calls append to one list.' }, { line: 'if node is None: return', explain: 'The base case. Empty subtrees do nothing.' }, { line: 'result.append(node.val)', explain: 'Visits the node before its children. Moving this line after both calls gives postorder; between them gives inorder.' }, { line: 'dfs(node.left); dfs(node.right)', explain: 'Solves both subtrees recursively. Order left then right is conventional.' }, { line: 'dfs(root); return result', explain: 'Starts at the root. For an empty tree, the answer is an empty list.' }] },
    complexity: { time: 'O(n)', timeWhy: 'Each node is entered and left exactly once.', space: 'O(h) call stack, O(n) for the output', spaceWhy: 'Frames follow one root-to-leaf path. The result list stores every node.' },
    mistakes: ['Adding node values inside a helper without returning, then forgetting to call the helper on the root.', 'Using a node with value 0 as the base case instead of checking for None.', 'Confusing height (edges) with number of nodes on a path; they differ by one.'],
    recognize: { when: 'Use DFS when a problem depends on subtrees, paths from root to leaf, or visiting all nodes with recursion. Preorder suits copying/serialising; inorder suits BSTs; postorder suits evaluating children before the parent.', signals: ['“Return information from left and right subtrees”', '“Root-to-leaf path”', 'Serialise or clone a tree', '“Lowest common ancestor”, “diameter”'], avoid: 'Do not use recursive DFS on a tree that may be extremely deep and skewed; Python recursion may overflow. Use an explicit stack then.' },
    quiz: m7l1Quiz,
    exercises: [
      ex({ id: 'm7-dfs-e1', title: 'Inorder traversal', prompt: 'Return the inorder traversal of the binary tree as a list of values.', method: 'inorder_traversal', signature: 'self, root: TreeNode | None', argTypes: ['TreeNode'], solution: `class Solution:
    def inorder_traversal(self, root) -> list[int]:
        result = []
        def dfs(node):
            if node is None:
                return
            dfs(node.left)
            result.append(node.val)
            dfs(node.right)
        dfs(root)
        return result
`, hints: ['Base case: node is None.', 'Recurse left, append value, recurse right.', 'Return result.'], tests: [t('tree', [[1, 2, 3, 4, 5]], [4, 2, 5, 1, 3]), t('right chain', [[1, null, 2, null, 3]], [1, 2, 3]), t('empty', [[]], []), t('single', [[7]], [7])] }),
      ex({ id: 'm7-dfs-e2', title: 'Maximum depth', prompt: 'Return the number of nodes on the longest path from the root down to a leaf.', method: 'max_depth', signature: 'self, root: TreeNode | None', argTypes: ['TreeNode'], solution: `class Solution:
    def max_depth(self, root) -> int:
        if root is None:
            return 0
        return 1 + max(self.max_depth(root.left), self.max_depth(root.right))
`, hints: ['An empty tree has depth 0.', 'A node adds 1 to the larger child depth.', 'Take max of left and right.'], tests: [t('balanced', [[3, 9, 20, null, null, 15, 7]], 3), t('chain', [[1, 2, null, 3]], 3), t('empty', [[]], 0), t('single', [[1]], 1)] }),
    ],
    practice: [{ problemId: 104, note: 'Write both recursive and iterative BFS versions.' }, { problemId: 226, note: 'Postorder thinking: invert both children, then swap.' }, { problemId: 543, note: 'Compute height while tracking the best path through each node.' }],
    finalAssessment: final(m7l1Quiz, [q('m7-dfs-f1', 'm7', 'm7-tree-basics-dfs', 'On a skewed tree with n nodes, what is the DFS call-stack space?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 0, 'The height is n, so n frames can be active.'), q('m7-dfs-f2', 'm7', 'm7-tree-basics-dfs', 'Which order would you use to free a tree’s children before deleting the parent?', ['Postorder', 'Preorder', 'Inorder', 'Level order'], 0, 'Postorder visits both children before the node.')]),
  }),

  lesson({
    slug: 'm7-tree-bfs-recursion', moduleId: 'm7', title: 'BFS and Recursive Tree Patterns', summary: 'Traverse level by level and solve path, view, and symmetry problems.',
    minutes: 65,
    objectives: ['Run BFS with a queue and identify level boundaries.', 'Solve tree problems that return a value, a list, or a Boolean.', 'Combine recursion with helper functions.'],
    beginner: [
      'Breadth-first search (BFS) visits nodes in order of distance from the root: all nodes at depth 0, then depth 1, then depth 2. Use a queue. Put the root in the queue; repeatedly remove the front node, process it, and append its non-empty children. This takes O(n) time and O(w) queue space, where w is the maximum width of the tree.',
      'To separate levels, record `level_size = len(queue)` before processing a level. Process exactly that many nodes, collecting their values and adding their children for the next level. After the inner loop, the queue contains only the next level.',
      'Many tree problems become easy once you choose the return value of the recursive function. “Height of a node” returns an integer. “Does a path exist?” returns a Boolean. “Collect all paths” usually takes a current path list and a results list. Decide what each call must return before writing code.',
    ],
    analogy: { title: 'A company org chart', text: 'DFS follows one reporting chain to the bottom before moving to a sibling. BFS reads the org chart row by row: first the CEO, then all direct reports, then all their reports. The queue holds the next row to read.' },
    visual: { caption: 'Level order of 3 (children 9, 20; 20 has children 15, 7).', steps: [{ label: 'Queue [3]', text: 'Level 0: process 3, add 9 and 20. Output [3].' }, { label: 'Queue [9, 20]', text: 'Level 1 size is 2. Process 9 and 20, add 15 and 7. Output [3], [9, 20].' }, { label: 'Queue [15, 7]', text: 'Level 2: process both, add nothing. Output [3], [9, 20], [15, 7].' }, { label: 'Done', text: 'Queue is empty. Three levels collected.' }] },
    walkthrough: [
      { title: 'Queue initialisation', text: 'If the root is None, return an empty result. Otherwise create `deque([root])`.' },
      { title: 'Process one level', text: 'Take `level_size = len(queue)`. Loop that many times: pop the left node, append its value to the level list, and add each non-empty child to the right of the queue.' },
      { title: 'Collect and continue', text: 'Append the level list to the result. Repeat while the queue is non-empty. For right-side view, append only the last node of each level.' },
    ],
    code: { title: 'Level order traversal', code: `from collections import deque


def level_order(root) -> list[list[int]]:
    if root is None:
        return []
    result: list[list[int]] = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
        result.append(level)
    return result
`, lineByLine: [{ line: 'queue = deque([root])', explain: 'Starts BFS with the root at the front.' }, { line: 'for _ in range(len(queue)):', explain: 'Locks the number of nodes in this level before children are added. Otherwise the loop would run into the next level.' }, { line: 'node = queue.popleft()', explain: 'Removes the oldest node in O(1).' }, { line: 'level.append(node.val)', explain: 'Collects values for the current level only.' }, { line: 'queue.append(node.left)', explain: 'Children wait for the next level. Only non-empty children are added.' }, { line: 'result.append(level)', explain: 'Stores the completed level, then repeats while any queued node remains.' }] },
    complexity: { time: 'O(n)', timeWhy: 'Every node enters and leaves the queue once.', space: 'O(w) for the queue, O(n) for the output', spaceWhy: 'The queue holds at most the widest level. The output holds all node values.' },
    mistakes: ['Iterating `len(queue)` live instead of saving it first; newly added children get processed as part of the same level.', 'Using list.pop(0) instead of deque.popleft().', 'Returning early for None without handling the empty-tree result shape.'],
    recognize: { when: 'Use BFS for level order, shortest path in a tree, right-side view, level averages, zigzag order, and minimum depth. Use recursive DFS for height, subtree properties, and root-to-leaf paths.', signals: ['“Level by level”, “level order”', '“Right side view”, “widest level”', '“Minimum depth” (first leaf found by BFS)', '“Connect next right pointer”'], avoid: 'Do not use BFS when you only need a single root-to-leaf aggregate; DFS is simpler and uses less memory on narrow trees. Do not assume BFS finds shortest paths in weighted graphs; that needs Dijkstra.' },
    quiz: m7l2Quiz,
    exercises: [
      ex({ id: 'm7-bfs-e1', title: 'Right side view', prompt: 'Return the values visible from the right side of the tree, ordered from top to bottom.', method: 'right_side_view', signature: 'self, root: TreeNode | None', argTypes: ['TreeNode'], solution: `class Solution:
    def right_side_view(self, root) -> list[int]:
        from collections import deque
        if root is None:
            return []
        result = []
        queue = deque([root])
        while queue:
            size = len(queue)
            for i in range(size):
                node = queue.popleft()
                if i == size - 1:
                    result.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
        return result
`, hints: ['Run BFS by level.', 'The last node removed at each level is visible from the right.', 'Save the level size before the loop.'], tests: [t('classic', [[1, 2, 3, null, 5, null, 4]], [1, 3, 4]), t('left chain', [[1, 2, null, 3]], [1, 2, 3]), t('single', [[1]], [1]), t('empty', [[]], [])] }),
      ex({ id: 'm7-bfs-e2', title: 'Symmetric tree', prompt: 'Return True if the tree is a mirror of itself around its centre.', method: 'is_symmetric', signature: 'self, root: TreeNode | None', argTypes: ['TreeNode'], solution: `class Solution:
    def is_symmetric(self, root) -> bool:
        def mirror(a, b) -> bool:
            if a is None or b is None:
                return a is b
            return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)
        return root is None or mirror(root.left, root.right)
`, hints: ['Two nodes are mirrors when their values match.', 'Compare a.left with b.right and a.right with b.left.', 'Empty children must match on both sides.'], tests: [t('symmetric', [[1, 2, 2, 3, 4, 4, 3]], true), t('not symmetric', [[1, 2, 2, null, 3, null, 3]], false), t('single', [[1]], true), t('empty', [[]], true)] }),
    ],
    practice: [{ problemId: 102, note: 'Group values by level using a fixed level size.' }, { problemId: 226, note: 'Swap children at every node recursively.' }, { problemId: 104, note: 'Try the recursive and BFS versions and compare space.' }],
    finalAssessment: final(m7l2Quiz, [q('m7-bfs-f1', 'm7', 'm7-tree-bfs-recursion', 'What is the queue space for a complete binary tree of n nodes?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 0, 'The last level holds about n/2 nodes.'), q('m7-bfs-f2', 'm7', 'm7-tree-bfs-recursion', 'For minimum depth of a binary tree, why can BFS stop at the first leaf?', ['BFS visits nodes in increasing depth order', 'BFS sorts the leaves', 'Recursion cannot find leaves', 'A leaf is always at the root'], 0, 'The first leaf encountered has the smallest depth.')]),
  }),

  lesson({
    slug: 'm7-binary-search-trees', moduleId: 'm7', title: 'Binary Search Trees', summary: 'Use BST ordering to search, validate, and select in O(h) time.',
    minutes: 65,
    objectives: ['Search and insert in a BST.', 'Validate a BST using allowed value bounds.', 'Find the kth smallest value using inorder traversal.'],
    beginner: [
      'A binary search tree (BST) is a binary tree with an ordering rule: for every node, all values in its left subtree are strictly smaller, and all values in its right subtree are strictly greater. Duplicates are often disallowed or given a separate rule in the problem statement.',
      'The rule is recursive: each subtree is also a BST. Searching compares the target with the current value and moves left or right. On a balanced tree, each step halves the candidates and costs O(log n). On a skewed tree, it becomes a linked list and costs O(n). The time bound for BST operations is O(h), where h is the height.',
      'To validate a BST, checking only each parent-child pair is wrong. A small value could be in the right subtree of a node several levels down. Instead, pass down an allowed range `(low, high)`. The root may be anywhere between negative and positive infinity. Going left lowers the upper bound to the current value; going right raises the lower bound.',
      'An inorder traversal of a BST visits values in ascending order. This gives a simple way to find the kth smallest: traverse inorder with a counter and return when the counter reaches k. You do not need to build the full sorted list.',
    ],
    analogy: { title: 'A decision tree at a library', text: 'At each shelf, a sign says “smaller call numbers left, larger right”. Finding a book takes one comparison per level. A badly arranged library where every new book goes to the far right turns the search into reading every shelf.' },
    visual: { caption: 'BST: 8 with left 3 (children 1, 6) and right 10 (right 14).', steps: [{ label: 'Search 6', text: '6 < 8 → go left to 3. 6 > 3 → go right to 6. Found.' }, { label: 'Valid?', text: '8 allows (-∞, ∞); left 3 gets (-∞, 8); its right 6 must be in (3, 8). 6 fits.' }, { label: 'Inorder', text: '1, 3, 6, 8, 10, 14. Sorted ascending.' }, { label: 'Kth smallest', text: 'k = 3 → the third value visited is 6.' }] },
    walkthrough: [
      { title: 'Search', text: 'Start at root. While node is not None: return True if values match; move left if target is smaller, right if larger. If the loop ends, return False.' },
      { title: 'Validate with bounds', text: 'Define `valid(node, low, high)`. If node is None, return True. If `node.val <= low` or `node.val >= high`, return False. Recurse left with high = node.val and right with low = node.val.' },
      { title: 'Kth smallest', text: 'Use an iterative inorder stack or recursion. Visit left subtree, decrement k when visiting a node, return that value when k becomes 0, then visit right subtree.' },
    ],
    code: { title: 'Validate a BST', code: `def is_valid_bst(root) -> bool:
    def valid(node, low: float, high: float) -> bool:
        if node is None:
            return True
        if node.val <= low or node.val >= high:
            return False
        return (valid(node.left, low, node.val) and
                valid(node.right, node.val, high))
    return valid(root, float("-inf"), float("inf"))
`, lineByLine: [{ line: 'def valid(node, low, high):', explain: 'Every value in this subtree must lie strictly between low and high.' }, { line: 'if node is None: return True', explain: 'An empty subtree has no value that can break the rule.' }, { line: 'if node.val <= low or node.val >= high:', explain: 'Equal values are rejected because this version of a BST keeps values distinct.' }, { line: 'valid(node.left, low, node.val)', explain: 'Left descendants must be smaller than the current node, so it replaces the upper bound.' }, { line: 'valid(node.right, node.val, high)', explain: 'Right descendants must be larger, so the current node replaces the lower bound.' }] },
    complexity: { time: 'O(h) search, insert, and delete; O(n) validation and kth smallest', timeWhy: 'Operations follow one root-to-leaf path. Validation and traversal may visit every node. h is the height, O(log n) when balanced and O(n) in the worst case.', space: 'O(h) recursion stack; O(h) extra for iterative kth-smallest', spaceWhy: 'Recursion or an explicit stack stores at most one path plus pending right branches.' },
    mistakes: ['Validating only direct children instead of passing bounds to whole subtrees.', 'Using `float("-inf")`/`float("inf")` and comparing against huge integers; Python compares int and float correctly for these sentinels, but node values can be compared with None bounds instead.', 'Assuming a BST is balanced and claiming O(log n) without checking the height.'],
    recognize: { when: 'Look for BST when the input is a BST or when the problem asks for sorted order, predecessor/successor, range search, or kth smallest.', signals: ['“In a BST…”', '“Kth smallest/largest in a BST”', '“Validate BST”, “insert/search/delete in BST”', 'Sorted order needed from tree values'], avoid: 'Do not use a BST when you need O(1) lookup by arbitrary key; hash maps are better. Do not validate with inorder alone unless you track the previous value carefully; bounds are harder to get wrong.' },
    quiz: m7l3Quiz,
    exercises: [
      ex({ id: 'm7-bst-e1', title: 'Search in a BST', prompt: 'Return True if `target` exists in the BST rooted at `root`.', method: 'search_bst', signature: 'self, root: TreeNode | None, target: int', argTypes: ['TreeNode', 'int'], solution: `class Solution:
    def search_bst(self, root, target: int) -> bool:
        node = root
        while node is not None:
            if node.val == target:
                return True
            node = node.left if target < node.val else node.right
        return False
`, hints: ['Start at the root.', 'Go left for smaller targets and right for larger targets.', 'If you fall off the tree, the target is absent.'], tests: [t('present', [[8, 3, 10, 1, 6, null, 14], 6], true), t('absent', [[8, 3, 10, 1, 6, null, 14], 7], false), t('root', [[5, 3, 8], 5], true), t('empty', [[], 1], false)] }),
      ex({ id: 'm7-bst-e2', title: 'Kth smallest value', prompt: 'Return the kth smallest value in a BST (1-indexed).', method: 'kth_smallest', signature: 'self, root: TreeNode | None, k: int', argTypes: ['TreeNode', 'int'], solution: `class Solution:
    def kth_smallest(self, root, k: int) -> int:
        stack = []
        node = root
        while stack or node is not None:
            while node is not None:
                stack.append(node)
                node = node.left
            node = stack.pop()
            k -= 1
            if k == 0:
                return node.val
            node = node.right
        return -1
`, hints: ['Use iterative inorder traversal.', 'Push all left descendants.', 'Pop, decrement k, and return when k is 0.'], tests: [t('second', [[3, 1, 4, null, 2], 2], 2), t('third', [[5, 3, 6, 2, 4, null, null, 1], 3], 3), t('smallest', [[5, 3, 8], 1], 3), t('largest', [[5, 3, 8], 3], 8)] }),
    ],
    practice: [{ problemId: 98, note: 'Pass a lower and upper bound; do not check only direct children.' }, { problemId: 230, note: 'Use iterative inorder and stop after k nodes.' }, { problemId: 236, note: 'BST ordering can simplify LCA; the general tree solution also works.' }],
    finalAssessment: final(m7l3Quiz, [q('m7-bst-f1', 'm7', 'm7-binary-search-trees', 'Is this a valid BST? Root 5, right child 8, and 8 has left child 4.', ['No, 4 is in the right subtree of 5 but is smaller than 5', 'Yes, because 4 < 8', 'Yes, because the tree is balanced', 'No, because 8 has no right child'], 0, 'All values in 5’s right subtree must be greater than 5.'), q('m7-bst-f2', 'm7', 'm7-binary-search-trees', 'What is the time to find the kth smallest value in a BST using inorder traversal?', ['O(h + k) with an early stop, O(n) worst case', 'O(1)', 'O(log n) always', 'O(n²)'], 0, 'It follows down and visits up to k nodes, at most n in total.')]),
  }),

  lesson({
    slug: 'm7-tree-structure-problems', moduleId: 'm7', title: 'Height, Diameter, Balance, and LCA', summary: 'Combine recursive answers from both subtrees to solve structural problems.',
    minutes: 70,
    objectives: ['Compute diameter with a postorder height function.', 'Check whether a tree is height-balanced.', 'Find the lowest common ancestor of two nodes.'],
    beginner: [
      'Many tree problems ask for a property of the whole tree that depends on both children. The pattern is: define a function that returns the information needed by the parent, and update a global or nonlocal answer while visiting a node. This is postorder dynamic programming on a tree.',
      'Height of a node is 0 for None, otherwise `1 + max(height(left), height(right))`. Diameter is the number of edges on the longest path between any two nodes. That path either lies entirely in one subtree or passes through the current node. A path through a node uses `height(left) + height(right)` edges. Check that value at every node while returning height.',
      'A tree is height-balanced if, at every node, the heights of the left and right subtrees differ by at most 1. A naive check recomputes height at every node, which costs O(n²) on a skewed tree. A better check returns -1 as a failure flag, or returns height and a Boolean, so each node is processed once.',
      'The lowest common ancestor (LCA) of two nodes p and q is the deepest node that has both as descendants. For a general binary tree: if the current node is p or q, return it. Recurse into both children. If both calls return a non-None result, p and q are in different subtrees, so the current node is the LCA. If only one side returns a node, pass that result up. For a BST, compare both values with the current node to choose a side.',
    ],
    analogy: { title: 'Two people in a family tree', text: 'The lowest common ancestor is the closest shared ancestor. Starting at the top, if both people are in the same branch, walk into that branch. If they split into different branches, you have found the meeting point.' },
    visual: { caption: 'Diameter of a tree with root 1: left chain 2 → 4 → 5 and right child 3.', steps: [{ label: 'At 4', text: 'left height 0, right height 1 → return 2. Diameter candidate 1.' }, { label: 'At 2', text: 'left height 2, right height 0 → return 3. Candidate 2.' }, { label: 'At 1', text: 'left height 3, right height 1 → candidate 4.' }, { label: 'Answer', text: 'Longest path is 5 → 4 → 2 → 1 → 3, which has 4 edges.' }] },
    walkthrough: [
      { title: 'Define the return value', text: 'For diameter and balance, each call returns the height of its subtree. This is the only information the parent needs.' },
      { title: 'Combine at the node', text: 'Compute left and right heights. For diameter, update `best = max(best, left + right)`. Return `1 + max(left, right)`.' },
      { title: 'Propagate failure', text: 'For balance, return -1 if either child returned -1 or if `abs(left - right) > 1`. Otherwise return the height. At the top, the tree is balanced exactly when the result is not -1.' },
    ],
    code: { title: 'Diameter of a binary tree', code: `def diameter_of_binary_tree(root) -> int:
    best = 0
    def height(node) -> int:
        nonlocal best
        if node is None:
            return 0
        left = height(node.left)
        right = height(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)
    height(root)
    return best
`, lineByLine: [{ line: 'best = 0', explain: 'Holds the largest number of edges seen on any path so far.' }, { line: 'nonlocal best', explain: 'Lets the nested function update the outer variable.' }, { line: 'if node is None: return 0', explain: 'An empty subtree has height 0 and contributes no edges.' }, { line: 'left = height(node.left)', explain: 'Recursively computes the height of the left subtree after its own best path is processed.' }, { line: 'best = max(best, left + right)', explain: 'The longest path through this node joins the deepest nodes on each side.' }, { line: 'return 1 + max(left, right)', explain: 'The height the parent needs. Only the taller child extends a path upward.' }] },
    complexity: { time: 'O(n)', timeWhy: 'Each node is visited once. Diameter, balance, and LCA all use one postorder-style pass.', space: 'O(h) recursion stack', spaceWhy: 'The active calls follow a root-to-leaf path; h can be n in a skewed tree.' },
    mistakes: ['Counting nodes instead of edges in the diameter, or adding 1 to `left + right` at the node incorrectly.', 'Recomputing height repeatedly when checking balance, giving O(n²).', 'For a general-tree LCA, forgetting that the current node might be p or q itself.', 'Using a global best without resetting it between calls; make it local to the function.'],
    recognize: { when: 'Use these patterns when the answer at a node depends on answers from both children. Diameter, balance, LCA, max path sum, and house-robber-on-tree all fit.', signals: ['“Longest path between any two nodes”', '“Height-balanced”', '“Lowest common ancestor”', '“Maximum path sum”'], avoid: 'Do not return only the final diameter from a helper that must also give height to its parent; the helper needs both pieces of information. Do not use a BST-specific LCA shortcut on an arbitrary binary tree.' },
    quiz: m7l4Quiz,
    exercises: [
      ex({ id: 'm7-struct-e1', title: 'Balanced binary tree', prompt: 'Return True if the tree is height-balanced: at every node, the two subtree heights differ by at most 1.', method: 'is_balanced', signature: 'self, root: TreeNode | None', argTypes: ['TreeNode'], solution: `class Solution:
    def is_balanced(self, root) -> bool:
        def height(node) -> int:
            if node is None:
                return 0
            left = height(node.left)
            if left == -1:
                return -1
            right = height(node.right)
            if right == -1 or abs(left - right) > 1:
                return -1
            return 1 + max(left, right)
        return height(root) != -1
`, hints: ['Return the height when balanced and -1 when not.', 'If either child returns -1, return -1 immediately.', 'Check abs(left - right) > 1.'], tests: [t('balanced', [[3, 9, 20, null, null, 15, 7]], true), t('unbalanced', [[1, 2, 2, 3, 3, null, null, 4, 4]], false), t('empty', [[]], true), t('single', [[1]], true)] }),
      ex({ id: 'm7-struct-e2', title: 'Lowest common ancestor by value', prompt: 'Return the value of the lowest common ancestor of nodes with values `p` and `q` in a binary tree. Values are unique and both nodes exist.', method: 'lca_value', signature: 'self, root: TreeNode | None, p: int, q: int', argTypes: ['TreeNode', 'int', 'int'], solution: `class Solution:
    def lca_value(self, root, p: int, q: int) -> int:
        if root is None:
            return -1
        if root.val == p or root.val == q:
            return root.val
        left = self.lca_value(root.left, p, q)
        right = self.lca_value(root.right, p, q)
        if left != -1 and right != -1:
            return root.val
        return left if left != -1 else right
`, hints: ['Return the node value if it matches p or q.', 'Search both children.', 'If both sides find something, this node is the LCA.'], tests: [t('split', [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 1], 3), t('same branch', [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 4], 5), t('root and leaf', [[1, 2, 3], 1, 3], 1), t('parent child', [[1, 2], 1, 2], 1)] }),
    ],
    practice: [{ problemId: 543, note: 'Return height from each call and update the best diameter on the way up.' }, { problemId: 236, note: 'Use the split condition: both left and right return a node.' }, { problemId: 104, note: 'The height function is the core of both diameter and balance.' }],
    finalAssessment: final(m7l4Quiz, [q('m7-struct-f1', 'm7', 'm7-tree-structure-problems', 'Why is the naive balance check O(n²) on a skewed tree?', ['It recomputes height for every subtree at every ancestor', 'It visits each node twice', 'It uses a queue', 'It sorts the node values'], 0, 'Height computation at each of n ancestors walks O(n) nodes, giving O(n²) total.'), q('m7-struct-f2', 'm7', 'm7-tree-structure-problems', 'A node has left subtree height 4 and right subtree height 0. Is it balanced?', ['No, the difference is 4', 'Yes, because one side is empty', 'Yes, because 4 + 0 = 4', 'Only if the node is the root'], 0, 'Balance requires |left - right| ≤ 1 at every node.')]),
  }),

  lesson({
    slug: 'm8-heap-internals', moduleId: 'm8', title: 'Heaps and Priority Queues', summary: 'Understand the array-based binary heap, sift operations, and Python’s heapq.',
    minutes: 70,
    objectives: ['Represent a binary heap as an array and navigate parent/child indices.', 'Implement sift-up, sift-down, and heapify.', 'Use heapq for min heaps and negated max heaps.'],
    beginner: [
      'A binary heap is a complete binary tree with a heap-order property. In a min heap, every parent is less than or equal to its children. Therefore the smallest item is always at the root. A max heap reverses the rule. A heap is not fully sorted; it only guarantees that the best item is on top.',
      'Because the tree is complete, it fits in an array without pointers. For index i, the left child is `2*i + 1`, the right child is `2*i + 2`, and the parent is `(i - 1) // 2`. The root is index 0. The last non-leaf index is `len(heap) // 2 - 1`.',
      'There are two repair operations. Sift up: after appending at the end, swap with the parent while the new value is smaller. Sift down: after replacing the root with the last value, swap with the smaller child until the heap property is restored. Each operation walks one root-to-leaf path, so each costs O(log n).',
      '`heapify` builds a heap from an arbitrary array in O(n) by sifting down from the last non-leaf to index 0. Python’s `heapq` module implements all of this. `heappush`, `heappop`, and `heapreplace` are O(log n); reading `heap[0]` is O(1). `heapq` is a min heap. For a max heap, store negated values.',
    ],
    analogy: { title: 'A tournament bracket', text: 'A min heap is a tournament where each match’s winner is the stronger player, except “stronger” means smaller. The overall winner sits at the top, but the rest of the players are only partly ordered. To find the runner-up, you only need to compare along the path the winner took.' },
    visual: { caption: 'Heapify [7, 3, 5, 1, 2] as a min heap.', steps: [{ label: 'Array', text: '[7, 3, 5, 1, 2]. Last non-leaf index = 5//2 - 1 = 1.' }, { label: 'Sift down index 1', text: 'Node 3, children 1 and 2. 3 > 1, swap with 1 → [7, 1, 5, 3, 2].' }, { label: 'Sift down index 0', text: 'Node 7, children 1 and 5. Swap with 1 → [1, 7, 5, 3, 2]. Now at index 1: children 3 and 2. 7 > 3, swap → [1, 3, 5, 7, 2].' }, { label: 'Result', text: 'Every parent is ≤ its children. Root 1 is the minimum. Only two sift paths were needed.' }] },
    walkthrough: [
      { title: 'Push', text: 'Append the value to the array. Set `i` to the last index. While `i > 0`, compute `parent = (i - 1) // 2`. If `heap[parent] <= heap[i]`, stop. Otherwise swap and set `i = parent`.' },
      { title: 'Pop', text: 'The minimum is `heap[0]`. Save it. Move the last item to index 0 and remove the last slot. Then sift down from 0: pick the smaller child, stop if the parent is already smaller, otherwise swap and continue.' },
      { title: 'Heapify', text: 'Copy the input. For `i` from `len(heap) // 2 - 1` down to 0, sift down from i. Leaves (indices past that point) are already valid heaps. The total work is O(n), not O(n log n).' },
    ],
    code: { title: 'Sift down and heapify', code: `def sift_down(heap: list[int], index: int) -> None:
    n = len(heap)
    while True:
        smallest = index
        left, right = 2 * index + 1, 2 * index + 2
        if left < n and heap[left] < heap[smallest]:
            smallest = left
        if right < n and heap[right] < heap[smallest]:
            smallest = right
        if smallest == index:
            return
        heap[index], heap[smallest] = heap[smallest], heap[index]
        index = smallest


def heapify(nums: list[int]) -> list[int]:
    heap = nums[:]
    for i in range(len(heap) // 2 - 1, -1, -1):
        sift_down(heap, i)
    return heap
`, lineByLine: [{ line: 'smallest = index', explain: 'Assumes the current node is the smallest until a child proves otherwise.' }, { line: 'left, right = 2 * index + 1, 2 * index + 2', explain: 'Array positions of the two children. Either may be outside the heap.' }, { line: 'if left < n and heap[left] < heap[smallest]:', explain: 'Checks the left child first, guarding against an out-of-range index.' }, { line: 'if smallest == index: return', explain: 'If no child is smaller, the heap property holds here and below.' }, { line: 'index = smallest', explain: 'Continues sifting down at the child that moved up. Only one path is followed.' }, { line: 'for i in range(len(heap) // 2 - 1, -1, -1):', explain: 'Processes non-leaf nodes from the bottom up, so children are valid heaps before their parents.' }] },
    complexity: { time: 'O(log n) push/pop, O(n) heapify, O(1) peek', timeWhy: 'Sift operations follow one tree path of height log n. Heapify does linear total work because most nodes are near the bottom.', space: 'O(1) extra inside a heap; O(n) to copy input for heapify', spaceWhy: 'The heap is an array. Heapify copies the input to avoid mutating it.' },
    mistakes: ['Using child indices 2i and 2i+1 on a 0-indexed heap; the correct indices are 2i+1 and 2i+2.', 'Forgetting to guard child indices with `< n`.', 'Using a max heap for ascending output from heapq, which is a min heap.', 'Assuming `heapq.heapify` returns a new heap; it rearranges the list in place and returns None.'],
    recognize: { when: 'Use a heap when you repeatedly need the smallest or largest item, when you maintain a dynamic set with a top priority, or when k is small compared with n.', signals: ['“Kth largest/smallest”, “top k”', '“Median from a data stream”', '“Merge k sorted lists”', '“Schedule tasks by priority”'], avoid: 'Do not use a heap when you only need one minimum and never remove items; a single pass is O(n). Do not use a heap for arbitrary key lookup; that is a hash map.' },
    quiz: m8l1Quiz,
    exercises: [
      ex({ id: 'm8-heap-e1', title: 'Kth smallest with a max heap', prompt: 'Return the kth smallest value in `nums` (1-indexed). Use a max heap of size k so memory is O(k).', method: 'find_kth_smallest', signature: 'self, nums: list[int], k: int', argTypes: ['int[]', 'int'], solution: `class Solution:
    def find_kth_smallest(self, nums: list[int], k: int) -> int:
        import heapq
        heap = []
        for value in nums:
            heapq.heappush(heap, -value)
            if len(heap) > k:
                heapq.heappop(heap)
        return -heap[0]
`, hints: ['Python heapq is a min heap; negate values to simulate a max heap.', 'Keep only k values.', 'The smallest of the k smallest is at the top (negated).'], tests: [t('basic', [[7, 10, 4, 3, 20, 15], 3], 7), t('smallest', [[3, 2, 1, 5, 6, 4], 1], 1), t('with duplicates', [[3, 3, 1, 2], 2], 2), t('all', [[4, 1, 9], 3], 9)] }),
      ex({ id: 'm8-heap-e2', title: 'Last stone weight', prompt: 'Repeatedly smash the two heaviest stones. If their weights differ, push the difference back. Return the weight of the last stone, or 0 if none remain.', method: 'last_stone_weight', signature: 'self, stones: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def last_stone_weight(self, stones: list[int]) -> int:
        import heapq
        heap = [-stone for stone in stones]
        heapq.heapify(heap)
        while len(heap) > 1:
            first = -heapq.heappop(heap)
            second = -heapq.heappop(heap)
            if first != second:
                heapq.heappush(heap, -(first - second))
        return -heap[0] if heap else 0
`, hints: ['Store negatives so heapq pops the largest stone.', 'Pop two, push their positive difference if nonzero.', 'If one stone remains, return it; otherwise return 0.'], tests: [t('classic', [[2, 7, 4, 1, 8, 1]], 1), t('all gone', [[2, 2]], 0), t('one', [[5]], 5), t('three', [[3, 7, 2]], 2)] }),
    ],
    practice: [{ problemId: 215, note: 'Use a min heap of size k for the kth largest.' }, { problemId: 347, note: 'Count frequencies, then keep the k largest counts in a min heap.' }, { problemId: 973, note: 'Keep the k closest points with a max heap of distances.' }],
    finalAssessment: final(m8l1Quiz, [q('m8-heap-f1', 'm8', 'm8-heap-internals', 'Why is heapify O(n) and not O(n log n)?', ['Most nodes are near the bottom where sift-down height is small; total work sums to O(n)', 'It sorts the array first', 'It only compares parents with one child', 'It uses a hash table'], 0, 'The sum of node counts times their height is linear.'), q('m8-heap-f2', 'm8', 'm8-heap-internals', 'Where is the parent of index 4 in a 0-indexed heap?', ['Index 1', 'Index 2', 'Index 8', 'Index 3'], 0, '(4 - 1) // 2 = 1.')]),
  }),

  lesson({
    slug: 'm8-heap-patterns', moduleId: 'm8', title: 'Top K, Kth Elements, and Two Heaps', summary: 'Apply heaps to selection, streaming medians, and k-way problems.',
    minutes: 75,
    objectives: ['Choose heap size and direction for top-k and kth-element problems.', 'Maintain a running median with two heaps.', 'Use heaps for k closest points and greedy rearrangement.'],
    beginner: [
      'For “k largest”, keep a min heap of size k. Push each value; when the heap grows past k, pop the smallest. The heap always holds the k largest values seen so far, and the smallest of them is the kth largest. For “k smallest”, keep a max heap of size k using negated values. The time is O(n log k) and the space is O(k).',
      'The two-heap pattern maintains a stream of numbers in two halves. A max heap `small` holds the lower half; a min heap `large` holds the upper half. Keep `len(small)` equal to `len(large)` or one greater. The median is the top of small for odd counts, or the average of both tops for even counts. After adding a number, rebalance by moving a top item between heaps.',
      'For k closest points, keep a max heap of size k keyed by squared distance. Squared distance avoids square roots and still preserves order. For “reorganize string”, use a max heap of character counts: repeatedly take the most frequent character and a different previous character, append them, and push the reduced counts back.',
      'Priority queues also solve k-way merges and shortest-path algorithms. Whenever a greedy choice must always pick the current best among many candidates, a heap is likely the right tool.',
    ],
    analogy: { title: 'Two boxes around the middle', text: 'Imagine splitting a sorted line of people into a left box and a right box so there are almost equally many in each. The tallest person in the left box and the shortest in the right box stand next to the centre. Those two people determine the median without sorting the whole line again.' },
    visual: { caption: 'Median stream: add 5, 2, 8, 1.', steps: [{ label: '5', text: 'small (max): [5], large (min): []. Median = 5.' }, { label: '2', text: '2 ≤ 5 → small: [5, 2]. Rebalance: move 5 to large. small: [2], large: [5]. Median = (2 + 5) / 2 = 3.5.' }, { label: '8', text: '8 > 2 → large: [5, 8]. Move 5 to small. small: [5, 2], large: [8]. Median = 5.' }, { label: '1', text: '1 ≤ 5 → small: [5, 2, 1]. Rebalance move 5 to large. small: [2, 1], large: [5, 8]. Median = (2 + 5) / 2 = 3.5.' }] },
    walkthrough: [
      { title: 'Set the heap direction', text: 'Write the invariant in words first: “heap holds the k largest; root is the smallest of them.” Then translate: min heap of size k, pop when size > k.' },
      { title: 'Two-heap add', text: 'If small is empty or num ≤ -small[0], push -num onto small; otherwise push num onto large. Then rebalance: if small has more than one extra item, move its top to large; if large has more items than small, move large’s top to small.' },
      { title: 'Two-heap median', text: 'If sizes are equal, return the average of both tops. Otherwise return the top of small. With integer input, the average may be a float; the median stream problem accepts either int or float.' },
    ],
    code: { title: 'Running median with two heaps', code: `import heapq


class MedianFinder:
    def __init__(self):
        self.small = []  # max heap (negated): lower half
        self.large = []  # min heap: upper half

    def add_num(self, num: int) -> None:
        if not self.small or num <= -self.small[0]:
            heapq.heappush(self.small, -num)
        else:
            heapq.heappush(self.large, num)
        if len(self.small) > len(self.large) + 1:
            heapq.heappush(self.large, -heapq.heappop(self.small))
        elif len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def find_median(self) -> float:
        if len(self.small) == len(self.large):
            return (-self.small[0] + self.large[0]) / 2
        return -self.small[0]
`, lineByLine: [{ line: 'self.small = []  # max heap (negated): lower half', explain: 'Python has only a min heap, so negate values to simulate a max heap.' }, { line: 'if not self.small or num <= -self.small[0]:', explain: 'Numbers at or below the lower-half maximum belong in small. -small[0] recovers the real value.' }, { line: 'if len(self.small) > len(self.large) + 1:', explain: 'small may hold at most one extra item. Move its largest to large.' }, { line: 'elif len(self.large) > len(self.small):', explain: 'large may never be larger than small. Move its smallest to small.' }, { line: 'return (-self.small[0] + self.large[0]) / 2', explain: 'With equal sizes, the median is halfway between the two middle values.' }, { line: 'return -self.small[0]', explain: 'With odd size, small has one extra item and its top is the median.' }] },
    complexity: { time: 'O(log n) per add, O(1) per median; O(n log k) for top-k scans', timeWhy: 'Heap push and pop cost O(log n). Heap tops are read in constant time. Each of n items enters a heap of size at most k.', space: 'O(n) for the stream, O(k) for top-k', spaceWhy: 'Two-heap structure stores every number across the two heaps. Top-k keeps only k candidates.' },
    mistakes: ['Mixing max and min heap logic without negating; check the sign on every access.', 'Comparing len(small) and len(large) after each add but forgetting the opposite imbalance direction.', 'Using a max heap of all n values for k largest, which costs O(n log n) time and O(n) space instead of O(n log k) and O(k).', 'Forgetting that heapq.heapify works in place.'],
    recognize: { when: 'Use top-k heaps when k is much smaller than n or data arrives as a stream. Use two heaps for medians or balancing two groups. Use a heap whenever the next item to process is the current min or max.', signals: ['“Kth largest/smallest”, “k closest”, “top k frequent”', '“Median from data stream”', '“Reorganize string”, “task scheduler”', '“Merge k sorted lists”'], avoid: 'Do not use a heap when k is close to n and you need the full sorted order; sorting is simpler. Do not use two heaps for a static median; sort once or use quickselect.' },
    quiz: m8l2Quiz,
    exercises: [
      ex({ id: 'm8-patterns-e1', title: 'K closest points to the origin', prompt: 'Return the k points closest to (0, 0), sorted by distance ascending (ties by x, then y). Use a heap of size k.', method: 'k_closest', signature: 'self, points: list[list[int]], k: int', argTypes: ['int[][]', 'int'], solution: `class Solution:
    def k_closest(self, points: list[list[int]], k: int) -> list[list[int]]:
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
`, hints: ['Use squared distance to avoid floating point.', 'Keep a max heap of size k by negating distance, x, and y.', 'After the scan, convert back and sort the result for a stable output.'], tests: [t('classic', [[[1, 3], [-2, 2]], 1], [[-2, 2]]), t('two closest', [[[3, 3], [5, -1], [-2, 4]], 2], [[3, 3], [-2, 4]]), t('all', [[[0, 1], [1, 0]], 2], [[0, 1], [1, 0]]), t('one', [[[1, 1]], 1], [[1, 1]])] }),
      ex({ id: 'm8-patterns-e2', title: 'Reorganize string', prompt: 'Rearrange the characters of `s` so that no two adjacent characters are the same. Return any valid arrangement, or an empty string if none exists.', method: 'reorganize_string', signature: 'self, s: str', argTypes: ['string'], solution: `class Solution:
    def reorganize_string(self, s: str) -> str:
        import heapq
        counts: dict[str, int] = {}
        for char in s:
            counts[char] = counts.get(char, 0) + 1
        heap = [(-count, char) for char, count in counts.items()]
        heapq.heapify(heap)
        result = []
        previous = None
        while heap:
            count, char = heapq.heappop(heap)
            result.append(char)
            count += 1
            if previous is not None:
                heapq.heappush(heap, previous)
            previous = (count, char) if count < 0 else None
        return "".join(result) if len(result) == len(s) else ""
`, hints: ['Count characters and put (-count, char) into a heap.', 'Hold the previously used character out of the heap for one step.', 'If the result is shorter than s, no valid arrangement exists.'], tests: [t('possible', ['aab'], 'aba'), t('impossible', ['aaab'], ''), t('single', ['a'], 'a'), t('mixed', ['vvvlo'], 'vlvov')] }),
    ],
    practice: [{ problemId: 295, note: 'Maintain the lower half in a max heap and the upper half in a min heap.' }, { problemId: 973, note: 'Keep k closest points with a max heap of size k.' }, { problemId: 347, note: 'Count frequencies, then heap the counts; or sort the distinct values.' }],
    finalAssessment: final(m8l2Quiz, [q('m8-patterns-f1', 'm8', 'm8-heap-patterns', 'What is the time cost of the top-k-frequency heap solution for n values with d distinct values?', ['O(n + d log k)', 'O(nk)', 'O(n²)', 'O(k log n)'], 0, 'Counting is O(n), and d heap operations cost O(log k) each.'), q('m8-patterns-f2', 'm8', 'm8-heap-patterns', 'If large has two more items than small, what should you do?', ['Move the smallest item from large to small', 'Move the largest item from small to large', 'Swap both tops', 'Nothing; large may be bigger'], 0, 'Keep small equal to or one larger than large, so rebalance from large.')]),
  }),
];
