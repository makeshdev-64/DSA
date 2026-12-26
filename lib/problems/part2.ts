import { design, method, p } from './helpers';

export const problemsPart2 = [
  p({
    id: 92, slug: 'reverse-linked-list-ii', title: 'Reverse Linked List II', difficulty: 'Medium', moduleId: 'm3', patterns: ['linked-list', 'dummy-node'], stage: 3, interviewPick: true,
    summary: 'Reverse only the nodes between positions left and right (1-indexed) in one pass, then return the list.',
    examples: [{ input: 'head = [1,2,3,4,5], left = 2, right = 4', output: '[1,4,3,2,5]' }],
    constraints: ['1 ≤ left ≤ right ≤ list length', '0 ≤ nodes ≤ 500'],
    hints: ['Use a dummy node so left = 1 needs no special case.', 'Move the node after the sublist start to the front of the sublist, right - left times.'],
    bruteForce: { idea: 'Copy values to an array, reverse the slice, and write values back.', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'Dummy node plus in-place sublist reversal.', steps: ['Walk to the node before left.', 'Repeat right - left times: move the node after start to just after before.', 'Return dummy.next.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def reverseBetween(self, head, left: int, right: int):
        dummy = ListNode(0, head)
        before = dummy
        for _ in range(left - 1):
            before = before.next
        start = before.next
        for _ in range(right - left):
            moved = start.next
            start.next = moved.next
            moved.next = before.next
            before.next = moved
        return dummy.next
`,
    harness: method('reverseBetween', ['ListNode', 'int', 'int'], 'listNode'),
    tests: [{ name: 'classic', input: [[1, 2, 3, 4, 5], 2, 4], expected: [1, 4, 3, 2, 5] }, { name: 'single node range', input: [[5], 1, 1], expected: [5] }, { name: 'whole list', input: [[3, 5], 1, 2], expected: [5, 3], hidden: true }, { name: 'from head', input: [[1, 2, 3], 1, 2], expected: [2, 1, 3], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'The walk plus the number of moved nodes is at most n.' },
    relatedIds: [206, 234],
  }),
  p({
    id: 98, slug: 'validate-binary-search-tree', title: 'Validate Binary Search Tree', difficulty: 'Medium', moduleId: 'm7', patterns: ['dfs', 'bst'], stage: 7, interviewPick: true,
    summary: 'Decide whether a binary tree is a valid binary search tree: every left descendant is smaller than a node and every right descendant is larger.',
    examples: [{ input: 'root = [2,1,3]', output: 'true' }, { input: 'root = [5,1,4,null,null,3,6]', output: 'false' }],
    constraints: ['0 ≤ nodes ≤ 10⁴', 'Node values fit in 32-bit signed integers'],
    hints: ['Checking only parent and child is not enough.', 'Pass a lower and upper bound into each subtree.'],
    bruteForce: { idea: 'Flatten the tree with an inorder traversal and check that the values are strictly increasing.', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'DFS with value bounds.', steps: ['valid(node, low, high) returns True for None.', 'Reject if node.val is outside (low, high).', 'Left subtree gets high = node.val; right subtree gets low = node.val.'], complexity: 'O(n) time, O(h) stack space' },
    solution: `class Solution:
    def isValidBST(self, root) -> bool:
        def valid(node, low, high):
            if node is None:
                return True
            if node.val <= low or node.val >= high:
                return False
            return valid(node.left, low, node.val) and valid(node.right, node.val, high)
        return valid(root, float("-inf"), float("inf"))
`,
    harness: method('isValidBST', ['TreeNode']),
    tests: [{ name: 'valid', input: [[2, 1, 3]], expected: true }, { name: 'deep violation', input: [[5, 1, 4, null, null, 3, 6]], expected: false }, { name: 'empty', input: [[]], expected: true, hidden: true }, { name: 'duplicate', input: [[2, 2, 3]], expected: false, hidden: true }, { name: 'right subtree small', input: [[5, 4, 6, null, null, 3, 7]], expected: false, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Every node is visited once; the recursion stack is the tree height.' },
    relatedIds: [230, 236],
  }),
  p({
    id: 102, slug: 'binary-tree-level-order-traversal', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', moduleId: 'm7', patterns: ['bfs'], stage: 7, interviewPick: true,
    summary: 'Return the node values level by level from top to bottom, with each level as its own list.',
    examples: [{ input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' }],
    constraints: ['0 ≤ nodes ≤ 2000'],
    hints: ['Use a queue.', 'Take the queue length before processing a level so new children are not included in it.'],
    bruteForce: { idea: 'Use DFS with a depth parameter and append each value to result[depth].', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'BFS with a level-size loop.', steps: ['Put root in a queue.', 'For each level, pop exactly len(queue) nodes and queue their children.', 'Append the level list to the result.'], complexity: 'O(n) time, O(w) queue space' },
    solution: `class Solution:
    def levelOrder(self, root) -> list[list[int]]:
        from collections import deque
        if root is None:
            return []
        result = []
        queue = deque([root])
        while queue:
            level = []
            for _ in range(len(queue)):
                node = queue.popleft()
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            result.append(level)
        return result
`,
    harness: method('levelOrder', ['TreeNode']),
    tests: [{ name: 'classic', input: [[3, 9, 20, null, null, 15, 7]], expected: [[3], [9, 20], [15, 7]] }, { name: 'single', input: [[1]], expected: [[1]] }, { name: 'empty', input: [[]], expected: [], hidden: true }, { name: 'left chain', input: [[1, 2, null, 3]], expected: [[1], [2], [3]], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(w)', why: 'Every node enters and leaves the queue once; the queue holds the widest level.' },
    relatedIds: [104, 226],
  }),
  p({
    id: 104, slug: 'maximum-depth-of-binary-tree', title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', moduleId: 'm7', patterns: ['dfs'], stage: 7, interviewPick: true,
    summary: 'Return the number of nodes along the longest path from the root down to the farthest leaf.',
    examples: [{ input: 'root = [3,9,20,null,null,15,7]', output: '3' }, { input: 'root = []', output: '0' }],
    constraints: ['0 ≤ nodes ≤ 10⁴'],
    hints: ['An empty tree has depth 0.', 'A node adds 1 to the larger depth of its two children.'],
    bruteForce: { idea: 'Explore all root-to-leaf paths and track the maximum length.', complexity: 'O(n) time, O(h) space' },
    optimized: { idea: 'Postorder recursion returning height.', steps: ['Return 0 for None.', 'left = maxDepth(node.left), right = maxDepth(node.right).', 'Return 1 + max(left, right).'], complexity: 'O(n) time, O(h) space' },
    solution: `class Solution:
    def maxDepth(self, root) -> int:
        if root is None:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))
`,
    harness: method('maxDepth', ['TreeNode']),
    tests: [{ name: 'balanced', input: [[3, 9, 20, null, null, 15, 7]], expected: 3 }, { name: 'chain', input: [[1, 2, null, 3]], expected: 3 }, { name: 'empty', input: [[]], expected: 0, hidden: true }, { name: 'single', input: [[1]], expected: 1, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Each node is visited once; stack depth equals tree height.' },
    relatedIds: [543, 102],
  }),
  p({
    id: 121, slug: 'best-time-to-buy-and-sell-stock', title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', moduleId: 'm2', patterns: ['greedy'], stage: 2, interviewPick: true,
    summary: 'Given daily prices, return the largest profit from buying once and selling on a later day. Return 0 if no profit is possible.',
    examples: [{ input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy at 1 and sell at 6.' }, { input: 'prices = [7,6,4,3,1]', output: '0' }],
    constraints: ['1 ≤ prices.length ≤ 10⁵', '0 ≤ prices[i] ≤ 10⁴'],
    hints: ['For each selling day, the best buy is the minimum price before it.', 'Keep the minimum price seen so far and the best profit.'],
    bruteForce: { idea: 'Try every buy day and every later sell day.', complexity: 'O(n²) time, O(1) space' },
    optimized: { idea: 'One pass tracking the lowest price so far.', steps: ['min_price = prices[0], best = 0.', 'For each later price, update best with price - min_price.', 'Update min_price = min(min_price, price).'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        min_price = prices[0]
        best = 0
        for price in prices[1:]:
            best = max(best, price - min_price)
            min_price = min(min_price, price)
        return best
`,
    harness: method('maxProfit', ['int[]']),
    tests: [{ name: 'classic', input: [[7, 1, 5, 3, 6, 4]], expected: 5 }, { name: 'falling', input: [[7, 6, 4, 3, 1]], expected: 0 }, { name: 'single', input: [[5]], expected: 0, hidden: true }, { name: 'rising', input: [[1, 2, 3]], expected: 2, hidden: true }, { name: 'best at end', input: [[2, 4, 1, 9]], expected: 8, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Each price is processed once with two running values.' },
    relatedIds: [53, 55],
  }),
  p({
    id: 125, slug: 'valid-palindrome', title: 'Valid Palindrome', difficulty: 'Easy', moduleId: 'm2', patterns: ['two-pointers', 'strings'], stage: 2, interviewPick: true,
    summary: 'Return True if a string reads the same forward and backward after removing non-alphanumeric characters and ignoring letter case.',
    examples: [{ input: 's = "A man, a plan, a canal: Panama"', output: 'true' }, { input: 's = "race a car"', output: 'false' }],
    constraints: ['1 ≤ s.length ≤ 2 × 10⁵', 's contains printable ASCII characters'],
    hints: ['Use two pointers at the ends.', 'Skip characters that are not letters or digits.'],
    bruteForce: { idea: 'Build a cleaned lowercase string, then compare it with its reverse.', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'Two pointers that skip non-alphanumeric characters.', steps: ['Move left to the next alphanumeric character.', 'Move right to the previous alphanumeric character.', 'Compare lowercase characters; return False on mismatch.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and not s[left].isalnum():
                left += 1
            while left < right and not s[right].isalnum():
                right -= 1
            if s[left].lower() != s[right].lower():
                return False
            left += 1
            right -= 1
        return True
`,
    harness: method('isPalindrome', ['string']),
    tests: [{ name: 'classic', input: ['A man, a plan, a canal: Panama'], expected: true }, { name: 'not palindrome', input: ['race a car'], expected: false }, { name: 'punctuation only', input: ['.,'], expected: true, hidden: true }, { name: 'digit', input: ['0P'], expected: false, hidden: true }, { name: 'empty', input: [''], expected: true, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Each pointer crosses the string once and only a few indices are stored.' },
    relatedIds: [11, 234],
  }),
  p({
    id: 128, slug: 'longest-consecutive-sequence', title: 'Longest Consecutive Sequence', difficulty: 'Medium', moduleId: 'm5', patterns: ['hashing'], stage: 5, interviewPick: true,
    summary: 'Return the length of the longest run of consecutive integers in an unsorted array. Aim for O(n) average time.',
    examples: [{ input: 'nums = [100,4,200,1,3,2]', output: '4', explanation: '1,2,3,4' }, { input: 'nums = [0,3,7,2,5,8,4,6,0,1]', output: '9' }],
    constraints: ['0 ≤ nums.length ≤ 10⁵', '-10⁹ ≤ nums[i] ≤ 10⁹'],
    hints: ['Put all values in a set.', 'Only start counting from a value whose predecessor is absent.'],
    bruteForce: { idea: 'Sort the distinct values and scan for consecutive runs.', complexity: 'O(n log n) time, O(n) space' },
    optimized: { idea: 'Hash set plus run starts.', steps: ['Build a set of values.', 'For each value with value - 1 absent, count upward while value + length exists.', 'Track the largest count.'], complexity: 'O(n) average time, O(n) space' },
    solution: `class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        values = set(nums)
        best = 0
        for value in values:
            if value - 1 not in values:
                length = 1
                while value + length in values:
                    length += 1
                best = max(best, length)
        return best
`,
    harness: method('longestConsecutive', ['int[]']),
    tests: [{ name: 'classic', input: [[100, 4, 200, 1, 3, 2]], expected: 4 }, { name: 'longer', input: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9 }, { name: 'empty', input: [[]], expected: 0, hidden: true }, { name: 'duplicates', input: [[1, 2, 0, 1]], expected: 3, hidden: true }, { name: 'no adjacent', input: [[10, 30, 20]], expected: 1, hidden: true }],
    complexity: { time: 'O(n) average', space: 'O(n)', why: 'Each run is extended only from its start, so the inner while loop runs O(n) times in total.' },
    relatedIds: [217, 49],
  }),
  p({
    id: 136, slug: 'single-number', title: 'Single Number', difficulty: 'Easy', moduleId: 'm14', patterns: ['bit-manipulation'], stage: 14, interviewPick: true,
    summary: 'Every value in the array appears twice except for one value, which appears once. Find it in linear time with constant extra space.',
    examples: [{ input: 'nums = [2,2,1]', output: '1' }, { input: 'nums = [4,1,2,1,2]', output: '4' }],
    constraints: ['1 ≤ nums.length ≤ 3 × 10⁴', 'Every element appears twice except one'],
    hints: ['XOR is commutative and associative.', 'x XOR x equals 0, and x XOR 0 equals x.'],
    bruteForce: { idea: 'Count occurrences with a hash map and return the value with count 1.', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'XOR every value together.', steps: ['Set result = 0.', 'For each value, result ^= value.', 'Return result; all pairs cancel.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def singleNumber(self, nums: list[int]) -> int:
        result = 0
        for value in nums:
            result ^= value
        return result
`,
    harness: method('singleNumber', ['int[]']),
    tests: [{ name: 'basic', input: [[2, 2, 1]], expected: 1 }, { name: 'second', input: [[4, 1, 2, 1, 2]], expected: 4 }, { name: 'single', input: [[7]], expected: 7, hidden: true }, { name: 'negatives', input: [[-3, 5, 5]], expected: -3, hidden: true }, { name: 'zero', input: [[0, 1, 1]], expected: 0, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'One pass and one accumulator integer.' },
    relatedIds: [338, 268],
  }),
  p({
    id: 141, slug: 'linked-list-cycle', title: 'Linked List Cycle', difficulty: 'Easy', moduleId: 'm3', patterns: ['fast-slow-pointers', 'linked-list'], stage: 3, interviewPick: true,
    summary: 'Given the head of a linked list, return True if the list has a cycle: some node’s next pointer leads back to an earlier node.',
    examples: [{ input: 'head = [3,2,0,-4], tail connects to index 1', output: 'true' }, { input: 'head = [1], no cycle', output: 'false' }],
    constraints: ['0 ≤ nodes ≤ 10⁴', 'Cycle position is -1 or a valid index'],
    hints: ['Move a slow pointer one step and a fast pointer two steps.', 'If they meet, there is a cycle; if fast reaches None, there is not.'],
    bruteForce: { idea: 'Store visited node references in a set and check for a repeat.', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'Floyd’s fast and slow pointers.', steps: ['Start slow = fast = head.', 'While fast and fast.next exist, advance slow by 1 and fast by 2.', 'Return True if slow is fast; otherwise return False when the loop ends.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def hasCycle(self, head) -> bool:
        slow = fast = head
        while fast is not None and fast.next is not None:
            slow = slow.next
            fast = fast.next.next
            if slow is fast:
                return True
        return False
`,
    harness: method('hasCycle', ['cycleList']),
    tests: [{ name: 'cycle to index 1', input: [[[3, 2, 0, -4], 1]], expected: true }, { name: 'two-node cycle', input: [[[1, 2], 0]], expected: true }, { name: 'no cycle', input: [[[1], -1]], expected: false, hidden: true }, { name: 'empty', input: [[[], -1]], expected: false, hidden: true }, { name: 'tail to head', input: [[[1, 2, 3], 0]], expected: true, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'The fast pointer covers at most n nodes before reaching the end or meeting slow.' },
    relatedIds: [876, 146],
  }),
  p({
    id: 146, slug: 'lru-cache', title: 'LRU Cache', difficulty: 'Medium', moduleId: 'm3', patterns: ['linked-list', 'hashing'], stage: 3, interviewPick: true,
    summary: 'Design a cache with fixed capacity. get(key) returns the value and marks it recently used, or -1. put(key, value) inserts or updates and evicts the least recently used key when full. Both operations must be O(1) average.',
    examples: [{ input: 'LRUCache(2); put(1,1); put(2,2); get(1); put(3,3); get(2)', output: '[null, null, 1, null, -1]' }],
    constraints: ['1 ≤ capacity ≤ 3000', 'Up to 2 × 10⁵ get and put calls', 'Key and value are integers'],
    hints: ['Store key → node in a dictionary.', 'Keep a doubly linked list from most recent (front) to least recent (back), with dummy head and tail.'],
    bruteForce: { idea: 'Keep a dictionary plus a list of recently used keys and search or shift it on every operation.', complexity: 'O(n) per get/put, O(n) space' },
    optimized: { idea: 'Hash map plus doubly linked list.', steps: ['_remove(node) detaches a node in O(1).', '_add_front(node) links it after a dummy head.', 'On get or update, move the node to the front; on insert when full, evict tail.prev.'], complexity: 'O(1) average per operation, O(capacity) space' },
    solution: `class Node:
    def __init__(self, key=0, value=0):
        self.key, self.value = key, value
        self.prev = self.next = None


class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.nodes = {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_front(self, node):
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.nodes.get(key)
        if node is None:
            return -1
        self._remove(node)
        self._add_front(node)
        return node.value

    def put(self, key: int, value: int) -> None:
        node = self.nodes.get(key)
        if node is not None:
            node.value = value
            self._remove(node)
            self._add_front(node)
            return
        if len(self.nodes) == self.capacity:
            lru = self.tail.prev
            self._remove(lru)
            del self.nodes[lru.key]
        node = Node(key, value)
        self.nodes[key] = node
        self._add_front(node)
`,
    harness: design('LRUCache'),
    starter: `class LRUCache:\n    def __init__(self, capacity: int):\n        # TODO: map + doubly linked list\n        pass\n\n    def get(self, key: int) -> int:\n        return -1\n\n    def put(self, key: int, value: int) -> None:\n        pass\n`,
    tests: [{ name: 'classic', input: [['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]], expected: [null, null, null, 1, null, -1, null, -1, 3, 4] }, { name: 'update counts as use', input: [['LRUCache', 'put', 'put', 'put', 'get', 'put', 'get', 'get', 'get'], [[2], [1, 1], [2, 2], [1, 9], [2], [3, 3], [1], [2], [3]]], expected: [null, null, null, null, 2, null, -1, 2, 3], hidden: true }, { name: 'capacity one', input: [['LRUCache', 'put', 'get', 'put', 'get', 'get'], [[1], [2, 1], [2], [3, 2], [2], [3]]], expected: [null, null, 1, null, -1, 2], hidden: true }],
    complexity: { time: 'O(1) average per get/put', space: 'O(capacity)', why: 'Map lookup plus at most a constant number of pointer changes.' },
    relatedIds: [21, 141],
  }),
  p({
    id: 153, slug: 'find-minimum-in-rotated-sorted-array', title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', moduleId: 'm6', patterns: ['binary-search'], stage: 6, interviewPick: true,
    summary: 'A sorted array of distinct values was rotated at an unknown pivot. Return its minimum value in O(log n) time.',
    examples: [{ input: 'nums = [3,4,5,1,2]', output: '1' }, { input: 'nums = [4,5,6,7,0,1,2]', output: '0' }],
    constraints: ['1 ≤ nums.length ≤ 5000', 'All values are distinct'],
    hints: ['Compare the middle value with the rightmost value.', 'If nums[mid] > nums[hi], the minimum is in the right half; otherwise it is in the left half including mid.'],
    bruteForce: { idea: 'Scan all values and return the minimum.', complexity: 'O(n) time, O(1) space' },
    optimized: { idea: 'Binary search on the rotation point.', steps: ['lo = 0, hi = n - 1.', 'While lo < hi, mid = (lo + hi) // 2.', 'If nums[mid] > nums[hi], lo = mid + 1; else hi = mid.', 'Return nums[lo].'], complexity: 'O(log n) time, O(1) space' },
    solution: `class Solution:
    def findMin(self, nums: list[int]) -> int:
        lo, hi = 0, len(nums) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] > nums[hi]:
                lo = mid + 1
            else:
                hi = mid
        return nums[lo]
`,
    harness: method('findMin', ['int[]']),
    tests: [{ name: 'classic', input: [[3, 4, 5, 1, 2]], expected: 1 }, { name: 'unrotated', input: [[4, 5, 6, 7, 0, 1, 2]], expected: 0 }, { name: 'sorted', input: [[11, 13, 15, 17]], expected: 11, hidden: true }, { name: 'single', input: [[5]], expected: 5, hidden: true }, { name: 'two reversed', input: [[2, 1]], expected: 1, hidden: true }],
    complexity: { time: 'O(log n)', space: 'O(1)', why: 'The range halves on each iteration.' },
    relatedIds: [33, 704],
  }),
  p({
    id: 155, slug: 'min-stack', title: 'Min Stack', difficulty: 'Medium', moduleId: 'm4', patterns: ['monotonic-stack'], stage: 4, interviewPick: true,
    summary: 'Design a stack that supports push, pop, top, and retrieving the minimum element, all in O(1) time.',
    examples: [{ input: 'MinStack(); push(-2); push(0); push(-3); getMin(); pop(); top(); getMin()', output: '[null,null,null,null,-3,null,0,-2]' }],
    constraints: ['Up to 3 × 10⁴ operations', 'pop, top, and getMin are called on a non-empty stack'],
    hints: ['Store pairs (value, minimum_so_far) in one stack.', 'Each new minimum depends only on the previous minimum.'],
    bruteForce: { idea: 'Keep a list and scan it for the minimum in getMin.', complexity: 'O(1) push/pop/top, O(n) getMin' },
    optimized: { idea: 'One stack of (value, current_min) pairs, or two parallel stacks.', steps: ['On push, the new min is min(x, current min).', 'On pop, remove the top pair; the previous min is restored automatically.', 'getMin returns the top pair’s min.'], complexity: 'O(1) per operation, O(n) space' },
    solution: `class MinStack:
    def __init__(self):
        self.stack = []

    def push(self, val: int) -> None:
        current_min = val if not self.stack else min(val, self.stack[-1][1])
        self.stack.append((val, current_min))

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1][0]

    def getMin(self) -> int:
        return self.stack[-1][1]
`,
    harness: design('MinStack'),
    starter: `class MinStack:\n    def __init__(self):\n        pass\n\n    def push(self, val: int) -> None:\n        pass\n\n    def pop(self) -> None:\n        pass\n\n    def top(self) -> int:\n        return 0\n\n    def getMin(self) -> int:\n        return 0\n`,
    tests: [{ name: 'classic', input: [['MinStack', 'push', 'push', 'push', 'getMin', 'pop', 'top', 'getMin'], [[], [-2], [0], [-3], [], [], [], []]], expected: [null, null, null, null, -3, null, 0, -2] }, { name: 'single', input: [['MinStack', 'push', 'getMin', 'push', 'getMin', 'pop', 'getMin'], [[], [5], [], [3], [], [], []]], expected: [null, null, 5, null, 3, null, 5], hidden: true }],
    complexity: { time: 'O(1) per operation', space: 'O(n)', why: 'Every operation touches only the top of the stack.' },
    relatedIds: [20, 239],
  }),
  p({
    id: 200, slug: 'number-of-islands', title: 'Number of Islands', difficulty: 'Medium', moduleId: 'm9', patterns: ['dfs', 'bfs'], stage: 9, interviewPick: true,
    summary: 'Given a grid of "1" (land) and "0" (water), count the connected islands. Land cells connect horizontally and vertically.',
    examples: [{ input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: '1' }, { input: 'grid with three separate land groups', output: '3' }],
    constraints: ['1 ≤ rows, cols ≤ 300', 'In this lab the grid is a rectangular character grid'],
    hints: ['When you find an unvisited "1", increase the count and flood fill the entire island.', 'Mark land as "0" or keep a visited set.'],
    bruteForce: { idea: 'Check every pair of land cells and union them, then count components.', complexity: 'O((mn)²) time' },
    optimized: { idea: 'DFS/BFS flood fill from each unvisited land cell.', steps: ['Loop over all cells.', 'When grid[r][c] == "1", increment count and run DFS.', 'DFS marks the cell as "0" and visits four neighbours.'], complexity: 'O(m·n) time, O(m·n) worst-case recursion stack' },
    solution: `class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        if not grid:
            return 0
        rows, cols = len(grid), len(grid[0])
        count = 0
        def dfs(r, c):
            if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":
                return
            grid[r][c] = "0"
            dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == "1":
                    count += 1
                    dfs(r, c)
        return count
`,
    harness: method('numIslands', ['char[][]']),
    tests: [{ name: 'one island', input: [[['1', '1', '1', '1', '0'], ['1', '1', '0', '1', '0'], ['1', '1', '0', '0', '0'], ['0', '0', '0', '0', '0']]], expected: 1 }, { name: 'three islands', input: [[['1', '1', '0', '0', '0'], ['1', '1', '0', '0', '0'], ['0', '0', '1', '0', '0'], ['0', '0', '0', '1', '1']]], expected: 3 }, { name: 'all water', input: [[['0', '0'], ['0', '0']]], expected: 0, hidden: true }, { name: 'diagonal is separate', input: [[['1', '0', '1']]], expected: 2, hidden: true }, { name: 'single land', input: [[['1']]], expected: 1, hidden: true }],
    complexity: { time: 'O(m·n)', space: 'O(m·n) worst-case recursion', why: 'Each cell is visited a constant number of times. A deep island can fill the call stack.' },
    relatedIds: [547, 684],
  }),
  p({
    id: 204, slug: 'count-primes', title: 'Count Primes', difficulty: 'Medium', moduleId: 'm15', patterns: ['number-theory'], stage: 15, interviewPick: true,
    summary: 'Count the number of prime numbers strictly less than n.',
    examples: [{ input: 'n = 10', output: '4', explanation: '2, 3, 5, 7' }, { input: 'n = 0', output: '0' }],
    constraints: ['0 ≤ n ≤ 5 × 10⁶'],
    hints: ['Use the Sieve of Eratosthenes.', 'Start marking at p² for each prime p up to √n.'],
    bruteForce: { idea: 'Test each number for primality by trial division up to its square root.', complexity: 'O(n√n) time, O(1) space' },
    optimized: { idea: 'Sieve of Eratosthenes.', steps: ['If n < 3 return 0.', 'Create is_prime of length n and mark 0 and 1 as False.', 'For each p with p² < n and is_prime[p], mark multiples from p².', 'Return the sum of is_prime.'], complexity: 'O(n log log n) time, O(n) space' },
    solution: `class Solution:
    def countPrimes(self, n: int) -> int:
        if n < 3:
            return 0
        is_prime = [True] * n
        is_prime[0] = is_prime[1] = False
        p = 2
        while p * p < n:
            if is_prime[p]:
                for multiple in range(p * p, n, p):
                    is_prime[multiple] = False
            p += 1
        return sum(is_prime)
`,
    harness: method('countPrimes', ['int']),
    tests: [{ name: 'ten', input: [10], expected: 4 }, { name: 'zero', input: [0], expected: 0 }, { name: 'two', input: [2], expected: 0, hidden: true }, { name: 'twenty', input: [20], expected: 8, hidden: true }, { name: 'three', input: [3], expected: 1, hidden: true }],
    complexity: { time: 'O(n log log n)', space: 'O(n)', why: 'Each composite is marked once per distinct prime factor; the boolean list has n entries.' },
    relatedIds: [50, 307],
  }),
  p({
    id: 206, slug: 'reverse-linked-list', title: 'Reverse Linked List', difficulty: 'Easy', moduleId: 'm3', patterns: ['linked-list'], stage: 3, interviewPick: true,
    summary: 'Reverse a singly linked list and return the new head.',
    examples: [{ input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' }, { input: 'head = []', output: '[]' }],
    constraints: ['0 ≤ nodes ≤ 5000'],
    hints: ['Keep prev, current, and a saved next pointer.', 'Return prev after current becomes None.'],
    bruteForce: { idea: 'Store values in an array, then overwrite node values in reverse order.', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'Iterative pointer reversal.', steps: ['prev = None, current = head.', 'Save nxt, set current.next = prev, advance both pointers.', 'Return prev.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def reverseList(self, head):
        prev, current = None, head
        while current is not None:
            nxt = current.next
            current.next = prev
            prev = current
            current = nxt
        return prev
`,
    harness: method('reverseList', ['ListNode'], 'listNode'),
    tests: [{ name: 'five', input: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] }, { name: 'two', input: [[1, 2]], expected: [2, 1] }, { name: 'empty', input: [[]], expected: [], hidden: true }, { name: 'single', input: [[7]], expected: [7], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Each node is visited once and only three references are stored.' },
    relatedIds: [92, 234],
  }),
  p({
    id: 207, slug: 'course-schedule', title: 'Course Schedule', difficulty: 'Medium', moduleId: 'm9', patterns: ['topological-sort', 'bfs'], stage: 9, interviewPick: true,
    summary: 'There are numCourses courses. Each prerequisite [a, b] means course b must be taken before course a. Decide whether all courses can be finished.',
    examples: [{ input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true' }, { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false' }],
    constraints: ['1 ≤ numCourses ≤ 2000', '0 ≤ prerequisites.length ≤ 5000'],
    hints: ['This is cycle detection in a directed graph.', 'Kahn’s algorithm: finish all courses with in-degree 0, then decrement their dependents.'],
    bruteForce: { idea: 'Try every ordering of courses and check prerequisites.', complexity: 'O(n! · E) time' },
    optimized: { idea: 'Kahn’s topological sort.', steps: ['Build edges prerequisite → dependent and in-degrees.', 'Queue all courses with in-degree 0.', 'Process the queue and count finished courses; return count == numCourses.'], complexity: 'O(V + E) time, O(V + E) space' },
    solution: `class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        from collections import deque
        graph = [[] for _ in range(numCourses)]
        indegree = [0] * numCourses
        for after, before in prerequisites:
            graph[before].append(after)
            indegree[after] += 1
        queue = deque(i for i in range(numCourses) if indegree[i] == 0)
        finished = 0
        while queue:
            node = queue.popleft()
            finished += 1
            for neighbour in graph[node]:
                indegree[neighbour] -= 1
                if indegree[neighbour] == 0:
                    queue.append(neighbour)
        return finished == numCourses
`,
    harness: method('canFinish', ['int', 'int[][]']),
    tests: [{ name: 'possible', input: [2, [[1, 0]]], expected: true }, { name: 'cycle', input: [2, [[1, 0], [0, 1]]], expected: false }, { name: 'no prerequisites', input: [3, []], expected: true, hidden: true }, { name: 'three cycle', input: [3, [[1, 0], [2, 1], [0, 2]]], expected: false, hidden: true }, { name: 'diamond', input: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], expected: true, hidden: true }],
    complexity: { time: 'O(V + E)', space: 'O(V + E)', why: 'Each course enters the queue once and each edge is inspected once.' },
    relatedIds: [210, 684],
  }),
  p({
    id: 208, slug: 'implement-trie-prefix-tree', title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', moduleId: 'm13', patterns: ['trie', 'design'], stage: 13, interviewPick: true,
    summary: 'Implement a prefix tree with insert(word), search(word), and startsWith(prefix). search is true only for complete inserted words; startsWith is true for any stored prefix.',
    examples: [{ input: 'Trie(); insert("apple"); search("apple"); search("app"); startsWith("app")', output: '[null,null,true,false,true]' }],
    constraints: ['1 ≤ word.length, prefix.length ≤ 2000', 'Lowercase English letters'],
    hints: ['Each node stores a dictionary of children and an end-of-word flag.', 'search checks the end flag; startsWith only checks that the path exists.'],
    bruteForce: { idea: 'Store inserted words in a list; search scans for an exact match and startsWith scans prefixes.', complexity: 'O(total words · L) per search' },
    optimized: { idea: 'Dictionary-of-dictionaries trie.', steps: ['insert walks or creates child nodes, then marks the final node with a sentinel key.', 'search walks the path and checks the sentinel.', 'startsWith only checks that the path exists.'], complexity: 'O(L) per operation, O(total characters) space' },
    solution: `class Trie:
    END = "#"
    def __init__(self):
        self.root = {}
    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            node = node.setdefault(char, {})
        node[self.END] = True
    def _walk(self, prefix: str):
        node = self.root
        for char in prefix:
            if char not in node:
                return None
            node = node[char]
        return node
    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and self.END in node
    def startsWith(self, prefix: str) -> bool:
        return self._walk(prefix) is not None
`,
    harness: design('Trie'),
    starter: `class Trie:\n    def __init__(self):\n        pass\n\n    def insert(self, word: str) -> None:\n        pass\n\n    def search(self, word: str) -> bool:\n        return False\n\n    def startsWith(self, prefix: str) -> bool:\n        return False\n`,
    tests: [{ name: 'classic', input: [['Trie', 'insert', 'search', 'search', 'startsWith', 'insert', 'search'], [[], ['apple'], ['apple'], ['app'], ['app'], ['app'], ['app']]], expected: [null, null, true, false, true, null, true] }, { name: 'prefix is not a word', input: [['Trie', 'insert', 'search', 'search', 'startsWith'], [[], ['cat'], ['ca'], ['cat'], ['ca']]], expected: [null, null, false, true, true], hidden: true }],
    complexity: { time: 'O(L) per operation', space: 'O(total inserted characters)', why: 'Each character takes one trie edge; shared prefixes share nodes.' },
    relatedIds: [212, 79],
  }),
  p({
    id: 210, slug: 'course-schedule-ii', title: 'Course Schedule II', difficulty: 'Medium', moduleId: 'm9', patterns: ['topological-sort', 'bfs'], stage: 9, interviewPick: true,
    summary: 'Return an order to finish all numCourses courses given prerequisite pairs [a, b] where b must come before a. If no order exists, return an empty array. This lab expects the smallest available course first for deterministic tests.',
    examples: [{ input: 'numCourses = 2, prerequisites = [[1,0]]', output: '[0,1]' }, { input: 'numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]', output: '[0,1,2,3]' }],
    constraints: ['1 ≤ numCourses ≤ 2000', '0 ≤ prerequisites.length ≤ 5000'],
    hints: ['Kahn’s algorithm with a min-heap gives the smallest available course at each step.', 'If the order has fewer than numCourses entries, a cycle exists.'],
    bruteForce: { idea: 'Try every permutation of courses and check prerequisites.', complexity: 'O(n! · E) time' },
    optimized: { idea: 'Kahn’s algorithm with a min-heap.', steps: ['Build adjacency and in-degrees.', 'Heap all in-degree 0 courses.', 'Pop the smallest, append it, decrement neighbours, and push newly ready courses.'], complexity: 'O((V + E) log V) time, O(V + E) space' },
    solution: `class Solution:
    def findOrder(self, numCourses: int, prerequisites: list[list[int]]) -> list[int]:
        import heapq
        graph = [[] for _ in range(numCourses)]
        indegree = [0] * numCourses
        for after, before in prerequisites:
            graph[before].append(after)
            indegree[after] += 1
        heap = [i for i in range(numCourses) if indegree[i] == 0]
        heapq.heapify(heap)
        order = []
        while heap:
            node = heapq.heappop(heap)
            order.append(node)
            for neighbour in graph[node]:
                indegree[neighbour] -= 1
                if indegree[neighbour] == 0:
                    heapq.heappush(heap, neighbour)
        return order if len(order) == numCourses else []
`,
    harness: method('findOrder', ['int', 'int[][]']),
    tests: [{ name: 'simple', input: [2, [[1, 0]]], expected: [0, 1] }, { name: 'four courses', input: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], expected: [0, 1, 2, 3] }, { name: 'cycle', input: [2, [[1, 0], [0, 1]]], expected: [], hidden: true }, { name: 'single', input: [1, []], expected: [0], hidden: true }, { name: 'no edges', input: [3, []], expected: [0, 1, 2], hidden: true }],
    complexity: { time: 'O((V + E) log V)', space: 'O(V + E)', why: 'Each course is pushed and popped from the heap once; each edge is inspected once.' },
    relatedIds: [207, 684],
  }),
];
