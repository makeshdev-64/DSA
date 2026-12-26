import { designExercise, ex, final, lesson, q, t } from './helpers';

const m12l1Quiz = [
  q('m12-found-q1', 'm12', 'm12-dp-foundations', 'What two properties make a problem suitable for dynamic programming?', ['Overlapping subproblems and optimal substructure', 'Sorted input and no duplicates', 'Recursion and a hash map only', 'Small input and positive numbers'], 0, 'DP saves repeated work on overlapping subproblems and builds an optimal answer from optimal smaller answers.'),
  q('m12-found-q2', 'm12', 'm12-dp-foundations', 'What is the main difference between memoization and tabulation?', ['Memoization is top-down recursion with caching; tabulation is bottom-up iteration', 'Memoization uses no memory', 'Tabulation only works on trees', 'Memoization never recurses'], 0, 'Both cache subproblem answers, but they fill the cache in different directions.'),
  q('m12-found-q3', 'm12', 'm12-dp-foundations', 'For climbing stairs with steps 1 or 2, what is dp[n]?', ['dp[n-1] + dp[n-2]', 'dp[n-2] + dp[n-3]', 'n * dp[n-1]', 'max(dp[n-1], dp[n-2])'], 0, 'The last move is either a 1-step from n-1 or a 2-step from n-2.'),
];
const m12l2Quiz = [
  q('m12-knap-q1', 'm12', 'm12-knapsack-1d', 'Why does 0/1 knapsack iterate capacity downward when using a 1D array?', ['So each item is used at most once', 'To keep the array sorted', 'To allow unlimited use of each item', 'To avoid computing a sum'], 0, 'Going downward reads states from before the current item was considered. Upward would reuse it.'),
  q('m12-knap-q2', 'm12', 'm12-knapsack-1d', 'In Coin Change, what does dp[a] represent?', ['The minimum number of coins needed to make amount a', 'The number of coins available', 'The largest coin not exceeding a', 'Whether amount a is even'], 0, 'dp[0] = 0 and dp[a] = 1 + min(dp[a - coin]) over usable coins.'),
  q('m12-knap-q3', 'm12', 'm12-knapsack-1d', 'For House Robber, why is dp[i] = max(dp[i-1], dp[i-2] + nums[i])?', ['The best at house i either skips it or takes it plus the best up to i-2', 'It always takes the current house', 'It takes the two largest values', 'It sorts the houses by value'], 0, 'Robbed houses cannot be adjacent, so taking i excludes i-1.'),
];
const m12l3Quiz = [
  q('m12-subseq-q1', 'm12', 'm12-subsequences-lis', 'In the O(n²) LIS DP, what does dp[i] represent?', ['The length of the longest increasing subsequence ending at index i', 'The longest increasing subsequence in the whole array', 'The number of elements greater than nums[i]', 'The length of the longest subarray with sum nums[i]'], 0, 'Each i looks back at earlier j with smaller values and extends the best one.'),
  q('m12-subseq-q2', 'm12', 'm12-subsequences-lis', 'In LCS, when text1[i-1] == text2[j-1], what is the recurrence?', ['dp[i][j] = dp[i-1][j-1] + 1', 'dp[i][j] = max(dp[i-1][j], dp[i][j-1])', 'dp[i][j] = dp[i-1][j-1]', 'dp[i][j] = 0'], 0, 'Matching characters extend the LCS of the prefixes without them.'),
  q('m12-subseq-q3', 'm12', 'm12-subsequences-lis', 'What does the patience-sorting LIS algorithm store in `tails`?', ['The smallest possible tail of an increasing subsequence for each length', 'All increasing subsequences', 'The original array sorted', 'Only the last element of each subsequence'], 0, 'A smaller tail leaves more room to extend, so only the minimum tail per length matters.'),
];
const m12l4Quiz = [
  q('m12-grid-q1', 'm12', 'm12-grid-string-dp', 'For Unique Paths with only right and down moves, where does dp[r][c] come from?', ['dp[r-1][c] + dp[r][c-1]', 'max(dp[r-1][c], dp[r][c-1])', 'dp[r-1][c-1] + 1', 'dp[r][c-1] only'], 0, 'The last move into (r, c) came either from above or from the left, so paths add.'),
  q('m12-grid-q2', 'm12', 'm12-grid-string-dp', 'In Edit Distance, replacing a character uses which previous state?', ['dp[i-1][j-1]', 'dp[i-1][j]', 'dp[i][j-1]', 'dp[i][j] itself'], 0, 'The diagonal state aligns both prefixes after replacing the current characters.'),
  q('m12-grid-q3', 'm12', 'm12-grid-string-dp', 'Why can Edit Distance use only two rows instead of the full table?', ['Each row depends only on the previous row and the current row’s left cell', 'The table is symmetric', 'Characters can be sorted', 'It does not use a recurrence'], 0, 'Rolling rows reduce O(mn) space to O(n).'),
];
const m12l5Quiz = [
  q('m12-interval-q1', 'm12', 'm12-interval-dp-space', 'In Burst Balloons, why do we choose the balloon burst last in an interval?', ['The last burst sees the interval boundaries 1 (or outside balloons), splitting the problem into independent left and right parts', 'The largest balloon must be first', 'It avoids using a table', 'The last balloon is always the smallest'], 0, 'For an interval (left, right), if k is burst last, its neighbours are the boundaries, and left and right subintervals are independent.'),
  q('m12-interval-q2', 'm12', 'm12-interval-dp-space', 'For interval DP, in what order are intervals usually filled?', ['By increasing length', 'By decreasing length', 'Randomly', 'Only from left to right at length 0'], 0, 'A length-L interval depends on shorter intervals, so shorter lengths must be computed first.'),
  q('m12-interval-q3', 'm12', 'm12-interval-dp-space', 'What is the minimum insertions to make a string a palindrome?', ['n - length of its longest palindromic subsequence', 'n / 2', 'The number of distinct characters', 'The length of the string'], 0, 'Characters already in the LPS can stay matched; each remaining character needs one matching insertion.'),
];
const m13l1Quiz = [
  q('m13-trie-q1', 'm13', 'm13-tries', 'What does each edge of a trie represent?', ['One character', 'One word', 'One hash collision', 'One index in an array'], 0, 'A path from the root spells a prefix.'),
  q('m13-trie-q2', 'm13', 'm13-tries', 'When does a trie use less memory than a set of strings?', ['When many words share long prefixes', 'When all words are random and long', 'When there is only one word', 'Never; it always uses more'], 0, 'Shared prefixes are stored once as shared paths.'),
  q('m13-trie-q3', 'm13', 'm13-tries', 'How do you mark that a node is the end of a complete word?', ['Store an end-of-word boolean (or sentinel key) on that node', 'Delete its children', 'Store the word length at the root', 'Sort the children'], 0, 'The path spells a prefix; the end flag distinguishes a full word from a prefix.'),
];
const m14l1Quiz = [
  q('m14-bit-q1', 'm14', 'm14-bit-manipulation', 'What does `x & (x - 1)` do?', ['Clears the lowest set bit of x', 'Sets the lowest unset bit', 'Doubles x', 'Reverses the bits of x'], 0, 'Subtracting 1 flips bits below the lowest set bit and clears that bit; AND removes it.'),
  q('m14-bit-q2', 'm14', 'm14-bit-manipulation', 'For XOR, what is `a ^ a`?', ['0', 'a', '1', 'a * 2'], 0, 'Every bit XORed with itself is 0. This lets pairs cancel in Single Number.'),
  q('m14-bit-q3', 'm14', 'm14-bit-manipulation', 'What does `1 << k` represent?', ['2 raised to the power k', 'k + 1', 'k squared', 'The k-th bit of 1'], 0, 'Left shift by k multiplies by 2^k, producing a mask with only bit k set.'),
];
const m15l1Quiz = [
  q('m15-dsu-q1', 'm15', 'm15-dsu-segment-fenwick', 'What does a Fenwick tree support efficiently?', ['Prefix-sum queries and point updates in O(log n)', 'Arbitrary range minimum updates in O(1)', 'Sorting in O(n)', 'Hash lookups in O(1)'], 0, 'The tree stores partial sums over low-bit ranges; prefix queries walk down, updates walk up.'),
  q('m15-dsu-q2', 'm15', 'm15-dsu-segment-fenwick', 'What is the key operation that moves upward in a Fenwick tree update?', ['i += i & -i', 'i -= i & -i', 'i = i // 2', 'i = i + 1'], 0, 'Adding the lowest set bit moves to the next range that includes this index.'),
  q('m15-dsu-q3', 'm15', 'm15-dsu-segment-fenwick', 'What does a segment tree node store?', ['An aggregate (such as sum or min) of a contiguous segment of the array', 'One array element only', 'A hash of all elements', 'The sorted version of the segment'], 0, 'Internal nodes combine their children’s aggregates so any range can be answered in O(log n).'),
];
const m15l2Quiz = [
  q('m15-num-q1', 'm15', 'm15-advanced-graphs-dp-number-theory', 'Why must a sieve start marking multiples at p × p?', ['Smaller multiples of p already have a smaller prime factor and are already marked', 'Multiples below p² do not exist', 'It makes the sieve O(n)', 'To include 1 as prime'], 0, 'If p is prime, any composite below p² has a prime factor less than p and was marked earlier.'),
  q('m15-num-q2', 'm15', 'm15-advanced-graphs-dp-number-theory', 'Binary exponentiation computes xⁿ in which time?', ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], 0, 'Each step halves the exponent by squaring x.'),
  q('m15-num-q3', 'm15', 'm15-advanced-graphs-dp-number-theory', 'Which advanced pattern handles “at most k edges” shortest paths even with negative weights?', ['Bellman-Ford-style DP that tracks the number of edges used', 'Plain Dijkstra', 'Kruskal', 'Two pointers'], 0, 'Limiting rounds to k or using a layered state enforces the edge budget.'),
];
export const lessonsM12M15 = [
  lesson({
    slug: 'm12-dp-foundations', moduleId: 'm12', title: 'Dynamic Programming Foundations', summary: 'Turn recursion into memoization and tabulation by defining state and transitions.',
    minutes: 75,
    objectives: ['Define a DP state, transition, base cases, and answer.', 'Convert top-down memoization to bottom-up tabulation.', 'Optimise space with rolling variables.'],
    beginner: [
      'Dynamic programming (DP) solves a problem by breaking it into overlapping subproblems, solving each smaller problem once, and storing the result. It needs optimal substructure: the best answer for n is built from best answers for smaller inputs.',
      'Memoization is top-down recursion plus a cache. Define the recursive function naturally, then store its result keyed by the arguments. Before computing, check the cache. Tabulation is bottom-up: define a table indexed by the state, fill base cases first, then iterate states in an order that makes dependencies available.',
      'For Climbing Stairs, let dp[i] be the number of ways to reach step i. Base cases: dp[0] = 1 (one empty way), dp[1] = 1. Transition: dp[i] = dp[i-1] + dp[i-2]. This is the Fibonacci recurrence. Since only the last two values are needed, we can keep two variables and use O(1) space.',
      'A good DP solution starts with three sentences: “State: dp[i] means…”. “Transition: from which earlier states?”. “Answer: which entry do we return?”. Write those before writing loops.',
    ],
    analogy: { title: 'Climbing stairs with a notebook', text: 'To know how many ways reach step 20, you need the counts for steps 19 and 18. You do not recount them from scratch; you write each count in a notebook once. With rolling variables, you only keep the two most recent notes.' },
    visual: { caption: 'Climbing Stairs: dp[i] = dp[i-1] + dp[i-2].', steps: [{ label: 'Base', text: 'dp[0] = 1, dp[1] = 1.' }, { label: 'i=2', text: 'dp[2] = dp[1] + dp[0] = 1 + 1 = 2.' }, { label: 'i=3', text: 'dp[3] = 2 + 1 = 3.' }, { label: 'i=4', text: 'dp[4] = 3 + 2 = 5.' }, { label: 'i=5', text: 'dp[5] = 5 + 3 = 8. Return dp[n].' }] },
    walkthrough: [
      { title: 'Top-down version', text: 'Memoise `ways(i)`: if i <= 1 return 1; if i in memo return memo[i]; memo[i] = ways(i-1) + ways(i-2). This computes only needed states and mirrors the recurrence directly.' },
      { title: 'Bottom-up version', text: 'Create dp of size n + 1, set dp[0] = dp[1] = 1, then loop i from 2 to n. Each dp[i] uses already-computed earlier entries. Return dp[n].' },
      { title: 'Rolling variables', text: 'Replace the array with two variables: `prev2` for dp[i-2], `prev1` for dp[i-1]. At each step compute current = prev1 + prev2, then shift. Only the answer and its two dependencies survive.' },
    ],
    code: { title: 'Climbing Stairs with O(1) space', code: `def climb_stairs(n: int) -> int:
    if n <= 1:
        return 1
    prev2, prev1 = 1, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev2 + prev1
    return prev1
`, lineByLine: [{ line: 'if n <= 1: return 1', explain: 'Handles the two base cases: step 0 (empty path) and step 1 (one step).' }, { line: 'prev2, prev1 = 1, 1', explain: 'Stores dp[0] and dp[1]. They match the two base cases.' }, { line: 'for _ in range(2, n + 1):', explain: 'Computes dp[2] through dp[n] in order, so dependencies are ready.' }, { line: 'prev2, prev1 = prev1, prev2 + prev1', explain: 'Simultaneous assignment: the new prev2 is old dp[i-1], and prev1 becomes dp[i].' }, { line: 'return prev1', explain: 'After the loop, prev1 holds dp[n].' }] },
    complexity: { time: 'O(n)', timeWhy: 'Each state from 2 to n is computed once in constant time.', space: 'O(1)', spaceWhy: 'Only two integers are stored after rolling-array optimisation.' },
    mistakes: ['Jumping to code before defining the state and transition.', 'Missing or wrong base cases, especially for n = 0 or empty input.', 'Filling a 2D table in the wrong order so a dependency has not been computed yet.', 'Using memoization with mutable arguments such as lists as dictionary keys without converting to tuples.'],
    recognize: { when: 'Use DP when a problem asks for a count, minimum, maximum, or feasibility, has overlapping subproblems, and local choices affect future states. Classic signals: “number of ways”, “minimum cost”, “longest”, “can we partition”.', signals: ['Choices at each step and a target to optimise', 'Recursive brute force recomputes the same states', 'A small set of parameters defines the state', 'n moderate (up to a few thousand for O(n²))'], avoid: 'Do not use DP when a greedy rule is provably safe or when the state space is too large. Do not memorise a table without being able to explain what each entry means.' },
    quiz: m12l1Quiz,
    exercises: [
      ex({ id: 'm12-found-e1', title: 'Climb stairs', prompt: 'You can climb 1 or 2 steps at a time. Return the number of distinct ways to climb `n` steps.', method: 'climb_stairs', signature: 'self, n: int', argTypes: ['int'], solution: `class Solution:
    def climb_stairs(self, n: int) -> int:
        if n <= 1:
            return 1
        a, b = 1, 1
        for _ in range(2, n + 1):
            a, b = b, a + b
        return b
`, hints: ['Ways(n) = Ways(n-1) + Ways(n-2).', 'Base cases 0 and 1 both have 1 way.', 'Store only the last two values.'], tests: [t('two', [2], 2), t('three', [3], 3), t('five', [5], 8), t('one', [1], 1)] }),
      ex({ id: 'm12-found-e2', title: 'Min cost climbing stairs', prompt: 'Each `cost[i]` is the cost of stepping on stair i. You may start at stair 0 or 1. Return the minimum cost to reach the top (just beyond the last stair).', method: 'min_cost_climbing_stairs', signature: 'self, cost: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def min_cost_climbing_stairs(self, cost: list[int]) -> int:
        prev2, prev1 = 0, 0
        for i in range(2, len(cost) + 1):
            prev2, prev1 = prev1, min(prev1 + cost[i - 1], prev2 + cost[i - 2])
        return prev1
`, hints: ['Let dp[i] be the minimum cost to reach step i.', 'dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2]).', 'Starting at 0 or 1 costs nothing, so dp[0] = dp[1] = 0.'], tests: [t('three', [[10, 15, 20]], 15), t('long', [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]], 6), t('two', [[5, 6]], 5), t('one', [[7]], 0)] }),
    ],
    practice: [{ problemId: 70, note: 'Write memoized, tabulated, and O(1)-space versions.' }, { problemId: 62, note: 'Define dp[r][c] clearly before filling the grid.' }, { problemId: 322, note: 'State: minimum coins for amount a. Try every coin as the last coin used.' }],
    finalAssessment: final(m12l1Quiz, [q('m12-found-f1', 'm12', 'm12-dp-foundations', 'Which order fills dp[i] = dp[i-1] + dp[i-2]?', ['Increasing i from the base cases', 'Decreasing i from n to 0', 'Any random order', 'Only after sorting the input'], 0, 'Each entry needs smaller indices, so they must already be ready.'), q('m12-found-f2', 'm12', 'm12-dp-foundations', 'What is the best first step when a DP solution is wrong?', ['Write down the state definition and a small example table', 'Add more nested loops', 'Remove the base cases', 'Switch to recursion without caching'], 0, 'Most DP bugs come from an unclear or inconsistent state/transition definition.')]),
  }),

  lesson({
    slug: 'm12-knapsack-1d', moduleId: 'm12', title: '1D DP and Knapsack', summary: 'Choose each item once or many times, and compress the capacity dimension safely.',
    minutes: 75,
    objectives: ['Solve 0/1 knapsack with a 1D DP and correct iteration order.', 'Solve unlimited-coin change as unbounded knapsack.', 'Recognise subset-sum and house-robber style one-dimensional DP.'],
    beginner: [
      'The 0/1 knapsack problem has items with weights and values and a capacity W. Each item can be taken at most once. Let dp[c] be the best value achievable with capacity c. For each item (weight w, value v), update dp[c] = max(dp[c], dp[c-w] + v) for capacities from W down to w. Going downward keeps each item from being used more than once in the same row.',
      'If an item may be reused unlimited times, iterate capacities upward instead. dp[c] can then read a state that already includes the current item. Coin Change is unbounded knapsack where the goal is the minimum number of coins: dp[a] = min(dp[a], 1 + dp[a - coin]) with dp[0] = 0 and all other entries set to infinity.',
      'Subset Sum asks whether some items sum to a target. Let dp[s] be True if sum s is achievable. dp[0] = True. For each number x, iterate s from target down to x and set dp[s] = dp[s] or dp[s-x]. Partition Equal Subset Sum is Subset Sum with target = total / 2; if the total is odd, it is impossible immediately.',
      'Some 1D DPs are not knapsack at all. House Robber uses dp[i] = max(dp[i-1], dp[i-2] + nums[i]) and keeps only two previous values. The shared skill is identifying the state and making sure each transition only reads states that are valid for the current step.',
    ],
    analogy: { title: 'A backpack and a shopping list', text: '0/1 knapsack is packing a bag when each souvenir can be bought once. Going capacity downward is like deciding from the heaviest possible load back to smaller loads so you do not accidentally “buy” the same souvenir twice. Unbounded knapsack is a vending machine where you can buy the same snack many times.' },
    visual: { caption: 'Subset Sum for [1, 5, 11, 5], target 11.', steps: [{ label: 'Start', text: 'dp for sums 0..11: [T, F, F, F, F, F, F, F, F, F, F, F].' }, { label: 'Use 1', text: 'From 11 down to 1: dp[1] = T. Others stay F.' }, { label: 'Use 5', text: 'From 11 down to 5: dp[6] = T (from dp[1]), dp[5] = T.' }, { label: 'Use 11', text: 'From 11 down to 11: dp[11] = T (from dp[0]).' }, { label: 'Answer', text: 'dp[11] is True: subset [11] works. Later items cannot turn a True into False.' }] },
    walkthrough: [
      { title: '0/1 knapsack', text: 'Initialise dp = [0] * (W + 1). For each weight w and value v: for c from W down to w, set dp[c] = max(dp[c], dp[c - w] + v). The answer is dp[W].' },
      { title: 'Coin Change', text: 'dp = [inf] * (amount + 1); dp[0] = 0. For each coin, for a from coin to amount: dp[a] = min(dp[a], dp[a - coin] + 1). Iterate amounts upward to allow unlimited coins. Return dp[amount] if finite, else -1.' },
      { title: 'Subset Sum', text: 'dp = [False] * (target + 1); dp[0] = True. For each x, for s from target down to x: if dp[s - x], set dp[s] = True. Downward iteration uses x at most once. Return dp[target].' },
    ],
    code: { title: 'Partition Equal Subset Sum as 1D 0/1 knapsack', code: `def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 != 0:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for value in nums:
        for current in range(target, value - 1, -1):
            dp[current] = dp[current] or dp[current - value]
    return dp[target]
`, lineByLine: [{ line: 'if total % 2 != 0: return False', explain: 'Two equal-sum subsets require an even total. Failing early saves all DP work.' }, { line: 'target = total // 2', explain: 'We only need to know whether one subset reaches half the total.' }, { line: 'dp = [False] * (target + 1); dp[0] = True', explain: 'dp[s] means sum s is reachable. Sum 0 is always reachable with the empty subset.' }, { line: 'for current in range(target, value - 1, -1):', explain: 'Downward order ensures value is used at most once for each reachable sum.' }, { line: 'dp[current] = dp[current] or dp[current - value]', explain: 'Reachable with current item if it was already reachable, or reachable without this item at current - value.' }] },
    complexity: { time: 'O(n · W) for knapsack, O(n · target) for subset sum, O(n · amount) for coin change', timeWhy: 'Each of n items or coins updates up to W or target capacity states.', space: 'O(W) or O(target) for 1D DP; O(n) for house robber if tabulated, O(1) with rolling variables', spaceWhy: 'The capacity dimension is kept; the item dimension is folded into a single array.' },
    mistakes: ['Iterating capacity upward in 0/1 knapsack, which reuses each item.', 'Iterating downward in unbounded coin change, which forbids reusing coins.', 'Forgetting that Coin Change needs a minimum initialised to infinity, not 0.', 'Using the wrong target for partition problems; it is half the total, not the total.'],
    recognize: { when: 'Use knapsack-style DP for selection with a budget: choose items under capacity, reach a target sum, or pick coins to make an amount. Use House Robber thinking when adjacent choices conflict.', signals: ['“Subset sum”, “partition equal subset”', '“Choose items with a total within capacity”', '“Minimum coins to make amount”, “number of ways to make amount”', '“House Robber”, “delete and earn”'], avoid: 'Do not use O(n·W) DP when W is enormous (for example 10^9) and n is small; use meet-in-the-middle or another approach. Do not confuse permutations with combinations when counting ways: loop order changes meaning.' },
    quiz: m12l2Quiz,
    exercises: [
      ex({ id: 'm12-knap-e1', title: 'Partition equal subset sum', prompt: 'Return True if `nums` can be split into two subsets with equal sums.', method: 'can_partition', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def can_partition(self, nums: list[int]) -> bool:
        total = sum(nums)
        if total % 2:
            return False
        target = total // 2
        dp = [False] * (target + 1)
        dp[0] = True
        for value in nums:
            for s in range(target, value - 1, -1):
                dp[s] = dp[s] or dp[s - value]
        return dp[target]
`, hints: ['If the total is odd, return False.', 'Search for a subset summing to total // 2.', 'Iterate sums downward so each number is used once.'], tests: [t('possible', [[1, 5, 11, 5]], true), t('impossible', [[1, 2, 3, 5]], false), t('two equal', [[2, 2]], true), t('single', [[1]], false)] }),
      ex({ id: 'm12-knap-e2', title: 'House Robber', prompt: 'You cannot rob two adjacent houses. Return the maximum total money you can rob without alerting the police.', method: 'rob', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def rob(self, nums: list[int]) -> int:
        prev2 = prev1 = 0
        for value in nums:
            prev2, prev1 = prev1, max(prev1, prev2 + value)
        return prev1
`, hints: ['dp[i] = max(dp[i-1], dp[i-2] + nums[i]).', 'Keep only the previous two answers.', 'Return 0 for an empty street.'], tests: [t('classic', [[1, 2, 3, 1]], 4), t('second', [[2, 7, 9, 3, 1]], 12), t('single', [[5]], 5), t('empty', [[]], 0)] }),
    ],
    practice: [{ problemId: 322, note: 'Unbounded coin change: iterate amounts upward, initialise dp[0] = 0 and others to infinity.' }, { problemId: 70, note: 'Recognise the Fibonacci-style 1D recurrence and rolling variables.' }, { problemId: 62, note: 'Move from 1D DP to a 2D state with two predecessors.' }],
    finalAssessment: final(m12l2Quiz, [q('m12-knap-f1', 'm12', 'm12-knapsack-1d', 'For Coin Change with coins [1, 2, 5] and amount 11, what is the minimum number of coins?', ['3', '5', '2', '4'], 0, '5 + 5 + 1 uses three coins.'), q('m12-knap-f2', 'm12', 'm12-knapsack-1d', 'Why is a 1D subset-sum DP valid?', ['Each new item only depends on the previous layer and the current layer’s earlier capacities, which downward iteration preserves', 'Subset sum has no overlapping subproblems', 'The array stores all subsets explicitly', 'The order of numbers never matters'], 0, 'Downward iteration lets us keep one array without reusing the current number.')]),
  }),

  lesson({
    slug: 'm12-subsequences-lis', moduleId: 'm12', title: 'Subsequence DP: LIS and LCS', summary: 'Pick or skip elements while preserving order; compare two sequences with a 2D table.',
    minutes: 75,
    objectives: ['Solve Longest Increasing Subsequence in O(n²) and O(n log n).', 'Build the LCS recurrence and compress its table to one row.', 'Reconstruct a sequence from parent pointers.'],
    beginner: [
      'A subsequence keeps the relative order of elements but may skip some. It is not required to be contiguous. Longest Increasing Subsequence (LIS) asks for the maximum length of a strictly increasing subsequence.',
      'The O(n²) DP defines dp[i] as the LIS length ending exactly at index i. For each j < i with nums[j] < nums[i], candidate = dp[j] + 1. Start dp[i] at 1. The answer is the maximum dp[i]. To reconstruct the subsequence, store `parent[i] = j` whenever dp[i] improves, then follow parent pointers back from the best ending index.',
      'The O(n log n) patience method keeps an array `tails`, where tails[k] is the smallest possible tail of an increasing subsequence of length k + 1. For each value x, find the first tail greater than or equal to x using binary search. Replace it; if none exists, append x. The length of tails is the LIS length. To reconstruct the actual subsequence, also store indices and parent links.',
      'Longest Common Subsequence (LCS) compares prefixes of two strings. dp[i][j] is the LCS length of text1[:i] and text2[:j]. If the last characters match, dp[i][j] = dp[i-1][j-1] + 1. Otherwise, drop one character from either string and take the max. The answer is dp[m][n]. Only the previous row is needed for the length.',
    ],
    analogy: { title: 'Patience sorting with cards', text: 'Deal cards into piles, always placing a card on the leftmost pile whose top is at least as large. The number of piles equals the LIS length. A smaller top card is easier to extend later, so each pile keeps only its smallest possible top.' },
    visual: { caption: 'Patience LIS on [10, 9, 2, 5, 3, 7, 101, 18].', steps: [{ label: '10', text: 'tails = [10].' }, { label: '9', text: 'First tail ≥ 9 is 10 → replace: tails = [9].' }, { label: '2', text: 'Replace 9: tails = [2].' }, { label: '5', text: 'No tail ≥ 5 → append: [2, 5].' }, { label: '3', text: 'First ≥ 3 is 5 → replace: [2, 3].' }, { label: '7, 101, 18', text: '7 appends → [2, 3, 7]; 101 appends → [2, 3, 7, 101]; 18 replaces 101 → [2, 3, 7, 18]. Length 4.' }] },
    walkthrough: [
      { title: 'LIS O(n²)', text: 'For i from 0 to n - 1: set dp[i] = 1 and parent[i] = -1. For j from 0 to i - 1: if nums[j] < nums[i] and dp[j] + 1 > dp[i], update dp[i] and parent[i] = j. Track the index with the largest dp.' },
      { title: 'LIS O(n log n)', text: 'For each index i, value x: pos = bisect_left(tails, x). If pos == len(tails), append x; else replace tails[pos] with x. `bisect_left` gives the first position with tails[pos] >= x, which enforces strict increase.' },
      { title: 'LCS', text: 'Initialise dp of size (m+1)×(n+1) with zeros. For i from 1 to m, j from 1 to n: if text1[i-1] == text2[j-1], dp[i][j] = dp[i-1][j-1] + 1; else dp[i][j] = max(dp[i-1][j], dp[i][j-1]). Return dp[m][n].' },
    ],
    code: { title: 'LIS length in O(n log n)', code: `from bisect import bisect_left


def length_of_lis(nums: list[int]) -> int:
    tails: list[int] = []
    for value in nums:
        position = bisect_left(tails, value)
        if position == len(tails):
            tails.append(value)
        else:
            tails[position] = value
    return len(tails)
`, lineByLine: [{ line: 'tails: list[int] = []', explain: 'tails[k] is the smallest possible ending value of an increasing subsequence of length k + 1.' }, { line: 'position = bisect_left(tails, value)', explain: 'Binary search finds the first tail that is greater than or equal to value. Using bisect_right would allow equal values and compute non-decreasing length.' }, { line: 'if position == len(tails): tails.append(value)', explain: 'value is larger than every tail, so it extends the longest subsequence by one.' }, { line: 'else: tails[position] = value', explain: 'Replacing with a smaller or equal tail keeps the pile easiest to extend later. The LIS length does not change.' }, { line: 'return len(tails)', explain: 'The number of piles equals the maximum increasing subsequence length.' }] },
    complexity: { time: 'O(n log n) for LIS with binary search, O(n²) for the basic LIS, O(m·n) for LCS', timeWhy: 'Each value does one binary search over tails. The quadratic LIS checks all earlier pairs. LCS fills every cell of an (m+1)×(n+1) table.', space: 'O(n) for tails or dp, O(n) for a rolling LCS row', spaceWhy: 'tails holds at most n values. LCS only needs the previous row when only the length is required.' },
    mistakes: ['Using `bisect_right` when the problem requires a strictly increasing subsequence.', 'Trying to read the LIS sequence directly from tails; tails gives the length, not necessarily a valid subsequence. Store parent indices to reconstruct.', 'In LCS, forgetting the extra row and column for empty prefixes.', 'Confusing subsequence with subarray; contiguous problems use different techniques like sliding window or Kadane.'],
    recognize: { when: 'Use LIS for longest increasing/decreasing chains, nesting envelopes, or maximum length with an ordering rule. Use LCS for comparing two sequences: common subsequence, edit distance (related), or DNA alignment.', signals: ['“Longest increasing subsequence”, “Russian doll envelopes”', '“Longest common subsequence”, “uncrossed lines”', '“Longest palindromic subsequence” (LCS of s and reverse(s))', 'Order matters and elements may be skipped'], avoid: 'Do not use LCS for substrings; that needs contiguous matches and a different DP. Do not use O(n log n) LIS when you need the count of all LIS or a weighted variant without adapting the method.' },
    quiz: m12l3Quiz,
    exercises: [
      ex({ id: 'm12-subseq-e1', title: 'Longest increasing subsequence', prompt: 'Return the length of the longest strictly increasing subsequence of `nums`. Aim for O(n log n).', method: 'length_of_lis', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def length_of_lis(self, nums: list[int]) -> int:
        from bisect import bisect_left
        tails = []
        for value in nums:
            pos = bisect_left(tails, value)
            if pos == len(tails):
                tails.append(value)
            else:
                tails[pos] = value
        return len(tails)
`, hints: ['Maintain the smallest tail for each subsequence length.', 'Use bisect_left for a strictly increasing subsequence.', 'Append when the new value is larger than every tail.'], tests: [t('classic', [[10, 9, 2, 5, 3, 7, 101, 18]], 4), t('duplicates', [[0, 1, 0, 3, 2, 3]], 4), t('decreasing', [[7, 7, 7, 7]], 1), t('single', [[4]], 1)] }),
      ex({ id: 'm12-subseq-e2', title: 'Longest common subsequence', prompt: 'Return the length of the longest subsequence common to `text1` and `text2`.', method: 'longest_common_subsequence', signature: 'self, text1: str, text2: str', argTypes: ['string', 'string'], solution: `class Solution:
    def longest_common_subsequence(self, text1: str, text2: str) -> int:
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
`, hints: ['Rows represent prefixes of text1, columns prefixes of text2.', 'On a match, move diagonally and add 1.', 'Otherwise take the larger of the cell above and the cell to the left.'], tests: [t('classic', ['abcde', 'ace'], 3), t('second', ['abc', 'abc'], 3), t('none', ['abc', 'def'], 0), t('empty', ['', 'abc'], 0)] }),
    ],
    practice: [{ problemId: 300, note: 'Implement O(n²) DP first, then the O(n log n) patience method.' }, { problemId: 1143, note: 'Write the recurrence, then compress to one row.' }, { problemId: 72, note: 'Edit Distance extends LCS-style table DP with insert, delete, and replace.' }],
    finalAssessment: final(m12l3Quiz, [q('m12-subseq-f1', 'm12', 'm12-subsequences-lis', 'What does `tails` represent after processing a prefix of nums?', ['The minimum possible ending value for an increasing subsequence of each length', 'The actual LIS in order', 'All values sorted ascending', 'The dp array for the O(n²) solution'], 0, 'Each length k + 1 keeps only the smallest tail seen so far.'), q('m12-subseq-f2', 'm12', 'm12-subsequences-lis', 'For text1 = "abc", text2 = "bac", what is the LCS length?', ['2', '3', '1', '0'], 0, 'Common subsequences of length 2 include "ac" and "bc"; no common subsequence has length 3.')]),
  }),

  lesson({
    slug: 'm12-grid-string-dp', moduleId: 'm12', title: 'Grid and String DP', summary: 'Fill 2D tables for paths, costs, and edit operations, then roll rows to save memory.',
    minutes: 70,
    objectives: ['Solve counting and min-cost grid path problems.', 'Build the Edit Distance table and explain each operation.', 'Reduce 2D DP space to O(n) with rolling rows.'],
    beginner: [
      'Grid DP defines a state at each cell (r, c). For paths moving only right and down, dp[r][c] counts paths to that cell: it equals the sum of paths from above and from the left. The first row and first column have exactly one path each, so they are initialised to 1. For minimum path sum, replace sum with min and add the cell’s cost.',
      'For a grid with obstacles, set dp[r][c] = 0 when the cell is blocked. For the top-left cell, return 0 if it is blocked. Otherwise the same recurrence applies. With obstacles, the base row and column need care: once a blocked cell breaks the only path along an edge, later cells on that edge have 0 paths.',
      'Edit Distance measures the minimum number of single-character insertions, deletions, or replacements needed to turn word1 into word2. Let dp[i][j] be the answer for the first i characters of word1 and the first j characters of word2. Base cases: transforming a prefix into an empty string costs its length, so dp[i][0] = i and dp[0][j] = j. If the current characters match, dp[i][j] = dp[i-1][j-1]. Otherwise take 1 + the minimum of three costs: delete (dp[i-1][j]), insert (dp[i][j-1]), or replace (dp[i-1][j-1]).',
      'Memory optimisation: row i depends only on row i - 1 and on the current row’s left neighbour. Keep a `prev` row and build a `current` row left to right. This reduces O(m·n) space to O(n), where n is the shorter string’s length if you swap the strings.',
    ],
    analogy: { title: 'Crossing a city grid', text: 'To count routes to a corner, add the routes arriving from the street above and the street to the left. To find the cheapest route, take the cheaper of those two options and add the toll for the current corner. Edit distance is like aligning two written words and paying for gaps or mismatched letters.' },
    visual: { caption: 'Edit Distance between "cat" and "cut".', steps: [{ label: 'Base row', text: 'dp[0] = [0, 1, 2, 3] for prefixes of "cut".' }, { label: 'Row c', text: 'c vs c matches → 0; c vs u mismatch → 1; c vs t mismatch → 2. Row: [1, 0, 1, 2].' }, { label: 'Row ca', text: 'a vs c → 1; a vs u → 2 (take min + 1); a vs t → 2. Row: [2, 1, 1, 2].' }, { label: 'Row cat', text: 't vs c → 2; t vs u → 2; t vs t matches → dp[2][2] = 1. Row: [3, 2, 2, 1].' }, { label: 'Answer', text: 'dp[3][3] = 1: replace "a" with "u".' }] },
    walkthrough: [
      { title: 'Count paths with obstacles', text: 'Create dp as rows × cols of zeros. For r from 0 to rows-1, c from 0 to cols-1: if blocked, leave 0. Else if r == 0 and c == 0, set 1. Else add dp[r-1][c] when r > 0 and dp[r][c-1] when c > 0.' },
      { title: 'Minimum path sum', text: 'Row 0: dp[0][c] = dp[0][c-1] + grid[0][c]. Column 0: dp[r][0] = dp[r-1][0] + grid[r][0]. Every other cell: grid[r][c] + min(dp[r-1][c], dp[r][c-1]).' },
      { title: 'Edit distance rolling rows', text: 'Start `prev = range(n + 1)`. For each character c1 in word1, create `current = [i] + [0] * n`. For j, c2 in enumerate(word2, 1): if equal, current[j] = prev[j-1]; else current[j] = 1 + min(prev[j], current[j-1], prev[j-1]). After the row, set prev = current. Return prev[n].' },
    ],
    code: { title: 'Edit distance with one rolling row', code: `def min_distance(word1: str, word2: str) -> int:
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
`, lineByLine: [{ line: 'prev = list(range(n + 1))', explain: 'Row 0: turning an empty prefix of word1 into prefix word2[:j] needs j insertions.' }, { line: 'current = [i] + [0] * n', explain: 'Column 0 of this row: deleting i characters from word1[:i] to get an empty string.' }, { line: 'if word1[i - 1] == word2[j - 1]:', explain: 'The current characters match, so no new operation is needed; use the diagonal value.' }, { line: '1 + min(prev[j], current[j - 1], prev[j - 1])', explain: 'Delete word1[i-1] (above), insert word2[j-1] (left), or replace (diagonal). Take the cheapest plus one.' }, { line: 'prev = current', explain: 'The finished row becomes the previous row for the next character.' }, { line: 'return prev[n]', explain: 'After all rows, the last cell is the answer for both full strings.' }] },
    complexity: { time: 'O(rows × cols) for grid DP, O(m · n) for edit distance', timeWhy: 'Each state is filled once from a constant number of neighbours.', space: 'O(n) with rolling rows, O(rows × cols) for the full table', spaceWhy: 'Each row only needs the previous row and the left cell of the current row.' },
    mistakes: ['Forgetting base-case initialisation of the first row and column.', 'With obstacles, setting the top-left base without checking whether the start itself is blocked.', 'In Edit Distance, using the diagonal value on a mismatch (that would ignore the cost of replacement).', 'Rolling rows without resetting `current` for each new row, which leaks old values.'],
    recognize: { when: 'Use grid DP when a state is naturally a cell and moves go right/down or to a few neighbours. Use string DP when comparing prefixes of two sequences with insert/delete/replace operations.', signals: ['“Unique paths”, “minimum path sum”, “triangle”', '“Edit distance”, “one edit apart”, “delete operations”', '“Wildcard/regular expression matching” with two strings', 'State needs both a row and a column index'], avoid: 'Do not use grid DP when moves can go in all four directions without an order; that is usually BFS or DFS with memoisation on a DAG. Do not allocate the full table if only lengths are needed; rolling rows are simpler and use less memory.' },
    quiz: m12l4Quiz,
    exercises: [
      ex({ id: 'm12-grid-e1', title: 'Unique paths', prompt: 'A robot starts at the top-left of an m×n grid and can move only right or down. Return the number of distinct paths to the bottom-right cell.', method: 'unique_paths', signature: 'self, m: int, n: int', argTypes: ['int', 'int'], solution: `class Solution:
    def unique_paths(self, m: int, n: int) -> int:
        row = [1] * n
        for _ in range(1, m):
            for j in range(1, n):
                row[j] += row[j - 1]
        return row[-1]
`, hints: ['One row is enough: row[j] starts as paths from above.', 'Add the left value row[j-1] while scanning left to right.', 'The first row and column all have one path.'], tests: [t('three by seven', [3, 7], 28), t('three by two', [3, 2], 3), t('one by one', [1, 1], 1), t('one row', [1, 5], 1)] }),
      ex({ id: 'm12-grid-e2', title: 'Minimum path sum', prompt: 'Given a non-negative m×n `grid`, return the minimum sum of numbers along a path from top-left to bottom-right moving only right or down.', method: 'min_path_sum', signature: 'self, grid: list[list[int]]', argTypes: ['int[][]'], solution: `class Solution:
    def min_path_sum(self, grid: list[list[int]]) -> int:
        row = grid[0][:]
        for j in range(1, len(row)):
            row[j] += row[j - 1]
        for r in range(1, len(grid)):
            row[0] += grid[r][0]
            for c in range(1, len(row)):
                row[c] = min(row[c], row[c - 1]) + grid[r][c]
        return row[-1]
`, hints: ['Initialise the row with the first row’s prefix sums.', 'For each later row, update the first column with the sum from above.', 'row[c] is from above before the update; row[c-1] is from the left after its update.'], tests: [t('classic', [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]], 7), t('two by two', [[[1, 2], [3, 4]]], 7), t('single', [[[5]]], 5), t('one row', [[[1, 2, 3]]], 6)] }),
    ],
    practice: [{ problemId: 72, note: 'Write the full table first, then compress to rolling rows.' }, { problemId: 62, note: 'Use the recurrence dp[r][c] = dp[r-1][c] + dp[r][c-1].' }, { problemId: 300, note: 'Subsequence DP is usually 1D; compare the state design with grid DP.' }],
    finalAssessment: final(m12l4Quiz, [q('m12-grid-f1', 'm12', 'm12-grid-string-dp', 'What is the base value dp[0][j] in Edit Distance?', ['j (j insertions)', '0', 'i', '1'], 0, 'To turn an empty prefix into a prefix of length j, insert all j characters.'), q('m12-grid-f2', 'm12', 'm12-grid-string-dp', 'If a grid cell is blocked in Unique Paths II, what should its path count be?', ['0', '1', 'The sum of its neighbours', 'Infinity'], 0, 'No path can pass through a blocked cell, so it contributes zero paths.')]),
  }),

  lesson({
    slug: 'm12-interval-dp-space', moduleId: 'm12', title: 'Interval DP and Space Optimisation', summary: 'Split a range by the last operation and compress DP memory safely.',
    minutes: 75,
    objectives: ['Define interval states and fill them by increasing length.', 'Solve Burst Balloons by choosing the last burst.', 'Apply rolling arrays, 1D compression, and parent-free reconstruction.'],
    beginner: [
      'Interval DP is used when the answer for a range [left, right] depends on splitting that range into two smaller ranges at a chosen point k. The state is dp[left][right], and the transition takes a min or max over all split points. Because each subrange is shorter, fill intervals by increasing length.',
      'Burst Balloons asks for the maximum coins from bursting all balloons, where bursting balloon i earns nums[left] × nums[i] × nums[right] using its current neighbours. The trick is to choose which balloon is burst last in an interval. If k is last in the open interval (left, right), its neighbours at that moment are exactly the boundary balloons at left and right. So gain = nums[left] × nums[k] × nums[right], plus the best for (left, k) and (k, right). Pad the array with 1 at both ends to represent outside boundaries.',
      'The interval (left, right) is open: dp[left][right] is the best coins from bursting all balloons strictly between left and right. For length from 1 to n, left from 1 to n - length + 1, right = left + length - 1. Try each k from left to right as the last balloon burst in this interval. The answer is dp[1][n] on the padded array, which means all original balloons between the two sentinel 1s.',
      'Space optimisation techniques: rolling rows when dp[i] depends only on dp[i-1]; two arrays when interval DP depends on dp[left+1][right] and dp[left][right-1]; or in-place updates with the right iteration order. For counting palindromic subsequences, a single 1D array updated from right to left can replace the table. Only apply compression after the full recurrence is correct.',
    ],
    analogy: { title: 'Breaking open a piñata chain', text: 'Think of choosing which balloon is left until the very end. When every other balloon in a range is gone, only the balloons at the range’s edges remain as its neighbours. That makes the final burst’s reward fixed, and the left and right subranges independent.' },
    visual: { caption: 'Burst Balloons [3, 1, 5, 8], padded to [1, 3, 1, 5, 8, 1].', steps: [{ label: 'Length 1', text: 'dp[1][1] = 1×3×1 = 3. dp[2][2] = 3×1×5 = 15. dp[3][3] = 1×5×8 = 40. dp[4][4] = 5×8×1 = 40.' }, { label: 'Length 2', text: 'dp[1][2]: k=1 → 1×3×5 + dp[2][2] = 15+15=30; k=2 → 1×1×5 + dp[1][1] = 5+3=8 → 30.' }, { label: 'Length 3', text: 'dp[1][3] considers last burst k=1,2,3 using shorter ranges and boundaries 1 and 8.' }, { label: 'Full interval', text: 'dp[1][4] chooses last burst. Choosing k=4 (balloon 8) last gives 1×8×1 + dp[1][3].' }, { label: 'Answer', text: 'The maximum is 167 coins.' }] },
    walkthrough: [
      { title: 'Pad and define state', text: 'Create arr = [1] + nums + [1]. Let dp[left][right] be the best coins for bursting all balloons strictly between indices left and right in arr. Base case: an empty interval has 0 coins.' },
      { title: 'Fill by increasing length', text: 'For length from 1 to n, for left from 1 to n - length + 1, right = left + length - 1. For k from left to right: gain = arr[left-1] * arr[k] * arr[right+1] + dp[left][k-1] + dp[k+1][right]. Keep the maximum. Use a full table first for clarity.' },
      { title: 'Optimise space', text: 'After the table solution is verified, reduce memory. For Palindrome DP, use a 1D array `dp[j]` for interval [i, j], holding the previous row (i + 1) and current left value in temporaries. Update j from left to right while i decreases. Always state what the old and new values mean.' },
    ],
    code: { title: 'Burst Balloons, interval DP', code: `def max_coins(nums: list[int]) -> int:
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
`, lineByLine: [{ line: 'arr = [1] + nums + [1]', explain: 'Sentinel balloons with value 1 represent the outside boundaries. They are never burst.' }, { line: 'dp = [[0] * (n + 2) for _ in range(n + 2)]', explain: 'The extra room allows indices k - 1 and k + 1 to refer to empty intervals without special cases.' }, { line: 'for length in range(1, n + 1):', explain: 'Shorter intervals must be computed first because a longer interval depends on them.' }, { line: 'right = left + length - 1', explain: 'The inclusive right end of the current original-balloon range.' }, { line: 'gain = arr[left - 1] * arr[k] * arr[right + 1] + dp[left][k - 1] + dp[k + 1][right]', explain: 'k is the last balloon burst in this range. Its current neighbours are the boundaries left - 1 and right + 1. The two sides are already solved.' }, { line: 'return dp[1][n] if n else 0', explain: 'dp[1][n] covers all original balloons between the two sentinels. Empty input returns 0.' }] },
    complexity: { time: 'O(n³)', timeWhy: 'There are O(n²) intervals and each tries O(n) split points.', space: 'O(n²) for the full table; optimisable to O(n) in problems whose recurrence only needs the previous row or column', spaceWhy: 'The table stores one value per interval.' },
    mistakes: ['Using the original neighbours instead of the interval boundaries; that is the key insight of choosing the last burst.', 'Forgetting the sentinel 1s and then mishandling balloons at the two ends.', 'Filling by decreasing interval length so longer subproblems are not ready.', 'Compressing memory before the full-table recurrence is correct; it becomes very hard to debug.'],
    recognize: { when: 'Use interval DP when a decision splits a range into left and right independent parts, or when the score depends on boundaries after removing interior elements. Also look for “burst balloons”, “remove boxes”, “strange printer”, “palindromic partition”.', signals: ['A range [i, j] and a choice of split point k', 'Removing elements changes neighbours', '“Minimum cost to merge / triangulate / burst”', 'Palindrome checks on substrings with two ends'], avoid: 'Do not use interval DP for problems without an order-preserving range structure. Do not force O(n) space compression if O(n²) fits the constraints; clarity matters.' },
    quiz: m12l5Quiz,
    exercises: [
      ex({ id: 'm12-interval-e1', title: 'Longest palindromic subsequence', prompt: 'Return the length of the longest palindromic subsequence of `s`. A subsequence keeps order but may skip characters.', method: 'longest_palindromic_subsequence', signature: 'self, s: str', argTypes: ['string'], solution: `class Solution:
    def longest_palindromic_subsequence(self, s: str) -> int:
        n = len(s)
        if n == 0:
            return 0
        dp = [[0] * n for _ in range(n)]
        for i in range(n - 1, -1, -1):
            dp[i][i] = 1
            for j in range(i + 1, n):
                if s[i] == s[j]:
                    dp[i][j] = 2 + (dp[i + 1][j - 1] if i + 1 <= j - 1 else 0)
                else:
                    dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
        return dp[0][n - 1]
`, hints: ['dp[i][j] is the LPS length in s[i..j].', 'If s[i] == s[j], match them and solve the inside.', 'Otherwise drop the left or right character and take the max.'], tests: [t('classic', ['bbbab'], 4), t('second', ['cbbd'], 2), t('single', ['a'], 1), t('empty', [''], 0)] }),
      ex({ id: 'm12-interval-e2', title: 'Minimum insertions to make a palindrome', prompt: 'Return the minimum number of character insertions needed to make `s` a palindrome.', method: 'min_insertions', signature: 'self, s: str', argTypes: ['string'], solution: `class Solution:
    def min_insertions(self, s: str) -> int:
        n = len(s)
        if n == 0:
            return 0
        dp = [[0] * n for _ in range(n)]
        for i in range(n - 1, -1, -1):
            dp[i][i] = 1
            for j in range(i + 1, n):
                if s[i] == s[j]:
                    dp[i][j] = 2 + (dp[i + 1][j - 1] if i + 1 <= j - 1 else 0)
                else:
                    dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
        return n - dp[0][n - 1]
`, hints: ['Find the longest palindromic subsequence length L.', 'Characters already in that palindrome need no partner.', 'Each remaining character needs one insertion, so the answer is n - L.'], tests: [t('mbadm', ['mbadm'], 2), t('leetcode', ['leetcode'], 5), t('single', ['a'], 0), t('empty', [''], 0)] }),
    ],
    practice: [{ problemId: 312, note: 'Pad with sentinels and try each balloon as the last one burst.' }, { problemId: 72, note: 'Edit distance shows rolling-row space optimisation.' }, { problemId: 1143, note: 'Compare LCS with LPS: LPS(s) = LCS(s, reverse(s)).' }],
    finalAssessment: final(m12l5Quiz, [q('m12-interval-f1', 'm12', 'm12-interval-dp-space', 'In Burst Balloons, what are the neighbours of balloon k when it is burst last in the open interval (left, right)?', ['The balloons at indices left and right (the boundaries)', 'The original immediate neighbours from the input', 'The first and last balloons of the whole array', 'There are no neighbours'], 0, 'Everything strictly between the boundaries is already gone, so only the boundary balloons remain.'), q('m12-interval-f2', 'm12', 'm12-interval-dp-space', 'What is the space cost of rolling-row optimisation for a table with m rows and n columns?', ['O(n)', 'O(mn)', 'O(m + n)', 'O(1)'], 0, 'Only the previous row and the current row of length n are kept.')]),
  }),

  lesson({
    slug: 'm13-tries', moduleId: 'm13', title: 'Tries and Prefix Trees', summary: 'Store words in a tree of characters for fast prefix search, wildcard lookup, and pruning.',
    minutes: 70,
    objectives: ['Implement Trie with insert, search, and startsWith.', 'Support wildcard search with DFS.', 'Combine a trie with grid DFS for Word Search II.'],
    beginner: [
      'A trie (prefix tree) stores strings character by character. The root represents the empty prefix. Each edge is labelled with one character, and following a path from the root spells a prefix. A node may be the end of a complete word; store an `end` flag for that.',
      'Each node has up to 26 children for lowercase letters, so a dictionary of children works well for any alphabet. Inserting walks the word and creates missing nodes, then marks the final node as an end. Search follows the word; it returns True only if the path exists and the final node is marked as an end. startsWith only checks that the path exists, regardless of the end flag.',
      'Tries shine when many strings share prefixes, when you need prefix queries, or when a search explores choices and can be pruned as soon as no word continues along the current path. A hash set answers full-word lookup in O(1) average but knows nothing about prefixes. For wildcard queries such as “.ad”, a trie lets you branch over all children at “.” and recurse for the remaining characters.',
      'For Word Search II on a board, build a trie of all words. Run DFS from every board cell while moving down the trie. Once a trie node has no children, stop; this prunes many paths early. When you reach a node marked as an end, record the word. Remove duplicate words using a set, or mark the word as collected and clear its end flag.',
    ],
    analogy: { title: 'A library catalogue by first letters', text: 'Books are shelved by a tree of letters: “c” leads to “ca”, then “cat”, “car”, and so on. Finding every word that begins with “ca” means walking to the “ca” shelf and reading everything below it, without scanning all books. A wildcard like “c.r” checks every second letter branch under “c”.' },
    visual: { caption: 'Trie for "cat", "car", "dog".', steps: [{ label: 'Insert "cat"', text: 'root → c → a → t (end).' }, { label: 'Insert "car"', text: 'Follow c → a, then add r (end). "ca" is shared.' }, { label: 'Insert "dog"', text: 'Add d → o → g (end).' }, { label: 'search("ca")', text: 'Path exists, but "ca" is not marked as an end → False.' }, { label: 'startsWith("ca")', text: 'Path exists → True. "car" follows c → a → r and ends at an end node → True.' }] },
    walkthrough: [
      { title: 'Insert', text: 'Start at root. For each character, move to the child if it exists or create a new empty node. After the last character, set `node[END] = True`.' },
      { title: 'Search and startsWith', text: 'Walk the characters from the root. If a child is missing at any point, return False. For search, return True only if END is present at the final node. For startsWith, return True once the whole prefix path exists.' },
      { title: 'Wildcard search', text: 'Recursive `dfs(node, index)`: if index == len(word), return END in node. If word[index] == ".", return True if any child (excluding END) makes the rest match. Otherwise follow the specific child. Memoise by (node id, index) if needed.' },
    ],
    code: { title: 'Trie implementation', code: `class Trie:
    END = "#"

    def __init__(self):
        self.root: dict = {}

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

    def starts_with(self, prefix: str) -> bool:
        return self._walk(prefix) is not None
`, lineByLine: [{ line: 'END = "#"', explain: 'A sentinel key marks the end of a word. A separate key cannot collide with real characters.' }, { line: 'node = node.setdefault(char, {})', explain: 'Moves to an existing child or creates an empty child dictionary in one step.' }, { line: 'node[self.END] = True', explain: 'Marks that the full word ends at this node. The same node may also have children for longer words.' }, { line: 'if char not in node: return None', explain: 'A missing edge means the prefix does not exist. No word with that prefix is stored.' }, { line: 'return node is not None and self.END in node', explain: 'Search requires both a complete path and an end marker. A prefix alone is not a word.' }, { line: 'return self._walk(prefix) is not None', explain: 'startsWith only needs the path to exist, so an end marker is not required.' }] },
    complexity: { time: 'O(L) insert/search/startsWith for word length L', timeWhy: 'Each operation visits at most one node per character. Building a trie of total length T costs O(T).', space: 'O(total characters stored) worst case, less when words share prefixes', spaceWhy: 'Each distinct prefix is one node with a dictionary of children. Shared prefixes are stored once.' },
    mistakes: ['Marking every node on the inserted path as an end, which makes prefixes look like full words.', 'Using a single `end` flag without clearing or checking child existence, causing wildcard DFS to treat a word as a child.', 'Forgetting to reset shared state in multi-word trie DFS, causing stale results.', 'Assuming trie lookup is always faster than a hash set. It is O(L) versus average O(L) hashing of the whole word; tries win on prefixes and pruning, not raw lookup.'],
    recognize: { when: 'Use a trie for prefix search, autocomplete, word dictionaries, wildcard matching, and multi-word grid search with pruning. Consider it when many strings share prefixes or when you must check whether any word starts with a path.', signals: ['“Search word”, “startsWith”, “prefix”', '“Design a dictionary with wildcards”', '“Word Search II” — find all words from a board', '“Longest common prefix”, “replace words by shortest root”'], avoid: 'Do not use a trie when you only need a few exact lookups and memory is tight; hash sets are simpler. Do not use a trie for numeric range queries; use sorted structures or segment trees.' },
    quiz: m13l1Quiz,
    exercises: [
      designExercise({ id: 'm13-trie-e1', title: 'Implement a trie', prompt: 'Implement `Trie` with `insert(word)`, `search(word)`, and `startsWith(prefix)`. Use the operation names exactly as given.', className: 'Trie', argTypes: [], starter: `class Trie:
    def __init__(self):
        # TODO: create the root node
        pass

    def insert(self, word: str) -> None:
        pass

    def search(self, word: str) -> bool:
        return False

    def startsWith(self, prefix: str) -> bool:
        return False
`, solution: `class Trie:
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
`, hints: ['Each node is a dictionary of children plus an end marker.', 'Walk the characters in insert and create missing nodes.', 'Search checks the path and the end marker; startsWith checks only the path.'], tests: [t('standard', [['Trie', 'insert', 'search', 'search', 'startsWith', 'insert', 'search'], [[], ['apple'], ['apple'], ['app'], ['app'], ['app'], ['app']]], [null, null, true, false, true, null, true]), t('prefix is not word', [['Trie', 'insert', 'search', 'search'], [[], ['cat'], ['ca'], ['cat']]], [null, null, false, true])] }),
      designExercise({ id: 'm13-trie-e2', title: 'Wildcard word dictionary', prompt: 'Implement `WordDictionary` with `addWord(word)` and `search(word)`. In `search`, a dot `.` matches any single letter. Use the operation names exactly as given.', className: 'WordDictionary', argTypes: [], starter: `class WordDictionary:
    def __init__(self):
        # TODO
        pass

    def addWord(self, word: str) -> None:
        pass

    def search(self, word: str) -> bool:
        return False
`, solution: `class WordDictionary:
    END = "#"

    def __init__(self):
        self.root = {}

    def addWord(self, word: str) -> None:
        node = self.root
        for char in word:
            node = node.setdefault(char, {})
        node[self.END] = True

    def search(self, word: str) -> bool:
        def dfs(node, index: int) -> bool:
            if index == len(word):
                return self.END in node
            char = word[index]
            if char == ".":
                return any(key != self.END and dfs(child, index + 1)
                           for key, child in node.items())
            return char in node and dfs(node[char], index + 1)
        return dfs(self.root, 0)
`, hints: ['Reuse the trie structure from the first exercise.', 'When the character is ".", try every child except the END sentinel.', 'At the end of the word, check for the END marker.'], tests: [t('standard', [['WordDictionary', 'addWord', 'addWord', 'addWord', 'search', 'search', 'search', 'search'], [[], ['bad'], ['dad'], ['mad'], ['pad'], ['bad'], ['.ad'], ['b..']]], [null, null, null, null, false, true, true, true]), t('dot inside', [['WordDictionary', 'addWord', 'search', 'search'], [[], ['cat'], ['c.t'], ['c.']]], [null, null, true, false])] }),
    ],
    practice: [{ problemId: 208, note: 'Implement insert, search, and startsWith with a dictionary of child nodes.' }, { problemId: 212, note: 'Build a trie of words, then DFS the board; prune when the current trie node has no children.' }, { problemId: 79, note: 'Word Search is the single-word version; compare it with the trie-pruned multi-word version.' }],
    finalAssessment: final(m13l1Quiz, [q('m13-trie-f1', 'm13', 'm13-tries', 'What is the time cost of inserting a word of length L into a trie?', ['O(L)', 'O(L²)', 'O(26^L)', 'O(log L)'], 0, 'One node is visited or created per character.'), q('m13-trie-f2', 'm13', 'm13-tries', 'In Word Search II, why is a trie better than checking each word separately with DFS?', ['DFS follows shared prefixes once and prunes as soon as no word continues', 'A trie sorts the board', 'A trie avoids recursion', 'It reduces the number of board cells'], 0, 'Shared prefixes are explored together, avoiding repeated work for words with the same beginning.'), q('m13-trie-f3', 'm13', 'm13-tries', 'A trie stores only the word "apple". What does search("app") return?', ['False, because the node after "app" is not marked as an end of word', 'True, because the path for "app" exists', 'An error, because "app" is not a complete word', 'True, but only after inserting "app" again'], 0, 'A path can exist for a prefix. Only the end flag makes it a complete word.'), q('m13-trie-f4', 'm13', 'm13-tries', 'A trie stores only the word "apple". What does startsWith("app") return?', ['True, because the path for the prefix exists', 'False, because "app" is not a full word', 'False, because the node has children', 'Only true after a full search of every child'], 0, 'startsWith checks only that every character of the prefix has a matching edge.'), q('m13-trie-f5', 'm13', 'm13-tries', 'What is the average time to search for a word of length L in a trie that holds n words?', ['O(L), independent of how many words are stored', 'O(n), because every word must be compared', 'O(n · L)', 'O(L log n)'], 0, 'You follow one dictionary lookup per character; the other words are never visited.'), q('m13-trie-f6', 'm13', 'm13-tries', 'How does a wildcard "." search in a trie handle a dot character?', ['Try every existing child of the current node and recurse on the rest of the pattern', 'Return False immediately, because a dot is not a letter', 'Jump straight to the end-of-word flag', 'Restart the search from the root for each child in sequence'], 0, 'A dot matches any single letter, so every child is a possible next step and the remaining pattern must match from each one.')]),
  }),

  lesson({
    slug: 'm14-bit-manipulation', moduleId: 'm14', title: 'Bit Manipulation', summary: 'Read, set, clear, and combine bits with masks and shifts.',
    minutes: 70,
    objectives: ['Represent integers in binary and use two’s-complement intuition.', 'Apply AND, OR, XOR, and shifts to mask bits.', 'Solve parity, missing-number, and counting-bit problems.'],
    beginner: [
      'Integers are stored as bits. In Python, non-negative integers behave like arbitrary-length binary numbers. For example, 13 is 1101₂ = 8 + 4 + 0 + 1. A right shift `x >> 1` divides by 2 and drops the remainder; a left shift `x << k` multiplies by 2^k. In Python, right shift of a negative number keeps the sign, unlike in fixed-width languages.',
      'Bitwise operators work on each bit position: AND (`&`) is 1 only when both bits are 1; OR (`|`) is 1 when at least one is 1; XOR (`^`) is 1 when the bits differ; NOT (`~x`) flips bits, and in Python equals `-x - 1`. A mask is an integer with 1s in chosen positions. `x & mask` keeps only masked bits; `x | mask` sets them; `x ^ mask` toggles them.',
      'Common tools: test bit k with `(x >> k) & 1` or `x & (1 << k)`. Set bit k with `x | (1 << k)`. Clear bit k with `x & ~(1 << k)`. Toggle bit k with `x ^ (1 << k)`. `x & (x - 1)` clears the lowest set bit, and `x & -x` isolates it. These operations are O(1) for machine-sized integers, or O(number of words) for very large Python ints.',
      'XOR has useful cancellation properties: `a ^ a = 0`, `a ^ 0 = a`, and XOR is commutative and associative. If every value appears twice except one, XORing all values leaves the unique one. For counting bits from 0 to n, `dp[i] = dp[i >> 1] + (i & 1)` splits off the lowest bit.',
    ],
    analogy: { title: 'Rows of light switches', text: 'A bitmask is a row of switches. AND checks which switches are on in both rows. OR turns on any switch that is on in either row. XOR flips a switch when exactly one row has it on. A shift slides the whole row left or right, inserting zeros.' },
    visual: { caption: 'Bit operations on x = 10 (1010₂).', steps: [{ label: 'Test bit 1', text: '10 & (1 << 1) = 1010 & 0010 = 0010 → bit 1 is set (nonzero).' }, { label: 'Set bit 0', text: '10 | (1 << 0) = 1010 | 0001 = 1011 = 11.' }, { label: 'Clear bit 3', text: '11 & ~(1 << 3) = 1011 & 0111 = 0011 = 3.' }, { label: 'Toggle bit 1', text: '3 ^ (1 << 1) = 0011 ^ 0010 = 0001 = 1.' }, { label: 'Clear lowest set bit', text: 'For 12 (1100₂), 12 & 11 = 1100 & 1011 = 1000 = 8. Lowest set bit cleared.' }] },
    walkthrough: [
      { title: 'Single Number', text: 'Start `result = 0`. XOR every value: `result ^= value`. Pairs cancel to 0 and the unique value remains.' },
      { title: 'Counting 1 bits', text: 'While n > 0, add `n & 1` to a count and shift `n >>= 1`. Or repeatedly do `n &= n - 1` and count, which runs once per set bit.' },
      { title: 'Counting Bits 0..n', text: 'Allocate dp of length n + 1 with dp[0] = 0. For i from 1 to n, dp[i] = dp[i >> 1] + (i & 1). Shifting removes the lowest bit, and i & 1 adds whether that bit was 1.' },
    ],
    code: { title: 'Counting bits for every number from 0 to n', code: `def count_bits(n: int) -> list[int]:
    dp = [0] * (n + 1)
    for value in range(1, n + 1):
        dp[value] = dp[value >> 1] + (value & 1)
    return dp
`, lineByLine: [{ line: 'dp = [0] * (n + 1)', explain: 'dp[i] will hold the number of 1 bits in i. dp[0] is already 0.' }, { line: 'for value in range(1, n + 1):', explain: 'Fills each value once, in increasing order so value >> 1 is already computed.' }, { line: 'dp[value >> 1]', explain: 'The number of set bits in value without its lowest bit. Shifting right drops that bit.' }, { line: '(value & 1)', explain: 'The lowest bit: 1 if value is odd, 0 if even.' }, { line: 'return dp', explain: 'The whole array is the requested answer.' }] },
    complexity: { time: 'O(n) for Counting Bits, O(log n) for Hamming weight, O(n) for Single Number', timeWhy: 'Each number 1..n is processed once. Hamming weight loops over the bits of n, or over set bits with n & (n - 1).', space: 'O(n) for Counting Bits, O(1) for parity and single-number scans', spaceWhy: 'The output array holds n + 1 counts. Other bit tricks use a few integers.' },
    mistakes: ['Confusing `&` with logical `and`. Bitwise AND has higher precedence than comparisons in Python; use parentheses.', 'Assuming fixed 32-bit overflow in Python. Python integers have arbitrary precision; mask with `& 0xFFFFFFFF` only if a problem explicitly requires fixed width.', 'Using XOR to find a unique value when other values appear three times; XOR does not cancel triples.', 'Forgetting that right shift on a negative Python integer keeps the sign and behaves like floor division by 2.'],
    recognize: { when: 'Use bits when the input domain is small enough for subsets as masks, when pairs cancel, when only parity or counts of bits matter, or when a problem asks for O(1) extra space with integers.', signals: ['“Every element appears twice except one” → XOR', '“Subsets” with n ≤ 20 → iterate masks from 0 to (1 << n) - 1', '“Counting bits”, “power of two”, “single number”', '“Without extra space” on integers', 'Set operations on small universes'], avoid: 'Do not use bit tricks if they make the code harder to understand and there is no performance need. Do not use XOR cancellation for values that appear three times. Do not assume bit operations are O(1) for enormous Python ints; their cost depends on the number of machine words.' },
    quiz: m14l1Quiz,
    exercises: [
      ex({ id: 'm14-bit-e1', title: 'Single number', prompt: 'Every value in `nums` appears twice except one, which appears once. Return that value in O(n) time and O(1) extra space.', method: 'single_number', signature: 'self, nums: list[int]', argTypes: ['int[]'], solution: `class Solution:
    def single_number(self, nums: list[int]) -> int:
        result = 0
        for value in nums:
            result ^= value
        return result
`, hints: ['XOR is commutative and associative.', 'A value XORed with itself gives 0.', 'Start at 0 and XOR everything.'], tests: [t('basic', [[2, 2, 1]], 1), t('second', [[4, 1, 2, 1, 2]], 4), t('single', [[7]], 7), t('negatives', [[-3, 5, 5]], -3)] }),
      ex({ id: 'm14-bit-e2', title: 'Number of 1 bits', prompt: 'Return the number of set bits (1s) in the binary representation of non-negative integer `n`.', method: 'hamming_weight', signature: 'self, n: int', argTypes: ['int'], solution: `class Solution:
    def hamming_weight(self, n: int) -> int:
        count = 0
        while n:
            n &= n - 1
            count += 1
        return count
`, hints: ['n & (n - 1) clears the lowest set bit.', 'Count how many times you can do that before n becomes 0.', 'n = 0 returns 0.'], tests: [t('eleven', [11], 3), t('power of two', [128], 1), t('zero', [0], 0), t('all bits', [15], 4)] }),
    ],
    practice: [{ problemId: 136, note: 'XOR all values. Pairs cancel; the remaining value is the answer.' }, { problemId: 338, note: 'Use dp[i] = dp[i >> 1] + (i & 1).' }, { problemId: 268, note: 'XOR all indices 0..n with all values; the missing number remains. Or use the sum formula.' }],
    finalAssessment: final(m14l1Quiz, [q('m14-bit-f1', 'm14', 'm14-bit-manipulation', 'What is 12 & 10 in binary?', ['8 (1000)', '14 (1110)', '6 (0110)', '2 (0010)'], 0, '1100 & 1010 = 1000 = 8.'), q('m14-bit-f2', 'm14', 'm14-bit-manipulation', 'How many iterations does `while n: n &= n - 1` run?', ['The number of set bits in n', 'The bit length of n', 'Always 32', 'n times'], 0, 'Each iteration removes exactly one set bit.'), q('m14-bit-f3', 'm14', 'm14-bit-manipulation', 'What does the expression `x & (x - 1)` do to a positive integer x?', ['Clears the lowest set bit of x', 'Sets the lowest unset bit of x', 'Reverses the bits of x', 'Divides x by two'], 0, 'Subtracting one borrows through the lowest set bit, so AND clears that bit.'), q('m14-bit-f4', 'm14', 'm14-bit-manipulation', 'Which expression reads bit i (counting from 0 on the right) of an integer n?', ['(n >> i) & 1', 'n & (1 << (i + 1))', 'n | (1 << i)', 'n >> (i + 1)'], 0, 'Shifting right by i puts bit i in the units place, and AND with 1 isolates it.'), q('m14-bit-f5', 'm14', 'm14-bit-manipulation', 'What is the value of `x ^ x` for any integer x?', ['0, because every bit is XORed with itself', '1', 'x', '2x'], 0, 'A bit equal to itself gives 0 in XOR, so every bit clears.'), q('m14-bit-f6', 'm14', 'm14-bit-manipulation', 'Which statement sets bit i of a mask without changing its other bits?', ['mask |= 1 << i', 'mask &= ~(1 << i)', 'mask ^= 1 << i', 'mask = 1 << i'], 0, 'OR with a single 1 bit turns that bit on and leaves every other bit unchanged.')]),
  }),

  lesson({
    slug: 'm15-dsu-segment-fenwick', moduleId: 'm15', title: 'Segment Trees, Fenwick Trees, and Advanced DSU', summary: 'Answer range queries and point updates in O(log n), and extend union-find to weighted and offline problems.',
    minutes: 80,
    objectives: ['Explain when a segment tree or Fenwick tree beats a prefix array.', 'Implement an iterative segment tree for range sums and point updates.', 'Implement a Fenwick tree and describe advanced DSU uses.'],
    beginner: [
      'A prefix-sum array answers static range-sum queries in O(1), but a point update forces O(n) rebuilding. A segment tree stores aggregates over ranges in a binary tree. Leaves are array elements; each internal node stores the sum (or min, max, GCD) of its children. Both a point update and a range query touch O(log n) nodes.',
      'An iterative segment tree stores leaves at indices n..2n-1 in an array of size 2n. The parent of i is i // 2, so node i holds the merge of 2i and 2i+1. To update position p, set tree[n + p] = value, then walk upward recomputing parents. To query [left, right] inclusive, move left to n + left and right to n + right, add nodes as the boundaries cross, then move both up one level. The order matters for non-commutative operations, but sum and min are easy.',
      'A Fenwick tree (binary indexed tree) is a smaller structure for prefix sums with point updates. It stores partial sums in an array bit[1..n]. To add delta at 0-based index p, start i = p + 1 and while i ≤ n do bit[i] += delta; i += i & -i. To get the sum of the first k elements, start s = 0 and while k > 0 do s += bit[k]; k -= k & -k. Both loops take O(log n). A range sum is prefix(right + 1) - prefix(left).',
      'Advanced DSU uses the parent/rank structure from Module 9 with extra data per set. Weighted DSU stores a weight or potential from each node to its parent, letting you answer “by how much do these two values differ?” when merging relationships. Offline DSU sorts queries or edges so you can add connections in a useful order, such as processing edges from smallest weight for Kruskal’s MST or answering connectivity queries as thresholds increase.',
    ],
    analogy: { title: 'A scoreboard with summaries', text: 'A prefix array is a running total written at each seat. If someone changes a score, every later total is stale. A segment tree writes the total for every seating block: row totals, half-row totals. Changing one seat updates only one block per level. A Fenwick tree is a clever set of overlapping blocks based on the lowest set bit of each index.' },
    visual: { caption: 'Iterative segment tree for [1, 3, 5, 7], n = 4.', steps: [{ label: 'Leaves', text: 'tree[4..7] = [1, 3, 5, 7].' }, { label: 'Build', text: 'tree[2] = tree[4] + tree[5] = 4; tree[3] = tree[6] + tree[7] = 12; tree[1] = tree[2] + tree[3] = 16.' }, { label: 'Query [1, 2]', text: 'l = 5, r = 6. l is odd → add tree[5] = 3, l = 6. r is even → add tree[6] = 5, r = 5. After shifting, l = 3, r = 2 → stop. Sum = 8.' }, { label: 'Update index 1 to 10', text: 'tree[5] = 10. Parent 2 becomes 1 + 10 = 11. Parent 1 becomes 11 + 12 = 23.' }, { label: 'Answer [1, 2] again', text: 'tree[5] + tree[6] = 10 + 5 = 15. Only O(log n) nodes changed.' }] },
    walkthrough: [
      { title: 'Segment tree build', text: 'Given nums of length n, create tree with 2n entries. Copy nums into tree[n:2n]. For i from n - 1 down to 1: tree[i] = tree[2i] + tree[2i + 1]. For n = 1, the build loop does not run.' },
      { title: 'Update and query', text: 'Update index p: i = n + p; tree[i] = value; while i > 1: i //= 2; tree[i] = tree[2i] + tree[2i + 1]. Query [l, r] inclusive: l += n; r += n; while l <= r: if l is odd add tree[l] and l += 1; if r is even add tree[r] and r -= 1; l //= 2; r //= 2.' },
      { title: 'Fenwick tree', text: 'Build by calling add(i, nums[i]) for each i, or in O(n) with bit[i] += nums[i-1]; parent = i + (i & -i). Query prefix. Weighted DSU stores a `diff[x]` from x to its parent; when path-compressing, add the parent’s diff so diff[x] becomes the weight to the root.' },
    ],
    code: { title: 'Iterative segment tree for range sums', code: `class NumArray:
    def __init__(self, nums: list[int]):
        self.n = len(nums)
        self.tree = [0] * (2 * self.n)
        for i, value in enumerate(nums):
            self.tree[self.n + i] = value
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def update(self, index: int, value: int) -> None:
        i = index + self.n
        self.tree[i] = value
        i //= 2
        while i:
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]
            i //= 2

    def sum_range(self, left: int, right: int) -> int:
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
`, lineByLine: [{ line: 'self.tree = [0] * (2 * self.n)', explain: 'Leaves use indices n to 2n-1; internal nodes use 1 to n-1. Index 0 is unused.' }, { line: 'for i in range(self.n - 1, 0, -1):', explain: 'Builds parents bottom-up after leaves are placed, so each child is ready before its parent.' }, { line: 'i = index + self.n; self.tree[i] = value', explain: 'Maps the array index to its leaf position and writes the new value.' }, { line: 'i //= 2; while i: ...', explain: 'Walks from the leaf to the root, recomputing the sum at each ancestor along one path.' }, { line: 'left += self.n; right += self.n', explain: 'Converts inclusive array indices to leaf positions for the query.' }, { line: 'if left % 2 == 1: total += self.tree[left]; left += 1', explain: 'If left is a right child, its whole segment is inside the range, so take it and move to the next node.' }, { line: 'if right % 2 == 0: total += self.tree[right]; right -= 1', explain: 'If right is a left child, take its whole segment and shrink the right boundary.' }] },
    complexity: { time: 'O(n) build, O(log n) point update and range query for both trees', timeWhy: 'Each height level is one array index step. A query visits at most two nodes per level.', space: 'O(n) for either tree, plus O(n) parent/rank arrays for DSU', spaceWhy: 'Segment tree uses 2n slots; Fenwick uses n + 1. DSU stores one entry per element.' },
    mistakes: ['Using 1-based Fenwick logic with 0-based indices without adding 1.', 'Forgetting the iterative segment tree’s loop goes while `left <= right`, not `<`.', 'Assuming a segment tree only supports sums; it supports any associative operation if you merge in the right order.', 'Trying to use a Fenwick tree for arbitrary range min/max with updates; it is designed for invertible operations like sum.'],
    recognize: { when: 'Use a segment tree or Fenwick tree when you have many range queries and point updates on the same array and a prefix array would become too slow. Choose Fenwick for prefix sums (simpler, smaller); choose a segment tree for sums, mins, maxes, and custom merges.', signals: ['“Range sum query with updates”, “mutable range sum”', '“Count elements smaller to the right” (Fenwick on compressed values)', '“Maximum subarray with point updates” (segment tree with extra fields)', '“Queries after each update” with n, q up to 10⁵'], avoid: 'Do not use these structures for static arrays; a prefix array or sparse table is simpler. Do not use a Fenwick tree for non-invertible aggregates such as range min without extra care.' },
    quiz: m15l1Quiz,
    exercises: [
      designExercise({ id: 'm15-dsu-e1', title: 'Range sum query - mutable', prompt: 'Implement `NumArray(nums)` with `update(index, val)` and `sumRange(left, right)` (inclusive). Use a segment tree or Fenwick tree. Use the operation names exactly as given.', className: 'NumArray', argTypes: [], starter: `class NumArray:
    def __init__(self, nums: list[int]):
        # TODO: build a segment tree or Fenwick tree
        pass

    def update(self, index: int, val: int) -> None:
        pass

    def sumRange(self, left: int, right: int) -> int:
        # TODO
        return 0
`, solution: `class NumArray:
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
`, hints: ['Use 2n slots: leaves at n..2n-1.', 'Update by walking from the leaf to the root.', 'Query by moving both boundaries up and taking whole segments.'], tests: [t('standard', [['NumArray', 'sumRange', 'update', 'sumRange'], [[[1, 3, 5]], [0, 2], [1, 2], [0, 2]]], [null, 9, null, 8]), t('single', [['NumArray', 'sumRange', 'update', 'sumRange'], [[[5]], [0, 0], [0, 9], [0, 0]]], [null, 5, null, 9]), t('more', [['NumArray', 'sumRange', 'sumRange', 'update', 'sumRange'], [[[0, 9, 5, 7, 3]], [4, 4], [2, 4], [4, 5], [0, 4]]], [null, 3, 15, null, 26])] }),
      ex({ id: 'm15-dsu-e2', title: 'Range sum after point updates with a Fenwick tree', prompt: 'Given `nums`, apply each `[index, delta]` in `updates` as a point addition, then return the sum of `nums[left..right]` inclusive. Use a Fenwick tree internally.', method: 'range_sum_after_updates', signature: 'self, nums: list[int], updates: list[list[int]], left: int, right: int', argTypes: ['int[]', 'int[][]', 'int', 'int'], solution: `class Solution:
    def range_sum_after_updates(self, nums: list[int], updates: list[list[int]], left: int, right: int) -> int:
        n = len(nums)
        bit = [0] * (n + 1)
        def add(index: int, delta: int) -> None:
            i = index + 1
            while i <= n:
                bit[i] += delta
                i += i & -i
        for index, value in enumerate(nums):
            add(index, value)
        for index, delta in updates:
            add(index, delta)
        def prefix(count: int) -> int:
            total = 0
            i = count
            while i > 0:
                total += bit[i]
                i -= i & -i
            return total
        return prefix(right + 1) - prefix(left)
`, hints: ['Fenwick add starts at index + 1 and moves by i & -i.', 'Prefix sum of the first k elements starts at k and moves down by i & -i.', 'Build by adding each initial value, then apply updates.'], tests: [t('one update', [[1, 3, 5], [[1, 2]], 0, 2], 11), t('two updates', [[1, 3, 5], [[0, -1], [2, 1]], 1, 2], 9), t('middle', [[2, 4, 6, 8], [[1, 1], [2, -2]], 0, 2], 11), t('single', [[7], [[0, 3]], 0, 0], 10)] }),
    ],
    practice: [{ problemId: 307, note: 'Build a segment tree or Fenwick tree with point updates and range sum queries.' }, { problemId: 547, note: 'Revisit basic union-find before adding weights or offline processing.' }, { problemId: 684, note: 'DSU finds the edge that closes an undirected cycle in near-constant time per edge.' }],
    finalAssessment: final(m15l1Quiz, [q('m15-dsu-f1', 'm15', 'm15-dsu-segment-fenwick', 'In a Fenwick tree query of the first k elements, what does k -= k & -k do?', ['Removes the lowest set bit, moving to the next stored block', 'Adds one to k', 'Halves k using integer division', 'Doubles k'], 0, 'Each stored block covers a range ending at k; subtracting the lowest set bit moves to the next block to add.'), q('m15-dsu-f2', 'm15', 'm15-dsu-segment-fenwick', 'When is a segment tree preferable to a Fenwick tree?', ['When the query needs an aggregate such as range minimum, not just sums', 'When there are no updates', 'When the array is sorted', 'When you need O(1) queries'], 0, 'Fenwick trees rely on prefix differences; segment trees handle any associative merge, including min/max.')]),
  }),

  lesson({
    slug: 'm15-advanced-graphs-dp-number-theory', moduleId: 'm15', title: 'Advanced Graphs, DP, and Number Theory', summary: 'Connect your toolkit to layered graphs, bitmask DP, digit DP, primes, GCD, and modular powers.',
    minutes: 80,
    objectives: ['Recognise layered graph and advanced DP patterns.', 'Implement a sieve and binary exponentiation.', 'Use GCD and modular arithmetic correctly.'],
    beginner: [
      'Advanced graph patterns are usually standard algorithms with one extra state. “Cheapest flight within k stops” can be solved by Bellman-Ford relaxing all edges k + 1 times, or by a layered graph where (node, used_edges) is a state and Dijkstra/BFS runs on top. “Path with at most k moves” applies the same idea. When an edge cost depends on the number of steps, add the step count to the state.',
      'Advanced DP patterns also add structure. Bitmask DP uses an integer mask to represent a subset of up to about 20 items; dp[mask] or dp[mask][last] stores the best answer for that subset, and transitions add one unused item. This solves Travelling Salesman-style problems and “assign tasks to workers” in O(2ⁿ · n²). Digit DP builds numbers digit by digit with states for position, tightness to a bound, and properties such as digit sum or divisibility.',
      'Number theory basics appear in many problems. The greatest common divisor satisfies `gcd(a, b) = gcd(b, a % b)`, computed in O(log min(a, b)) by Euclid’s algorithm. Python’s `math.gcd` is implemented for you. The least common multiple is `a // gcd(a, b) * b`; divide before multiplying to limit size. A prime has exactly two divisors, 1 and itself.',
      'To count primes below n, use the Sieve of Eratosthenes. Start with all numbers marked prime. For each p from 2 up to √n, if p is still prime, mark multiples starting at p² as composite. The total cost is O(n log log n). For modular exponentiation, binary exponentiation computes xⁿ mod m in O(log n): square the base and halve the exponent, multiplying the result when the current bit is 1. For primes p and a not divisible by p, Fermat’s little theorem says a^(p-1) ≡ 1 (mod p).',
    ],
    analogy: { title: 'A sieve and a shortcut ladder', text: 'A sieve is a set of filters that removes every multiple of 2, then every remaining multiple of 3, and so on. What remains is prime. Binary exponentiation is climbing a ladder in jumps: instead of multiplying x by itself n times, you square repeatedly and combine only the powers that match 1 bits of n.' },
    visual: { caption: 'Sieve up to 20.', steps: [{ label: 'Start', text: 'Candidates 2..20. √20 ≈ 4.47, so test p = 2, 3, 4.' }, { label: 'p = 2', text: 'Mark 4, 6, 8, 10, 12, 14, 16, 18, 20 composite.' }, { label: 'p = 3', text: 'Mark 9, 12, 15, 18 composite. 6 and 12 are already marked.' }, { label: 'p = 4', text: '4 is composite, so skip.' }, { label: 'Remaining primes', text: '2, 3, 5, 7, 11, 13, 17, 19 → 8 primes below 20.' }] },
    walkthrough: [
      { title: 'Sieve of Eratosthenes', text: 'If n < 2 return 0. Create `is_prime = [True] * n`. Set indices 0 and 1 to False. For p in range(2, int(n ** 0.5) + 1): if is_prime[p], loop multiple from p*p to n-1 step p and set False. Return the count of True values.' },
      { title: 'Binary exponentiation', text: 'Handle negative exponent by inverting x and negating n. Keep result = 1. While n > 0: if n & 1, multiply result by x; square x; shift n right by 1. Return result. For modular power, apply % mod after each multiply; for a float base, the same loop works.' },
      { title: 'Layered graph / k-step Bellman-Ford', text: 'For Cheapest Flights Within K Stops, keep `dist` from the source. Repeat k + 1 times: copy dist to `next_dist`, then for each flight (u, v, price), if dist[u] + price < next_dist[v], update next_dist[v]. Set dist = next_dist. Copying prevents using more than one extra edge in the same round. Return dist[destination] or -1.' },
    ],
    code: { title: 'Count primes with a sieve', code: `def count_primes(n: int) -> int:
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
`, lineByLine: [{ line: 'if n < 3: return 0', explain: 'There are no primes strictly below 2 or 3. For n = 3, only 2 is below 3.' }, { line: 'is_prime = [True] * n', explain: 'Index i represents whether i is prime for 0 ≤ i < n.' }, { line: 'is_prime[0] = is_prime[1] = False', explain: '0 and 1 are not prime by definition.' }, { line: 'while p * p < n:', explain: 'If p² ≥ n, every composite below n already has a smaller prime factor and is marked.' }, { line: 'for multiple in range(p * p, n, p):', explain: 'Starts at p² because smaller multiples were marked by smaller primes.' }, { line: 'return sum(is_prime)', explain: 'Booleans count as 0/1, so the sum is the number of primes.' }] },
    complexity: { time: 'O(n log log n) for the sieve, O(log n) for binary exponentiation, O(k · E) for k-step Bellman-Ford', timeWhy: 'The sieve marks multiples of each prime; total marking is n/2 + n/3 + n/5 + … ≈ n log log n. Binary exponentiation halves the exponent each step.', space: 'O(n) for the sieve, O(1) for binary exponentiation, O(V) for layered shortest paths', spaceWhy: 'The sieve stores a boolean per number up to n. Only a few variables are needed for powering.' },
    mistakes: ['Starting the sieve at 2p instead of p²; it still works but does extra marking.', 'Using `int(n ** 0.5)` with floating point for very large perfect squares and being off by one; use `math.isqrt(n)` instead.', 'Forgetting to copy the distance array between rounds in k-step Bellman-Ford, which allows unlimited edges in one round.', 'Computing `lcm(a, b) = a * b // gcd(a, b)` before reducing and overflowing in fixed-width languages; in Python it is safe, but `a // g * b` is still clearer.'],
    recognize: { when: 'Recognise layered graphs when the number of edges/steps is limited. Use bitmask DP when n ≤ 20 and the state is a subset. Use digit DP for counting numbers with digit properties up to a bound. Use sieve, GCD, and modular exponentiation when inputs involve primes, divisibility, or huge exponents.', signals: ['“At most k stops/edges/moves”', '“Visit every node once with minimum cost” (n ≤ 20)', '“Count numbers ≤ N whose digits satisfy…”', '“Count primes below n”, “GCD/LCM”, “x^n mod m”'], avoid: 'Do not use exponential bitmask DP for n > 25. Do not use trial division up to n for every prime query when many n are queried; precompute a sieve. Do not apply Fermat’s theorem when the modulus is not prime or a is divisible by p.' },
    quiz: m15l2Quiz,
    exercises: [
      ex({ id: 'm15-num-e1', title: 'Pow(x, n)', prompt: 'Compute `x` raised to the power `n`, where n may be negative. Use binary exponentiation.', method: 'my_pow', signature: 'self, x: float, n: int', argTypes: ['json', 'int'], solution: `class Solution:
    def my_pow(self, x: float, n: int) -> float:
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
`, hints: ['For n < 0, invert x and make n positive.', 'When the lowest bit of n is 1, multiply result by x.', 'Square x and shift n right each iteration.'], tests: [t('positive', [2.0, 10], 1024.0), t('negative exponent', [0.5, -2], 4.0), t('zero exponent', [2.0, 0], 1.0), t('one', [1.0, 2147483647], 1.0)] }),
      ex({ id: 'm15-num-e2', title: 'Count primes', prompt: 'Return the number of prime numbers strictly less than `n`.', method: 'count_primes', signature: 'self, n: int', argTypes: ['int'], solution: `class Solution:
    def count_primes(self, n: int) -> int:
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
`, hints: ['Only indices below n matter.', 'Mark 0 and 1 as False.', 'For each prime p with p² < n, mark from p².'], tests: [t('ten', [10], 4), t('zero', [0], 0), t('two', [2], 0), t('twenty', [20], 8)] }),
    ],
    practice: [{ problemId: 204, note: 'Use the sieve; start marking at p² and stop at √n.' }, { problemId: 50, note: 'Handle negative exponents and use binary exponentiation.' }, { problemId: 312, note: 'Interval DP is another “advanced” pattern worth revisiting after the main course.' }],
    finalAssessment: final(m15l2Quiz, [q('m15-num-f1', 'm15', 'm15-advanced-graphs-dp-number-theory', 'Why does the k-step Bellman-Ford need a copied distance array each round?', ['So a round only extends paths by one edge', 'To sort the vertices', 'To avoid using negative weights', 'To compute shortest paths in O(1)'], 0, 'Updating in place would let new distances propagate through multiple edges in one round, violating the edge budget.'), q('m15-num-f2', 'm15', 'm15-advanced-graphs-dp-number-theory', 'Which is the better sieve stopping condition for p?', ['p * p < n', 'p < n', 'p <= n / 2', 'p * p < 2 * n'], 0, 'Once p² ≥ n, every composite less than n has already been marked by a smaller prime.')]),
  }),
];
