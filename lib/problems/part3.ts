import { design, method, p } from './helpers';

export const problemsPart3 = [
  p({
    id: 212, slug: 'word-search-ii', title: 'Word Search II', difficulty: 'Hard', moduleId: 'm13', patterns: ['trie', 'backtracking', 'dfs'], stage: 13, interviewPick: true,
    summary: 'Find all words from a list that can be traced on a grid by moving horizontally or vertically without reusing a cell in one word. This lab asks for the found words sorted alphabetically so results are deterministic.',
    examples: [{ input: 'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]', output: '["eat","oath"]' }],
    constraints: ['1 ≤ rows, cols ≤ 12', '1 ≤ words.length ≤ 3 × 10⁴', '1 ≤ word length ≤ 10'],
    hints: ['Build a trie of all words so shared prefixes are searched together.', 'During grid DFS, stop when the current trie node has no children.', 'When a word is found, add it to a set to avoid duplicates.'],
    bruteForce: { idea: 'Run a separate Word Search DFS for every word.', complexity: 'O(total words · m·n·4^L)' },
    optimized: { idea: 'Trie of words plus one DFS from each board cell.', steps: ['Insert every word into a trie.', 'For each cell, DFS while following trie children.', 'When a node is an end, record the word; prune when no children remain.'], complexity: 'O(m·n·4^L) worst case with strong prefix pruning, O(total word characters) trie space' },
    solution: `class Solution:
    def findWords(self, board: list[list[str]], words: list[str]) -> list[str]:
        END = "#"
        trie = {}
        for word in words:
            node = trie
            for char in word:
                node = node.setdefault(char, {})
            node[END] = word
        rows, cols = len(board), len(board[0])
        found = set()
        def dfs(r, c, node):
            if r < 0 or r >= rows or c < 0 or c >= cols:
                return
            char = board[r][c]
            if char == "" or char not in node:
                return
            child = node[char]
            if END in child:
                found.add(child[END])
            board[r][c] = ""
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                dfs(r + dr, c + dc, child)
            board[r][c] = char
            if len(child) == 1 and END in child:
                node.pop(char, None)
        for r in range(rows):
            for c in range(cols):
                dfs(r, c, trie)
        return sorted(found)
`,
    harness: method('findWords', ['char[][]', 'string[]']),
    tests: [{ name: 'classic', input: [[['o', 'a', 'a', 'n'], ['e', 't', 'a', 'e'], ['i', 'h', 'k', 'r'], ['i', 'f', 'l', 'v']], ['oath', 'pea', 'eat', 'rain']], expected: ['eat', 'oath'] }, { name: 'no word', input: [[['a', 'b'], ['c', 'd']], ['abcb']], expected: [], hidden: true }, { name: 'single', input: [[['a']], ['a']], expected: ['a'], hidden: true }, { name: 'shared prefix', input: [[['a', 'b'], ['c', 'd']], ['ab', 'ac', 'a']], expected: ['a', 'ab', 'ac'], hidden: true }],
    complexity: { time: 'O(m·n·4^L) worst case', space: 'O(total word characters)', why: 'Each DFS follows at most the word length; the trie prunes paths that cannot match any word.' },
    relatedIds: [208, 79],
  }),
  p({
    id: 215, slug: 'kth-largest-element-in-an-array', title: 'Kth Largest Element in an Array', difficulty: 'Medium', moduleId: 'm8', patterns: ['heap', 'divide-and-conquer'], stage: 8, interviewPick: true,
    summary: 'Return the kth largest element in an unsorted array (1-indexed), not the kth distinct element.',
    examples: [{ input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' }, { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' }],
    constraints: ['1 ≤ k ≤ nums.length ≤ 10⁵', '-10⁴ ≤ nums[i] ≤ 10⁴'],
    hints: ['Keep a min heap of the k largest values seen so far.', 'The heap root is the smallest of those k values, which is the kth largest.'],
    bruteForce: { idea: 'Sort the array and read index n - k.', complexity: 'O(n log n) time, O(1) or O(n) space' },
    optimized: { idea: 'Min heap of size k, or quickselect.', steps: ['For each value, push it into the heap.', 'If the heap grows beyond k, pop the smallest.', 'After the scan, heap[0] is the answer.'], complexity: 'O(n log k) time, O(k) space; quickselect averages O(n)' },
    solution: `class Solution:
    def findKthLargest(self, nums: list[int], k: int) -> int:
        import heapq
        heap = []
        for value in nums:
            heapq.heappush(heap, value)
            if len(heap) > k:
                heapq.heappop(heap)
        return heap[0]
`,
    harness: method('findKthLargest', ['int[]', 'int']),
    tests: [{ name: 'classic', input: [[3, 2, 1, 5, 6, 4], 2], expected: 5 }, { name: 'duplicates', input: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4 }, { name: 'largest', input: [[7, 1, 9], 1], expected: 9, hidden: true }, { name: 'smallest', input: [[2, 1], 2], expected: 1, hidden: true }, { name: 'negative', input: [[-1, -3, -2], 2], expected: -2, hidden: true }],
    complexity: { time: 'O(n log k)', space: 'O(k)', why: 'Each of n values does at most one push and one pop on a heap of size k.' },
    relatedIds: [295, 347],
  }),
  p({
    id: 217, slug: 'contains-duplicate', title: 'Contains Duplicate', difficulty: 'Easy', moduleId: 'm1', patterns: ['hashing'], stage: 1, interviewPick: true,
    summary: 'Return True if any value appears more than once in the array, otherwise False.',
    examples: [{ input: 'nums = [1,2,3,1]', output: 'true' }, { input: 'nums = [1,2,3,4]', output: 'false' }],
    constraints: ['1 ≤ nums.length ≤ 10⁵', '-10⁹ ≤ nums[i] ≤ 10⁹'],
    hints: ['A set remembers values already seen.', 'Return True as soon as a value is already in the set.'],
    bruteForce: { idea: 'Compare every pair of positions.', complexity: 'O(n²) time, O(1) space' },
    optimized: { idea: 'Set membership in one pass.', steps: ['Create an empty set.', 'For each value, return True if it is already in the set.', 'Otherwise add it; return False after the loop.'], complexity: 'O(n) average time, O(n) space' },
    solution: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        seen = set()
        for value in nums:
            if value in seen:
                return True
            seen.add(value)
        return False
`,
    harness: method('containsDuplicate', ['int[]']),
    tests: [{ name: 'duplicate', input: [[1, 2, 3, 1]], expected: true }, { name: 'unique', input: [[1, 2, 3, 4]], expected: false }, { name: 'empty', input: [[]], expected: false, hidden: true }, { name: 'last repeats first', input: [[5, 1, 2, 3, 5]], expected: true, hidden: true }],
    complexity: { time: 'O(n) average', space: 'O(n)', why: 'One pass with average O(1) set lookups; the set may hold every value.' },
    relatedIds: [1, 128],
  }),
  p({
    id: 226, slug: 'invert-binary-tree', title: 'Invert Binary Tree', difficulty: 'Easy', moduleId: 'm7', patterns: ['dfs'], stage: 7, interviewPick: true,
    summary: 'Mirror a binary tree by swapping the left and right child of every node, then return its root.',
    examples: [{ input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' }, { input: 'root = []', output: '[]' }],
    constraints: ['0 ≤ nodes ≤ 100'],
    hints: ['At each node, swap its children and recursively invert both subtrees.', 'An empty node stays empty.'],
    bruteForce: { idea: 'Collect nodes level by level and swap children at every node.', complexity: 'O(n) time, O(w) space' },
    optimized: { idea: 'Recursive postorder swap.', steps: ['If node is None, return None.', 'Invert left and right subtrees.', 'Swap node.left and node.right; return node.'], complexity: 'O(n) time, O(h) stack space' },
    solution: `class Solution:
    def invertTree(self, root):
        if root is None:
            return None
        root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)
        return root
`,
    harness: method('invertTree', ['TreeNode'], 'treeNode'),
    tests: [{ name: 'classic', input: [[4, 2, 7, 1, 3, 6, 9]], expected: [4, 7, 2, 9, 6, 3, 1] }, { name: 'small', input: [[2, 1, 3]], expected: [2, 3, 1] }, { name: 'empty', input: [[]], expected: [], hidden: true }, { name: 'single', input: [[1]], expected: [1], hidden: true }, { name: 'left chain', input: [[1, 2, null, 3]], expected: [1, null, 2, null, 3], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Each node is visited once; recursion depth is the tree height.' },
    relatedIds: [104, 543],
  }),
  p({
    id: 230, slug: 'kth-smallest-element-in-a-bst', title: 'Kth Smallest Element in a BST', difficulty: 'Medium', moduleId: 'm7', patterns: ['bst', 'dfs'], stage: 7, interviewPick: true,
    summary: 'Return the kth smallest value (1-indexed) in a binary search tree.',
    examples: [{ input: 'root = [3,1,4,null,2], k = 1', output: '1' }, { input: 'root = [5,3,6,2,4,null,null,1], k = 3', output: '3' }],
    constraints: ['1 ≤ k ≤ nodes ≤ 10⁴', 'Node values are distinct'],
    hints: ['Inorder traversal of a BST visits values in ascending order.', 'Count visited nodes and stop at the kth.'],
    bruteForce: { idea: 'Collect all values with any traversal, sort them, and return index k - 1.', complexity: 'O(n log n) time, O(n) space' },
    optimized: { idea: 'Iterative inorder traversal with early stop.', steps: ['Push left descendants onto a stack.', 'Pop a node, decrement k, and return its value when k reaches 0.', 'Move to the node’s right child and repeat.'], complexity: 'O(h + k) time, O(h) space' },
    solution: `class Solution:
    def kthSmallest(self, root, k: int) -> int:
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
`,
    harness: method('kthSmallest', ['TreeNode', 'int']),
    tests: [{ name: 'smallest', input: [[3, 1, 4, null, 2], 1], expected: 1 }, { name: 'third', input: [[5, 3, 6, 2, 4, null, null, 1], 3], expected: 3 }, { name: 'root', input: [[2, 1, 3], 2], expected: 2, hidden: true }, { name: 'largest', input: [[2, 1, 3], 3], expected: 3, hidden: true }],
    complexity: { time: 'O(h + k)', space: 'O(h)', why: 'The stack holds a root-to-leaf path; k nodes are visited and popped before returning.' },
    relatedIds: [98, 236],
  }),
  p({
    id: 234, slug: 'palindrome-linked-list', title: 'Palindrome Linked List', difficulty: 'Easy', moduleId: 'm3', patterns: ['fast-slow-pointers', 'linked-list'], stage: 3, interviewPick: true,
    summary: 'Return True if the linked list values read the same forward and backward.',
    examples: [{ input: 'head = [1,2,2,1]', output: 'true' }, { input: 'head = [1,2]', output: 'false' }],
    constraints: ['0 ≤ nodes ≤ 10⁵', 'Node values are integers'],
    hints: ['Find the middle with fast and slow pointers.', 'Reverse the second half, then compare the two halves.'],
    bruteForce: { idea: 'Copy the list into an array and compare from both ends.', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'Middle + reverse second half + compare.', steps: ['Find the middle with fast/slow.', 'Reverse the list starting at the second half.', 'Compare the first half with the reversed second half.'], complexity: 'O(n) time, O(1) extra space' },
    solution: `class Solution:
    def isPalindrome(self, head) -> bool:
        slow = fast = head
        while fast is not None and fast.next is not None:
            slow = slow.next
            fast = fast.next.next
        prev = None
        while slow is not None:
            nxt = slow.next
            slow.next = prev
            prev = slow
            slow = nxt
        left, right = head, prev
        while right is not None:
            if left.val != right.val:
                return False
            left = left.next
            right = right.next
        return True
`,
    harness: method('isPalindrome', ['ListNode']),
    tests: [{ name: 'even palindrome', input: [[1, 2, 2, 1]], expected: true }, { name: 'not palindrome', input: [[1, 2]], expected: false }, { name: 'odd palindrome', input: [[1, 2, 1]], expected: true, hidden: true }, { name: 'single', input: [[1]], expected: true, hidden: true }, { name: 'empty', input: [[]], expected: true, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Middle finding, reversal, and comparison each walk at most n nodes.' },
    relatedIds: [206, 876],
  }),
  p({
    id: 236, slug: 'lowest-common-ancestor-of-a-binary-tree', title: 'Lowest Common Ancestor of a Binary Tree', difficulty: 'Medium', moduleId: 'm7', patterns: ['dfs'], stage: 7, interviewPick: true,
    summary: 'Find the lowest common ancestor of two nodes in a binary tree. In this lab the nodes are identified by their unique values p and q, and you return the LCA’s value.',
    examples: [{ input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1', output: '3' }, { input: 'same tree, p = 5, q = 4', output: '5' }],
    constraints: ['2 ≤ nodes ≤ 10⁵', 'All values are unique and both p and q exist'],
    hints: ['If a node matches p or q, return it.', 'If the left search and right search both find something, the current node is the LCA.'],
    bruteForce: { idea: 'Record parent pointers and paths to the root, then compare the two paths.', complexity: 'O(n) time, O(n) space' },
    optimized: { idea: 'Postorder DFS returning the first match in each subtree.', steps: ['Base: None → None. Return the node if its value is p or q.', 'Search left and right.', 'If both sides return a result, return current value; otherwise return the non-None side.'], complexity: 'O(n) time, O(h) stack space' },
    solution: `class Solution:
    def lowestCommonAncestor(self, root, p: int, q: int) -> int:
        def find(node):
            if node is None:
                return None
            if node.val == p or node.val == q:
                return node.val
            left = find(node.left)
            right = find(node.right)
            if left is not None and right is not None:
                return node.val
            return left if left is not None else right
        return find(root)
`,
    harness: method('lowestCommonAncestor', ['TreeNode', 'int', 'int']),
    tests: [{ name: 'different subtrees', input: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 1], expected: 3 }, { name: 'same branch', input: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 4], expected: 5 }, { name: 'root', input: [[1, 2, 3], 2, 3], expected: 1, hidden: true }, { name: 'adjacent', input: [[1, 2], 1, 2], expected: 1, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Each node is checked once in postorder; stack depth equals tree height.' },
    relatedIds: [230, 543],
  }),
  p({
    id: 239, slug: 'sliding-window-maximum', title: 'Sliding Window Maximum', difficulty: 'Hard', moduleId: 'm4', patterns: ['monotonic-queue', 'sliding-window'], stage: 4, interviewPick: true,
    summary: 'Return the maximum value in every contiguous window of size k as the window moves from left to right.',
    examples: [{ input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', output: '[3,3,5,5,6,7]' }],
    constraints: ['1 ≤ nums.length ≤ 10⁵', '1 ≤ k ≤ nums.length'],
    hints: ['Keep indices in a deque with decreasing values.', 'Remove expired indices from the front and dominated values from the back.'],
    bruteForce: { idea: 'For each window, scan its k values for the maximum.', complexity: 'O(n·k) time, O(1) extra space' },
    optimized: { idea: 'Monotonic deque of indices.', steps: ['Pop smaller values from the back before adding right.', 'Remove the front if it is outside the window.', 'Once the first window is full, append the front value.'], complexity: 'O(n) time, O(k) space' },
    solution: `class Solution:
    def maxSlidingWindow(self, nums: list[int], k: int) -> list[int]:
        from collections import deque
        candidates = deque()
        answer = []
        for right, value in enumerate(nums):
            while candidates and nums[candidates[-1]] <= value:
                candidates.pop()
            candidates.append(right)
            window_start = right - k + 1
            if candidates[0] < window_start:
                candidates.popleft()
            if window_start >= 0:
                answer.append(nums[candidates[0]])
        return answer
`,
    harness: method('maxSlidingWindow', ['int[]', 'int']),
    tests: [{ name: 'classic', input: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7] }, { name: 'k one', input: [[4, 2, 7], 1], expected: [4, 2, 7] }, { name: 'whole array', input: [[9, 8, 7], 3], expected: [9], hidden: true }, { name: 'duplicates', input: [[5, 5, 5, 5], 2], expected: [5, 5, 5], hidden: true }, { name: 'increasing', input: [[1, 2, 3, 4], 2], expected: [2, 3, 4], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(k)', why: 'Each index enters and leaves the deque at most once; the deque holds at most k indices.' },
    relatedIds: [155, 3],
  }),
  p({
    id: 242, slug: 'valid-anagram', title: 'Valid Anagram', difficulty: 'Easy', moduleId: 'm5', patterns: ['hashing', 'strings'], stage: 5, interviewPick: true,
    summary: 'Return True if two strings are anagrams: they contain exactly the same characters with the same counts.',
    examples: [{ input: 's = "anagram", t = "nagaram"', output: 'true' }, { input: 's = "rat", t = "car"', output: 'false' }],
    constraints: ['1 ≤ s.length, t.length ≤ 5 × 10⁴', 'Lowercase English letters'],
    hints: ['If lengths differ, they cannot be anagrams.', 'Count letters in one string, then subtract counts for the other.'],
    bruteForce: { idea: 'Sort both strings and compare.', complexity: 'O(n log n) time, O(n) space' },
    optimized: { idea: '26-slot count array.', steps: ['Reject different lengths.', 'Increment counts for s and decrement for t.', 'All counts must return to zero.'], complexity: 'O(n) time, O(1) space (fixed alphabet)' },
    solution: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        counts = [0] * 26
        for char in s:
            counts[ord(char) - ord("a")] += 1
        for char in t:
            counts[ord(char) - ord("a")] -= 1
        return all(value == 0 for value in counts)
`,
    harness: method('isAnagram', ['string', 'string']),
    tests: [{ name: 'anagram', input: ['anagram', 'nagaram'], expected: true }, { name: 'not anagram', input: ['rat', 'car'], expected: false }, { name: 'different length', input: ['a', 'ab'], expected: false, hidden: true }, { name: 'same letter repeated', input: ['aacc', 'ccac'], expected: false, hidden: true }, { name: 'single', input: ['a', 'a'], expected: true, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Two linear scans and a fixed 26-slot count array.' },
    relatedIds: [49, 383],
  }),
  p({
    id: 268, slug: 'missing-number', title: 'Missing Number', difficulty: 'Easy', moduleId: 'm14', patterns: ['bit-manipulation', 'math'], stage: 14, interviewPick: true,
    summary: 'An array contains n distinct numbers from the range 0 to n. Return the one number in the range that is missing.',
    examples: [{ input: 'nums = [3,0,1]', output: '2' }, { input: 'nums = [0,1]', output: '2' }],
    constraints: ['1 ≤ n ≤ 10⁴', 'All values are distinct and in [0, n]'],
    hints: ['The sum of 0..n is n(n+1)/2; subtract the array sum.', 'Or XOR all indices 0..n with all values; pairs cancel.'],
    bruteForce: { idea: 'Sort the array and find the first index where the value differs from the index.', complexity: 'O(n log n) time, O(1) space' },
    optimized: { idea: 'XOR all indices and all values.', steps: ['Set result = n.', 'For i, value in enumerate(nums): result ^= i ^ value.', 'Return result: only the missing number appears once.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def missingNumber(self, nums: list[int]) -> int:
        result = len(nums)
        for index, value in enumerate(nums):
            result ^= index ^ value
        return result
`,
    harness: method('missingNumber', ['int[]']),
    tests: [{ name: 'classic', input: [[3, 0, 1]], expected: 2 }, { name: 'missing end', input: [[0, 1]], expected: 2 }, { name: 'longer', input: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8, hidden: true }, { name: 'missing zero', input: [[1]], expected: 0, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'One pass and one accumulator integer.' },
    relatedIds: [136, 338],
  }),
  p({
    id: 283, slug: 'move-zeroes', title: 'Move Zeroes', difficulty: 'Easy', moduleId: 'm2', patterns: ['two-pointers'], stage: 2, interviewPick: true,
    summary: 'Move all zeroes in the array to the end in place while keeping the relative order of non-zero values.',
    examples: [{ input: 'nums = [0,1,0,3,12]', output: '[1,3,12,0,0]' }, { input: 'nums = [0]', output: '[0]' }],
    constraints: ['1 ≤ nums.length ≤ 10⁴', '-2³¹ ≤ nums[i] ≤ 2³¹ - 1'],
    hints: ['Use a slow pointer for the next position of a non-zero value.', 'Scan with a fast pointer; when it finds a non-zero, write it at slow and advance slow.', 'Fill the remaining suffix with zeroes.'],
    bruteForce: { idea: 'Create a new array with non-zeroes first, then zeroes, and copy it back.', complexity: 'O(n) time, O(n) extra space' },
    optimized: { idea: 'Same-direction two pointers in place.', steps: ['slow = 0.', 'For fast in range(n): if nums[fast] != 0, set nums[slow] = nums[fast] and slow += 1.', 'Set nums[slow:] to zero.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        slow = 0
        for fast in range(len(nums)):
            if nums[fast] != 0:
                nums[slow] = nums[fast]
                slow += 1
        for index in range(slow, len(nums)):
            nums[index] = 0
`,
    harness: method('moveZeroes', ['int[]'], 'firstArg'),
    tests: [{ name: 'classic', input: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] }, { name: 'single zero', input: [[0]], expected: [0] }, { name: 'no zeroes', input: [[1, 2, 3]], expected: [1, 2, 3], hidden: true }, { name: 'all zeroes', input: [[0, 0, 0]], expected: [0, 0, 0], hidden: true }, { name: 'order preserved', input: [[0, 5, 0, 2, 1]], expected: [5, 2, 1, 0, 0], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Two linear passes over the array, with only a few indices stored.' },
    relatedIds: [75, 217],
  }),
  p({
    id: 295, slug: 'find-median-from-data-stream', title: 'Find Median from Data Stream', difficulty: 'Hard', moduleId: 'm8', patterns: ['two-heaps', 'heap', 'design'], stage: 8, interviewPick: true,
    summary: 'Design a structure that accepts a stream of numbers and returns the median of all numbers seen so far. addNum and findMedian should each run in O(log n) or better.',
    examples: [{ input: 'MedianFinder(); addNum(1); addNum(2); findMedian(); addNum(3); findMedian()', output: '[null,null,null,1.5,null,2.0]' }],
    constraints: ['-10⁵ ≤ num ≤ 10⁵', 'Up to 5 × 10⁴ calls'],
    hints: ['Keep the lower half in a max heap and the upper half in a min heap.', 'Rebalance so the sizes differ by at most one.', 'The median is the lower half’s top, or the average of both tops.'],
    bruteForce: { idea: 'Store all values in a sorted list; findMedian reads the middle.', complexity: 'O(n) insertion, O(1) median' },
    optimized: { idea: 'Two heaps around the middle.', steps: ['Add num to the lower half if it is small, otherwise to the upper half.', 'Move a top item to restore the size invariant.', 'Return the single middle or average of both tops.'], complexity: 'O(log n) add, O(1) findMedian, O(n) space' },
    solution: `import heapq


class MedianFinder:
    def __init__(self):
        self.small = []
        self.large = []

    def addNum(self, num: int) -> None:
        if not self.small or num <= -self.small[0]:
            heapq.heappush(self.small, -num)
        else:
            heapq.heappush(self.large, num)
        if len(self.small) > len(self.large) + 1:
            heapq.heappush(self.large, -heapq.heappop(self.small))
        elif len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) == len(self.large):
            return (-self.small[0] + self.large[0]) / 2
        return float(-self.small[0])
`,
    harness: design('MedianFinder'),
    starter: `class MedianFinder:\n    def __init__(self):\n        # TODO: lower-half max heap and upper-half min heap\n        pass\n\n    def addNum(self, num: int) -> None:\n        pass\n\n    def findMedian(self) -> float:\n        return 0.0\n`,
    tests: [{ name: 'classic', input: [['MedianFinder', 'addNum', 'addNum', 'findMedian', 'addNum', 'findMedian'], [[], [1], [2], [], [3], []]], expected: [null, null, null, 1.5, null, 2] }, { name: 'single', input: [['MedianFinder', 'addNum', 'findMedian'], [[], [5], []]], expected: [null, null, 5] }, { name: 'negatives', input: [['MedianFinder', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [-1], [-2], [-3], []]], expected: [null, null, null, null, -2], hidden: true }, { name: 'four values', input: [['MedianFinder', 'addNum', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [1], [5], [9], [13], []]], expected: [null, null, null, null, null, 7], hidden: true }],
    complexity: { time: 'O(log n) addNum, O(1) findMedian', space: 'O(n)', why: 'Each number is pushed and possibly moved once between two heaps; tops are read in constant time.' },
    relatedIds: [215, 347],
  }),
  p({
    id: 300, slug: 'longest-increasing-subsequence', title: 'Longest Increasing Subsequence', difficulty: 'Medium', moduleId: 'm12', patterns: ['dynamic-programming', 'binary-search'], stage: 12, interviewPick: true,
    summary: 'Return the length of the longest strictly increasing subsequence of an integer array. The subsequence does not need to be contiguous.',
    examples: [{ input: 'nums = [10,9,2,5,3,7,101,18]', output: '4', explanation: '[2,3,7,101] or [2,3,7,18]' }, { input: 'nums = [7,7,7,7,7]', output: '1' }],
    constraints: ['1 ≤ nums.length ≤ 2500 (the O(n log n) method also handles much larger n)', '-10⁴ ≤ nums[i] ≤ 10⁴'],
    hints: ['O(n²) dp: dp[i] is the best length ending at i.', 'O(n log n): tails[k] is the smallest ending value of an increasing subsequence of length k + 1.'],
    bruteForce: { idea: 'Try every subsequence and check whether it is increasing.', complexity: 'O(2ⁿ · n)' },
    optimized: { idea: 'Patience sorting with bisect_left.', steps: ['Maintain tails.', 'For each value, find the first tail greater than or equal to it.', 'Replace that tail, or append if none exists.', 'Return len(tails).'], complexity: 'O(n log n) time, O(n) space' },
    solution: `class Solution:
    def lengthOfLIS(self, nums: list[int]) -> int:
        from bisect import bisect_left
        tails = []
        for value in nums:
            pos = bisect_left(tails, value)
            if pos == len(tails):
                tails.append(value)
            else:
                tails[pos] = value
        return len(tails)
`,
    harness: method('lengthOfLIS', ['int[]']),
    tests: [{ name: 'classic', input: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 }, { name: 'duplicates', input: [[0, 1, 0, 3, 2, 3]], expected: 4 }, { name: 'all equal', input: [[7, 7, 7, 7]], expected: 1, hidden: true }, { name: 'single', input: [[4]], expected: 1, hidden: true }, { name: 'decreasing', input: [[5, 4, 3, 2]], expected: 1, hidden: true }, { name: 'all increasing', input: [[1, 2, 3, 4, 5]], expected: 5, hidden: true }],
    complexity: { time: 'O(n log n)', space: 'O(n)', why: 'Each value does one O(log n) binary search, and tails holds at most n values.' },
    relatedIds: [1143, 72],
  }),
  p({
    id: 307, slug: 'range-sum-query-mutable', title: 'Range Sum Query - Mutable', difficulty: 'Medium', moduleId: 'm15', patterns: ['segment-tree', 'fenwick-tree', 'design'], stage: 15, interviewPick: true,
    summary: 'Design NumArray(nums) with update(index, val) and sumRange(left, right) inclusive. Both operations should run in O(log n).',
    examples: [{ input: 'NumArray([1,3,5]); sumRange(0,2); update(1,2); sumRange(0,2)', output: '[null,9,null,8]' }],
    constraints: ['1 ≤ nums.length ≤ 3 × 10⁴', 'Up to 3 × 10⁴ calls', '-10⁵ ≤ values ≤ 10⁵'],
    hints: ['A prefix array makes updates O(n).', 'Use a Fenwick tree or a segment tree.'],
    bruteForce: { idea: 'Store the array; sumRange scans the range and update writes one cell.', complexity: 'O(n) sumRange, O(1) update, O(n) space' },
    optimized: { idea: 'Iterative segment tree.', steps: ['Leaves live at n..2n-1; build parents bottom-up.', 'Update a leaf and recompute ancestors.', 'Query by moving both boundary leaves upward and adding whole segments.'], complexity: 'O(n) build, O(log n) update and query, O(n) space' },
    solution: `class NumArray:
    def __init__(self, nums: list[int]):
        self.n = len(nums)
        self.tree = [0] * (2 * self.n)
        for i, value in enumerate(nums):
            self.tree[self.n + i] = value
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def update(self, index: int, val: int) -> None:
        i = index + self.n
        self.tree[i] = val
        i //= 2
        while i:
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]
            i //= 2

    def sumRange(self, left: int, right: int) -> int:
        left += self.n
        right += self.n
        total = 0
        while left <= right:
            if left % 2 == 1:
                total += self.tree[left]
                left += 1
            if right % 2 == 0:
                total += self.tree[right]
                right -= 1
            left //= 2
            right //= 2
        return total
`,
    harness: design('NumArray'),
    starter: `class NumArray:\n    def __init__(self, nums: list[int]):\n        # TODO: build a segment tree or Fenwick tree\n        pass\n\n    def update(self, index: int, val: int) -> None:\n        pass\n\n    def sumRange(self, left: int, right: int) -> int:\n        return 0\n`,
    tests: [{ name: 'classic', input: [['NumArray', 'sumRange', 'update', 'sumRange'], [[[1, 3, 5]], [0, 2], [1, 2], [0, 2]]], expected: [null, 9, null, 8] }, { name: 'single', input: [['NumArray', 'sumRange', 'update', 'sumRange'], [[[5]], [0, 0], [0, 9], [0, 0]]], expected: [null, 5, null, 9], hidden: true }, { name: 'several operations', input: [['NumArray', 'sumRange', 'sumRange', 'update', 'sumRange'], [[[0, 9, 5, 7, 3]], [4, 4], [2, 4], [4, 5], [0, 4]]], expected: [null, 3, 15, null, 26], hidden: true }],
    complexity: { time: 'O(n) build, O(log n) update/query', space: 'O(n)', why: 'Each tree operation walks one leaf-to-root or boundary-to-root path of length O(log n).' },
    relatedIds: [204, 307],
  }),
  p({
    id: 312, slug: 'burst-balloons', title: 'Burst Balloons', difficulty: 'Hard', moduleId: 'm12', patterns: ['dynamic-programming', 'interval-dp'], stage: 12, interviewPick: true,
    summary: 'Bursting balloon i earns nums[left] × nums[i] × nums[right] using its current neighbours. Burst all balloons to maximise total coins.',
    examples: [{ input: 'nums = [3,1,5,8]', output: '167' }, { input: 'nums = [1,5]', output: '10' }],
    constraints: ['1 ≤ nums.length ≤ 300', '0 ≤ nums[i] ≤ 100'],
    hints: ['Choose which balloon is burst last in an interval.', 'If k is last between boundaries left and right, its neighbours are those boundaries.', 'Pad with sentinel 1s at both ends.'],
    bruteForce: { idea: 'Try every burst order recursively.', complexity: 'O(n!) time' },
    optimized: { idea: 'Interval DP over the last balloon burst.', steps: ['Pad arr = [1] + nums + [1].', 'Fill intervals by increasing length.', 'For each k in the interval as the last burst: gain = arr[left-1] * arr[k] * arr[right+1] + dp[left][k-1] + dp[k+1][right].', 'Take the maximum.'], complexity: 'O(n³) time, O(n²) space' },
    solution: `class Solution:
    def maxCoins(self, nums: list[int]) -> int:
        arr = [1] + nums + [1]
        n = len(nums)
        dp = [[0] * (n + 2) for _ in range(n + 2)]
        for length in range(1, n + 1):
            for left in range(1, n - length + 2):
                right = left + length - 1
                best = 0
                for k in range(left, right + 1):
                    gain = (arr[left - 1] * arr[k] * arr[right + 1]
                            + dp[left][k - 1] + dp[k + 1][right])
                    best = max(best, gain)
                dp[left][right] = best
        return dp[1][n] if n else 0
`,
    harness: method('maxCoins', ['int[]']),
    tests: [{ name: 'classic', input: [[3, 1, 5, 8]], expected: 167 }, { name: 'two balloons', input: [[1, 5]], expected: 10 }, { name: 'single', input: [[5]], expected: 5, hidden: true }, { name: 'zeros', input: [[0, 3]], expected: 3, hidden: true }, { name: 'increasing three', input: [[1, 2, 3]], expected: 12, hidden: true }],
    complexity: { time: 'O(n³)', space: 'O(n²)', why: 'O(n²) intervals each try O(n) choices for the last balloon.' },
    relatedIds: [72, 1143],
  }),
  p({
    id: 322, slug: 'coin-change', title: 'Coin Change', difficulty: 'Medium', moduleId: 'm12', patterns: ['dynamic-programming', 'knapsack'], stage: 12, interviewPick: true,
    summary: 'Given coin denominations and an amount, return the minimum number of coins needed to make the amount. Each coin can be used unlimited times. Return -1 if it is impossible.',
    examples: [{ input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '5 + 5 + 1' }, { input: 'coins = [2], amount = 3', output: '-1' }],
    constraints: ['1 ≤ coins.length ≤ 12', '0 ≤ amount ≤ 10⁴'],
    hints: ['State: dp[a] = minimum coins to make amount a.', 'Try every coin as the last coin: dp[a] = 1 + min(dp[a - coin]).'],
    bruteForce: { idea: 'Try all combinations of coins recursively.', complexity: 'Exponential in amount / smallest coin' },
    optimized: { idea: 'Unbounded knapsack with minimum.', steps: ['dp = [inf] * (amount + 1); dp[0] = 0.', 'For each amount a from 1 to target, try each coin c ≤ a.', 'dp[a] = min(dp[a], 1 + dp[a - c]).', 'Return dp[amount] or -1.'], complexity: 'O(amount · number of coins) time, O(amount) space' },
    solution: `class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        INF = float("inf")
        dp = [INF] * (amount + 1)
        dp[0] = 0
        for value in range(1, amount + 1):
            for coin in coins:
                if coin <= value and dp[value - coin] + 1 < dp[value]:
                    dp[value] = dp[value - coin] + 1
        return -1 if dp[amount] == INF else dp[amount]
`,
    harness: method('coinChange', ['int[]', 'int']),
    tests: [{ name: 'classic', input: [[1, 2, 5], 11], expected: 3 }, { name: 'impossible', input: [[2], 3], expected: -1 }, { name: 'zero amount', input: [[1], 0], expected: 0, hidden: true }, { name: 'single coin', input: [[1], 2], expected: 2, hidden: true }, { name: 'greedy trap', input: [[1, 3, 4], 6], expected: 2, hidden: true }],
    complexity: { time: 'O(amount · c)', space: 'O(amount)', why: 'Each amount tries every coin once; the table has amount + 1 entries.' },
    relatedIds: [70, 1143],
  }),
  p({
    id: 338, slug: 'counting-bits', title: 'Counting Bits', difficulty: 'Easy', moduleId: 'm14', patterns: ['bit-manipulation', 'dynamic-programming'], stage: 14, interviewPick: true,
    summary: 'For every integer i from 0 to n, compute the number of 1 bits in its binary representation and return them as an array.',
    examples: [{ input: 'n = 2', output: '[0,1,1]' }, { input: 'n = 5', output: '[0,1,1,2,1,2]' }],
    constraints: ['0 ≤ n ≤ 10⁵'],
    hints: ['i >> 1 removes the lowest bit, which is already computed for a smaller number.', 'The lowest bit is i & 1.'],
    bruteForce: { idea: 'For each i, repeatedly shift and count bits.', complexity: 'O(n log n) time, O(1) extra per number' },
    optimized: { idea: 'DP using the previous smaller state.', steps: ['dp[0] = 0.', 'For i from 1 to n: dp[i] = dp[i >> 1] + (i & 1).', 'Return dp.'], complexity: 'O(n) time, O(n) space' },
    solution: `class Solution:
    def countBits(self, n: int) -> list[int]:
        dp = [0] * (n + 1)
        for value in range(1, n + 1):
            dp[value] = dp[value >> 1] + (value & 1)
        return dp
`,
    harness: method('countBits', ['int']),
    tests: [{ name: 'two', input: [2], expected: [0, 1, 1] }, { name: 'five', input: [5], expected: [0, 1, 1, 2, 1, 2] }, { name: 'zero', input: [0], expected: [0], hidden: true }, { name: 'one', input: [1], expected: [0, 1], hidden: true }, { name: 'eight', input: [8], expected: [0, 1, 1, 2, 1, 2, 2, 3, 1], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(n)', why: 'Every value from 1 to n is computed once in constant time.' },
    relatedIds: [136, 268],
  }),
  p({
    id: 347, slug: 'top-k-frequent-elements', title: 'Top K Frequent Elements', difficulty: 'Medium', moduleId: 'm8', patterns: ['heap', 'hashing'], stage: 8, interviewPick: true,
    summary: 'Return the k most frequent values in the array. This lab breaks frequency ties by choosing the smaller value first.',
    examples: [{ input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]' }, { input: 'nums = [1], k = 1', output: '[1]' }],
    constraints: ['1 ≤ nums.length ≤ 10⁵', '1 ≤ k ≤ number of distinct values'],
    hints: ['Count frequencies with a dictionary.', 'Sort the distinct values by (-count, value) or keep a size-k min heap of counts.'],
    bruteForce: { idea: 'Repeatedly scan for the most frequent remaining value k times.', complexity: 'O(k·n) time, O(n) space' },
    optimized: { idea: 'Count then sort distinct keys.', steps: ['Build counts.', 'Sort counts by (-count, value).', 'Return the first k keys.'], complexity: 'O(n + d log d) time, O(n) space, where d is the number of distinct values' },
    solution: `class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        counts = {}
        for value in nums:
            counts[value] = counts.get(value, 0) + 1
        ordered = sorted(counts, key=lambda value: (-counts[value], value))
        return ordered[:k]
`,
    harness: method('topKFrequent', ['int[]', 'int']),
    tests: [{ name: 'classic', input: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] }, { name: 'single', input: [[1], 1], expected: [1] }, { name: 'ties', input: [[4, 4, 2, 2, 9, 9], 2], expected: [2, 4], hidden: true }, { name: 'negative values', input: [[-1, -1, 2, 2, 2], 1], expected: [2], hidden: true }],
    complexity: { time: 'O(n + d log d)', space: 'O(d)', why: 'Counting is O(n). Sorting d distinct keys costs O(d log d).' },
    relatedIds: [215, 295],
  }),
  p({
    id: 383, slug: 'ransom-note', title: 'Ransom Note', difficulty: 'Easy', moduleId: 'm5', patterns: ['hashing'], stage: 5, interviewPick: true,
    summary: 'Return True if the letters of ransomNote can be cut out from magazine, using each letter in magazine at most once.',
    examples: [{ input: 'ransomNote = "a", magazine = "b"', output: 'false' }, { input: 'ransomNote = "aa", magazine = "aab"', output: 'true' }],
    constraints: ['1 ≤ lengths ≤ 10⁵', 'Lowercase English letters'],
    hints: ['Count available letters in magazine.', 'Consume one count for each letter in ransomNote; fail if a count is zero.'],
    bruteForce: { idea: 'For each character in ransomNote, search and remove it from a list of magazine characters.', complexity: 'O(n²) time' },
    optimized: { idea: 'Frequency count array or Counter.', steps: ['If ransomNote is longer, return False.', 'Count magazine letters in a 26-slot array.', 'Decrement for ransomNote; if any count would go below zero, return False.'], complexity: 'O(n + m) time, O(1) space (fixed alphabet)' },
    solution: `class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        if len(ransomNote) > len(magazine):
            return False
        counts = [0] * 26
        for char in magazine:
            counts[ord(char) - ord("a")] += 1
        for char in ransomNote:
            index = ord(char) - ord("a")
            if counts[index] == 0:
                return False
            counts[index] -= 1
        return True
`,
    harness: method('canConstruct', ['string', 'string']),
    tests: [{ name: 'missing', input: ['a', 'b'], expected: false }, { name: 'enough', input: ['aa', 'aab'], expected: true }, { name: 'not enough', input: ['aa', 'ab'], expected: false, hidden: true }, { name: 'longer note', input: ['abc', 'ab'], expected: false, hidden: true }, { name: 'empty note', input: ['', 'abc'], expected: true, hidden: true }],
    complexity: { time: 'O(n + m)', space: 'O(1)', why: 'Each string is scanned once with a fixed 26-slot array.' },
    relatedIds: [242, 49],
  }),
  p({
    id: 435, slug: 'non-overlapping-intervals', title: 'Non-overlapping Intervals', difficulty: 'Medium', moduleId: 'm10', patterns: ['greedy', 'intervals'], stage: 10, interviewPick: true,
    summary: 'Return the minimum number of intervals you must remove so the remaining intervals do not overlap. Intervals that only touch at an endpoint are compatible.',
    examples: [{ input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]', output: '1' }, { input: 'intervals = [[1,2],[1,2],[1,2]]', output: '2' }],
    constraints: ['1 ≤ intervals.length ≤ 10⁵', 'start < end for each interval'],
    hints: ['Sort by end time.', 'Greedily keep an interval if its start is at least the last kept end.', 'The answer is total intervals minus kept intervals.'],
    bruteForce: { idea: 'Try every subset of intervals and check for overlaps.', complexity: 'O(2ⁿ · n log n)' },
    optimized: { idea: 'Earliest-finish-time greedy.', steps: ['Sort intervals by end.', 'Set last_end = -infinity and kept = 0.', 'For each interval, if start >= last_end, keep it and set last_end = end.', 'Return n - kept.'], complexity: 'O(n log n) time, O(1) extra space' },
    solution: `class Solution:
    def eraseOverlapIntervals(self, intervals: list[list[int]]) -> int:
        intervals = sorted(intervals, key=lambda pair: pair[1])
        kept = 0
        last_end = float("-inf")
        for start, end in intervals:
            if start >= last_end:
                kept += 1
                last_end = end
        return len(intervals) - kept
`,
    harness: method('eraseOverlapIntervals', ['int[][]']),
    tests: [{ name: 'classic', input: [[[1, 2], [2, 3], [3, 4], [1, 3]]], expected: 1 }, { name: 'all overlap', input: [[[1, 2], [1, 2], [1, 2]]], expected: 2 }, { name: 'touching', input: [[[1, 2], [2, 3]]], expected: 0, hidden: true }, { name: 'single', input: [[[1, 5]]], expected: 0, hidden: true }, { name: 'nested', input: [[[1, 10], [2, 3], [4, 5]]], expected: 1, hidden: true }],
    complexity: { time: 'O(n log n)', space: 'O(1) auxiliary (apart from sorting)', why: 'Sorting dominates; the greedy sweep does one pass.' },
    relatedIds: [56, 763],
  }),
];
