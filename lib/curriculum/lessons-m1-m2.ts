import { ex, final, lesson, q, t } from './helpers';

export const lessonsM1M2 = [
  lesson({
    slug: 'm1-python-for-dsa',
    moduleId: 'm1',
    title: 'Python Essentials for Algorithms',
    summary: 'Write predictable Python with loops, functions, type hints, and clear variable names.',
    minutes: 55,
    objectives: [
      'Use variables, conditionals, loops, functions, and classes in algorithm code.',
      'Choose list comprehensions or helper functions when they make code easier to read.',
      'Explain how Python passes arguments to functions.',
    ],
    beginner: [
      'An algorithm is a finite list of exact steps. Python is the language we use to write those steps. Before learning data structures, make sure you can read a loop and predict its result without running it.',
      'Use `for value in items` when you need each value. Use `for index, value in enumerate(items)` when you need the position too. A `while` loop is best when the stopping point depends on a condition instead of a fixed collection.',
      'A function packages a step so you can name it, test it, and reuse it. Type hints such as `nums: list[int] -> int` do not change runtime behaviour, but they make your assumptions visible. That matters when a problem statement says the input is empty or very large.',
      'A class bundles state and behaviour. Later, `ListNode`, `TreeNode`, and `LRUCache` will be classes. For now, know that `self` is the object the method was called on, and that a constructor sets up valid starting state.',
    ],
    analogy: {
      title: 'A recipe card',
      text: 'A function is a recipe: inputs are ingredients, the body is the method, and the return value is the finished dish. A good recipe does not depend on hidden items on the counter. In the same way, a good helper function receives what it needs as arguments.',
    },
    visual: {
      caption: 'Trace this loop with one pass per step.',
      steps: [
        { label: 'Input', text: 'nums = [4, 9, 2, 7], threshold = 5. total starts at 0.' },
        { label: 'Visit 4', text: 'Is 4 > 5? No. total stays 0.' },
        { label: 'Visit 9', text: 'Is 9 > 5? Yes. total becomes 9.' },
        { label: 'Visit 2', text: 'Is 2 > 5? No. total stays 9.' },
        { label: 'Visit 7', text: 'Is 7 > 5? Yes. total becomes 16.' },
        { label: 'Return', text: 'The loop is finished. Return 16.' },
      ],
    },
    walkthrough: [
      { title: 'Name the inputs and output', text: 'For “sum values above a threshold”, the inputs are a list of integers and a threshold. The output is one integer. Write this in the function signature before writing the body.' },
      { title: 'Set up state', text: 'Create `total = 0`. This is the invariant: after processing some prefix, `total` equals the sum of all qualifying values in that prefix.' },
      { title: 'Process each item once', text: 'Loop through every value. If it passes the threshold test, add it to `total`. Do not change the input list unless the problem asks for an in-place change.' },
      { title: 'Return the answer', text: 'After the loop, `total` contains the full answer. Return it. Avoid printing inside a function that is meant to return a value.' },
    ],
    code: {
      title: 'One pass over a list',
      code: `def sum_above(nums: list[int], threshold: int) -> int:
    total = 0
    for value in nums:
        if value > threshold:
            total += value
    return total


class RunningStats:
    def __init__(self) -> None:
        self.count = 0
        self.total = 0

    def add(self, value: int) -> None:
        self.count += 1
        self.total += value

    def mean(self) -> float:
        return self.total / self.count if self.count else 0.0


if __name__ == "__main__":
    print(sum_above([4, 9, 2, 7], 5))  # 16
    stats = RunningStats()
    for n in [4, 9, 2, 7]:
        stats.add(n)
    print(stats.mean())  # 5.5
`,
      lineByLine: [
        { line: 'def sum_above(nums: list[int], threshold: int) -> int:', explain: 'Names the function, its two inputs, and the return type. The caller must pass both values.' },
        { line: 'total = 0', explain: 'Initialises the answer before the loop. Empty input will correctly return 0.' },
        { line: 'for value in nums:', explain: 'Visits each element once, in order. The loop variable is a local name.' },
        { line: 'if value > threshold:', explain: 'Applies the problem rule to the current element.' },
        { line: 'total += value', explain: 'Updates the running answer. This is the same as total = total + value.' },
        { line: 'return total', explain: 'Returns after the loop, not inside it. Returning inside would stop after the first match.' },
        { line: 'def __init__(self) -> None:', explain: 'The constructor. It runs once when RunningStats() is created.' },
        { line: 'return self.total / self.count if self.count else 0.0', explain: 'Guards against division by zero. A conditional expression keeps the empty case explicit.' },
      ],
    },
    complexity: {
      time: 'O(n)',
      timeWhy: 'The loop touches each of the n values a constant number of times.',
      space: 'O(1)',
      spaceWhy: 'Only a fixed number of variables are stored, independent of input size.',
    },
    mistakes: [
      'Returning inside the loop, which stops after the first qualifying element.',
      'Using `=` when `+=` is needed, so the last value overwrites earlier values.',
      'Printing the answer instead of returning it, which breaks the test harness.',
      'Forgetting that `range(len(nums))` gives indices, not values.',
    ],
    recognize: {
      when: 'Use this simple traversal whenever the task asks for a count, sum, filter, or first match over a collection, and no ordering shortcut is needed.',
      signals: ['“Return the sum/count of elements that…”', '“Find the first element where…”', 'Input is a single list or string'],
      avoid: 'Do not write a nested loop when a single pass with constant-time state is enough. Do not mutate the input unless the task explicitly asks for an in-place result.',
    },
    quiz: [
      q('m1-python-q1', 'm1', 'm1-python-for-dsa', 'What does `for index, value in enumerate(["a", "b"])` produce?', ['(0, "a"), (1, "b")', '"a", "b" only', '0, 1 only', '(1, "a"), (2, "b")'], 0, 'enumerate starts at index 0 by default and yields an index-value pair each time.'),
      q('m1-python-q2', 'm1', 'm1-python-for-dsa', 'Which return happens if `return total` is placed inside a loop?', ['Only the total after the first iteration', 'The total after every iteration, one at a time', 'The loop runs forever', 'Python raises a syntax error'], 0, 'A return exits the whole function immediately, so later iterations never run.'),
      q('m1-python-q3', 'm1', 'm1-python-for-dsa', 'Why does `mean()` use `if self.count else 0.0`?', ['To avoid division by zero when no values were added', 'To round the result to one decimal place', 'To convert integers into strings', 'To repeat the division for every value'], 0, 'When count is 0, the division is skipped and the fallback 0.0 is returned.'),
    ],
    exercises: [
      ex({
        id: 'm1-python-e1',
        title: 'Count values above a threshold',
        prompt: 'Return how many values in `nums` are strictly greater than `threshold`. Use one loop.',
        method: 'count_above',
        signature: 'self, nums: list[int], threshold: int',
        argTypes: ['int[]', 'int'],
        solution: `class Solution:
    def count_above(self, nums: list[int], threshold: int) -> int:
        count = 0
        for value in nums:
            if value > threshold:
                count += 1
        return count
`,
        hints: ['Start count at 0.', 'Use a strict comparison: value > threshold.', 'Return count after the loop.'],
        tests: [t('mixed', [[1, 5, 2, 8], 4], 2), t('none', [[1, 2, 3], 10], 0), t('empty', [[], 0], 0)],
      }),
      ex({
        id: 'm1-python-e2',
        title: 'Running totals',
        prompt: 'Return a new list where position i holds the sum of `nums[0]` through `nums[i]`. Return an empty list for empty input.',
        method: 'running_totals',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def running_totals(self, nums: list[int]) -> list[int]:
        result = []
        total = 0
        for value in nums:
            total += value
            result.append(total)
        return result
`,
        hints: ['Keep a running total and a separate result list.', 'Append after adding the current value.', 'Do not use a fixed-size list in Python unless you need one.'],
        tests: [t('basic', [[1, 2, 3, 4]], [1, 3, 6, 10]), t('negatives', [[3, -1, -2]], [3, 2, 0]), t('empty', [[]], [])],
      }),
    ],
    practice: [
      { problemId: 1, note: 'Use a loop plus a lookup structure. This is the first taste of trading space for speed.' },
      { problemId: 217, note: 'A set answers membership; compare it with a nested-loop solution.' },
      { problemId: 283, note: 'Practise one-pass traversal and in-place writes.' },
    ],
    finalAssessment: final(
      [
        q('m1-python-q1', 'm1', 'm1-python-for-dsa', 'What does `for index, value in enumerate(["a", "b"])` produce?', ['(0, "a"), (1, "b")', '"a", "b" only', '0, 1 only', '(1, "a"), (2, "b")'], 0, 'enumerate starts at index 0 by default and yields an index-value pair each time.'),
        q('m1-python-q2', 'm1', 'm1-python-for-dsa', 'Which return happens if `return total` is placed inside a loop?', ['Only the total after the first iteration', 'The total after every iteration, one at a time', 'The loop runs forever', 'Python raises a syntax error'], 0, 'A return exits the whole function immediately, so later iterations never run.'),
        q('m1-python-q3', 'm1', 'm1-python-for-dsa', 'Why does `mean()` use `if self.count else 0.0`?', ['To avoid division by zero when no values were added', 'To round the result to one decimal place', 'To convert integers into strings', 'To repeat the division for every value'], 0, 'When count is 0, the division is skipped and the fallback 0.0 is returned.'),
      ],
      [
        q('m1-python-f1', 'm1', 'm1-python-for-dsa', 'What is the result of `[x * 2 for x in range(4) if x % 2 == 1]`?', ['[2, 6]', '[0, 2, 4, 6]', '[1, 3]', '[2, 4]'], 0, 'Only 1 and 3 pass the filter, and each is doubled.'),
        q('m1-python-f2', 'm1', 'm1-python-for-dsa', 'A function returns None in a coding problem that expects an integer. What is the most likely cause?', ['The function forgot a return statement', 'The input list was too short', 'Type hints were missing', 'The loop used enumerate'], 0, 'A Python function without a return value returns None.'),
      ],
    ),
  }),

  lesson({
    slug: 'm1-collections-mutability',
    moduleId: 'm1',
    title: 'Lists, Maps, Sets, Tuples, and Mutability',
    summary: 'Choose the right built-in collection and predict when two names share one object.',
    minutes: 70,
    objectives: [
      'Compare list, tuple, dict, and set costs and use cases.',
      'Explain references, shallow copies, and mutation in Python.',
      'Avoid the common bug of sharing one mutable default across calls.',
    ],
    beginner: [
      'A list is an ordered, changeable sequence. Appending to the end is cheap, but inserting or deleting near the front shifts later elements. Indexing and assignment by position are O(1).',
      'A tuple is an ordered, unchangeable sequence. Use it for a fixed group of values, such as a coordinate `(row, col)`. Because it cannot change, a tuple can be a dictionary key when all its items are hashable.',
      'A dictionary maps keys to values. Average lookup, insertion, and deletion are O(1). A set stores unique keys with no values, also with average O(1) membership tests. Both rely on hash functions, which you will study in Module 5.',
      'A Python variable is a name that points to an object. `b = a` copies the reference, not the list. If `a` and `b` point to the same list and you change that list, both names see the change. A shallow copy like `a[:]` creates a new outer list, but nested lists inside are still shared.',
    ],
    analogy: {
      title: 'A shared whiteboard',
      text: 'Assigning `b = a` is like writing a second name on the same whiteboard. Erasing something changes what both names see. Copying the list is like photographing the whiteboard and hanging a new board: writing on the copy does not change the original, unless both boards still point to the same nested sticky notes.',
    },
    visual: {
      caption: 'One list object with two names.',
      steps: [
        { label: 'Create', text: '`a = [[1, 2], [3, 4]]` creates an outer list and two inner lists.' },
        { label: 'Alias', text: '`b = a` makes b point to the same outer list.' },
        { label: 'Mutate', text: '`b[0].append(9)` changes the first inner list to [1, 2, 9].' },
        { label: 'Observe', text: '`a[0]` is also [1, 2, 9], because a and b share the object.' },
        { label: 'Shallow copy', text: '`c = a[:]` gives c a new outer list, but c[0] is still the same inner list.' },
        { label: 'Deep copy', text: '`copy.deepcopy(a)` creates new outer and inner lists. Later changes to one copy are invisible to the other.' },
      ],
    },
    walkthrough: [
      { title: 'Pick the collection from operations', text: 'Need order and positional access? Use a list. Need fast membership or uniqueness? Use a set. Need a value attached to a key? Use a dict. Need an immutable key made of several values? Use a tuple.' },
      { title: 'Decide who owns changes', text: 'If a function changes a list in place, say so. Otherwise return a new list so the caller keeps its original data. This choice prevents surprising bugs in recursion and backtracking.' },
      { title: 'Copy at the right depth', text: 'For a flat list of numbers, `nums[:]` or `list(nums)` is enough. For a grid or list of lists, use `[row[:] for row in grid]` or `copy.deepcopy`. Backtracking often needs a snapshot of a path: `result.append(path[:])`.' },
    ],
    code: {
      title: 'Deduplicate while keeping order',
      code: `def unique_in_order(items: list[int]) -> list[int]:
    seen = set()
    result = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result


grid = [[0] * 2 for _ in range(2)]   # correct: two separate rows
bad_grid = [[0] * 2] * 2             # bug: both rows are the same list
bad_grid[0][0] = 1
print(bad_grid)                      # [[1, 0], [1, 0]]

path = [1, 2]
snapshots = []
snapshots.append(path[:])            # save a copy
path.append(3)
print(snapshots, path)               # [[1, 2]] [1, 2, 3]
`,
      lineByLine: [
        { line: 'seen = set()', explain: 'Creates an empty hash set for O(1) average membership checks.' },
        { line: 'if item not in seen:', explain: 'Tests whether this value has appeared before.' },
        { line: 'seen.add(item)', explain: 'Records the value so later duplicates are skipped.' },
        { line: 'result.append(item)', explain: 'Appends only the first copy, so input order is preserved.' },
        { line: 'grid = [[0] * 2 for _ in range(2)]', explain: 'The comprehension runs once per row and creates a fresh inner list each time.' },
        { line: 'bad_grid = [[0] * 2] * 2', explain: 'List repetition copies the reference to one inner list, so both rows are aliases.' },
        { line: 'snapshots.append(path[:])', explain: 'Slices the path. Later appends to path do not change this saved snapshot.' },
      ],
    },
    complexity: {
      time: 'O(n) average for deduplication',
      timeWhy: 'Each item gets one set membership test and one set insertion, both O(1) on average.',
      space: 'O(n)',
      spaceWhy: 'The set and the result list can each hold up to n values.',
    },
    mistakes: [
      'Using `[[0] * n] * m` for a grid, which aliases every row.',
      'Appending `path` instead of `path[:]` in backtracking.',
      'Trying to use a list as a dictionary key; lists are unhashable.',
      'Believing `b = a[:]` deep-copies nested lists.',
    ],
    recognize: {
      when: 'Reach for these collections in almost every problem: a list for sequence data, a set for “have I seen this?”, a dict for counts or positions, and a tuple for fixed composite keys.',
      signals: ['“Unique”, “duplicate”, “seen before” → set', '“Count”, “index of”, “map value to…” → dict', '“Grid” or “matrix” → list of lists, with fresh rows', '“Pair of coordinates as a key” → tuple'],
      avoid: 'Do not use a set when you need the original order or counts. Sets are unordered. Do not assume dictionary iteration follows insertion order in algorithm proofs, even though Python 3.7+ preserves it.',
    },
    quiz: [
      q('m1-collections-q1', 'm1', 'm1-collections-mutability', 'What does `[[0] * 3] * 2` create?', ['Two references to the same inner list', 'Two independent inner lists', 'A tuple of two lists', 'A syntax error'], 0, 'Repeating a list copies references to its elements, so both rows are the same inner list.'),
      q('m1-collections-q2', 'm1', 'm1-collections-mutability', 'Which collection is the best fit for “has this value appeared already?”', ['set', 'tuple', 'list', 'string'], 0, 'A set gives average O(1) membership tests and stores each value once.'),
      q('m1-collections-q3', 'm1', 'm1-collections-mutability', 'After `b = a[:]` for a flat list `a`, what happens if you append to `b`?', ['Only b changes', 'Both a and b change', 'Neither changes', 'Python raises an error'], 0, 'Slicing creates a new outer list for a flat list, so appending to b does not affect a.'),
    ],
    exercises: [
      ex({
        id: 'm1-collections-e1',
        title: 'Rotate a list left',
        prompt: 'Return a new list formed by moving the first `k` values to the end. Handle `k` larger than the list length and empty input. Do not modify the input list.',
        method: 'rotate_left',
        signature: 'self, nums: list[int], k: int',
        argTypes: ['int[]', 'int'],
        solution: `class Solution:
    def rotate_left(self, nums: list[int], k: int) -> list[int]:
        if not nums:
            return []
        k %= len(nums)
        return nums[k:] + nums[:k]
`,
        hints: ['Reduce k with k % len(nums).', 'Slicing creates new lists.', 'Handle an empty list before taking a modulus.'],
        tests: [t('basic', [[1, 2, 3, 4, 5], 2], [3, 4, 5, 1, 2]), t('wrap', [[1, 2, 3], 7], [2, 3, 1]), t('empty', [[], 4], [])],
      }),
      ex({
        id: 'm1-collections-e2',
        title: 'Remove duplicates, keep order',
        prompt: 'Return a new list with duplicates removed. Keep the first occurrence of each value in its original position.',
        method: 'unique_in_order',
        signature: 'self, items: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def unique_in_order(self, items: list[int]) -> list[int]:
        seen = set()
        result = []
        for value in items:
            if value not in seen:
                seen.add(value)
                result.append(value)
        return result
`,
        hints: ['Track seen values in a set.', 'Append only when the value is new.'],
        tests: [t('duplicates', [[3, 1, 3, 2, 1]], [3, 1, 2]), t('all same', [[7, 7, 7]], [7]), t('empty', [[]], [])],
      }),
    ],
    practice: [
      { problemId: 242, note: 'Compare two frequency maps, or sort both strings. Which is faster?' },
      { problemId: 49, note: 'Turn each word into a canonical key, then group in a dictionary.' },
      { problemId: 128, note: 'Put numbers in a set and look for the start of each run.' },
    ],
    finalAssessment: final(
      [
        q('m1-collections-q1', 'm1', 'm1-collections-mutability', 'What does `[[0] * 3] * 2` create?', ['Two references to the same inner list', 'Two independent inner lists', 'A tuple of two lists', 'A syntax error'], 0, 'Repeating a list copies references to its elements, so both rows are the same inner list.'),
        q('m1-collections-q2', 'm1', 'm1-collections-mutability', 'Which collection is the best fit for “has this value appeared already?”', ['set', 'tuple', 'list', 'string'], 0, 'A set gives average O(1) membership tests and stores each value once.'),
        q('m1-collections-q3', 'm1', 'm1-collections-mutability', 'After `b = a[:]` for a flat list `a`, what happens if you append to `b`?', ['Only b changes', 'Both a and b change', 'Neither changes', 'Python raises an error'], 0, 'Slicing creates a new outer list for a flat list, so appending to b does not affect a.'),
      ],
      [
        q('m1-collections-f1', 'm1', 'm1-collections-mutability', 'Why is `result.append(path)` unsafe in backtracking?', ['Every saved result points to the same list, which keeps changing', 'append is O(n) for every call', 'It converts path into a tuple', 'It removes values from path'], 0, 'The snapshot must be a copy such as path[:] so later backtracking does not rewrite saved answers.'),
        q('m1-collections-f2', 'm1', 'm1-collections-mutability', 'What is the average cost of a dictionary lookup by key?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'A hash table maps the key to a bucket directly, on average.'),
      ],
    ),
  }),

  lesson({
    slug: 'm1-recursion',
    moduleId: 'm1',
    title: 'Recursion and the Call Stack',
    summary: 'Break a problem into smaller copies of itself, with a base case you can trust.',
    minutes: 65,
    objectives: [
      'Identify a base case and a smaller subproblem in a recursive function.',
      'Trace recursive calls with the call stack.',
      'Explain the time and space cost of simple recursions.',
    ],
    beginner: [
      'Recursion is when a function calls itself on a smaller input. Every recursive function needs two parts. A base case returns an answer directly without calling itself. A recursive step makes one or more calls on inputs that move toward a base case.',
      'When Python calls a function, it puts a frame on the call stack. The frame holds local variables and the place to return to. The deepest call finishes first, then the stack unwinds. This is why recursion uses O(depth) auxiliary space.',
      'For example, `sum_digits(527)` equals `2 + sum_digits(52)`, and `52` is smaller than `527`. Each call removes one digit. When one digit remains, the base case returns it.',
      'If the input does not shrink, or a base case is unreachable, the call stack grows until Python raises `RecursionError`. A missing base case is not a slow algorithm; it is a broken one.',
    ],
    analogy: {
      title: 'Nested boxes',
      text: 'You open a big box and find a smaller box with a note: “To count the coins inside, count this box.” You repeat until you find a tiny box that opens directly. Then you work back outward, combining each result. The pile of open boxes is the call stack.',
    },
    visual: {
      caption: 'Call stack for sum_digits(527).',
      steps: [
        { label: 'Call 1', text: 'sum_digits(527) needs the result of sum_digits(52). It pauses.' },
        { label: 'Call 2', text: 'sum_digits(52) needs the result of sum_digits(5). It pauses.' },
        { label: 'Base case', text: '5 < 10, so sum_digits(5) returns 5 immediately.' },
        { label: 'Unwind 1', text: 'sum_digits(52) computes 2 + 5 = 7 and returns 7.' },
        { label: 'Unwind 2', text: 'sum_digits(527) computes 7 + 7 = 14 and returns 14.' },
        { label: 'Stack empty', text: 'Each paused frame resumed once, in reverse order.' },
      ],
    },
    walkthrough: [
      { title: 'Write the base case first', text: 'Ask: for which input is the answer obvious without more work? For a list, that is usually an empty list or one element. For a tree, it is `None`. For a number, it may be 0 or a single digit.' },
      { title: 'Make the problem smaller', text: 'Express the answer using one or more calls on a strictly smaller input. Do not try to trace every nested call in your head. Trust the recursion contract: the smaller call returns the correct answer for the smaller input.' },
      { title: 'Combine and return', text: 'Use the smaller answers and the current piece to build your answer. In `sum_digits`, the current piece is `n % 10`; the smaller problem is `n // 10`.' },
    ],
    code: {
      title: 'Digit sum and list sum, recursively',
      code: `def sum_digits(n: int) -> int:
    if n < 10:
        return n
    return n % 10 + sum_digits(n // 10)


def sum_list(nums: list[int], index: int = 0) -> int:
    if index == len(nums):
        return 0
    return nums[index] + sum_list(nums, index + 1)


print(sum_digits(527))   # 14
print(sum_list([4, 9, 2]))  # 15
`,
      lineByLine: [
        { line: 'if n < 10:', explain: 'The base case: a one-digit number is its own digit sum.' },
        { line: 'return n % 10 + sum_digits(n // 10)', explain: 'n % 10 is the last digit. n // 10 removes it, so the next call is strictly smaller.' },
        { line: 'if index == len(nums):', explain: 'The base case for the list: past the last element, the sum is 0.' },
        { line: 'return nums[index] + sum_list(nums, index + 1)', explain: 'Adds the current element to the sum of the rest. Passing index avoids copying slices.' },
        { line: 'sum_digits(527)', explain: 'Starts the chain 527 → 52 → 5. The calls unwind as 5 → 7 → 14.' },
      ],
    },
    complexity: {
      time: 'O(d) for sum_digits, O(n) for sum_list',
      timeWhy: 'Each call processes one digit or one list element and makes one smaller call.',
      space: 'O(d) or O(n) call-stack space',
      spaceWhy: 'Every unfinished call keeps one frame until the base case returns.',
    },
    mistakes: [
      'Forgetting the base case, which causes infinite recursion.',
      'Shrinking the input by nothing, for example calling `f(n)` from `f(n)`.',
      'Slicing a list on every call (`sum_list(nums[1:])`), which adds O(n²) copying cost.',
      'Using recursion on a depth that may exceed Python’s default limit (about 1000). Use an explicit stack or iteration then.',
    ],
    recognize: {
      when: 'Use recursion when a problem is naturally defined in terms of smaller copies of itself: nested structures, trees, divide and conquer, and backtracking.',
      signals: ['“A node’s answer depends on its children”', '“Try one choice, then solve the rest”', '“Compute n from n-1 or n/2”', 'Tree or linked-list node with a `.next`, `.left`, or `.right` pointer'],
      avoid: 'Recursion is a poor fit for a simple linear scan where a loop is clearer and has O(1) extra space. Avoid deep recursion in Python when the depth can be large.',
    },
    quiz: [
      q('m1-recursion-q1', 'm1', 'm1-recursion', 'Which pair is required in every correct recursive function?', ['A base case and a step that moves toward it', 'A loop and an array', 'A class and a constructor', 'Two recursive calls and a cache'], 0, 'Without a reachable base case the calls never stop; without progress toward it the base case is never reached.'),
      q('m1-recursion-q2', 'm1', 'm1-recursion', 'What does `sum_list([1, 2, 3], 0)` return?', ['6', '3', '0', 'It raises RecursionError'], 0, '1 + (2 + (3 + 0)) equals 6.'),
      q('m1-recursion-q3', 'm1', 'm1-recursion', 'Why is `sum_list(nums[1:])` less efficient than passing an index?', ['Each slice copies the remaining list', 'Slicing reverses the list', 'Recursion cannot use slices', 'It changes nums permanently'], 0, 'Copying on every level costs O(n) per call and O(n²) overall.'),
    ],
    exercises: [
      ex({
        id: 'm1-recursion-e1',
        title: 'Factorial by recursion',
        prompt: 'Return `n!`. Use recursion with a base case for 0 and 1. You may assume n is a non-negative integer.',
        method: 'factorial',
        signature: 'self, n: int',
        argTypes: ['int'],
        solution: `class Solution:
    def factorial(self, n: int) -> int:
        if n <= 1:
            return 1
        return n * self.factorial(n - 1)
`,
        hints: ['0! and 1! are both 1.', 'n! = n * (n-1)!.', 'The calls go down to 1, then multiply while returning.'],
        tests: [t('zero', [0], 1), t('five', [5], 120), t('one', [1], 1)],
      }),
      ex({
        id: 'm1-recursion-e2',
        title: 'Sum a list recursively',
        prompt: 'Return the sum of all values in `nums` using recursion. Do not use `sum()` or slicing.',
        method: 'sum_list',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def sum_list(self, nums: list[int]) -> int:
        def visit(index: int) -> int:
            if index == len(nums):
                return 0
            return nums[index] + visit(index + 1)
        return visit(0)
`,
        hints: ['Use a helper that takes an index.', 'Base case: index equals len(nums).', 'Add nums[index] to the result for the rest.'],
        tests: [t('basic', [[4, 9, 2]], 15), t('empty', [[]], 0), t('negatives', [[-3, 8, -5]], 0)],
      }),
    ],
    practice: [
      { problemId: 70, note: 'Find the base cases and the recursive relation before coding.' },
      { problemId: 104, note: 'A tree is an empty node or a node with two smaller trees.' },
      { problemId: 21, note: 'The smaller problem is the merged result of the remaining list nodes.' },
    ],
    finalAssessment: final(
      [
        q('m1-recursion-q1', 'm1', 'm1-recursion', 'Which pair is required in every correct recursive function?', ['A base case and a step that moves toward it', 'A loop and an array', 'A class and a constructor', 'Two recursive calls and a cache'], 0, 'Without a reachable base case the calls never stop; without progress toward it the base case is never reached.'),
        q('m1-recursion-q2', 'm1', 'm1-recursion', 'What does `sum_list([1, 2, 3], 0)` return?', ['6', '3', '0', 'It raises RecursionError'], 0, '1 + (2 + (3 + 0)) equals 6.'),
        q('m1-recursion-q3', 'm1', 'm1-recursion', 'Why is `sum_list(nums[1:])` less efficient than passing an index?', ['Each slice copies the remaining list', 'Slicing reverses the list', 'Recursion cannot use slices', 'It changes nums permanently'], 0, 'Copying on every level costs O(n) per call and O(n²) overall.'),
      ],
      [
        q('m1-recursion-f1', 'm1', 'm1-recursion', 'For `sum_digits(527)`, which call finishes first?', ['sum_digits(5)', 'sum_digits(527)', 'sum_digits(52)', 'They finish together'], 0, 'The deepest call reaches the base case first, then the stack unwinds.'),
        q('m1-recursion-f2', 'm1', 'm1-recursion', 'A recursion has depth n and does O(1) work per call. What is its auxiliary space cost?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 0, 'Each active call keeps a stack frame, so n frames use O(n) space.'),
      ],
    ),
  }),

  lesson({
    slug: 'm1-complexity',
    moduleId: 'm1',
    title: 'Time, Space, and Asymptotic Notation',
    summary: 'Describe how cost grows with input size using Big O, Big Omega, and Big Theta.',
    minutes: 75,
    objectives: [
      'Count the dominant operations in loops and nested loops.',
      'Explain Big O, Big Omega, and Big Theta with examples.',
      'Separate auxiliary space from the space used by the input.',
    ],
    beginner: [
      'We do not measure algorithms in seconds, because hardware and input data change. We ask: as the input size n grows, how does the number of steps grow? Big O gives an upper bound, Big Omega gives a lower bound, and Big Theta gives a tight bound when both meet.',
      'Formally, T(n) is O(f(n)) if there are constants c > 0 and n₀ such that T(n) ≤ c·f(n) for all n ≥ n₀. T(n) is Ω(f(n)) if T(n) ≥ c·f(n) eventually. T(n) is Θ(f(n)) if it is both O(f(n)) and Ω(f(n)). In practice, “this algorithm is O(n log n)” usually means the tight bound Θ(n log n).',
      'To analyse code, count how many times the deepest operation runs. A loop over n items is O(n). Two nested loops over n items are O(n²). Halving n each step is O(log n). A loop that halves a range and does linear work at each level is O(n log n). Drop constants and lower-order terms: 3n² + 5n + 7 becomes O(n²).',
      'Space complexity counts extra memory beyond the input. A few variables are O(1) auxiliary space. A new list of size n is O(n). Recursion uses O(depth) stack space. Always name whether you mean total space or auxiliary space.',
    ],
    analogy: {
      title: 'Sorting socks',
      text: 'Checking every sock against every other sock is like a nested loop. Putting socks into labelled drawers by colour is closer to hashing: more drawers (memory), but one quick lookup per sock. As the pile grows, the drawer method keeps up much better.',
    },
    visual: {
      caption: 'Growth rates for n = 1, 4, and 8.',
      steps: [
        { label: 'O(1)', text: 'n = 1 → 1, n = 4 → 1, n = 8 → 1. Constant work, regardless of size.' },
        { label: 'O(log n)', text: 'n = 1 → 0, n = 4 → 2, n = 8 → 3. Each doubling adds one step.' },
        { label: 'O(n)', text: 'n = 1 → 1, n = 4 → 4, n = 8 → 8. Work grows in step with input.' },
        { label: 'O(n log n)', text: 'n = 1 → 0, n = 4 → 8, n = 8 → 24. Typical cost of comparison sorting.' },
        { label: 'O(n²)', text: 'n = 1 → 1, n = 4 → 16, n = 8 → 64. Doubling n quadruples the work.' },
        { label: 'O(2ⁿ)', text: 'n = 1 → 2, n = 4 → 16, n = 8 → 256. Only usable for very small n.' },
      ],
    },
    walkthrough: [
      { title: 'Identify n', text: 'Decide what the input size measures: number of array elements, number of nodes, number of bits, or grid cells. State it explicitly.' },
      { title: 'Count loops from the inside out', text: 'A single loop doing O(1) work is O(n). Nested loops multiply only when the inner loop runs a number of times that depends on the outer loop. Two separate loops add: O(n) + O(n) = O(n).' },
      { title: 'Account for non-loop costs', text: 'Slicing a list costs O(k) for k copied elements. `in` on a list costs O(n); `in` on a set or dict is O(1) on average. `sort()` is O(n log n). Recursion adds stack space.' },
      { title: 'Simplify and state the bound', text: 'Drop constants and dominated terms. Then say what the bound means: “O(n) time and O(n) auxiliary space, because the set may store every value.”' },
    ],
    code: {
      title: 'Two solutions, two growth rates',
      code: `def has_duplicate_quadratic(nums: list[int]) -> bool:
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False


def has_duplicate_linear(nums: list[int]) -> bool:
    seen = set()
    for value in nums:
        if value in seen:
            return True
        seen.add(value)
    return False


# n = 100_000: the quadratic version can do about 5 billion comparisons.
# The linear version does at most 100,000 set operations.
`,
      lineByLine: [
        { line: 'for i in range(len(nums)):', explain: 'Runs n times.' },
        { line: 'for j in range(i + 1, len(nums)):', explain: 'Runs n-1-i times for each i. Total pairs are n(n-1)/2, which is O(n²).' },
        { line: 'return True', explain: 'Early exit can make the best case faster, but Big O describes the worst case here.' },
        { line: 'seen = set()', explain: 'Allocates up to n extra entries, so space is O(n).' },
        { line: 'if value in seen:', explain: 'Average O(1) membership test. The whole loop is O(n) on average.' },
        { line: 'seen.add(value)', explain: 'Stores the value once, after checking for a duplicate.' },
      ],
    },
    complexity: {
      time: 'O(n²) vs O(n) average',
      timeWhy: 'The nested loop checks all pairs. The set version does one average-constant lookup per element.',
      space: 'O(1) vs O(n)',
      spaceWhy: 'The quadratic version uses only indices. The linear version may store every distinct value in the set.',
    },
    mistakes: [
      'Saying O(2n) instead of O(n); constants are dropped.',
      'Adding nested loop costs when the inner loop is actually constant, like a loop over 26 letters.',
      'Ignoring the cost of slicing, string concatenation, or `x in list` inside a loop.',
      'Confusing average-case hash table cost with worst-case cost; Python dict and set operations are O(1) on average, O(n) in the worst case.',
      'Claiming O(1) space when recursion or a result list grows with n.',
    ],
    recognize: {
      when: 'Analyse complexity after you have a correct algorithm, and before you decide whether it will pass. Use constraints to choose a target: n up to 10⁵ usually needs O(n) or O(n log n); n up to 20 may allow O(2ⁿ).',
      signals: ['n ≤ 10: exponential may pass', 'n ≤ 500: O(n²) or O(n³) may pass', 'n ≤ 10⁵: aim for O(n) or O(n log n)', 'n ≤ 10¹⁸: look for O(log n) or O(1)'],
      avoid: 'Do not use Big O as a score to maximise. A clear O(n log n) solution that passes is better than an unreadable O(n) attempt. Do not claim a tighter bound than your code supports.',
    },
    quiz: [
      q('m1-complexity-q1', 'm1', 'm1-complexity', 'What is the tight bound for two nested loops that each run n times, with O(1) work inside?', ['Θ(n²)', 'Θ(n)', 'Θ(log n)', 'Θ(2ⁿ)'], 0, 'The inner statement runs n·n = n² times.'),
      q('m1-complexity-q2', 'm1', 'm1-complexity', 'If T(n) = 4n + 9, what is its tight bound?', ['Θ(n)', 'Θ(4n²)', 'Θ(log n)', 'Θ(n²)'], 0, 'Drop the constant factor and lower-order term to get Θ(n).'),
      q('m1-complexity-q3', 'm1', 'm1-complexity', 'A function creates a set of up to n values and returns a Boolean. What is its auxiliary space?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 0, 'The set may store n values, which is O(n) extra space.'),
    ],
    exercises: [
      ex({
        id: 'm1-complexity-e1',
        title: 'Pair sum in O(n)',
        prompt: 'Return True if two distinct positions in `nums` add up to `target`. Aim for O(n) average time using a set.',
        method: 'has_pair_sum',
        signature: 'self, nums: list[int], target: int',
        argTypes: ['int[]', 'int'],
        solution: `class Solution:
    def has_pair_sum(self, nums: list[int], target: int) -> bool:
        seen = set()
        for value in nums:
            if target - value in seen:
                return True
            seen.add(value)
        return False
`,
        hints: ['For the current value x, the partner you need is target - x.', 'Check seen before adding x, so the same position cannot pair with itself.', 'If no pair is found, return False after the loop.'],
        tests: [t('pair', [[2, 7, 11, 15], 9], true), t('no pair', [[1, 2, 3], 7], false), t('same value twice', [[3, 3], 6], true), t('self pair not allowed', [[3, 1], 6], false)],
      }),
      ex({
        id: 'm1-complexity-e2',
        title: 'Most frequent value',
        prompt: 'Return the value that appears most often in `nums`. If there is a tie, return the smaller value. Aim for O(n) average time.',
        method: 'most_frequent',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def most_frequent(self, nums: list[int]) -> int:
        counts: dict[int, int] = {}
        for value in nums:
            counts[value] = counts.get(value, 0) + 1
        best = nums[0]
        for value, count in counts.items():
            if count > counts[best] or (count == counts[best] and value < best):
                best = value
        return best
`,
        hints: ['Count with a dictionary.', 'Let nums[0] be the first candidate.', 'Compare counts, then values for the tie-break.'],
        tests: [t('clear winner', [[1, 3, 2, 3, 3]], 3), t('tie picks smaller', [[4, 4, 2, 2, 9]], 2), t('single', [[5]], 5)],
      }),
    ],
    practice: [
      { problemId: 1, note: 'Compare the O(n²) nested-loop version with the O(n) hash-map version.' },
      { problemId: 136, note: 'A set solution is O(n); can you find an O(1)-space bit solution?' },
      { problemId: 217, note: 'State average time, worst-case time, and space for the set solution.' },
    ],
    finalAssessment: final(
      [
        q('m1-complexity-q1', 'm1', 'm1-complexity', 'What is the tight bound for two nested loops that each run n times, with O(1) work inside?', ['Θ(n²)', 'Θ(n)', 'Θ(log n)', 'Θ(2ⁿ)'], 0, 'The inner statement runs n·n = n² times.'),
        q('m1-complexity-q2', 'm1', 'm1-complexity', 'If T(n) = 4n + 9, what is its tight bound?', ['Θ(n)', 'Θ(4n²)', 'Θ(log n)', 'Θ(n²)'], 0, 'Drop the constant factor and lower-order term to get Θ(n).'),
        q('m1-complexity-q3', 'm1', 'm1-complexity', 'A function creates a set of up to n values and returns a Boolean. What is its auxiliary space?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 0, 'The set may store n values, which is O(n) extra space.'),
      ],
      [
        q('m1-complexity-f1', 'm1', 'm1-complexity', 'What does Big Omega describe?', ['A lower bound on growth', 'An exact running time in seconds', 'The average memory used', 'A best-case-only bound'], 0, 'Big Omega gives an asymptotic lower bound. Big Theta requires both O and Ω.'),
        q('m1-complexity-f2', 'm1', 'm1-complexity', 'A loop doubles its index each step: i = 1, 2, 4, 8, … while i < n. How many iterations?', ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], 0, 'After k steps i is 2^k, so k is about log₂ n.'),
      ],
    ),
  }),

  lesson({
    slug: 'm2-traversal-two-pointers',
    moduleId: 'm2',
    title: 'Array Traversal and Two Pointers',
    summary: 'Scan a sequence once and move two indices based on a rule.',
    minutes: 70,
    objectives: [
      'Traverse arrays and strings with indices and write results in place.',
      'Use opposite-end two pointers for sorted pair and palindrome problems.',
      'Use same-direction two pointers for stable filtering.',
    ],
    beginner: [
      'Arrays in Python are lists: a contiguous sequence with O(1) access by index. Inserting or deleting at the front is O(n) because later elements shift. Strings are immutable sequences; build a list of characters when you need many edits, then join once.',
      'The two-pointer technique keeps two indices and moves at least one of them after each comparison. Each pointer moves in one direction only, so the total work is O(n) instead of O(n²).',
      'There are two common shapes. Opposite-end pointers start at index 0 and n-1 and move inward. They are ideal when the array is sorted or when you compare a string with its reverse. Same-direction pointers start together and move forward, usually with a slow writer and a fast reader, to remove or partition elements in place.',
    ],
    analogy: {
      title: 'Two people checking a queue',
      text: 'One person stands at the front and one at the back. They call out prices and walk toward each other. Each person crosses the line only once. This is opposite-end two pointers. For removing empty seats, a slow usher fills the next good seat while a fast usher scans every seat.',
    },
    visual: {
      caption: 'Two-sum on sorted numbers [2, 7, 11, 15], target 18.',
      steps: [
        { label: 'Start', text: 'left = 0 (value 2), right = 3 (value 15). Sum = 17.' },
        { label: 'Too small', text: '17 < 18. Increase the smaller value: move left to 1.' },
        { label: 'Check', text: 'left = 1 (value 7), right = 3 (value 15). Sum = 22.' },
        { label: 'Too large', text: '22 > 18. Decrease the larger value: move right to 2.' },
        { label: 'Found', text: 'left = 1 (value 7), right = 2 (value 11). Sum = 18. Return indices [1, 2].' },
      ],
    },
    walkthrough: [
      { title: 'Sort if the problem allows it', text: 'Two pointers on opposite ends need a reason to move one pointer. With sorted values, an overly small sum can only improve by moving left forward; an overly large sum can only improve by moving right backward.' },
      { title: 'Choose a movement rule', text: 'Write the rule before coding: “If sum < target, move left; if sum > target, move right; otherwise return.” Every branch must move a pointer so the loop ends.' },
      { title: 'Check the stopping condition', text: 'Use `while left < right` when two distinct positions are required. Use `while left <= right` when a single middle element still needs checking, such as binary search.' },
      { title: 'Return or write in place', text: 'Return indices immediately when found. For in-place filtering, write `nums[slow] = nums[fast]` and increment `slow` only when the current value should stay.' },
    ],
    code: {
      title: 'Two sum on a sorted array',
      code: `def two_sum_sorted(numbers: list[int], target: int) -> list[int]:
    left, right = 0, len(numbers) - 1
    while left < right:
        current = numbers[left] + numbers[right]
        if current == target:
            return [left, right]
        if current < target:
            left += 1
        else:
            right -= 1
    return []


def reverse_in_place(values: list[int]) -> None:
    left, right = 0, len(values) - 1
    while left < right:
        values[left], values[right] = values[right], values[left]
        left += 1
        right -= 1
`,
      lineByLine: [
        { line: 'left, right = 0, len(numbers) - 1', explain: 'Starts at the two ends. right is a valid index, not the length.' },
        { line: 'while left < right:', explain: 'Stops when pointers meet or cross. Each pair of positions is considered at most once.' },
        { line: 'current = numbers[left] + numbers[right]', explain: 'The sum of the current smallest and largest candidates in the remaining range.' },
        { line: 'left += 1', explain: 'If the sum is too small, no partner for the current left can help; move to a larger value.' },
        { line: 'right -= 1', explain: 'If the sum is too large, move right to a smaller value.' },
        { line: 'values[left], values[right] = values[right], values[left]', explain: 'Python swaps two values without a temporary variable.' },
      ],
    },
    complexity: {
      time: 'O(n)',
      timeWhy: 'left only increases and right only decreases, so the two pointers together make at most n moves.',
      space: 'O(1)',
      spaceWhy: 'Only a constant number of index and sum variables are stored.',
    },
    mistakes: [
      'Forgetting `- 1` when setting right to the last index.',
      'Moving both pointers on every iteration when only one needs to move.',
      'Using opposite-end pointers on unsorted data when the movement rule depends on order.',
      'In same-direction filtering, forgetting to increment the slow pointer only when a value is kept.',
    ],
    recognize: {
      when: 'Look for two pointers when the input is sorted or can be sorted without losing needed information, when you compare ends of a sequence, or when you must remove/partition in place.',
      signals: ['Sorted array + find a pair/triplet', 'Palindrome or reverse comparison', '“Remove duplicates/elements in place”', '“Move zeroes”, “partition”, “segregate”', 'Need O(1) extra space'],
      avoid: 'Do not use two pointers just because the input is an array. If order cannot be changed and you need original indices with unsorted values, hashing is often easier. For subarray sums with negative numbers, prefix sums are usually better.',
    },
    quiz: [
      q('m2-two-pointers-q1', 'm2', 'm2-traversal-two-pointers', 'On sorted `[1, 2, 4, 7, 11]` with target 9, which pointers find 2 + 7?', ['Indices 1 and 3', 'Indices 0 and 4', 'Indices 2 and 4', 'Indices 1 and 4'], 0, 'The values at indices 1 and 3 are 2 and 7.'),
      q('m2-two-pointers-q2', 'm2', 'm2-traversal-two-pointers', 'Why does the two-sum pointer rule need sorted input?', ['Moving a pointer must predictably make the sum smaller or larger', 'Python cannot index unsorted lists', 'Sorted arrays use less memory', 'Because negative numbers are not allowed'], 0, 'Sorted order makes each pointer move remove candidates that cannot work.'),
      q('m2-two-pointers-q3', 'm2', 'm2-traversal-two-pointers', 'In in-place filtering, when does the slow pointer move?', ['Only when the fast pointer finds an element to keep', 'On every iteration', 'Only when an element is removed', 'Never; it stays at index 0'], 0, 'The slow pointer marks the next write position and advances when a kept value is placed.'),
    ],
    exercises: [
      ex({
        id: 'm2-two-pointers-e1',
        title: 'Reverse in place',
        prompt: 'Reverse `nums` in place. Return nothing. The test harness checks the modified list.',
        method: 'reverse_in_place',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        returnType: 'firstArg',
        starterBody: `class Solution:
    def reverse_in_place(self, nums: list[int]) -> None:
        # TODO: swap values with two pointers
        pass
`,
        solution: `class Solution:
    def reverse_in_place(self, nums: list[int]) -> None:
        left, right = 0, len(nums) - 1
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1
`,
        hints: ['Use left = 0 and right = len(nums) - 1.', 'Swap, then move both pointers inward.', 'The loop stops when left >= right.'],
        tests: [t('odd length', [[1, 2, 3, 4, 5]], [5, 4, 3, 2, 1]), t('even length', [[1, 2, 3, 4]], [4, 3, 2, 1]), t('single', [[9]], [9]), t('empty', [[]], [])],
      }),
      ex({
        id: 'm2-two-pointers-e2',
        title: 'Valid palindrome ignoring punctuation',
        prompt: 'Return True if `s` reads the same forward and backward after removing non-alphanumeric characters and ignoring case.',
        method: 'is_palindrome',
        signature: 'self, s: str',
        argTypes: ['string'],
        solution: `class Solution:
    def is_palindrome(self, s: str) -> bool:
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
        hints: ['Skip characters where `isalnum()` is False.', 'Compare `lower()` versions.', 'After a match, move both pointers inward.'],
        tests: [t('classic', ['A man, a plan, a canal: Panama'], true), t('not palindrome', ['race a car'], false), t('punctuation only', ['.,'], true), t('empty', [''], true)],
      }),
    ],
    practice: [
      { problemId: 125, note: 'Skip non-alphanumeric characters with two pointers; no cleaned copy is needed.' },
      { problemId: 283, note: 'Use a slow write index while a fast index scans.' },
      { problemId: 11, note: 'Move the pointer at the shorter wall; moving the taller one cannot help.' },
    ],
    finalAssessment: final(
      [
        q('m2-two-pointers-q1', 'm2', 'm2-traversal-two-pointers', 'On sorted `[1, 2, 4, 7, 11]` with target 9, which pointers find 2 + 7?', ['Indices 1 and 3', 'Indices 0 and 4', 'Indices 2 and 4', 'Indices 1 and 4'], 0, 'The values at indices 1 and 3 are 2 and 7.'),
        q('m2-two-pointers-q2', 'm2', 'm2-traversal-two-pointers', 'Why does the two-sum pointer rule need sorted input?', ['Moving a pointer must predictably make the sum smaller or larger', 'Python cannot index unsorted lists', 'Sorted arrays use less memory', 'Because negative numbers are not allowed'], 0, 'Sorted order makes each pointer move remove candidates that cannot work.'),
        q('m2-two-pointers-q3', 'm2', 'm2-traversal-two-pointers', 'In in-place filtering, when does the slow pointer move?', ['Only when the fast pointer finds an element to keep', 'On every iteration', 'Only when an element is removed', 'Never; it stays at index 0'], 0, 'The slow pointer marks the next write position and advances when a kept value is placed.'),
      ],
      [
        q('m2-two-pointers-f1', 'm2', 'm2-traversal-two-pointers', 'Why is appending to a list usually cheaper than inserting at index 0?', ['Appending writes at the end; inserting at 0 shifts every element', 'Appending sorts the list', 'Inserting at 0 is not allowed', 'Appending uses a hash table'], 0, 'Insertion at the front shifts O(n) elements, while end append is amortised O(1).'),
        q('m2-two-pointers-f2', 'm2', 'm2-traversal-two-pointers', 'What is the space cost of building a cleaned copy of a string before checking a palindrome?', ['O(n) extra space', 'O(1) extra space', 'O(log n) extra space', 'O(n²) extra space'], 0, 'The cleaned copy can be as long as the input. The two-pointer version avoids it.'),
      ],
    ),
  }),

  lesson({
    slug: 'm2-sliding-window',
    moduleId: 'm2',
    title: 'Sliding Window',
    summary: 'Maintain a contiguous range and update its summary as the window moves.',
    minutes: 75,
    objectives: [
      'Distinguish fixed-size and variable-size windows.',
      'Write a variable window that shrinks until it becomes valid again.',
      'Explain why each index enters and leaves the window at most once.',
    ],
    beginner: [
      'A subarray is a contiguous part of an array. A substring is a contiguous part of a string. Many problems ask for the longest, shortest, or best contiguous part that satisfies a rule. Trying every start and end is O(n²). A sliding window can often do it in O(n).',
      'In a fixed-size window, the window is always k elements wide. Add the new right element and remove the element that fell off the left. In a variable-size window, expand right to include new elements. While the window breaks the rule, move left forward until it is valid again.',
      'The technique works when validity is monotonic: if a window is invalid, extending it cannot make it valid again. For example, “at most k zeros” stays invalid when you add more zeros. That property lets left move only forward.',
      'A window is usually paired with a small state: a sum, a count, or a frequency map. Update that state in O(1) when a character enters or leaves. Then avoid rebuilding the state from scratch.',
    ],
    analogy: {
      title: 'A moving spotlight on a bookshelf',
      text: 'A fixed window is a spotlight that lights exactly five books and slides one place at a time. A variable window is a rubber band that stretches to the right and pulls in from the left whenever it includes too many forbidden books. The books inside the band are always contiguous.',
    },
    visual: {
      caption: 'Longest substring without repeats in "abcabcbb".',
      steps: [
        { label: 'right = 0', text: 'Window "a". left = 0. Best = 1.' },
        { label: 'right = 1', text: 'Window "ab". No repeat. Best = 2.' },
        { label: 'right = 2', text: 'Window "abc". No repeat. Best = 3.' },
        { label: 'right = 3', text: 'Character "a" last appeared at 0. Move left to 1. Window "bca". Best = 3.' },
        { label: 'right = 4', text: 'Character "b" last appeared at 1. Move left to 2. Window "cab". Best = 3.' },
        { label: 'right = 5', text: 'Character "c" last appeared at 2. Move left to 3. Window "abc". Best = 3.' },
        { label: 'Finish', text: 'right = 6 ("b") moves left to 4; right = 7 ("b") moves left to 5. Best stays 3.' },
      ],
    },
    walkthrough: [
      { title: 'Decide fixed or variable', text: 'If the problem says “of size k” or “exactly k”, use a fixed window. If it asks for the longest or shortest window satisfying a limit, use a variable window.' },
      { title: 'Expand right', text: 'For each right index, add the new element to the window state. Update counts, sum, or frequency map.' },
      { title: 'Shrink while invalid', text: 'For “longest”, shrink while the window is invalid, then record the length. For “shortest”, shrink while the window is still valid, updating the answer before each shrink.' },
      { title: 'Record and continue', text: 'Record the best length after restoring validity. Every index enters once and leaves at most once, so the total loop work is O(n).' },
    ],
    code: {
      title: 'Longest substring without repeating characters',
      code: `def longest_unique_substring(s: str) -> int:
    last_seen: dict[str, int] = {}
    left = 0
    best = 0
    for right, char in enumerate(s):
        if char in last_seen and last_seen[char] >= left:
            left = last_seen[char] + 1
        last_seen[char] = right
        best = max(best, right - left + 1)
    return best
`,
      lineByLine: [
        { line: 'last_seen: dict[str, int] = {}', explain: 'Maps each character to the most recent index where it appeared.' },
        { line: 'left = 0', explain: 'The left edge of the current valid window.' },
        { line: 'for right, char in enumerate(s):', explain: 'right expands the window one character at a time.' },
        { line: 'if char in last_seen and last_seen[char] >= left:', explain: 'Only a repeat inside the current window matters. A repeat before left was already removed.' },
        { line: 'left = last_seen[char] + 1', explain: 'Jumps left just past the previous copy, making the window valid again.' },
        { line: 'last_seen[char] = right', explain: 'Remembers the newest position of this character.' },
        { line: 'best = max(best, right - left + 1)', explain: 'The window length is right - left + 1. Keep the largest valid length seen.' },
      ],
    },
    complexity: {
      time: 'O(n)',
      timeWhy: 'right visits each character once and left only moves forward. Dictionary operations are O(1) on average.',
      space: 'O(min(n, alphabet size))',
      spaceWhy: 'The last-seen map stores at most one entry per distinct character.',
    },
    mistakes: [
      'Shrinking left by one instead of jumping to `last_seen[char] + 1`.',
      'Moving left backward when a repeat was already outside the window.',
      'Using `<` instead of `<=` when computing a window length; a one-element window has length 1.',
      'Forgetting to add the new right element before checking validity in a fixed window.',
      'Using a window when negative numbers make a sum constraint non-monotonic; use prefix sums instead.',
    ],
    recognize: {
      when: 'Look for contiguous subarray or substring requirements: “longest”, “shortest”, “at most k”, “exactly k”, “contains all”, or “no repeating”.',
      signals: ['Contiguous subarray/substring', 'Longest/shortest with a condition', '“At most k distinct”, “at most k zeros”, “no duplicates”', 'Fixed length k window sum/average/max'],
      avoid: 'Do not use a sliding window for subsequences, which may skip elements. Be careful with sums that include negative values: adding a negative number can turn an invalid window valid, so simple shrinking may miss the best answer. Use prefix sums or prefix sums with a deque for those cases.',
    },
    quiz: [
      q('m2-window-q1', 'm2', 'm2-sliding-window', 'In a longest-window problem, when do you shrink the left side?', ['While the window breaks the rule', 'Before every expansion', 'Only when right reaches the end', 'Never; only right moves'], 0, 'Shrink until the window is valid again, then record its length.'),
      q('m2-window-q2', 'm2', 'm2-sliding-window', 'Why is the frequency-map sliding window O(n) even with a nested while loop?', ['Each index is added once and removed at most once', 'Dictionary operations never cost anything', 'The inner loop always runs once', 'The window never shrinks'], 0, 'Amortised analysis counts total pointer movement, not the nesting of loops.'),
      q('m2-window-q3', 'm2', 'm2-sliding-window', 'What does `last_seen[char] >= left` check?', ['The previous copy is still inside the current window', 'The character has never appeared', 'The character is a vowel', 'The window is at the end of the string'], 0, 'A copy before left is outside the window and does not force a change.'),
    ],
    exercises: [
      ex({
        id: 'm2-window-e1',
        title: 'Maximum sum of a fixed window',
        prompt: 'Return the largest sum of any contiguous subarray of `nums` with exactly `k` elements. Assume 1 ≤ k ≤ len(nums).',
        method: 'max_window_sum',
        signature: 'self, nums: list[int], k: int',
        argTypes: ['int[]', 'int'],
        solution: `class Solution:
    def max_window_sum(self, nums: list[int], k: int) -> int:
        window = sum(nums[:k])
        best = window
        for right in range(k, len(nums)):
            window += nums[right] - nums[right - k]
            best = max(best, window)
        return best
`,
        hints: ['Build the first window with sum(nums[:k]).', 'When right enters, the element at right - k leaves.', 'Update best after each slide.'],
        tests: [t('basic', [[2, 1, 5, 1, 3, 2], 3], 9), t('single', [[4], 1], 4), t('whole array', [[1, 2, 3], 3], 6), t('negatives', [[-3, -1, -2, -5], 2], -3)],
      }),
      ex({
        id: 'm2-window-e2',
        title: 'Longest run after flipping at most k zeros',
        prompt: 'Given a list of 0s and 1s, return the longest contiguous subarray that can contain only 1s after changing at most `k` zeros to 1.',
        method: 'longest_ones',
        signature: 'self, nums: list[int], k: int',
        argTypes: ['int[]', 'int'],
        solution: `class Solution:
    def longest_ones(self, nums: list[int], k: int) -> int:
        left = 0
        zeros = 0
        best = 0
        for right, value in enumerate(nums):
            if value == 0:
                zeros += 1
            while zeros > k:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            best = max(best, right - left + 1)
        return best
`,
        hints: ['Track how many zeros are inside the current window.', 'While zeros > k, move left and reduce zeros if a zero leaves.', 'Record the length only after the window is valid.'],
        tests: [t('flip two', [[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2], 6), t('no flips', [[0, 0, 1, 1, 1, 0, 0], 0], 3), t('empty', [[], 1], 0), t('all zeros', [[0, 0], 1], 1)],
      }),
    ],
    practice: [
      { problemId: 3, note: 'Use a last-seen map. Decide whether to jump left or just update the answer.' },
      { problemId: 76, note: 'Variable window with a need/have count map. Shrink while the window is valid.' },
      { problemId: 121, note: 'Track the minimum value so far. This is a one-sided window over prices.' },
    ],
    finalAssessment: final(
      [
        q('m2-window-q1', 'm2', 'm2-sliding-window', 'In a longest-window problem, when do you shrink the left side?', ['While the window breaks the rule', 'Before every expansion', 'Only when right reaches the end', 'Never; only right moves'], 0, 'Shrink until the window is valid again, then record its length.'),
        q('m2-window-q2', 'm2', 'm2-sliding-window', 'Why is the frequency-map sliding window O(n) even with a nested while loop?', ['Each index is added once and removed at most once', 'Dictionary operations never cost anything', 'The inner loop always runs once', 'The window never shrinks'], 0, 'Amortised analysis counts total pointer movement, not the nesting of loops.'),
        q('m2-window-q3', 'm2', 'm2-sliding-window', 'What does `last_seen[char] >= left` check?', ['The previous copy is still inside the current window', 'The character has never appeared', 'The character is a vowel', 'The window is at the end of the string'], 0, 'A copy before left is outside the window and does not force a change.'),
      ],
      [
        q('m2-window-f1', 'm2', 'm2-sliding-window', 'Which problem is a poor fit for a plain sliding window?', ['Longest subarray sum ≥ target with negative numbers', 'Longest substring without repeats', 'Max sum of k consecutive elements', 'Longest run with at most k zeros'], 0, 'Negative values break the monotonic validity that shrinking relies on.'),
        q('m2-window-f2', 'm2', 'm2-sliding-window', 'What is the time cost of the fixed-size window algorithm over n elements?', ['O(n)', 'O(nk)', 'O(n²)', 'O(log n)'], 0, 'The first window costs O(k) once and each of the n-k slides costs O(1).'),
      ],
    ),
  }),

  lesson({
    slug: 'm2-prefix-sums-kadane',
    moduleId: 'm2',
    title: 'Prefix Sums and Kadane’s Algorithm',
    summary: 'Answer range sums in O(1) and find the best subarray sum in one pass.',
    minutes: 75,
    objectives: [
      'Build a prefix-sum array and answer a range sum in O(1).',
      'Use a prefix-sum hash map to count subarrays with a target sum.',
      'Apply Kadane’s algorithm and explain why it is correct.',
    ],
    beginner: [
      'For an array `nums`, define `prefix[i]` as the sum of the first i elements: `prefix[0] = 0`, `prefix[i] = prefix[i-1] + nums[i-1]`. Then the sum of `nums[left:right]` is simply `prefix[right] - prefix[left]`. Building the prefix array costs O(n) once; each range query becomes O(1).',
      'A prefix-sum hash map goes further. A subarray ending at index i has sum `target` if an earlier prefix equals `prefix[i] - target`. Store how many times each prefix value has appeared. This counts subarrays with sum k in O(n), even when numbers are negative.',
      'Kadane’s algorithm finds the maximum sum of a non-empty contiguous subarray. At each element, either extend the best subarray ending at the previous element, or start a new subarray here. Take the better of the two. The maximum of all these ending values is the answer.',
      'Kadane works because only the best-sum subarray ending at the previous position can help: a smaller one would produce a smaller sum after adding the same next value. It also handles negative numbers, which a plain sliding window does not.',
    ],
    analogy: {
      title: 'Milestones on a road',
      text: 'A prefix sum is the odometer reading at each milestone. The distance between milestone 3 and milestone 7 is simply reading 7 minus reading 3. You do not re-measure the road. Kadane’s rule is like deciding whether to keep carrying a debt from earlier days or start fresh today: if the old running total hurts, drop it.',
    },
    visual: {
      caption: 'Kadane on [2, -1, 3, -4, 5], one pass.',
      steps: [
        { label: 'value 2', text: 'Current best ending here = 2 (start here). Global best = 2.' },
        { label: 'value -1', text: 'Extend 2 + (-1) = 1. Current = 1. Global = 2.' },
        { label: 'value 3', text: 'Extend 1 + 3 = 4 (better than starting at 3). Current = 4. Global = 4.' },
        { label: 'value -4', text: 'Extend 4 + (-4) = 0. Current = 0. Global = 4.' },
        { label: 'value 5', text: 'Extend 0 + 5 = 5 (better than starting at 5? 5 is equal). Current = 5. Global = 5.' },
        { label: 'Answer', text: 'The best subarray is [5] with sum 5. The best overall never decreased.' },
      ],
    },
    walkthrough: [
      { title: 'Build prefix values', text: 'Start with `prefix = [0]`. For each value, append the previous prefix plus that value. Now `prefix` has length n+1.' },
      { title: 'Answer a range sum', text: 'The sum of indices left through right inclusive is `prefix[right + 1] - prefix[left]`. Be careful with the off-by-one: prefix index counts elements before it.' },
      { title: 'Use the prefix as a key', text: 'For a target k, if `prefix[i] - k` has been seen, then every earlier occurrence of that value starts a valid subarray ending before i. Add its count to the answer, then record the current prefix.' },
      { title: 'Kadane state', text: 'Set `current = best = nums[0]`. For each later value x, set `current = max(x, current + x)` and `best = max(best, current)`. Return `best`.' },
    ],
    code: {
      title: 'Range sum, subarray count, and Kadane',
      code: `def build_prefix(nums: list[int]) -> list[int]:
    prefix = [0] * (len(nums) + 1)
    for i, value in enumerate(nums):
        prefix[i + 1] = prefix[i] + value
    return prefix


def range_sum(prefix: list[int], left: int, right: int) -> int:
    return prefix[right + 1] - prefix[left]


def subarray_sum_count(nums: list[int], k: int) -> int:
    counts: dict[int, int] = {0: 1}
    prefix = 0
    answer = 0
    for value in nums:
        prefix += value
        answer += counts.get(prefix - k, 0)
        counts[prefix] = counts.get(prefix, 0) + 1
    return answer


def max_subarray(nums: list[int]) -> int:
    current = best = nums[0]
    for value in nums[1:]:
        current = max(value, current + value)
        best = max(best, current)
    return best
`,
      lineByLine: [
        { line: 'prefix = [0] * (len(nums) + 1)', explain: 'One extra slot because prefix[0] represents the empty prefix.' },
        { line: 'prefix[i + 1] = prefix[i] + value', explain: 'Each new prefix adds the next value. The array is filled left to right.' },
        { line: 'return prefix[right + 1] - prefix[left]', explain: 'Removes everything before left, leaving the inclusive range.' },
        { line: 'counts: dict[int, int] = {0: 1}', explain: 'The empty prefix has sum 0 and appeared once. This handles subarrays starting at index 0.' },
        { line: 'answer += counts.get(prefix - k, 0)', explain: 'Every earlier prefix with value prefix-k forms a subarray summing to k.' },
        { line: 'counts[prefix] = counts.get(prefix, 0) + 1', explain: 'Counts after checking, so a subarray needs at least one element.' },
        { line: 'current = max(value, current + value)', explain: 'Kadane’s choice: start fresh at value, or extend the best subarray ending at the previous index.' },
      ],
    },
    complexity: {
      time: 'O(n) build, O(1) range query, O(n) subarray count, O(n) Kadane',
      timeWhy: 'Each algorithm makes one pass over the list. Range queries use two prefix lookups.',
      space: 'O(n) for the prefix array, O(n) worst case for the prefix map, O(1) for Kadane',
      spaceWhy: 'The prefix array stores n+1 sums. The map may store a distinct prefix for each position. Kadane keeps only two running values.',
    },
    mistakes: [
      'Using `prefix[right] - prefix[left]` for an inclusive range; it must be `prefix[right + 1] - prefix[left]`.',
      'Initialising Kadane’s answer to 0 when all numbers may be negative and the subarray must be non-empty.',
      'Forgetting `{0: 1}` in the subarray-sum map, which misses subarrays that start at index 0.',
      'Using a set instead of a count map for subarray-sum counting; repeated prefix values create multiple subarrays.',
    ],
    recognize: {
      when: 'Use prefix sums for many static range-sum queries, for subarray sums with negative numbers, or for “sum equals k” / “balanced subarray” questions. Use Kadane for the maximum or minimum sum of a non-empty contiguous subarray.',
      signals: ['“Range sum query”, “sum between indices”', '“Count subarrays with sum k”, “divisible by k”, “equal 0 and 1”', '“Maximum subarray”, “maximum product subarray” (similar idea)', 'Negative numbers in a sum problem'],
      avoid: 'Do not rebuild a prefix array for every query; that turns O(n) queries into O(n²). If the array changes often, prefix sums become expensive to update; consider a Fenwick tree later. Do not use Kadane when the subarray must be empty or when you need the actual indices without tracking them.',
    },
    quiz: [
      q('m2-prefix-q1', 'm2', 'm2-prefix-sums-kadane', 'With prefix = [0, 2, 5, 9], what is the sum of nums[1:3] (indices 1 and 2)?', ['7', '5', '9', '4'], 0, 'prefix[3] - prefix[1] = 9 - 2 = 7.'),
      q('m2-prefix-q2', 'm2', 'm2-prefix-sums-kadane', 'Why does the subarray-sum map start with {0: 1}?', ['To count subarrays that begin at index 0', 'To avoid empty subarrays', 'To make the array sorted', 'To store negative numbers'], 0, 'The empty prefix with sum 0 appeared once before any elements.'),
      q('m2-prefix-q3', 'm2', 'm2-prefix-sums-kadane', 'For nums = [2, -5, 4], what is the best subarray sum?', ['4', '-3', '2', '6'], 0, 'The best subarray is [4] alone. The best ending after -5 is -3, so starting fresh at 4 gives 4.'),
    ],
    exercises: [
      ex({
        id: 'm2-prefix-e1',
        title: 'Range sum query',
        prompt: 'Return the sum of `nums[left:right+1]` (both ends inclusive). Build a prefix array first, then answer in O(1).',
        method: 'range_sum',
        signature: 'self, nums: list[int], left: int, right: int',
        argTypes: ['int[]', 'int', 'int'],
        solution: `class Solution:
    def range_sum(self, nums: list[int], left: int, right: int) -> int:
        prefix = [0]
        for value in nums:
            prefix.append(prefix[-1] + value)
        return prefix[right + 1] - prefix[left]
`,
        hints: ['prefix[0] is 0 and prefix[i+1] includes nums[i].', 'For an inclusive range, subtract prefix[left] from prefix[right + 1].', 'Test with left == right.'],
        tests: [t('middle', [[2, 4, 6, 8, 10], 1, 3], 18), t('single', [[5, 1, 7], 2, 2], 7), t('full', [[1, 2, 3], 0, 2], 6), t('negatives', [[-1, 5, -2, 3], 1, 3], 6)],
      }),
      ex({
        id: 'm2-prefix-e2',
        title: 'Maximum subarray sum',
        prompt: 'Return the largest sum of a non-empty contiguous subarray of `nums`. Use Kadane’s algorithm.',
        method: 'max_subarray',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def max_subarray(self, nums: list[int]) -> int:
        current = best = nums[0]
        for value in nums[1:]:
            current = max(value, current + value)
            best = max(best, current)
        return best
`,
        hints: ['Start both current and best at nums[0].', 'At each value, choose max(value, current + value).', 'Do not reset best to 0.'],
        tests: [t('mixed', [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], 6), t('all negative', [[-8, -3, -6, -2, -5, -4]], -2), t('single', [[7]], 7), t('all positive', [[1, 2, 3]], 6)],
      }),
    ],
    practice: [
      { problemId: 53, note: 'Use Kadane. Track the subarray start if you also want the indices.' },
      { problemId: 560, note: 'Count earlier prefixes equal to prefix - k.' },
      { problemId: 121, note: 'Maintain the minimum price so far; this is a prefix-minimum idea.' },
    ],
    finalAssessment: final(
      [
        q('m2-prefix-q1', 'm2', 'm2-prefix-sums-kadane', 'With prefix = [0, 2, 5, 9], what is the sum of the elements at indices 1 and 2?', ['7', '5', '9', '4'], 0, 'prefix[3] - prefix[1] = 9 - 2 = 7.'),
        q('m2-prefix-q2', 'm2', 'm2-prefix-sums-kadane', 'Why does the subarray-sum map start with {0: 1}?', ['To count subarrays that begin at index 0', 'To avoid empty subarrays', 'To make the array sorted', 'To store negative numbers'], 0, 'The empty prefix with sum 0 appeared once before any elements.'),
        q('m2-prefix-q3', 'm2', 'm2-prefix-sums-kadane', 'For nums = [2, -5, 4], what is the best subarray sum?', ['4', '-3', '2', '6'], 0, 'The best subarray is [4] alone. The best ending after -5 is -3, so starting fresh at 4 gives 4.'),
      ],
      [
        q('m2-prefix-f1', 'm2', 'm2-prefix-sums-kadane', 'When is a prefix sum usually a poor choice?', ['When range values change often and queries must stay fast', 'When the array has negative values', 'When there are many range-sum queries', 'When the array is sorted'], 0, 'Each update after a fixed index would force you to rebuild prefix values.'),
        q('m2-prefix-f2', 'm2', 'm2-prefix-sums-kadane', 'What does Kadane’s `current` represent after each step?', ['The best sum of a subarray ending at the current index', 'The best sum seen anywhere so far', 'The sum of the whole array', 'The number of positive elements'], 0, '`best` stores the global answer; `current` is local to the current end position.'),
      ],
    ),
  }),

  lesson({
    slug: 'm2-frequency-matrix-strings',
    moduleId: 'm2',
    title: 'Frequency Counting, Matrices, and Strings',
    summary: 'Use count arrays and 2D indexing to handle anagrams, grids, and string transforms.',
    minutes: 70,
    objectives: [
      'Count characters with a dictionary and compare counts for anagram problems.',
      'Traverse and transform a matrix with row and column indices.',
      'Implement in-place matrix rotation by transposing and reversing.',
    ],
    beginner: [
      'Frequency counting answers “how many of each?” instead of “where is each?”. For lowercase English letters, a list of 26 counts is faster and smaller than a dictionary. For arbitrary Unicode, use a dictionary. Two strings are anagrams exactly when their character counts are equal.',
      'A matrix is a list of rows. `grid[r][c]` is the value in row r, column c. Rows can be traversed left to right; columns are traversed by fixing c and moving r. Before indexing, always check that the position is inside the grid: `0 <= r < rows` and `0 <= c < cols`.',
      'For a square n×n matrix, a 90-degree clockwise rotation can be done as two steps. First transpose it: swap `grid[r][c]` with `grid[c][r]` for c > r. Then reverse each row. The same result can be written with `zip(*grid[::-1])`, but the in-place swap version shows the idea clearly.',
      'Strings are immutable. Adding to a string in a loop creates a new string each time and can cost O(n²). Append to a list and call `"".join(parts)` once. Use `s.lower()`, `s.isalnum()`, and `ord(ch) - ord("a")` for common character operations.',
    ],
    analogy: {
      title: 'A seating chart',
      text: 'A matrix is a classroom seating chart. A row is one bench; a column is one seat position across benches. Rotating the chart clockwise turns rows into columns in a particular reversed order. Counting characters is like taking attendance: the order of names does not matter, only how many of each type are present.',
    },
    visual: {
      caption: 'Rotate [[1, 2, 3], [4, 5, 6], [7, 8, 9]] clockwise.',
      steps: [
        { label: 'Original', text: 'Rows: [1, 2, 3], [4, 5, 6], [7, 8, 9].' },
        { label: 'Transpose', text: 'Swap across the main diagonal: [1, 4, 7], [2, 5, 8], [3, 6, 9].' },
        { label: 'Reverse row 0', text: '[7, 4, 1].' },
        { label: 'Reverse row 1', text: '[8, 5, 2].' },
        { label: 'Reverse row 2', text: '[9, 6, 3].' },
        { label: 'Result', text: 'Column 0 of the original [1, 4, 7] became the first row reversed: [7, 4, 1].' },
      ],
    },
    walkthrough: [
      { title: 'Canonicalise for anagrams', text: 'Option one: sort both strings, O(n log n). Option two: count characters in a fixed 26-slot array, O(n). For each character, increment its count in the first string and decrement in the second. All counts must end at zero.' },
      { title: 'Walk a matrix safely', text: 'Get `rows = len(grid)` and `cols = len(grid[0])` when the grid is non-empty. Use loops over `range(rows)` and `range(cols)`. For a ragged grid, check each row length instead of assuming a rectangle.' },
      { title: 'Rotate in place', text: 'For r from 0 to n-1, for c from r+1 to n-1, swap `grid[r][c]` and `grid[c][r]`. Then call `.reverse()` on each row. Every cell belongs to exactly one swap, so this is O(n²) time and O(1) extra space.' },
      { title: 'Build strings efficiently', text: 'Collect pieces in a list, then join once. For character counts, `Counter` is readable for interviews; a manual array shows you understand the cost.' },
    ],
    code: {
      title: 'Anagram check and matrix rotation',
      code: `def is_anagram(first: str, second: str) -> bool:
    if len(first) != len(second):
        return False
    counts = [0] * 26
    for char in first:
        counts[ord(char) - ord("a")] += 1
    for char in second:
        counts[ord(char) - ord("a")] -= 1
    return all(count == 0 for count in counts)


def rotate_clockwise(matrix: list[list[int]]) -> None:
    n = len(matrix)
    for row in range(n):
        for col in range(row + 1, n):
            matrix[row][col], matrix[col][row] = matrix[col][row], matrix[row][col]
    for row in matrix:
        row.reverse()
`,
      lineByLine: [
        { line: 'if len(first) != len(second):', explain: 'Strings of different lengths cannot be anagrams. Fail early.' },
        { line: 'counts = [0] * 26', explain: 'One slot for each lowercase English letter. Fixed size means O(1) space.' },
        { line: 'counts[ord(char) - ord("a")] += 1', explain: 'Converts a letter to an index from 0 to 25 and counts it.' },
        { line: 'counts[ord(char) - ord("a")] -= 1', explain: 'Cancels counts from the second string.' },
        { line: 'return all(count == 0 for count in counts)', explain: 'Every letter must occur the same number of times in both strings.' },
        { line: 'for col in range(row + 1, n):', explain: 'Only visits cells above the diagonal, so each pair swaps once.' },
        { line: 'matrix[row][col], matrix[col][row] = matrix[col][row], matrix[row][col]', explain: 'Swaps the cell with its mirror across the main diagonal: the transpose.' },
        { line: 'for row in matrix: row.reverse()', explain: 'Reversing each transposed row produces the clockwise rotation.' },
      ],
    },
    complexity: {
      time: 'O(n) for anagrams, O(rows × cols) for matrix rotation',
      timeWhy: 'Anagram counting makes one pass over each string. Rotation swaps every off-diagonal pair once and reverses every row.',
      space: 'O(1) with a fixed alphabet, O(rows × cols) for the input matrix',
      spaceWhy: 'The 26-slot count array is constant. Rotation is in place; only loop variables are extra.',
    },
    mistakes: [
      'Using a 26-slot array when input may contain uppercase letters, digits, or Unicode.',
      'Forgetting to check equal lengths before comparing counts.',
      'Rotating by reversing rows first and transposing second; that gives a counter-clockwise rotation.',
      'Concatenating characters inside a loop with `result += char`, causing repeated copying.',
      'Assuming every row has the same length without checking.',
    ],
    recognize: {
      when: 'Use frequency counting for anagrams, permutations, character replacement, and “same multiset” questions. Use matrix traversal for grids, image rotation, spiral order, and flood fill.',
      signals: ['“Anagram”, “permutation of characters”, “same letters”', '“Rotate image”, “spiral matrix”, “set matrix zeroes”', '“Number of islands” (grid DFS/BFS)', 'Input is `m × n` and order of rows/columns matters'],
      avoid: 'Do not sort when counts are simpler and linear, unless you also need sorted output. Do not use a hash map for a fixed small alphabet if an array is clearer. Do not rotate a non-square matrix with the square-only transpose method without adjusting.',
    },
    quiz: [
      q('m2-strings-q1', 'm2', 'm2-frequency-matrix-strings', 'After transposing a square matrix, what single operation gives a 90° clockwise rotation?', ['Reverse each row', 'Reverse the order of rows only', 'Transpose again', 'Sort each row'], 0, 'Transpose turns columns into rows; reversing each row puts the top of each original column first.'),
      q('m2-strings-q2', 'm2', 'm2-frequency-matrix-strings', 'Which method checks an anagram in O(n) time for lowercase letters?', ['Compare 26 character counts', 'Try every permutation of the first string', 'Sort both strings and compare', 'Check whether one string appears inside the other'], 0, 'A fixed 26-slot counting pass is linear. Sorting is O(n log n); permutations are factorial.'),
      q('m2-strings-q3', 'm2', 'm2-frequency-matrix-strings', 'Why join a list of characters instead of using `result += char` in a loop?', ['Repeated concatenation can copy the whole string each time', 'Join reverses the characters', 'Strings cannot be indexed', '`+=` does not work on strings'], 0, 'String concatenation creates a new string, which can lead to O(n²) total copying.'),
    ],
    exercises: [
      ex({
        id: 'm2-strings-e1',
        title: 'Valid anagram',
        prompt: 'Return True if `s` and `t` are anagrams of each other. Inputs contain lowercase English letters.',
        method: 'is_anagram',
        signature: 'self, s: str, t: str',
        argTypes: ['string', 'string'],
        solution: `class Solution:
    def is_anagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        counts = [0] * 26
        for char in s:
            counts[ord(char) - ord("a")] += 1
        for char in t:
            counts[ord(char) - ord("a")] -= 1
        return all(count == 0 for count in counts)
`,
        hints: ['If lengths differ, return False.', 'Increment counts for s and decrement for t.', 'Check that every count is zero at the end.'],
        tests: [t('anagram', ['anagram', 'nagaram'], true), t('not anagram', ['rat', 'car'], false), t('empty', ['', ''], true), t('different lengths', ['a', 'ab'], false)],
      }),
      ex({
        id: 'm2-strings-e2',
        title: 'Transpose a matrix',
        prompt: 'Return the transpose of a rectangular matrix: rows become columns. Return an empty list for an empty matrix.',
        method: 'transpose',
        signature: 'self, matrix: list[list[int]]',
        argTypes: ['int[][]'],
        solution: `class Solution:
    def transpose(self, matrix: list[list[int]]) -> list[list[int]]:
        if not matrix:
            return []
        rows, cols = len(matrix), len(matrix[0])
        return [[matrix[r][c] for r in range(rows)] for c in range(cols)]
`,
        hints: ['The result has cols rows and rows columns.', 'result[c][r] = matrix[r][c].', 'Handle an empty outer list before reading matrix[0].'],
        tests: [t('rectangle', [[[1, 2, 3], [4, 5, 6]]], [[1, 4], [2, 5], [3, 6]]), t('square', [[[1, 2], [3, 4]]], [[1, 3], [2, 4]]), t('empty', [[]], [])],
      }),
    ],
    practice: [
      { problemId: 242, note: 'Implement both the count-array and sorting solutions. Compare their bounds.' },
      { problemId: 49, note: 'Use a canonical count tuple as the dictionary key for each group.' },
      { problemId: 217, note: 'A set of values is a lightweight frequency detector when counts are not needed.' },
    ],
    finalAssessment: final(
      [
        q('m2-strings-q1', 'm2', 'm2-frequency-matrix-strings', 'After transposing a square matrix, what single operation gives a 90° clockwise rotation?', ['Reverse each row', 'Reverse the order of rows only', 'Transpose again', 'Sort each row'], 0, 'Transpose turns columns into rows; reversing each row puts the top of each original column first.'),
        q('m2-strings-q2', 'm2', 'm2-frequency-matrix-strings', 'Which method checks an anagram in O(n) time for lowercase letters?', ['Compare 26 character counts', 'Try every permutation of the first string', 'Sort both strings and compare', 'Check whether one string appears inside the other'], 0, 'A fixed 26-slot counting pass is linear. Sorting is O(n log n); permutations are factorial.'),
        q('m2-strings-q3', 'm2', 'm2-frequency-matrix-strings', 'Why join a list of characters instead of using `result += char` in a loop?', ['Repeated concatenation can copy the whole string each time', 'Join reverses the characters', 'Strings cannot be indexed', '`+=` does not work on strings'], 0, 'String concatenation creates a new string, which can lead to O(n²) total copying.'),
      ],
      [
        q('m2-strings-f1', 'm2', 'm2-frequency-matrix-strings', 'What is the index of the mirror of cell (r, c) across the main diagonal?', ['(c, r)', '(r, n - 1 - c)', '(n - 1 - r, c)', '(c, n - 1 - r)'], 0, 'Transpose swaps row and column indices.'),
        q('m2-strings-f2', 'm2', 'm2-frequency-matrix-strings', 'Which check should come before building the matrix transpose for a rectangular grid?', ['Whether the outer matrix is empty', 'Whether every value is positive', 'Whether the matrix is square', 'Whether rows are sorted'], 0, 'Reading matrix[0] on an empty list fails, and rectangular matrices are valid for a transpose.'),
      ],
    ),
  }),
];
