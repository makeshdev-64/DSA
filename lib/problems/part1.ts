import { method, p } from './helpers';

export const problemsPart1 = [
  p({
    id: 1, slug: 'two-sum', title: 'Two Sum', difficulty: 'Easy', moduleId: 'm1', patterns: ['hashing'], stage: 1, interviewPick: true,
    summary: 'Return the indices of two numbers in an array that add up to a target. Each input has exactly one answer, and one index cannot be used twice.',
    examples: [{ input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' }, { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }],
    constraints: ['2 ≤ nums.length ≤ 10⁴', 'Exactly one valid answer exists'],
    hints: ['For each value x, the partner you need is target - x.', 'Store value → index in a dictionary. Check before inserting.'],
    bruteForce: { idea: 'Check every pair of indices with a nested loop.', complexity: 'O(n²) time, O(1) space' },
    optimized: { idea: 'Use a hash map from value to index while scanning once.', steps: ['For each index i and value x, check whether target - x is in the map.', 'If it is, return [map[target - x], i].', 'Otherwise store map[x] = i.'], complexity: 'O(n) average time, O(n) space' },
    solution: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for index, value in enumerate(nums):
            if target - value in seen:
                return [seen[target - value], index]
            seen[value] = index
        return []
`,
    harness: method('twoSum', ['int[]', 'int']),
    tests: [{ name: 'classic', input: [[2, 7, 11, 15], 9], expected: [0, 1] }, { name: 'middle pair', input: [[3, 2, 4], 6], expected: [1, 2] }, { name: 'same value twice', input: [[3, 3], 6], expected: [0, 1], hidden: true }, { name: 'negatives', input: [[-3, 4, 3, 90], 0], expected: [0, 2], hidden: true }],
    complexity: { time: 'O(n) average', space: 'O(n)', why: 'One pass with average O(1) map lookups; the map can hold n entries.' },
    relatedIds: [217, 128],
  }),
  p({
    id: 3, slug: 'longest-substring-without-repeating-characters', title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', moduleId: 'm2', patterns: ['sliding-window', 'hashing'], stage: 2, interviewPick: true,
    summary: 'Find the length of the longest contiguous substring of a string that contains no repeated characters.',
    examples: [{ input: 's = "abcabcbb"', output: '3', explanation: '"abc"' }, { input: 's = "bbbbb"', output: '1' }],
    constraints: ['0 ≤ s.length ≤ 5 × 10⁴', 's contains English letters, digits, symbols, and spaces'],
    hints: ['Keep a map from character to its most recent index.', 'When a repeat is inside the current window, jump the left edge past it.'],
    bruteForce: { idea: 'Try every start index and extend until a duplicate appears.', complexity: 'O(n²) time, O(min(n, alphabet)) space' },
    optimized: { idea: 'Variable sliding window with a last-seen index map.', steps: ['Keep left and a map of last positions.', 'For each right character, if it was seen at or after left, set left = last + 1.', 'Update last position and best length.'], complexity: 'O(n) average time, O(min(n, alphabet)) space' },
    solution: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last_seen = {}
        left = 0
        best = 0
        for right, char in enumerate(s):
            if char in last_seen and last_seen[char] >= left:
                left = last_seen[char] + 1
            last_seen[char] = right
            best = max(best, right - left + 1)
        return best
`,
    harness: method('lengthOfLongestSubstring', ['string']),
    tests: [{ name: 'classic', input: ['abcabcbb'], expected: 3 }, { name: 'all same', input: ['bbbbb'], expected: 1 }, { name: 'empty', input: [''], expected: 0, hidden: true }, { name: 'symbols', input: ['pwwkew'], expected: 3, hidden: true }, { name: 'spaces', input: ['a b!a'], expected: 4, hidden: true }],
    complexity: { time: 'O(n) average', space: 'O(min(n, alphabet))', why: 'right visits each character once and left only increases. The map holds one entry per distinct character.' },
    relatedIds: [76, 242],
  }),
  p({
    id: 11, slug: 'container-with-most-water', title: 'Container With Most Water', difficulty: 'Medium', moduleId: 'm2', patterns: ['two-pointers', 'greedy'], stage: 2, interviewPick: true,
    summary: 'Given vertical line heights, choose two lines that form a container holding the most water. The area is width × the shorter line.',
    examples: [{ input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' }],
    constraints: ['2 ≤ height.length ≤ 10⁵', '0 ≤ height[i] ≤ 10⁴'],
    hints: ['Start with the widest container: left = 0, right = n - 1.', 'Move the pointer at the shorter line; moving the taller one cannot increase the area.'],
    bruteForce: { idea: 'Try every pair of lines and compute area.', complexity: 'O(n²) time, O(1) space' },
    optimized: { idea: 'Two pointers from both ends, always moving the shorter line inward.', steps: ['Compute area with current left and right.', 'Update the maximum.', 'Move the pointer with smaller height.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def maxArea(self, height: list[int]) -> int:
        left, right = 0, len(height) - 1
        best = 0
        while left < right:
            width = right - left
            best = max(best, width * min(height[left], height[right]))
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return best
`,
    harness: method('maxArea', ['int[]']),
    tests: [{ name: 'classic', input: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 }, { name: 'two lines', input: [[1, 1]], expected: 1 }, { name: 'zeros', input: [[0, 0, 0]], expected: 0, hidden: true }, { name: 'increasing', input: [[1, 2, 3, 4, 5]], expected: 6, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Each pointer moves at most n times in total.' },
    relatedIds: [11, 125],
  }),
  p({
    id: 20, slug: 'valid-parentheses', title: 'Valid Parentheses', difficulty: 'Easy', moduleId: 'm4', patterns: ['monotonic-stack'], stage: 4, interviewPick: true,
    summary: 'Decide whether a string of round, square, and curly brackets is valid: openings close in the right order and every opening has a matching close.',
    examples: [{ input: 's = "()[]{}"', output: 'true' }, { input: 's = "(]"', output: 'false' }],
    constraints: ['1 ≤ s.length ≤ 10⁴', 's consists only of bracket characters'],
    hints: ['An opening bracket waits for its matching close; the most recent opening must close first.', 'A stack stores unmatched openings.'],
    bruteForce: { idea: 'Repeatedly remove adjacent matching pairs until none remain, then check for empty.', complexity: 'O(n²) time, O(n) space' },
    optimized: { idea: 'Stack of opening brackets.', steps: ['Push every opening bracket.', 'For a closing bracket, pop and verify it matches; fail if empty.', 'At the end, the stack must be empty.'], complexity: 'O(n) time, O(n) space' },
    solution: `class Solution:
    def isValid(self, s: str) -> bool:
        pairs = {")": "(", "]": "[", "}": "{"}
        stack = []
        for char in s:
            if char in pairs:
                if not stack or stack.pop() != pairs[char]:
                    return False
            else:
                stack.append(char)
        return not stack
`,
    harness: method('isValid', ['string']),
    tests: [{ name: 'valid', input: ['()[]{}'], expected: true }, { name: 'nested', input: ['{[]}'], expected: true }, { name: 'mismatch', input: ['(]'], expected: false, hidden: true }, { name: 'unclosed', input: ['(('], expected: false, hidden: true }, { name: 'close first', input: [']'], expected: false, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(n)', why: 'Each character is pushed or popped once; the stack may hold all openings.' },
    relatedIds: [155, 234],
  }),
  p({
    id: 21, slug: 'merge-two-sorted-lists', title: 'Merge Two Sorted Lists', difficulty: 'Easy', moduleId: 'm3', patterns: ['dummy-node', 'linked-list'], stage: 3, interviewPick: true,
    summary: 'Merge two sorted singly linked lists into one sorted list by splicing their existing nodes.',
    examples: [{ input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' }, { input: 'list1 = [], list2 = []', output: '[]' }],
    constraints: ['0 ≤ total nodes ≤ 50', 'Node values are sorted in non-decreasing order'],
    hints: ['Use a dummy node as the start of the result.', 'Attach the smaller front node and advance only that list.'],
    bruteForce: { idea: 'Copy both lists into an array, sort it, then rebuild a list.', complexity: 'O((n+m) log(n+m)) time, O(n+m) space' },
    optimized: { idea: 'Two pointers plus a dummy tail.', steps: ['While both lists are non-empty, attach the smaller front node.', 'Attach the remaining list in one step.', 'Return dummy.next.'], complexity: 'O(n+m) time, O(1) extra space' },
    solution: `class Solution:
    def mergeTwoLists(self, list1, list2):
        dummy = ListNode()
        tail = dummy
        while list1 and list2:
            if list1.val <= list2.val:
                tail.next = list1
                list1 = list1.next
            else:
                tail.next = list2
                list2 = list2.next
            tail = tail.next
        tail.next = list1 or list2
        return dummy.next
`,
    harness: method('mergeTwoLists', ['ListNode', 'ListNode'], 'listNode'),
    tests: [{ name: 'classic', input: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4] }, { name: 'both empty', input: [[], []], expected: [] }, { name: 'one empty', input: [[], [0]], expected: [0], hidden: true }, { name: 'second smaller', input: [[5], [1, 2, 3]], expected: [1, 2, 3, 5], hidden: true }],
    complexity: { time: 'O(n+m)', space: 'O(1) auxiliary', why: 'Each step attaches one node and advances one pointer.' },
    relatedIds: [206, 146],
  }),
  p({
    id: 33, slug: 'search-in-rotated-sorted-array', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', moduleId: 'm6', patterns: ['binary-search'], stage: 6, interviewPick: true,
    summary: 'A distinct sorted array was rotated at an unknown pivot. Return the index of a target, or -1, in O(log n) time.',
    examples: [{ input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' }, { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' }],
    constraints: ['1 ≤ nums.length ≤ 5000', 'All values are distinct'],
    hints: ['At least one half of the current range is sorted.', 'Check whether the target lies inside the sorted half; if so, search it, otherwise search the other half.'],
    bruteForce: { idea: 'Scan the array linearly for the target.', complexity: 'O(n) time, O(1) space' },
    optimized: { idea: 'Modified binary search using the sorted half.', steps: ['If nums[lo] ≤ nums[mid], the left half is sorted.', 'Check whether target is in that sorted half and move lo/hi accordingly.', 'Otherwise the right half is sorted; apply the same test there.'], complexity: 'O(log n) time, O(1) space' },
    solution: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        lo, hi = 0, len(nums) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if nums[mid] == target:
                return mid
            if nums[lo] <= nums[mid]:
                if nums[lo] <= target < nums[mid]:
                    hi = mid - 1
                else:
                    lo = mid + 1
            else:
                if nums[mid] < target <= nums[hi]:
                    lo = mid + 1
                else:
                    hi = mid - 1
        return -1
`,
    harness: method('search', ['int[]', 'int']),
    tests: [{ name: 'found pivot', input: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4 }, { name: 'absent', input: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1 }, { name: 'single', input: [[1], 1], expected: 0, hidden: true }, { name: 'left sorted', input: [[5, 1, 3], 5], expected: 0, hidden: true }, { name: 'no rotation', input: [[1, 3, 5, 7], 7], expected: 3, hidden: true }],
    complexity: { time: 'O(log n)', space: 'O(1)', why: 'The search range halves every iteration.' },
    relatedIds: [153, 704],
  }),
  p({
    id: 39, slug: 'combination-sum', title: 'Combination Sum', difficulty: 'Medium', moduleId: 'm11', patterns: ['backtracking'], stage: 11, interviewPick: true,
    summary: 'Given distinct positive candidates and a target, list all unique combinations that sum to the target. Each candidate may be reused any number of times.',
    examples: [{ input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]' }, { input: 'candidates = [2,3,5], target = 8', output: '[[2,2,2,2],[2,3,3],[3,5]]' }],
    constraints: ['1 ≤ candidates.length ≤ 30', 'All candidates are distinct and positive', 'The number of valid combinations is modest'],
    hints: ['Recurse with the same index to allow reuse.', 'Sort candidates so you can stop when a candidate exceeds the remaining target.'],
    bruteForce: { idea: 'Build every possible sequence of candidates and keep those that sum to target.', complexity: 'Exponential, with many repeated orders' },
    optimized: { idea: 'Backtracking with a start index, sorted candidates, and pruning.', steps: ['Sort candidates.', 'At each step, try values from start onward while value ≤ remaining.', 'Recurse with the same index and remaining - value; record when remaining is 0.'], complexity: 'O(n^(T/m)) roughly, where m is the smallest candidate; output-sensitive' },
    solution: `class Solution:
    def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:
        candidates = sorted(candidates)
        result = []
        path = []
        def backtrack(start, remaining):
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
`,
    harness: method('combinationSum', ['int[]', 'int']),
    tests: [{ name: 'classic', input: [[2, 3, 6, 7], 7], expected: [[2, 2, 3], [7]] }, { name: 'second', input: [[2, 3, 5], 8], expected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]] }, { name: 'impossible', input: [[2], 1], expected: [], hidden: true }, { name: 'unsorted input', input: [[3, 5, 2], 8], expected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]], hidden: true }],
    complexity: { time: 'Exponential, output-sensitive', space: 'O(target / min(candidates)) recursion depth plus output', why: 'Each call picks a candidate no smaller than the previous one; pruning removes branches that overshoot the target.' },
    relatedIds: [46, 78],
  }),
  p({
    id: 46, slug: 'permutations', title: 'Permutations', difficulty: 'Medium', moduleId: 'm11', patterns: ['backtracking'], stage: 11, interviewPick: true,
    summary: 'Return all possible orderings of an array of distinct integers.',
    examples: [{ input: 'nums = [1,2,3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' }],
    constraints: ['1 ≤ nums.length ≤ 6', 'All values are distinct'],
    hints: ['At each position choose any value not used yet.', 'Undo both the used mark and the path append.'],
    bruteForce: { idea: 'Generate every sequence of n choices with replacement, then filter for permutations.', complexity: 'O(nⁿ · n) time' },
    optimized: { idea: 'Backtracking with a used array.', steps: ['If path length equals n, save a copy.', 'Try every unused value, mark it used, append it, and recurse.', 'Unmark and pop when returning.'], complexity: 'O(n · n!) time, O(n) recursion space plus output' },
    solution: `class Solution:
    def permute(self, nums: list[int]) -> list[list[int]]:
        result = []
        used = [False] * len(nums)
        path = []
        def backtrack():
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
`,
    harness: method('permute', ['int[]']),
    tests: [{ name: 'three', input: [[1, 2, 3]], expected: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]] }, { name: 'two', input: [[0, 1]], expected: [[0, 1], [1, 0]] }, { name: 'single', input: [[1]], expected: [[1]], hidden: true }],
    complexity: { time: 'O(n · n!)', space: 'O(n) recursion plus O(n · n!) output', why: 'There are n! leaves and each result copy takes O(n).' },
    relatedIds: [78, 39],
  }),
  p({
    id: 49, slug: 'group-anagrams', title: 'Group Anagrams', difficulty: 'Medium', moduleId: 'm5', patterns: ['hashing'], stage: 5, interviewPick: true,
    summary: 'Group words that are anagrams of each other. Words made from the same letters with the same counts belong in one group.',
    examples: [{ input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]' }],
    constraints: ['1 ≤ strs.length ≤ 10⁴', 'Words contain lowercase English letters'],
    hints: ['Words are anagrams exactly when their letter-count signatures match.', 'Use the signature as a dictionary key; lists are unhashable, tuples are hashable.'],
    bruteForce: { idea: 'Compare every pair of words by sorting their characters and grouping matches.', complexity: 'O(n² · L log L) time' },
    optimized: { idea: 'Group by a 26-count tuple.', steps: ['For each word, count 26 letters.', 'Convert counts to a tuple key.', 'Append the word to that key’s group.'], complexity: 'O(n · L) time, O(n · L) space' },
    solution: `class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups = {}
        for word in strs:
            counts = [0] * 26
            for char in word:
                counts[ord(char) - ord("a")] += 1
            key = tuple(counts)
            groups.setdefault(key, []).append(word)
        return list(groups.values())
`,
    harness: method('groupAnagrams', ['string[]']),
    tests: [{ name: 'classic', input: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], expected: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']] }, { name: 'empty string', input: [['']], expected: [['']] }, { name: 'single', input: [['a']], expected: [['a']], hidden: true }, { name: 'two groups', input: [['ab', 'ba', 'abc', 'cba']], expected: [['ab', 'ba'], ['abc', 'cba']], hidden: true }],
    complexity: { time: 'O(n · L)', space: 'O(n · L)', why: 'Each word’s characters are counted once; keys and groups store all words.' },
    relatedIds: [242, 128],
  }),
  p({
    id: 50, slug: 'powx-n', title: 'Pow(x, n)', difficulty: 'Medium', moduleId: 'm15', patterns: ['math'], stage: 15, interviewPick: true,
    summary: 'Compute x raised to the integer power n. The exponent may be negative. Aim for O(log n) multiplications.',
    examples: [{ input: 'x = 2.0, n = 10', output: '1024.0' }, { input: 'x = 2.0, n = -2', output: '0.25' }],
    constraints: ['-100 < x < 100', '-2³¹ ≤ n ≤ 2³¹ - 1'],
    hints: ['x^(2k) = (x²)^k and x^(2k+1) = x · x^(2k).', 'For negative n, invert x and negate n.'],
    bruteForce: { idea: 'Multiply x by itself |n| times, or divide for negative n.', complexity: 'O(|n|) time, O(1) space' },
    optimized: { idea: 'Binary exponentiation.', steps: ['Invert x and negate n when n < 0.', 'While n > 0, multiply result by x if n is odd.', 'Square x and halve n.'], complexity: 'O(log |n|) time, O(1) space' },
    solution: `class Solution:
    def myPow(self, x: float, n: int) -> float:
        if n < 0:
            x = 1 / x
            n = -n
        result = 1.0
        while n:
            if n & 1:
                result *= x
            x *= x
            n >>= 1
        return result
`,
    harness: method('myPow', ['json', 'int']),
    tests: [{ name: 'positive', input: [2.0, 10], expected: 1024.0 }, { name: 'negative exponent', input: [2.0, -2], expected: 0.25 }, { name: 'zero exponent', input: [2.0, 0], expected: 1.0, hidden: true }, { name: 'negative base', input: [-2.0, 3], expected: -8.0, hidden: true }],
    complexity: { time: 'O(log |n|)', space: 'O(1)', why: 'Each iteration removes one bit of the exponent.' },
    relatedIds: [204, 338],
  }),
  p({
    id: 51, slug: 'n-queens', title: 'N-Queens', difficulty: 'Hard', moduleId: 'm11', patterns: ['backtracking'], stage: 11, interviewPick: true,
    summary: 'Place n queens on an n×n board so that no two queens share a row, column, or diagonal. Return all distinct board layouts.',
    examples: [{ input: 'n = 4', output: '[".Q..","...Q","Q...","..Q."] and ["..Q.","Q...","...Q",".Q.."]' }],
    constraints: ['1 ≤ n ≤ 9'],
    hints: ['Place one queen per row; only choose a column.', 'Track occupied columns, r - c diagonals, and r + c diagonals in sets.'],
    bruteForce: { idea: 'Try every placement of n queens (n² choose n) and check all attacks.', complexity: 'Exponential, much larger search tree' },
    optimized: { idea: 'Row-by-row backtracking with O(1) conflict checks.', steps: ['If row == n, save a copy of the board.', 'Try each column not in columns, diagonals, or anti-diagonals.', 'Mark, place, recurse, then undo all marks.'], complexity: 'O(n!) upper bound, heavily pruned; O(n²) board space' },
    solution: `class Solution:
    def solveNQueens(self, n: int) -> list[list[str]]:
        result = []
        board = [["."] * n for _ in range(n)]
        columns, diag, anti = set(), set(), set()
        def backtrack(row):
            if row == n:
                result.append(["".join(r) for r in board])
                return
            for col in range(n):
                if col in columns or row - col in diag or row + col in anti:
                    continue
                columns.add(col); diag.add(row - col); anti.add(row + col)
                board[row][col] = "Q"
                backtrack(row + 1)
                board[row][col] = "."
                columns.remove(col); diag.remove(row - col); anti.remove(row + col)
        backtrack(0)
        return result
`,
    harness: method('solveNQueens', ['int']),
    tests: [{ name: 'four', input: [4], expected: [['.Q..', '...Q', 'Q...', '..Q.'], ['..Q.', 'Q...', '...Q', '.Q..']] }, { name: 'one', input: [1], expected: [['Q']] }, { name: 'three', input: [3], expected: [], hidden: true }],
    complexity: { time: 'O(n!) upper bound, pruned', space: 'O(n²) for board and output', why: 'Each row chooses from fewer columns as queens are placed; diagonal checks reject many branches early.' },
    relatedIds: [39, 46],
  }),
  p({
    id: 53, slug: 'maximum-subarray', title: 'Maximum Subarray', difficulty: 'Medium', moduleId: 'm2', patterns: ['dynamic-programming', 'prefix-sum'], stage: 2, interviewPick: true,
    summary: 'Return the largest sum of any non-empty contiguous subarray of an integer array.',
    examples: [{ input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: '[4,-1,2,1]' }, { input: 'nums = [1]', output: '1' }],
    constraints: ['1 ≤ nums.length ≤ 10⁵', '-10⁴ ≤ nums[i] ≤ 10⁴'],
    hints: ['At each index, either extend the best subarray ending at the previous index or start fresh.', 'Do not initialise the best answer to 0; all values may be negative.'],
    bruteForce: { idea: 'Try every subarray and compute its sum.', complexity: 'O(n²) time, O(1) space (with running sums)' },
    optimized: { idea: 'Kadane’s algorithm.', steps: ['current = best = nums[0].', 'For each later value, current = max(value, current + value).', 'Update best and return it.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        current = best = nums[0]
        for value in nums[1:]:
            current = max(value, current + value)
            best = max(best, current)
        return best
`,
    harness: method('maxSubArray', ['int[]']),
    tests: [{ name: 'classic', input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 }, { name: 'all negative', input: [[-8, -3, -6, -2, -5]], expected: -2 }, { name: 'single', input: [[7]], expected: 7, hidden: true }, { name: 'all positive', input: [[1, 2, 3]], expected: 6, hidden: true }, { name: 'zeros', input: [[0, -1, 0]], expected: 0, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'One pass with only two running sums.' },
    relatedIds: [121, 560],
  }),
  p({
    id: 55, slug: 'jump-game', title: 'Jump Game', difficulty: 'Medium', moduleId: 'm10', patterns: ['greedy'], stage: 10, interviewPick: true,
    summary: 'Each array value is the maximum jump length from that index. Decide whether you can reach the last index starting from index 0.',
    examples: [{ input: 'nums = [2,3,1,1,4]', output: 'true' }, { input: 'nums = [3,2,1,0,4]', output: 'false' }],
    constraints: ['1 ≤ nums.length ≤ 10⁴', '0 ≤ nums[i] ≤ 10⁵'],
    hints: ['Track the farthest index reachable from the prefix you have seen.', 'If the current index is beyond that farthest point, it is unreachable.'],
    bruteForce: { idea: 'Explore every reachable index with DFS/BFS or DP over all earlier jumps.', complexity: 'O(n²) time, O(n) space' },
    optimized: { idea: 'One greedy scan tracking the farthest reach.', steps: ['Set farthest = 0.', 'For each index i, if i > farthest return False.', 'Update farthest = max(farthest, i + nums[i]); return True early if it reaches the end.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def canJump(self, nums: list[int]) -> bool:
        farthest = 0
        for i, jump in enumerate(nums):
            if i > farthest:
                return False
            farthest = max(farthest, i + jump)
            if farthest >= len(nums) - 1:
                return True
        return True
`,
    harness: method('canJump', ['int[]']),
    tests: [{ name: 'reachable', input: [[2, 3, 1, 1, 4]], expected: true }, { name: 'blocked', input: [[3, 2, 1, 0, 4]], expected: false }, { name: 'single', input: [[0]], expected: true, hidden: true }, { name: 'zero start', input: [[0, 2]], expected: false, hidden: true }, { name: 'long jump', input: [[5, 0, 0, 0, 0, 0]], expected: true, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'One pass over the array with a single running maximum.' },
    relatedIds: [55, 763],
  }),
  p({
    id: 56, slug: 'merge-intervals', title: 'Merge Intervals', difficulty: 'Medium', moduleId: 'm10', patterns: ['greedy', 'sorting'], stage: 10, interviewPick: true,
    summary: 'Merge all overlapping intervals in a list and return the disjoint intervals that cover the same ranges.',
    examples: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }],
    constraints: ['1 ≤ intervals.length ≤ 10⁴', 'start ≤ end for each interval'],
    hints: ['Sort by start time first.', 'Extend the last merged interval’s end when the next start is not greater than it.'],
    bruteForce: { idea: 'Repeatedly compare every pair and merge overlapping intervals until none overlap.', complexity: 'O(n²) or worse per pass, with repeated scanning' },
    optimized: { idea: 'Sort by start, then sweep once.', steps: ['Sort intervals by start.', 'For each interval, if it starts after the last merged block ends, append it.', 'Otherwise extend the last block’s end to the max of both ends.'], complexity: 'O(n log n) time, O(n) output space' },
    solution: `class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        intervals = sorted(intervals, key=lambda pair: pair[0])
        merged = []
        for start, end in intervals:
            if not merged or merged[-1][1] < start:
                merged.append([start, end])
            else:
                merged[-1][1] = max(merged[-1][1], end)
        return merged
`,
    harness: method('merge', ['int[][]']),
    tests: [{ name: 'classic', input: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] }, { name: 'contained', input: [[[1, 4], [2, 3]]], expected: [[1, 4]] }, { name: 'touching', input: [[[1, 2], [2, 3]]], expected: [[1, 3]], hidden: true }, { name: 'unsorted', input: [[[4, 7], [1, 4]]], expected: [[1, 7]], hidden: true }],
    complexity: { time: 'O(n log n)', space: 'O(n)', why: 'Sorting dominates; the sweep is linear and the output may contain n intervals.' },
    relatedIds: [435, 55],
  }),
  p({
    id: 62, slug: 'unique-paths', title: 'Unique Paths', difficulty: 'Medium', moduleId: 'm12', patterns: ['dynamic-programming'], stage: 12, interviewPick: true,
    summary: 'Count paths from the top-left to the bottom-right of an m×n grid if you may move only right or down.',
    examples: [{ input: 'm = 3, n = 7', output: '28' }, { input: 'm = 3, n = 2', output: '3' }],
    constraints: ['1 ≤ m, n ≤ 100'],
    hints: ['Paths to (r, c) = paths from above + paths from the left.', 'The first row and first column each have exactly one path.'],
    bruteForce: { idea: 'Explore every path by recursion.', complexity: 'Exponential: about C(m+n, m) paths' },
    optimized: { idea: '1D DP over columns.', steps: ['Initialise row of length n to all 1s.', 'For each later row, row[c] += row[c-1] from left to right.', 'The last cell is the answer.'], complexity: 'O(m·n) time, O(n) space' },
    solution: `class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        row = [1] * n
        for _ in range(1, m):
            for col in range(1, n):
                row[col] += row[col - 1]
        return row[-1]
`,
    harness: method('uniquePaths', ['int', 'int']),
    tests: [{ name: 'classic', input: [3, 7], expected: 28 }, { name: 'small', input: [3, 2], expected: 3 }, { name: 'one cell', input: [1, 1], expected: 1, hidden: true }, { name: 'one row', input: [1, 5], expected: 1, hidden: true }, { name: 'large-ish', input: [10, 10], expected: 48620, hidden: true }],
    complexity: { time: 'O(m·n)', space: 'O(n)', why: 'Each cell is updated once; one row is kept.' },
    relatedIds: [70, 72],
  }),
  p({
    id: 70, slug: 'climbing-stairs', title: 'Climbing Stairs', difficulty: 'Easy', moduleId: 'm12', patterns: ['dynamic-programming'], stage: 12, interviewPick: true,
    summary: 'You climb a staircase with n steps, taking 1 or 2 steps at a time. Return the number of distinct ways to reach the top.',
    examples: [{ input: 'n = 2', output: '2' }, { input: 'n = 3', output: '3' }],
    constraints: ['1 ≤ n ≤ 45'],
    hints: ['The last move is either a 1-step or a 2-step.', 'Ways(n) = Ways(n-1) + Ways(n-2), like Fibonacci numbers.'],
    bruteForce: { idea: 'Recursively try 1-step and 2-step moves.', complexity: 'O(2ⁿ) time, O(n) stack space' },
    optimized: { idea: 'Iterative DP with two rolling values.', steps: ['Base: dp[0] = 1, dp[1] = 1.', 'For i from 2 to n, compute dp[i] = dp[i-1] + dp[i-2].', 'Keep only the previous two values.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 1:
            return 1
        a, b = 1, 1
        for _ in range(2, n + 1):
            a, b = b, a + b
        return b
`,
    harness: method('climbStairs', ['int']),
    tests: [{ name: 'two', input: [2], expected: 2 }, { name: 'three', input: [3], expected: 3 }, { name: 'five', input: [5], expected: 8, hidden: true }, { name: 'one', input: [1], expected: 1, hidden: true }, { name: 'ten', input: [10], expected: 89, hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Each state is computed once and only two values are kept.' },
    relatedIds: [62, 322],
  }),
  p({
    id: 72, slug: 'edit-distance', title: 'Edit Distance', difficulty: 'Medium', moduleId: 'm12', patterns: ['dynamic-programming'], stage: 12, interviewPick: true,
    summary: 'Return the minimum number of single-character insertions, deletions, or replacements needed to turn word1 into word2.',
    examples: [{ input: 'word1 = "horse", word2 = "ros"', output: '3' }, { input: 'word1 = "intention", word2 = "execution"', output: '5' }],
    constraints: ['0 ≤ word1.length, word2.length ≤ 500'],
    hints: ['State: answer for prefixes word1[:i] and word2[:j].', 'On a mismatch, try delete, insert, and replace; take the cheapest plus one.'],
    bruteForce: { idea: 'Explore all edit sequences recursively.', complexity: 'Exponential time' },
    optimized: { idea: '2D DP compressed to one rolling row.', steps: ['prev[j] = j for the empty prefix of word1.', 'For each character of word1, set current[0] = i.', 'Match: use prev[j-1]. Mismatch: 1 + min(prev[j], current[j-1], prev[j-1]).'], complexity: 'O(m·n) time, O(n) space' },
    solution: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        prev = list(range(n + 1))
        for i in range(1, m + 1):
            current = [i] + [0] * n
            for j in range(1, n + 1):
                if word1[i - 1] == word2[j - 1]:
                    current[j] = prev[j - 1]
                else:
                    current[j] = 1 + min(prev[j], current[j - 1], prev[j - 1])
            prev = current
        return prev[n]
`,
    harness: method('minDistance', ['string', 'string']),
    tests: [{ name: 'horse to ros', input: ['horse', 'ros'], expected: 3 }, { name: 'intention', input: ['intention', 'execution'], expected: 5 }, { name: 'empty both', input: ['', ''], expected: 0, hidden: true }, { name: 'delete only', input: ['abc', ''], expected: 3, hidden: true }, { name: 'equal', input: ['same', 'same'], expected: 0, hidden: true }, { name: 'swap', input: ['ab', 'ba'], expected: 2, hidden: true }],
    complexity: { time: 'O(m·n)', space: 'O(n)', why: 'Every prefix pair is computed once; only the previous row and current row are stored.' },
    relatedIds: [1143, 300],
  }),
  p({
    id: 75, slug: 'sort-colors', title: 'Sort Colors', difficulty: 'Medium', moduleId: 'm6', patterns: ['two-pointers', 'sorting'], stage: 6, interviewPick: true,
    summary: 'Sort an array of 0s, 1s, and 2s in place so equal values are grouped in ascending order. Aim for one pass and constant extra space.',
    examples: [{ input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]' }, { input: 'nums = [2,0,1]', output: '[0,1,2]' }],
    constraints: ['1 ≤ nums.length ≤ 300', 'nums[i] is 0, 1, or 2'],
    hints: ['Use three regions: zeros on the left, twos on the right, ones in the middle.', 'Swap the current value to its correct region and do not advance past an unexamined value.'],
    bruteForce: { idea: 'Sort the array with any comparison sort.', complexity: 'O(n log n) time' },
    optimized: { idea: 'Dutch National Flag three pointers.', steps: ['Set low = 0, current = 0, high = n - 1.', 'If nums[current] == 0, swap with low and advance both.', 'If 2, swap with high and shrink high without advancing current.', 'If 1, just advance current.'], complexity: 'O(n) time, O(1) space' },
    solution: `class Solution:
    def sortColors(self, nums: list[int]) -> None:
        low, current, high = 0, 0, len(nums) - 1
        while current <= high:
            if nums[current] == 0:
                nums[low], nums[current] = nums[current], nums[low]
                low += 1
                current += 1
            elif nums[current] == 2:
                nums[current], nums[high] = nums[high], nums[current]
                high -= 1
            else:
                current += 1
`,
    harness: method('sortColors', ['int[]'], 'firstArg'),
    tests: [{ name: 'classic', input: [[2, 0, 2, 1, 1, 0]], expected: [0, 0, 1, 1, 2, 2] }, { name: 'short', input: [[2, 0, 1]], expected: [0, 1, 2] }, { name: 'sorted', input: [[0, 0, 1, 1, 2, 2]], expected: [0, 0, 1, 1, 2, 2], hidden: true }, { name: 'reverse', input: [[2, 2, 1, 0]], expected: [0, 1, 2, 2], hidden: true }, { name: 'single', input: [[1]], expected: [1], hidden: true }],
    complexity: { time: 'O(n)', space: 'O(1)', why: 'Each item is examined once; each swap either grows the known region or advances current.' },
    relatedIds: [912, 215],
  }),
  p({
    id: 76, slug: 'minimum-window-substring', title: 'Minimum Window Substring', difficulty: 'Hard', moduleId: 'm2', patterns: ['sliding-window', 'hashing'], stage: 2, interviewPick: true,
    summary: 'Find the shortest substring of s that contains every character of t, including multiplicity. Return an empty string if none exists.',
    examples: [{ input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' }, { input: 's = "a", t = "aa"', output: '""' }],
    constraints: ['1 ≤ s.length, t.length ≤ 10⁵', 's and t contain uppercase and lowercase English letters'],
    hints: ['Expand right until the window contains all of t.', 'Once valid, shrink left repeatedly and update the best window before it becomes invalid.'],
    bruteForce: { idea: 'Check every substring and count whether it covers t.', complexity: 'O(n² · (n + alphabet)) time' },
    optimized: { idea: 'Variable sliding window with need/have counts.', steps: ['Count needed characters from t.', 'Expand right, updating have and the number of fulfilled kinds.', 'While all kinds are fulfilled, record the window, shrink left, and update counts.'], complexity: 'O(n + m) average time, O(alphabet) space' },
    solution: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        if len(t) > len(s):
            return ""
        need = {}
        for char in t:
            need[char] = need.get(char, 0) + 1
        window = {}
        have = 0
        required = len(need)
        left = 0
        best_start, best_len = 0, float("inf")
        for right, char in enumerate(s):
            window[char] = window.get(char, 0) + 1
            if char in need and window[char] == need[char]:
                have += 1
            while have == required:
                if right - left + 1 < best_len:
                    best_start, best_len = left, right - left + 1
                left_char = s[left]
                window[left_char] -= 1
                if left_char in need and window[left_char] < need[left_char]:
                    have -= 1
                left += 1
        return s[best_start:best_start + best_len] if best_len != float("inf") else ""
`,
    harness: method('minWindow', ['string', 'string']),
    tests: [{ name: 'classic', input: ['ADOBECODEBANC', 'ABC'], expected: 'BANC' }, { name: 'too short', input: ['a', 'aa'], expected: '' }, { name: 'exact', input: ['a', 'a'], expected: 'a', hidden: true }, { name: 'multiplicity', input: ['aaflslflsldkalskaaa', 'aaa'], expected: 'aaa', hidden: true }, { name: 'absent', input: ['abc', 'd'], expected: '', hidden: true }],
    complexity: { time: 'O(n + m) average', space: 'O(alphabet)', why: 'Each pointer moves at most n times, and the maps hold at most the alphabet size of distinct characters.' },
    relatedIds: [3, 560],
  }),
  p({
    id: 78, slug: 'subsets', title: 'Subsets', difficulty: 'Medium', moduleId: 'm11', patterns: ['backtracking'], stage: 11, interviewPick: true,
    summary: 'Return all possible subsets (the power set) of an array of distinct integers. The solution set must not contain duplicates.',
    examples: [{ input: 'nums = [1,2,3]', output: '[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]] in some order' }],
    constraints: ['1 ≤ nums.length ≤ 10', 'All values are distinct'],
    hints: ['At each element choose include or exclude.', 'Save a copy of the current path at each leaf or node.'],
    bruteForce: { idea: 'For each subset mask from 0 to 2ⁿ - 1, build the corresponding list.', complexity: 'O(n · 2ⁿ) time' },
    optimized: { idea: 'Backtracking that records a copy of the path at every node.', steps: ['Start with path = [].', 'Record a copy of path.', 'For j from start to n - 1, add nums[j], recurse at j + 1, and remove.'], complexity: 'O(n · 2ⁿ) time and output space' },
    solution: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]:
        result = []
        path = []
        def backtrack(start):
            result.append(path[:])
            for j in range(start, len(nums)):
                path.append(nums[j])
                backtrack(j + 1)
                path.pop()
        backtrack(0)
        return result
`,
    harness: method('subsets', ['int[]']),
    tests: [{ name: 'three', input: [[1, 2, 3]], expected: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]] }, { name: 'two', input: [[1, 2]], expected: [[], [1], [1, 2], [2]] }, { name: 'single', input: [[4]], expected: [[], [4]], hidden: true }],
    complexity: { time: 'O(n · 2ⁿ)', space: 'O(n) recursion plus O(n · 2ⁿ) output', why: 'Each subset is copied at a node; there are 2ⁿ nodes in the recursion tree.' },
    relatedIds: [46, 39],
  }),
  p({
    id: 79, slug: 'word-search', title: 'Word Search', difficulty: 'Medium', moduleId: 'm11', patterns: ['backtracking', 'dfs'], stage: 11, interviewPick: true,
    summary: 'Given a 2D board of characters and a word, decide whether the word can be formed by a path of horizontally or vertically adjacent cells. A cell cannot be used twice in the same word.',
    examples: [{ input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', output: 'true' }, { input: 'same board, word = "ABCB"', output: 'false' }],
    constraints: ['1 ≤ rows, cols ≤ 6', '1 ≤ word.length ≤ 15'],
    hints: ['Start a DFS from each cell that matches the first letter.', 'Mark a cell temporarily before exploring four directions, then restore it.'],
    bruteForce: { idea: 'Try every starting cell and every path of length L without marking visited cells, then check for repeated cells.', complexity: 'O(m·n·4^L) without pruning; paths may repeat cells' },
    optimized: { idea: 'DFS with in-place temporary marking and early mismatch checks.', steps: ['Check bounds, visited mark, and character match first.', 'Mark the cell, recurse in four directions for the next index.', 'Restore the cell and return whether any direction succeeded.'], complexity: 'O(m·n·4^L) worst case, O(L) recursion space' },
    solution: `class Solution:
    def exist(self, board: list[list[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0])
        def dfs(r, c, index):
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
`,
    harness: method('exist', ['char[][]', 'string']),
    tests: [{ name: 'found', input: [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCCED'], expected: true }, { name: 'see', input: [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'SEE'], expected: true }, { name: 'cannot reuse cell', input: [[['A', 'B'], ['C', 'D']], 'ABCB'], expected: false, hidden: true }, { name: 'single letter', input: [[['A']], 'A'], expected: true, hidden: true }, { name: 'longer than cells', input: [[['A', 'B']], 'ABC'], expected: false, hidden: true }],
    complexity: { time: 'O(m·n·4^L)', space: 'O(L)', why: 'Each cell tries four directions up to the word length; recursion depth is the word length.' },
    relatedIds: [78, 212],
  }),
];
