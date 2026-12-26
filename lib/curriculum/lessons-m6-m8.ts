import { ex, final, lesson, q, t } from './helpers';

const m6l1Quiz = [
  q('m6-bin-q1', 'm6', 'm6-linear-binary-search', 'Binary search needs which precondition on the array?', ['It is sorted in a known order', 'It has no duplicates', 'Its length is a power of two', 'All values are positive'], 0, 'Sorted order tells us which half can be discarded after each comparison.'),
  q('m6-bin-q2', 'm6', 'm6-linear-binary-search', 'What does `mid = lo + (hi - lo) // 2` compute when lo = 2 and hi = 9?', ['5', '6', '4', '7'], 0, 'hi - lo = 7, 7 // 2 = 3, and 2 + 3 = 5.'),
  q('m6-bin-q3', 'm6', 'm6-linear-binary-search', 'In `lower_bound`, when do we move `lo` up?', ['When nums[mid] < target', 'When nums[mid] >= target', 'Always', 'When lo > hi'], 0, 'All positions up to mid are too small, so the answer is after mid.'),
];

const m6l2Quiz = [
  q('m6-quad-q1', 'm6', 'm6-quadratic-sorts', 'Which sort builds the sorted region from left to right by inserting each new item into that region?', ['Insertion sort', 'Selection sort', 'Bubble sort', 'Merge sort'], 0, 'Insertion sort shifts larger items right and places the new item in its place.'),
  q('m6-quad-q2', 'm6', 'm6-quadratic-sorts', 'What is the worst-case time of bubble, selection, and insertion sort?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], 0, 'Each makes passes that compare up to O(n) pairs across O(n) positions.'),
  q('m6-quad-q3', 'm6', 'm6-quadratic-sorts', 'Which sort is stable?', ['Insertion sort', 'Selection sort', 'Heap sort', 'Quick sort with a random pivot'], 0, 'Insertion sort only shifts items that are strictly greater, so equal items keep their order.'),
];

const m6l3Quiz = [
  q('m6-div-q1', 'm6', 'm6-merge-quick-sort', 'What is the recurrence for merge sort on n elements?', ['T(n) = 2T(n/2) + O(n)', 'T(n) = T(n-1) + O(1)', 'T(n) = T(n/2) + O(1)', 'T(n) = nT(n-1)'], 0, 'Two halves are sorted recursively, then merged in linear time.'),
  q('m6-div-q2', 'm6', 'm6-merge-quick-sort', 'What is quick sort’s worst-case time?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], 0, 'Repeatedly poor pivots create very unbalanced partitions.'),
  q('m6-div-q3', 'm6', 'm6-merge-quick-sort', 'Why does quick sort need O(log n) stack space on average?', ['Balanced partitions create a recursion depth of O(log n)', 'It stores a copy of the array at each level', 'It always recurses on both sides equally', 'It sorts with a heap'], 0, 'Good pivots halve the range, so only about log n calls stay active.'),
];

const m6l4Quiz = [
  q('m6-heap-q1', 'm6', 'm6-heap-custom-sort', 'Which Python tool lets you sort by an arbitrary comparison function?', ['functools.cmp_to_key', 'itertools.chain', 'collections.deque', 'bisect.insort'], 0, 'cmp_to_key wraps a two-argument comparator so sorted() can use it.'),
  q('m6-heap-q2', 'm6', 'm6-heap-custom-sort', 'What is the time cost of sorting n numbers by pushing all of them into a heap and popping them?', ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], 0, 'Each push and pop costs O(log n), and there are n of each.'),
  q('m6-heap-q3', 'm6', 'm6-heap-custom-sort', 'In Largest Number, when should string a come before string b?', ['When a + b is greater than b + a', 'When a is shorter than b', 'When a < b alphabetically', 'When a has more digits'], 0, 'The concatenation order decides which arrangement is larger.'),
];

export const lessonsM6M8 = [
  lesson({
    slug: 'm6-linear-binary-search',
    moduleId: 'm6',
    title: 'Linear Search, Binary Search, and Variations',
    summary: 'Halve the search space and adapt the boundary rule to first, last, rotated, and answer-space problems.',
    minutes: 75,
    objectives: ['Write a bug-free binary search with inclusive and half-open bounds.', 'Adapt binary search to lower/upper bound and rotated arrays.', 'Use binary search on the answer space.'],
    beginner: [
      'Linear search checks each item until it finds the target. It works on any order and costs O(n). Binary search works only when the data is sorted or has a monotone property. It compares the middle item with the target, then throws away one half. Each step halves n, so it needs about log₂ n comparisons.',
      'The most common bug is the boundary. Pick one style and stay with it. Here we use half-open `[lo, hi)`: `lo = 0`, `hi = len(nums)`, loop while `lo < hi`, and return `lo` when it is the first position that can satisfy the condition. `lower_bound` returns the first index with `nums[i] >= target`. If no such index exists, it returns n.',
      'Binary search also works when the array is rotated. At least one half of the current range is sorted. Check that half to decide whether the target can be inside it; otherwise search the other half. For “find minimum in a rotated sorted array”, compare the middle with the right end to see which half contains the pivot.',
      'The most powerful variation searches an answer space rather than an array. If a predicate `possible(x)` is false for small x and true for large x, binary search finds the smallest true x. Koko Eating Bananas uses this: for a speed k, check whether all piles can be eaten within h hours.',
    ],
    analogy: {
      title: 'A dictionary',
      text: 'You do not read every word to find “python”. You open the middle and decide whether your word comes before or after it. Each look discards half the remaining pages. Binary search on an answer is like guessing a number where every “too low” reply lets you discard all smaller guesses.',
    },
    visual: {
      caption: 'lower_bound([1, 3, 5, 5, 7, 9], 5) using [lo, hi).',
      steps: [
        { label: 'lo=0, hi=6', text: 'mid = 3, nums[3] = 5 ≥ 5, so hi = 3.' },
        { label: 'lo=0, hi=3', text: 'mid = 1, nums[1] = 3 < 5, so lo = 2.' },
        { label: 'lo=2, hi=3', text: 'mid = 2, nums[2] = 5 ≥ 5, so hi = 2.' },
        { label: 'lo=2, hi=2', text: 'Loop ends. Index 2 is the first position with value ≥ 5.' },
      ],
    },
    walkthrough: [
      { title: 'Define the invariant', text: 'Every index before lo is known to fail the condition; every index from hi onward is known to satisfy it (or is outside the array). The answer is always in [lo, hi].' },
      { title: 'Shrink without losing the answer', text: 'If mid satisfies the condition, mid may be the answer, so keep it: `hi = mid`. Otherwise discard mid: `lo = mid + 1`. The range shrinks by at least one each step, so the loop terminates.' },
      { title: 'Read the answer', text: 'When `lo == hi`, that index is the first satisfying position. Check whether it is inside the array and actually satisfies the condition before returning it.' },
    ],
    code: {
      title: 'lower_bound: first position with value >= target',
      code: `def lower_bound(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo


def binary_search(nums: list[int], target: int) -> int:
    index = lower_bound(nums, target)
    return index if index < len(nums) and nums[index] == target else -1
`,
      lineByLine: [
        { line: 'lo, hi = 0, len(nums)', explain: 'The search range is half-open [lo, hi). hi may equal n, which represents “past the end”.' },
        { line: 'while lo < hi:', explain: 'Stop when the range is empty. Every iteration must reduce its length.' },
        { line: 'mid = lo + (hi - lo) // 2', explain: 'Finds the middle index without adding two large numbers together.' },
        { line: 'if nums[mid] < target: lo = mid + 1', explain: 'mid and everything before it are too small. Remove them all.' },
        { line: 'else: hi = mid', explain: 'mid may be the first valid position, so keep it in the range.' },
        { line: 'return lo', explain: 'The first index with value >= target, or n if none exists.' },
      ],
    },
    complexity: { time: 'O(log n)', timeWhy: 'The search range halves on every iteration.', space: 'O(1)', spaceWhy: 'Only lo, hi, and mid are stored.' },
    mistakes: ['Using `lo <= hi` with a half-open range, which re-checks or overruns.', 'Writing `hi = mid - 1` in lower_bound, which can skip the answer.', 'Using binary search on unsorted data without a monotone predicate.', 'Returning lo without checking that it is in range and matches the target.'],
    recognize: { when: 'Use binary search when the input is sorted, or when a yes/no condition is monotone in a numeric answer.', signals: ['Sorted array, find target or insertion point', 'Rotated sorted array', 'Minimise a maximum or maximise a minimum', '“Smallest k such that…” with a check function'], avoid: 'Do not use it on unsorted arrays without sorting first if order matters. Do not use it for linked lists; random access is O(n).' },
    quiz: m6l1Quiz,
    exercises: [
      ex({ id: 'm6-bin-e1', title: 'Exact binary search', prompt: 'Return the index of `target` in sorted `nums`, or -1 if absent.', method: 'binary_search', signature: 'self, nums: list[int], target: int', argTypes: ['int[]', 'int'], solution: `class Solution:
    def binary_search(self, nums: list[int], target: int) -> int:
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
`, hints: ['Use inclusive bounds lo = 0, hi = len(nums) - 1.', 'Return mid as soon as nums[mid] equals target.', 'Otherwise remove the half that cannot contain target.'], tests: [t('found', [[-1, 0, 3, 5, 9, 12], 9], 4), t('absent', [[-1, 0, 3, 5, 9, 12], 2], -1), t('single', [[5], 5], 0), t('empty', [[], 1], -1)] }),
      ex({ id: 'm6-bin-e2', title: 'Search insert position', prompt: 'Return the index where `target` is found, or the index where it should be inserted to keep `nums` sorted.', method: 'search_insert', signature: 'self, nums: list[int], target: int', argTypes: ['int[]', 'int'], solution: `class Solution:
    def search_insert(self, nums: list[int], target: int) -> int:
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid
        return lo
`, hints: ['This is lower_bound.', 'Use half-open [lo, hi).', 'Return lo after the loop.'], tests: [t('insert middle', [[1, 3, 5, 6], 5], 2), t('insert between', [[1, 3, 5, 6], 2], 1), t('append', [[1, 3, 5, 6], 7], 4), t('prepend', [[1, 3, 5, 6], 0], 0)] }),
    ],
    practice: [{ problemId: 704, note: 'Write both the inclusive and the half-open versions.' }, { problemId: 33, note: 'Identify which half is sorted before deciding where to search.' }, { problemId: 153, note: 'Compare nums[mid] with nums[hi] to locate the rotation point.' }],
    finalAssessment: final(m6l1Quiz, [q('m6-bin-f1', 'm6', 'm6-linear-binary-search', 'How many comparisons does binary search need in the worst case for n = 1024?', ['About 10', 'About 1024', 'About 32', 'About 512'], 0, 'log₂ 1024 = 10.'), q('m6-bin-f2', 'm6', 'm6-linear-binary-search', 'In Koko Eating Bananas, what does the binary search range represent?', ['Possible eating speeds', 'Pile sizes', 'Indices of piles', 'Hours in a day'], 0, 'The predicate “can finish at speed k” is monotone, so search over k.')]),
  }),

  lesson({
    slug: 'm6-quadratic-sorts',
    moduleId: 'm6',
    title: 'Bubble, Selection, and Insertion Sort',
    summary: 'Learn the three simple O(n²) sorts, their invariants, and when a simple sort is enough.',
    minutes: 65,
    objectives: ['Trace bubble, selection, and insertion sort step by step.', 'Explain stability and in-place sorting.', 'Choose a simple sort when input is small or nearly sorted.'],
    beginner: [
      'Bubble sort repeatedly compares adjacent items and swaps them when out of order. After each pass, the largest remaining item “bubbles” to the end. If a pass makes no swaps, the array is sorted and we can stop early.',
      'Selection sort finds the smallest item in the unsorted suffix, then swaps it into the next sorted position. It always makes O(n²) comparisons but at most n - 1 swaps. Insertion sort grows a sorted prefix: take the next item (the key), shift larger prefix items right, and drop the key into the gap. It is excellent on nearly sorted data and runs in O(n) when the input is already sorted.',
      'A sort is stable if items with equal keys keep their original relative order. Insertion sort and bubble sort (with strict `>`) are stable. Selection sort is not stable when implemented with swaps over long distances.',
    ],
    analogy: { title: 'Sorting playing cards', text: 'Insertion sort is how most people sort cards in their hand: the left part is already sorted, and each new card is slid left until it fits. Selection sort is scanning the whole table for the smallest card and placing it next.' },
    visual: { caption: 'Insertion sort on [5, 2, 4, 1].', steps: [{ label: 'Start', text: 'Sorted prefix: [5]. key = 2.' }, { label: 'Insert 2', text: 'Shift 5 right; place 2. [2, 5 | 4, 1].' }, { label: 'Insert 4', text: 'Shift 5 right; place 4. [2, 4, 5 | 1].' }, { label: 'Insert 1', text: 'Shift 5, 4, 2 right; place 1. [1, 2, 4, 5].' }, { label: 'Done', text: 'The prefix now covers the whole array.' }] },
    walkthrough: [
      { title: 'Bubble sort', text: 'For each pass, compare pairs from left to right. Swap when left > right. Track a `swapped` flag. Shrink the end bound because the last item of each pass is final. Stop if swapped is False.' },
      { title: 'Selection sort', text: 'For each start index i, assume `i` is the minimum. Scan j from i + 1 to the end and update the minimum index. Swap the minimum into position i. The prefix is sorted after each outer step.' },
      { title: 'Insertion sort', text: 'For i from 1 to n - 1, store `key = nums[i]`. Move j left while the item at j is greater than key, shifting each one right. Place key at the final j position.' },
    ],
    code: { title: 'Insertion sort in place', code: `def insertion_sort(nums: list[int]) -> None:
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
`, lineByLine: [{ line: 'for i in range(1, len(nums)):', explain: 'The prefix nums[:i] is already sorted. Each new key extends it.' }, { line: 'key = nums[i]', explain: 'Saves the value before shifting. Otherwise it would be overwritten.' }, { line: 'while j >= 0 and nums[j] > key:', explain: 'Only strictly larger items move right. Equal items stay in order, so the sort is stable.' }, { line: 'nums[j + 1] = nums[j]', explain: 'Shifts a larger item into the hole to its right.' }, { line: 'nums[j + 1] = key', explain: 'After the loop, j + 1 is the correct position for key.' }] },
    complexity: { time: 'O(n²) worst and average; insertion sort is O(n) best on sorted input', timeWhy: 'Each item may be compared with and shifted past O(n) others. Insertion sort stops shifting immediately when the input is already ordered.', space: 'O(1)', spaceWhy: 'All three sorts rearrange the list in place with a few variables.' },
    mistakes: ['Forgetting to save `key` before shifting items.', 'Using `>=` in insertion sort, which makes it unstable and does extra shifts.', 'Sending the final swapped pass over the full array in bubble sort, losing the early-exit benefit.', 'Thinking O(n²) sorts are useless: they are fast for small n and for nearly sorted data.'],
    recognize: { when: 'Use a simple sort for small inputs, nearly sorted data, or when you must show sorting mechanics. In interviews, mention them as baselines before presenting O(n log n) sorts.', signals: ['Small n, or “nearly sorted”', 'Need a stable in-place sort', 'A baseline to compare against merge or quick sort'], avoid: 'Avoid quadratic sorts for large n. Do not claim insertion sort is always fast on reverse-sorted data; that is its worst case.' },
    quiz: m6l2Quiz,
    exercises: [
      ex({ id: 'm6-quad-e1', title: 'Bubble sort in place', prompt: 'Sort `nums` in ascending order in place using bubble sort. Return nothing.', method: 'bubble_sort', signature: 'self, nums: list[int]', argTypes: ['int[]'], returnType: 'firstArg', starterBody: `class Solution:\n    def bubble_sort(self, nums: list[int]) -> None:\n        # TODO\n        pass\n`, solution: `class Solution:
    def bubble_sort(self, nums: list[int]) -> None:
        n = len(nums)
        for end in range(n - 1, 0, -1):
            swapped = False
            for i in range(end):
                if nums[i] > nums[i + 1]:
                    nums[i], nums[i + 1] = nums[i + 1], nums[i]
                    swapped = True
            if not swapped:
                break
`, hints: ['After each pass, the largest remaining item is at the end.', 'Use a swapped flag to exit early.', 'Compare only up to the unsorted end.'], tests: [t('reverse', [[5, 1, 4, 2]], [1, 2, 4, 5]), t('already sorted', [[1, 2, 3]], [1, 2, 3]), t('duplicates', [[3, 1, 3, 2]], [1, 2, 3, 3]), t('empty', [[]], [])] }),
      ex({ id: 'm6-quad-e2', title: 'Selection sort in place', prompt: 'Sort `nums` in ascending order in place using selection sort. Return nothing.', method: 'selection_sort', signature: 'self, nums: list[int]', argTypes: ['int[]'], returnType: 'firstArg', starterBody: `class Solution:\n    def selection_sort(self, nums: list[int]) -> None:\n        # TODO\n        pass\n`, solution: `class Solution:
    def selection_sort(self, nums: list[int]) -> None:
        n = len(nums)
        for i in range(n):
            smallest = i
            for j in range(i + 1, n):
                if nums[j] < nums[smallest]:
                    smallest = j
            nums[i], nums[smallest] = nums[smallest], nums[i]
`, hints: ['For each i, find the smallest index in nums[i:].', 'Swap after the inner scan finishes.', 'The prefix grows by one sorted item each outer step.'], tests: [t('mixed', [[64, 25, 12, 22, 11]], [11, 12, 22, 25, 64]), t('sorted', [[1, 2, 3]], [1, 2, 3]), t('single', [[9]], [9]), t('duplicates', [[2, 2, 1]], [1, 2, 2])] }),
    ],
    practice: [{ problemId: 912, note: 'Try a simple sort first as a correctness baseline, then replace it with merge sort.' }, { problemId: 75, note: 'Sort Colors has a linear two-pointer solution, but sorting also works. Compare both.' }, { problemId: 217, note: 'Sorting brings equal values together; then check neighbours.' }],
    finalAssessment: final(m6l2Quiz, [q('m6-quad-f1', 'm6', 'm6-quadratic-sorts', 'Which sort performs the fewest writes in the worst case?', ['Selection sort', 'Bubble sort', 'Insertion sort', 'Merge sort'], 0, 'Selection sort makes at most n - 1 swaps, while the others may shift many items.'), q('m6-quad-f2', 'm6', 'm6-quadratic-sorts', 'On which input does insertion sort run in O(n)?', ['An already sorted array', 'A reverse-sorted array', 'An array with all equal values and random order', 'A circular array'], 0, 'The while loop condition fails immediately for each key, so only one comparison per item is needed.')]),
  }),

  lesson({
    slug: 'm6-merge-quick-sort',
    moduleId: 'm6',
    title: 'Merge Sort, Quick Sort, and Quickselect',
    summary: 'Use divide and conquer to sort in O(n log n) and select the kth item in expected O(n).',
    minutes: 80,
    objectives: ['Trace merge sort’s divide, conquer, and merge phases.', 'Implement quick sort with Lomuto partitioning and explain its worst case.', 'Use quickselect to find the kth element without full sorting.'],
    beginner: [
      'Divide and conquer splits a problem into smaller independent subproblems, solves them, then combines the answers. Merge sort splits the array in half by index, recursively sorts both halves, and merges two sorted halves in linear time. The recursion depth is log n and each level does O(n) work, giving O(n log n) in all cases.',
      'Quick sort chooses a pivot, partitions the array so smaller items are on the left and larger items on the right, then recursively sorts the two sides. With balanced partitions the depth is O(log n). With the smallest or largest element as pivot every time, one side is empty and the depth becomes O(n), giving O(n²). Random pivots make that worst case very unlikely.',
      'Quickselect reuses partitioning to find the kth smallest element. After a partition, the pivot is already in its final sorted position. If that position is k, return it. Otherwise continue only into the side that contains k. On average this costs O(n) instead of O(n log n).',
      'Merge sort is stable and predictable, but it needs O(n) extra space for merging. Quick sort is usually in place, with O(log n) average stack space, but it is not stable with arbitrary swaps and has a quadratic worst case.',
    ],
    analogy: { title: 'Organising two piles of exams', text: 'Merge sort gives half the exams to one marker and half to another. Both return sorted piles. You then merge the two piles by repeatedly taking the lower top score. Quick sort picks one exam as a pivot, splits the rest into lower and higher piles, and repeats inside each pile. Quickselect only follows the pile that contains the rank you need.' },
    visual: { caption: 'Merge sort on [5, 2, 4, 1, 3].', steps: [{ label: 'Split', text: '[5, 2, 4] and [1, 3].' }, { label: 'Split again', text: '[5], [2, 4] → [2], [4]; and [1], [3].' }, { label: 'Merge 2 and 4', text: '[2, 4].' }, { label: 'Merge 5 with [2, 4]', text: 'Compare 5 and 2 → 2; 5 and 4 → 4; then 5. Result [2, 4, 5].' }, { label: 'Merge with [1, 3]', text: '1, 2, 3, 4, 5. Each merge is linear in the combined size.' }] },
    walkthrough: [
      { title: 'Merge sort', text: 'If the range has 0 or 1 items, it is sorted. Otherwise find mid, recursively sort left and right, then merge into a temporary list using two indices. Copy the merged result back. At each level the total length merged is n.' },
      { title: 'Quick sort partition', text: 'Choose the last item as pivot. Keep `i` as the boundary of items smaller than the pivot. For each j from lo to hi - 1, if nums[j] < pivot, swap it to position i and advance i. Finally swap the pivot into position i. Now everything left of i is smaller and everything right is at least as large.' },
      { title: 'Quickselect', text: 'Partition the current range. Let p be the pivot’s final index. If p equals the target rank, return nums[p]. If target is less than p, set hi = p - 1; otherwise set lo = p + 1. Only one side continues.' },
    ],
    code: { title: 'Merge sort', code: `def merge_sort(nums: list[int]) -> list[int]:
    if len(nums) <= 1:
        return nums[:]
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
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
`, lineByLine: [{ line: 'if len(nums) <= 1: return nums[:]', explain: 'The base case. Slicing returns a fresh copy so callers cannot alias the input.' }, { line: 'left = merge_sort(nums[:mid])', explain: 'Recursively sorts the left half. Both halves are independent.' }, { line: 'if left[i] <= right[j]:', explain: 'Taking from the left on equality keeps equal items in their original order: merge sort is stable.' }, { line: 'merged.extend(left[i:])', explain: 'When one side is exhausted, the rest of the other side is already sorted.' }, { line: 'return merged', explain: 'The merged list has the combined length and is fully sorted.' }] },
    complexity: { time: 'O(n log n) for merge and quick sort average; quick sort O(n²) worst; quickselect O(n) average', timeWhy: 'Merge sort does O(n) work per level for log n levels. Balanced quick sort partitions total O(n) per level for log n levels.', space: 'O(n) for merge sort, O(log n) average recursion for quick sort, O(1) for iterative quickselect', spaceWhy: 'Merge sort stores merged lists. Quick sort recurses on subranges and partitions in place.' },
    mistakes: ['Using `left[i] < right[j]` in merge, which breaks stability for equal values.', 'Forgetting that quick sort with a fixed last pivot degrades to O(n²) on already sorted input.', 'Recursing on both sides in quickselect, which throws away its O(n) advantage.', 'Copying slices in merge sort without understanding the extra space; in-place merge is complex and not needed for interviews.'],
    recognize: { when: 'Use merge sort for stable O(n log n) sorting, linked-list sorting, or counting inversions. Use quick sort for practical in-place general sorting. Use quickselect for kth smallest/largest in average O(n).', signals: ['“Sort in O(n log n)” with stability or linked list', '“Kth largest/smallest” without needing full order', 'Count inversions or smaller elements to the right', 'Divide the input by position and combine'], avoid: 'Do not use quickselect when you need several order statistics at once; sorting may be simpler. Do not use merge sort when memory is O(1) and stability is not required.' },
    quiz: m6l3Quiz,
    exercises: [
      ex({ id: 'm6-div-e1', title: 'Merge two sorted arrays', prompt: 'Return one sorted list containing all values from sorted `a` and sorted `b`. Keep duplicates.', method: 'merge_sorted', signature: 'self, a: list[int], b: list[int]', argTypes: ['int[]', 'int[]'], solution: `class Solution:
    def merge_sorted(self, a: list[int], b: list[int]) -> list[int]:
        merged = []
        i = j = 0
        while i < len(a) and j < len(b):
            if a[i] <= b[j]:
                merged.append(a[i]); i += 1
            else:
                merged.append(b[j]); j += 1
        merged.extend(a[i:])
        merged.extend(b[j:])
        return merged
`, hints: ['Compare the current fronts while both lists have items.', 'Append the leftover suffix from the non-empty list.', 'Use <= to keep equal values stable.'], tests: [t('interleaved', [[1, 3, 5], [2, 4, 6]], [1, 2, 3, 4, 5, 6]), t('one empty', [[], [1, 2]], [1, 2]), t('duplicates', [[1, 2, 2], [2, 3]], [1, 2, 2, 2, 3]), t('both empty', [[], []], [])] }),
      ex({ id: 'm6-div-e2', title: 'Kth largest with quickselect', prompt: 'Return the kth largest value in `nums` (1-indexed), using quickselect. Average time should be O(n).', method: 'find_kth_largest', signature: 'self, nums: list[int], k: int', argTypes: ['int[]', 'int'], solution: `class Solution:
    def find_kth_largest(self, nums: list[int], k: int) -> int:
        target = len(nums) - k
        lo, hi = 0, len(nums) - 1
        while True:
            pivot = nums[hi]
            i = lo
            for j in range(lo, hi):
                if nums[j] < pivot:
                    nums[i], nums[j] = nums[j], nums[i]
                    i += 1
            nums[i], nums[hi] = nums[hi], nums[i]
            if i == target:
                return nums[i]
            if i < target:
                lo = i + 1
            else:
                hi = i - 1
`, hints: ['kth largest is the element at sorted index len(nums) - k.', 'Partition so items smaller than the pivot are on the left.', 'Move only into the side that contains target.'], tests: [t('classic', [[3, 2, 1, 5, 6, 4], 2], 5), t('duplicates', [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], 4), t('single', [[7], 1], 7), t('smallest', [[2, 1], 2], 1)] }),
    ],
    practice: [{ problemId: 912, note: 'Implement merge sort; avoid the built-in sort for this exercise.' }, { problemId: 215, note: 'Use quickselect or a min heap of size k. Compare the bounds.' }, { problemId: 75, note: 'After sorting you get the answer; then learn the one-pass partition solution.' }],
    finalAssessment: final(m6l3Quiz, [q('m6-div-f1', 'm6', 'm6-merge-quick-sort', 'Which sort is stable and always O(n log n)?', ['Merge sort', 'Quick sort with last-element pivot', 'Selection sort', 'Heap sort'], 0, 'Merge sort keeps equal items in order and splits evenly by index.'), q('m6-div-f2', 'm6', 'm6-merge-quick-sort', 'After one partition in quickselect, which side can be discarded?', ['The side that does not contain the target index', 'Both sides', 'Only the left side', 'Neither side'], 0, 'The pivot is already at its final sorted position, so only the side containing the target can hold the answer.')]),
  }),

  lesson({
    slug: 'm6-heap-custom-sort',
    moduleId: 'm6',
    title: 'Heap Sort and Custom Sorting',
    summary: 'Sort with a priority queue and write correct comparators for non-standard orderings.',
    minutes: 65,
    objectives: ['Describe heap sort using a binary heap.', 'Use sorted() with key= for derived sort keys.', 'Write a multi-part comparator with functools.cmp_to_key.'],
    beginner: [
      'Heap sort puts every value into a binary heap, then repeatedly removes the smallest (or largest) value. In a min heap, removal order is ascending. With n insertions and n removals, each O(log n), the total is O(n log n). Python’s `heapq` gives us a ready-made min heap; we will study its internals in Module 8.',
      'Most sorting problems do not need a custom sort. `sorted(items, key=...)` is efficient and clear. The key function returns a value Python compares with `<`. To sort by several fields, return a tuple. Python sorts tuples element by element, so `(priority, name)` sorts by priority and breaks ties by name.',
      'Some orderings cannot be expressed as a simple key. “Which number should come first so their concatenation is largest?” compares `a + b` against `b + a`. For these cases, wrap a two-argument comparator with `functools.cmp_to_key`. The comparator returns a negative number if a comes first, positive if b comes first, and zero if they are equivalent.',
      'Custom sorting is often the first step of a greedy or two-pointer algorithm. Sort intervals by end time, tasks by profit, or meetings by start time. Choosing the right sort key is part of the algorithm, not a detail.',
    ],
    analogy: { title: 'A priority queue at a hospital', text: 'A heap is like a triage queue. The most urgent patient is always at the front, but the rest are not fully sorted. Removing the most urgent patient repeatedly gives a sorted order. A custom comparator is the triage rule: “children before adults”, “shorter waiting time first”, or “larger number first”.' },
    visual: { caption: 'Heap sort on [5, 1, 4, 2].', steps: [{ label: 'Push all', text: 'Min heap: [1, 2, 4, 5] in array form.' }, { label: 'Pop 1', text: 'Output [1]. Heap becomes [2, 5, 4].' }, { label: 'Pop 2', text: 'Output [1, 2]. Heap becomes [4, 5].' }, { label: 'Pop 4', text: 'Output [1, 2, 4]. Heap becomes [5].' }, { label: 'Pop 5', text: 'Output [1, 2, 4, 5]. Sorted.' }] },
    walkthrough: [
      { title: 'Heap sort', text: 'Push each item into a heap. Repeatedly pop the smallest and append it to the result. Because each pop returns the current minimum, the output is sorted. This version uses O(n) extra space; the in-place array version builds a max heap and swaps the root to the end.' },
      { title: 'Key sort', text: 'Write a key function that maps each item to a comparable value. For example, sort words by `(len(word), word)`. Use `reverse=True` only when the whole key order should flip.' },
      { title: 'Comparator sort', text: 'Define `compare(a, b)` that returns -1, 0, or 1. Pass `key=cmp_to_key(compare)` to `sorted()` or `.sort()`. Python’s Timsort calls compare many times, so keep it fast and consistent. A comparator that is not transitive can produce nonsense.' },
    ],
    code: { title: 'Heap sort and a comparator sort', code: `import heapq
from functools import cmp_to_key


def heap_sort(nums: list[int]) -> list[int]:
    heap: list[int] = []
    for value in nums:
        heapq.heappush(heap, value)
    return [heapq.heappop(heap) for _ in range(len(heap))]


def largest_number(nums: list[int]) -> str:
    parts = [str(value) for value in nums]
    def compare(a: str, b: str) -> int:
        if a + b > b + a:
            return -1
        if a + b < b + a:
            return 1
        return 0
    parts.sort(key=cmp_to_key(compare))
    return "".join(parts).lstrip("0") or "0"
`, lineByLine: [{ line: 'heapq.heappush(heap, value)', explain: 'Inserts while keeping the heap property in O(log n).' }, { line: 'heapq.heappop(heap)', explain: 'Removes and returns the smallest item in O(log n). Appending these gives sorted output.' }, { line: 'parts = [str(value) for value in nums]', explain: 'The comparison works on strings, so convert once before sorting.' }, { line: 'if a + b > b + a: return -1', explain: 'A negative result means a should come before b. We want the larger concatenation first.' }, { line: 'parts.sort(key=cmp_to_key(compare))', explain: 'Adapts the comparator to the key interface that sort expects.' }, { line: 'return "".join(parts).lstrip("0") or "0"', explain: 'Joins once. Leading zeros are removed; an all-zero result becomes "0" instead of an empty string.' }] },
    complexity: { time: 'O(n log n) for heap sort and comparator sorting', timeWhy: 'Heap operations cost O(log n) each, n times. Comparison sorts compare O(n log n) times for typical inputs.', space: 'O(n) for this heap sort, O(n) for the strings in Largest Number', spaceWhy: 'The heap and result use n items, and string conversion creates n strings.' },
    mistakes: ['Using a max-heap comparator when the problem needs ascending output from heapq, which is a min heap.', 'Returning an empty string from Largest Number when all values are 0.', 'Writing a comparator that returns a boolean; Python expects a negative, zero, or positive number.', 'Forgetting that `reverse=True` reverses tie-breaks as well.'],
    recognize: { when: 'Use heap sort when you want guaranteed O(n log n) ordering through a priority queue. Use custom sorting when an ordering is defined by a rule on pairs, not a single field.', signals: ['“Arrange numbers to form the largest/smallest number”', 'Sort by custom priority, frequency, or multiple fields', 'Need the kth item repeatedly (heap) or a full order (sort)', '“Custom comparator” explicitly requested'], avoid: 'Do not use a comparator if a key function can express the order; key sorts are faster and less error-prone. Do not use this heap sort when O(1) extra space is required; use an in-place heap or another algorithm.' },
    quiz: m6l4Quiz,
    exercises: [
      ex({ id: 'm6-heap-e1', title: 'Largest number', prompt: 'Arrange the non-negative integers in `nums` so their concatenation is as large as possible. Return the result as a string without leading zeros.', method: 'largest_number', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def largest_number(self, nums: list[int]) -> str:
        from functools import cmp_to_key
        parts = [str(x) for x in nums]
        def compare(a: str, b: str) -> int:
            if a + b > b + a:
                return -1
            if a + b < b + a:
                return 1
            return 0
        parts.sort(key=cmp_to_key(compare))
        return "".join(parts).lstrip("0") or "0"
`, hints: ['Compare strings a + b and b + a, not a and b.', 'Return a negative number when a should come first.', 'Strip leading zeros but keep one zero if everything is zero.'], tests: [t('classic', [[10, 2]], '210'), t('mixed', [[3, 30, 34, 5, 9]], '9534330'), t('all zeros', [[0, 0]], '0'), t('single', [[0]], '0')] }),
      ex({ id: 'm6-heap-e2', title: 'Sort by frequency', prompt: 'Return `nums` sorted by decreasing frequency. If two values have the same frequency, the smaller value comes first.', method: 'sort_by_frequency', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def sort_by_frequency(self, nums: list[int]) -> list[int]:
        counts: dict[int, int] = {}
        for value in nums:
            counts[value] = counts.get(value, 0) + 1
        return sorted(nums, key=lambda value: (-counts[value], value))
`, hints: ['Count each value first.', 'The key is (-count, value).', 'Sorting the original list keeps duplicate occurrences.'], tests: [t('basic', [[1, 1, 2, 2, 2, 3]], [2, 2, 2, 1, 1, 3]), t('ties', [[4, 4, 2, 2, 9, 9]], [2, 2, 4, 4, 9, 9]), t('single', [[5]], [5]), t('empty', [[]], [])] }),
    ],
    practice: [{ problemId: 973, note: 'Sort points by distance, or use a heap of size k for better complexity.' }, { problemId: 912, note: 'Try heap sort and merge sort. Compare time and space.' }, { problemId: 75, note: 'A counting/bucket idea sorts colors in one pass. Compare it with comparison sorting.' }],
    finalAssessment: final(m6l4Quiz, [q('m6-heap-f1', 'm6', 'm6-heap-custom-sort', 'Which comparator result places string a before string b?', ['A negative number', 'A positive number', 'Zero', 'True'], 0, 'sort expects a negative value when a should come first.'), q('m6-heap-f2', 'm6', 'm6-heap-custom-sort', 'Why does `key=lambda x: (-counts[x], x)` sort by count descending and value ascending?', ['Negative counts compare smaller first; x breaks ties in ascending order', 'Python sorts the second tuple item first', 'The minus sign reverses the whole tuple', 'counts[x] is always negative'], 0, 'Tuples compare from left to right, so -count descending becomes ascending, then x ascending.')]),
  }),
];
