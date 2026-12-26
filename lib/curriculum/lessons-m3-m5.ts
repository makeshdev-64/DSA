import { designExercise, ex, final, lesson, q, t } from './helpers';

export const lessonsM3M5 = [
  lesson({
    slug: 'm3-linked-list-basics',
    moduleId: 'm3',
    title: 'Linked List Basics and Dummy Nodes',
    summary: 'Build nodes, walk pointers, and insert or delete without special-casing the head.',
    minutes: 75,
    objectives: [
      'Compare singly, doubly, and circular linked lists.',
      'Traverse a list with a pointer instead of indices.',
      'Use a dummy node to simplify insertion and deletion at the head.',
    ],
    beginner: [
      'A linked list is a chain of nodes. Each node stores a value and one or more pointers. A singly linked node has `next`; a doubly linked node has `next` and `prev`. The list itself only needs a reference to the head. The tail’s next pointer is `None` in a non-circular list.',
      'Unlike an array, nodes are not stored next to each other. You cannot jump to index i in O(1). You must follow `next` i times, which is O(n). In exchange, inserting or deleting a node is O(1) once you hold the node before the position. There is no shifting.',
      'A dummy node is a fake node placed before the real head. It makes every real node have a predecessor, so deleting or inserting at the head uses the same pointer code as anywhere else. Return `dummy.next`, not `dummy`.',
      'A circular linked list connects the last node back to the first. A doubly linked list can walk backward and supports O(1) removal when you hold the node itself. Both ideas return in the LRU cache lesson.',
    ],
    analogy: {
      title: 'A treasure hunt',
      text: 'Each clue gives the next location; clues are not stored in numbered boxes. To reach the fifth clue you must follow the first four. A dummy node is a “start here” sign placed before the first real clue. It lets you modify the first clue with the same rule you use for every other clue.',
    },
    visual: {
      caption: 'Insert value 9 after index 1 in 3 → 5 → 7.',
      steps: [
        { label: 'Create dummy', text: 'dummy → 3 → 5 → 7. Set prev = dummy.' },
        { label: 'Walk', text: 'Move prev one step for each index: index 0 → prev = 3; index 1 → prev = 5.' },
        { label: 'Create node', text: 'node = ListNode(9). Its next pointer points to 7 for now.' },
        { label: 'Splice', text: 'Set prev.next = node, then node.next = 7 (the old prev.next).' },
        { label: 'Return', text: 'Return dummy.next → 3 → 5 → 9 → 7. Dummy is discarded.' },
      ],
    },
    walkthrough: [
      { title: 'Always check for None', text: 'Before reading `node.val` or `node.next`, ask whether `node` can be None. Use `while node is not None` for traversal and `node.next is not None` when you need a look-ahead.' },
      { title: 'Keep a previous pointer', text: 'To delete a node, set `prev.next = current.next`. To insert after prev, create a node with `next = prev.next`, then set `prev.next = node`. Order matters: changing prev.next first loses the rest of the list.' },
      { title: 'Return the new head', text: 'With a dummy, the new head is always `dummy.next`. Without a dummy, deleting the original head requires a separate `if head.val == target: return head.next` branch.' },
    ],
    code: {
      title: 'Insert at an index using a dummy node',
      code: `class ListNode:
    def __init__(self, val: int = 0, next: "ListNode | None" = None):
        self.val = val
        self.next = next


def insert_at(head: ListNode | None, index: int, value: int) -> ListNode | None:
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(index):
        if prev.next is None:
            break
        prev = prev.next
    prev.next = ListNode(value, prev.next)
    return dummy.next
`,
      lineByLine: [
        { line: 'class ListNode:', explain: 'A node stores a value and a reference to the next node. The default next is None.' },
        { line: 'dummy = ListNode(0, head)', explain: 'The fake node sits before the real head. Its value is never part of the answer.' },
        { line: 'prev = dummy', explain: 'prev tracks the node before the insertion position.' },
        { line: 'for _ in range(index):', explain: 'Advances index steps. If the list ends early, insertion happens at the end.' },
        { line: 'prev.next = ListNode(value, prev.next)', explain: 'The new node receives the old next first, then prev is linked to it. This keeps the tail reachable.' },
        { line: 'return dummy.next', explain: 'Skips the dummy and returns the real head, even when insertion happened at index 0.' },
      ],
    },
    complexity: {
      time: 'O(n) to reach a position, O(1) to insert once there',
      timeWhy: 'The loop follows up to index next pointers. The splice itself changes a constant number of pointers.',
      space: 'O(1) auxiliary',
      spaceWhy: 'Only prev, dummy, and one new node are created.',
    },
    mistakes: [
      'Returning `dummy` instead of `dummy.next`.',
      'Setting `prev.next = node` before saving the old `prev.next`; the remaining list is lost.',
      'Calling `node.next.val` when `node.next` may be None.',
      'Confusing “delete node” with “remove value”: positions change after deletion.',
    ],
    recognize: {
      when: 'Use linked lists when the problem is about node connections, constant-time splicing, or a sequence that changes at arbitrary positions. Use a dummy whenever the head may change.',
      signals: ['Input gives `head` and `ListNode`', '“Insert/delete at position”, “remove all nodes with value”', '“Merge lists”, “reverse list”, “reorder list”', 'You need O(1) removal while holding a node (doubly linked)'],
      avoid: 'Do not use a linked list when you need frequent random access by index; arrays do that in O(1). A dummy node adds one node of memory, so do not use it if an algorithm must preserve the exact head object identity without returning a new head.',
    },
    quiz: [
      q('m3-basics-q1', 'm3', 'm3-linked-list-basics', 'What is the cost of accessing the k-th node in a singly linked list of length n?', ['O(k), worst case O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 0, 'You must follow next pointers from the head one at a time.'),
      q('m3-basics-q2', 'm3', 'm3-linked-list-basics', 'Why does a dummy node simplify deletion at the head?', ['Every real node, including the head, has a predecessor pointer to update', 'It sorts the list', 'It makes access by index O(1)', 'It removes the need for a head reference'], 0, 'The dummy is the predecessor of the original head, so the same pointer update works at every position.'),
      q('m3-basics-q3', 'm3', 'm3-linked-list-basics', 'What must be returned after using a dummy node?', ['dummy.next', 'dummy', 'dummy.val', 'The original head every time'], 0, 'dummy is a placeholder; dummy.next is the real head, which may have changed.'),
    ],
    exercises: [
      ex({
        id: 'm3-basics-e1',
        title: 'Count the nodes',
        prompt: 'Return the number of nodes in the linked list starting at `head`. An empty list has length 0.',
        method: 'list_length',
        signature: 'self, head: ListNode | None',
        argTypes: ['ListNode'],
        solution: `class Solution:
    def list_length(self, head) -> int:
        count = 0
        node = head
        while node is not None:
            count += 1
            node = node.next
        return count
`,
        hints: ['Start count at 0 and node at head.', 'Move to node.next on every iteration.', 'Stop when node is None.'],
        tests: [t('three', [[3, 5, 7]], 3), t('empty', [[]], 0), t('one', [[9]], 1)],
      }),
      ex({
        id: 'm3-basics-e2',
        title: 'Remove every matching value',
        prompt: 'Return the head of the list after deleting every node whose value equals `target`. Use a dummy node.',
        method: 'remove_elements',
        signature: 'self, head: ListNode | None, target: int',
        argTypes: ['ListNode', 'int'],
        returnType: 'listNode',
        solution: `class Solution:
    def remove_elements(self, head, target: int):
        dummy = ListNode(0, head)
        prev = dummy
        while prev.next is not None:
            if prev.next.val == target:
                prev.next = prev.next.next
            else:
                prev = prev.next
        return dummy.next
`,
        hints: ['Keep prev before the node you inspect.', 'When removing, do not advance prev; a second matching node may follow.', 'Return dummy.next.'],
        tests: [t('middle', [[1, 2, 6, 3, 4, 5, 6], 6], [1, 2, 3, 4, 5]), t('head and tail', [[7, 7, 1, 7], 7], [1]), t('all removed', [[2, 2], 2], []), t('empty', [[], 1], [])],
      }),
    ],
    practice: [
      { problemId: 21, note: 'Use a dummy node and splice the smaller front node each time.' },
      { problemId: 876, note: 'Fast and slow pointers find the middle in one pass.' },
      { problemId: 206, note: 'Reverse the next pointers with prev and current.' },
    ],
    finalAssessment: final(
      [
        q('m3-basics-q1', 'm3', 'm3-linked-list-basics', 'What is the cost of accessing the k-th node in a singly linked list of length n?', ['O(k), worst case O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 0, 'You must follow next pointers from the head one at a time.'),
        q('m3-basics-q2', 'm3', 'm3-linked-list-basics', 'Why does a dummy node simplify deletion at the head?', ['Every real node, including the head, has a predecessor pointer to update', 'It sorts the list', 'It makes access by index O(1)', 'It removes the need for a head reference'], 0, 'The dummy is the predecessor of the original head, so the same pointer update works at every position.'),
        q('m3-basics-q3', 'm3', 'm3-linked-list-basics', 'What must be returned after using a dummy node?', ['dummy.next', 'dummy', 'dummy.val', 'The original head every time'], 0, 'dummy is a placeholder; dummy.next is the real head, which may have changed.'),
      ],
      [
        q('m3-basics-f1', 'm3', 'm3-linked-list-basics', 'Which list allows O(1) removal of a node when you hold that node directly?', ['Doubly linked list', 'Singly linked list', 'Python tuple', 'Circular singly linked list'], 0, 'A doubly linked node has prev, so its neighbours can be linked without searching for the predecessor.'),
        q('m3-basics-f2', 'm3', 'm3-linked-list-basics', 'What happens if you write `prev.next = node` before linking node to the old next?', ['The rest of the list becomes unreachable from prev', 'The list is sorted', 'The dummy node is deleted', 'Nothing changes'], 0, 'Save or pass the old next to the new node first, as in ListNode(value, prev.next).'),
      ],
    ),
  }),

  lesson({
    slug: 'm3-fast-slow-pointers',
    moduleId: 'm3',
    title: 'Fast and Slow Pointers',
    summary: 'Use two pointers moving at different speeds to find middles, cycles, and intersections.',
    minutes: 65,
    objectives: [
      'Find the middle node with one pass and two pointers.',
      'Detect a cycle and find its entry with Floyd’s algorithm.',
      'Use pointer-speed differences for duplicates and list intersections.',
    ],
    beginner: [
      'Fast and slow pointers are two references into the same list. The slow pointer moves one node per step; the fast pointer moves two. Their distance changes in a predictable way, so the faster one reaches the end while the slower one is near the middle.',
      'For a cycle, imagine two runners on a circular track. The faster runner eventually laps the slower one. If fast becomes None, there is no cycle. If fast and slow meet, there is a cycle.',
      'To find where the cycle starts, reset one pointer to the head and move both pointers one step at a time. They meet at the cycle entry. This works because the distance from the head to the entry equals the distance from the meeting point to the entry, modulo the cycle length.',
      'Linked lists do not support random access, but two pointers still let us solve several problems in O(n) time and O(1) space. The same “treat values as next indices” trick detects a duplicate in an array such as `[1,3,4,2,2]`.',
    ],
    analogy: {
      title: 'Two runners on a track',
      text: 'On a straight track, the runner going twice as fast reaches the finish when the slower runner is halfway. On a circular track, the faster runner keeps gaining and must eventually catch the slower one. Once they meet, one runner walks back to the start line while both continue at the same speed. They meet again at the entrance to the loop.',
    },
    visual: {
      caption: 'Cycle detection on 3 → 5 → 7 → 9 → 5 (cycle enters at 5).',
      steps: [
        { label: 'Start', text: 'slow = 3, fast = 3.' },
        { label: 'Step 1', text: 'slow = 5, fast = 7.' },
        { label: 'Step 2', text: 'slow = 7, fast = 5 (two steps: 9 then 5).' },
        { label: 'Step 3', text: 'slow = 9, fast = 9 (5 → 7 → 9). They meet.' },
        { label: 'Find entry', text: 'Reset slow to 3. Move both one step: slow = 5, fast = 5. Entry is 5.' },
        { label: 'No cycle', text: 'If fast or fast.next is None, the list ends and no cycle exists.' },
      ],
    },
    walkthrough: [
      { title: 'Middle node', text: 'Initialise `slow = fast = head`. While `fast` and `fast.next` exist, advance slow by one and fast by two. When the loop ends, slow is the middle. For an even count of nodes, this returns the second middle.' },
      { title: 'Cycle detection', text: 'Use the same movement. If `slow is fast`, report a cycle. If `fast is None` or `fast.next is None`, report no cycle. Never read `fast.next` before checking that fast is not None.' },
      { title: 'Cycle entry', text: 'After a meeting, reset slow to head. Move both pointers one step per loop. Their next meeting node is the cycle start. Return None if there is no cycle.' },
    ],
    code: {
      title: 'Middle node and cycle entry',
      code: `def middle_node(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    return slow


def cycle_start(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            slow = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow
    return None
`,
      lineByLine: [
        { line: 'slow = fast = head', explain: 'Both pointers begin at the start. They move at different speeds.' },
        { line: 'while fast is not None and fast.next is not None:', explain: 'The fast pointer needs two nodes available for its jump. The check also protects `fast.next.next`.' },
        { line: 'slow = slow.next / fast = fast.next.next', explain: 'Slow moves one node, fast moves two. Their gap grows by one per iteration.' },
        { line: 'if slow is fast:', explain: 'Identity comparison checks whether both names point to the same node.' },
        { line: 'slow = head', explain: 'After a meeting, restart one pointer at the head to find the cycle entry.' },
        { line: 'while slow is not fast:', explain: 'Move both at the same speed. They meet at the first node of the cycle.' },
        { line: 'return None', explain: 'Reaching the end means there is no cycle.' },
      ],
    },
    complexity: {
      time: 'O(n)',
      timeWhy: 'Each pointer moves through at most n nodes before they meet or the fast pointer reaches the end.',
      space: 'O(1)',
      spaceWhy: 'Only two or three node references are stored. A visited set would use O(n) space instead.',
    },
    mistakes: [
      'Reading `fast.next.next` when `fast` or `fast.next` is None.',
      'Moving slow twice when finding the middle.',
      'Resetting the wrong pointer or advancing them at different speeds when finding the cycle entry.',
      'For an even-length list, expecting the first middle from the standard loop; it returns the second.',
    ],
    recognize: {
      when: 'Look for two pointers with different speeds when order positions matter and a single pass should use constant extra space.',
      signals: ['“Middle of the list”', '“Does the list have a cycle?”, “Find the cycle entry”', '“Happy number” (cycle in digit-square sums)', '“Find the duplicate number” with values 1..n', '“Intersection of two lists”', '“Palindrome linked list” (middle + reverse)'],
      avoid: 'Do not use fast/slow pointers when you need random access or when a simple visited set is clearer and memory is not a concern. Do not use it for sorting a linked list with array-style indexing.',
    },
    quiz: [
      q('m3-fast-slow-q1', 'm3', 'm3-fast-slow-pointers', 'For a list of four nodes, which node does the standard fast/slow loop return?', ['The second middle node', 'The first middle node', 'The head', 'The tail'], 0, 'For 1 → 2 → 3 → 4, the loop ends with slow at node 3, the second middle.'),
      q('m3-fast-slow-q2', 'm3', 'm3-fast-slow-pointers', 'Fast and slow start at the head. When can fast.next.next be read safely?', ['When fast and fast.next are both not None', 'Always', 'Only when the list is empty', 'Only after slow reaches the tail'], 0, 'The loop condition guarantees both nodes exist.'),
      q('m3-fast-slow-q3', 'm3', 'm3-fast-slow-pointers', 'After fast and slow meet in a cycle, how do we find the cycle entry?', ['Reset one pointer to head, then move both one step at a time', 'Move fast two steps and slow one step', 'Reverse the list', 'Sort the nodes by value'], 0, 'The head and the meeting point are equal distances from the cycle entry.'),
    ],
    exercises: [
      ex({
        id: 'm3-fast-slow-e1',
        title: 'Middle value',
        prompt: 'Return the value of the middle node. For an even number of nodes, return the second middle node. Assume the list is non-empty.',
        method: 'middle_value',
        signature: 'self, head: ListNode | None',
        argTypes: ['ListNode'],
        solution: `class Solution:
    def middle_value(self, head) -> int:
        slow = fast = head
        while fast is not None and fast.next is not None:
            slow = slow.next
            fast = fast.next.next
        return slow.val
`,
        hints: ['Start slow and fast at head.', 'Advance slow by one and fast by two.', 'When the loop ends, slow is the answer node.'],
        tests: [t('odd', [[1, 2, 3, 4, 5]], 3), t('even', [[1, 2, 3, 4]], 3), t('single', [[8]], 8)],
      }),
      ex({
        id: 'm3-fast-slow-e2',
        title: 'Find the duplicate number',
        prompt: '`nums` has n + 1 integers, each between 1 and n. Exactly one value repeats. Find it in O(n) time and O(1) extra space using fast and slow pointers.',
        method: 'find_duplicate',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def find_duplicate(self, nums: list[int]) -> int:
        slow = fast = nums[0]
        while True:
            slow = nums[slow]
            fast = nums[nums[fast]]
            if slow == fast:
                break
        slow = nums[0]
        while slow != fast:
            slow = nums[slow]
            fast = nums[fast]
        return slow
`,
        hints: ['Treat value x as a pointer to index x.', 'First find where slow and fast meet.', 'Then reset slow to nums[0] and move both by one.'],
        tests: [t('repeat 2', [[1, 3, 4, 2, 2]], 2), t('repeat 3', [[3, 1, 3, 4, 2]], 3), t('small', [[1, 1]], 1), t('longer', [[2, 5, 9, 6, 9, 3, 8, 9, 7, 1]], 9)],
      }),
    ],
    practice: [
      { problemId: 141, note: 'Return False as soon as fast or fast.next becomes None.' },
      { problemId: 876, note: 'Check whether you need the first or second middle for even length.' },
      { problemId: 234, note: 'Find the middle, reverse the second half, then compare pairs.' },
    ],
    finalAssessment: final(
      [
        q('m3-fast-slow-q1', 'm3', 'm3-fast-slow-pointers', 'For a list of four nodes, which node does the standard fast/slow loop return?', ['The second middle node', 'The first middle node', 'The head', 'The tail'], 0, 'For 1 → 2 → 3 → 4, the loop ends with slow at node 3, the second middle.'),
        q('m3-fast-slow-q2', 'm3', 'm3-fast-slow-pointers', 'Fast and slow start at the head. When can fast.next.next be read safely?', ['When fast and fast.next are both not None', 'Always', 'Only when the list is empty', 'Only after slow reaches the tail'], 0, 'The loop condition guarantees both nodes exist.'),
        q('m3-fast-slow-q3', 'm3', 'm3-fast-slow-pointers', 'After fast and slow meet in a cycle, how do we find the cycle entry?', ['Reset one pointer to head, then move both one step at a time', 'Move fast two steps and slow one step', 'Reverse the list', 'Sort the nodes by value'], 0, 'The head and the meeting point are equal distances from the cycle entry.'),
      ],
      [
        q('m3-fast-slow-f1', 'm3', 'm3-fast-slow-pointers', 'What is the auxiliary space of Floyd’s cycle detection?', ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], 0, 'Only pointer variables are used.'),
        q('m3-fast-slow-f2', 'm3', 'm3-fast-slow-pointers', 'Why does treating values as indices work for Find the Duplicate Number?', ['A repeated value creates a cycle in the index graph', 'The array is sorted', 'All values are zero', 'Python stores arrays as linked lists'], 0, 'Following nums[i] as a next index creates a cycle, and the duplicate value is the cycle entry.'),
      ],
    ),
  }),

  lesson({
    slug: 'm3-reversing-linked-lists',
    moduleId: 'm3',
    title: 'Reversing Lists and Sublists',
    summary: 'Flip next pointers safely, then use the same skill on subranges and pairs.',
    minutes: 65,
    objectives: [
      'Reverse a singly linked list iteratively with three pointers.',
      'Reverse a sublist using a dummy node and the standard reversal loop.',
      'Solve reorder and palindrome variants by combining reversal with other patterns.',
    ],
    beginner: [
      'Reversing a linked list changes which node each `next` pointer refers to. The nodes themselves stay where they are. For `1 → 2 → 3`, the reversed list is `3 → 2 → 1`.',
      'The iterative method uses three pointers. `prev` is the already reversed part, starting at None. `current` is the node being moved. `nxt` saves the rest of the list before `current.next` is overwritten. Each node is visited once.',
      'To reverse only the sublist from position left to right (1-based), place a dummy before the head. Walk to the node just before left. Then reverse exactly `right - left + 1` nodes by repeatedly moving the node after the sublist start to the front of the sublist. Finally reconnect the sublist to the remaining tail.',
      'Once you can reverse a range, several problems become combinations: reverse the second half for palindrome checks, reverse the second half and interleave for reorder lists, or reverse groups of k nodes.',
    ],
    analogy: {
      title: 'Turning a train around',
      text: 'The engine is at the front of the train. To reverse the order, you detach each car and attach it behind the new front. You must hold the remaining cars before you detach the current car, or you lose them. That saved link is the `nxt` pointer.',
    },
    visual: {
      caption: 'Reverse 1 → 2 → 3 → None.',
      steps: [
        { label: 'Start', text: 'prev = None, current = 1, nxt = None.' },
        { label: 'Node 1', text: 'Save nxt = 2. Point 1.next = None (prev). Move prev = 1, current = 2.' },
        { label: 'Node 2', text: 'Save nxt = 3. Point 2.next = 1. Move prev = 2, current = 3.' },
        { label: 'Node 3', text: 'Save nxt = None. Point 3.next = 2. Move prev = 3, current = None.' },
        { label: 'Return', text: 'current is None, so return prev, which is 3 → 2 → 1 → None.' },
      ],
    },
    walkthrough: [
      { title: 'Save the future first', text: 'In every reversal loop, store `nxt = current.next` before assigning `current.next = prev`. After the first assignment, the rest of the original list is only reachable through `nxt`.' },
      { title: 'Advance both pointers', text: 'Set `prev = current`; then set `current = nxt`. When current becomes None, prev is the new head.' },
      { title: 'Reverse a sublist', text: 'Move `before` to the node before position left. Let `start = before.next`. Repeat `right - left` times: take `moved = start.next`, detach it, and insert it immediately after before. Then set `start.next = moved.next` at the end. The dummy makes left = 1 work without branches.' },
    ],
    code: {
      title: 'Reverse the whole list and a sublist',
      code: `def reverse_list(head):
    prev, current = None, head
    while current is not None:
        nxt = current.next
        current.next = prev
        prev = current
        current = nxt
    return prev


def reverse_between(head, left: int, right: int):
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
      lineByLine: [
        { line: 'prev, current = None, head', explain: 'The reversed part starts empty. current is the first node still to process.' },
        { line: 'nxt = current.next', explain: 'Saves the remaining original list before the pointer is changed.' },
        { line: 'current.next = prev', explain: 'Makes current point backward into the reversed part.' },
        { line: 'prev = current; current = nxt', explain: 'Moves both pointers forward by one node in the original order.' },
        { line: 'dummy = ListNode(0, head); before = dummy', explain: 'The dummy handles left = 1. before walks to the node before the sublist.' },
        { line: 'start = before.next', explain: 'The first node of the sublist stays in place; other nodes are moved in front of it.' },
        { line: 'moved.next = before.next; before.next = moved', explain: 'Splices moved to the front of the sublist. start.next is updated to skip it first.' },
      ],
    },
    complexity: {
      time: 'O(n)',
      timeWhy: 'Every node is visited a constant number of times. Reversing a sublist visits O(right - left + 1) nodes plus O(left) to walk to the start.',
      space: 'O(1)',
      spaceWhy: 'The reversal uses only prev, current, and nxt. The dummy node is constant extra space.',
    },
    mistakes: [
      'Changing `current.next` before saving `current.next` in nxt.',
      'Returning `current` instead of `prev` after the loop; current is None.',
      'Forgetting to reconnect the sublist tail to the remaining list.',
      'Mixing 0-based and 1-based positions; LeetCode’s left and right are 1-based.',
    ],
    recognize: {
      when: 'Use pointer reversal for “reverse list”, “reverse between positions”, “swap nodes in pairs”, “reverse nodes in k-group”, “reorder list”, and “palindrome linked list”.',
      signals: ['Need to change direction of links or compare mirrored positions', '“Reverse”, “swap adjacent”, “palindrome” on a linked list', 'Must be in place with O(1) extra space'],
      avoid: 'Do not try to reverse by swapping values unless the problem allows value changes; node references may matter. Do not use reversal for sorting a list; merge sort or converting to an array is clearer.',
    },
    quiz: [
      q('m3-reverse-q1', 'm3', 'm3-reversing-linked-lists', 'Why must `nxt = current.next` happen before `current.next = prev`?', ['Otherwise the rest of the original list is lost', 'It sorts the list', 'It makes the loop faster', 'It removes the dummy node'], 0, 'Overwriting next cuts the forward link, so the unreversed tail must be saved first.'),
      q('m3-reverse-q2', 'm3', 'm3-reversing-linked-lists', 'At the end of `reverse_list`, which pointer is the new head?', ['prev', 'current', 'nxt', 'head'], 0, 'current is None after the last step; prev is the last processed node, the new head.'),
      q('m3-reverse-q3', 'm3', 'm3-reversing-linked-lists', 'In `reverse_between`, what does `start` refer to?', ['The first node of the sublist, which ends up at the sublist’s tail', 'The node before the sublist', 'The last node of the whole list', 'The dummy node'], 0, 'The start node stays put while later nodes are inserted in front of it, so it becomes the sublist tail.'),
    ],
    exercises: [
      ex({
        id: 'm3-reverse-e1',
        title: 'Reverse a linked list',
        prompt: 'Reverse the list beginning at `head` and return the new head. Use O(1) extra space.',
        method: 'reverse_list',
        signature: 'self, head: ListNode | None',
        argTypes: ['ListNode'],
        returnType: 'listNode',
        solution: `class Solution:
    def reverse_list(self, head):
        prev, current = None, head
        while current is not None:
            nxt = current.next
            current.next = prev
            prev = current
            current = nxt
        return prev
`,
        hints: ['Start prev as None.', 'Save next, reverse the link, then advance prev and current.', 'Return prev.'],
        tests: [t('five', [[1, 2, 3, 4, 5]], [5, 4, 3, 2, 1]), t('two', [[1, 2]], [2, 1]), t('empty', [[]], []), t('single', [[7]], [7])],
      }),
      ex({
        id: 'm3-reverse-e2',
        title: 'Swap adjacent pairs',
        prompt: 'Swap every two adjacent nodes and return the new head. Do not change values; move nodes. If one node is left over, keep it.',
        method: 'swap_pairs',
        signature: 'self, head: ListNode | None',
        argTypes: ['ListNode'],
        returnType: 'listNode',
        solution: `class Solution:
    def swap_pairs(self, head):
        dummy = ListNode(0, head)
        prev = dummy
        while prev.next is not None and prev.next.next is not None:
            first, second = prev.next, prev.next.next
            first.next = second.next
            second.next = first
            prev.next = second
            prev = first
        return dummy.next
`,
        hints: ['Use a dummy node and a prev pointer.', 'Let first = prev.next and second = first.next.', 'After swapping, first becomes the new prev.'],
        tests: [t('even', [[1, 2, 3, 4]], [2, 1, 4, 3]), t('odd', [[1, 2, 3]], [2, 1, 3]), t('single', [[1]], [1]), t('empty', [[]], [])],
      }),
    ],
    practice: [
      { problemId: 206, note: 'Write the three-pointer loop from memory. Trace it on one and two nodes.' },
      { problemId: 92, note: 'Use a dummy and reverse the range in one pass.' },
      { problemId: 234, note: 'Combine middle finding, second-half reversal, and comparison.' },
    ],
    finalAssessment: final(
      [
        q('m3-reverse-q1', 'm3', 'm3-reversing-linked-lists', 'Why must `nxt = current.next` happen before `current.next = prev`?', ['Otherwise the rest of the original list is lost', 'It sorts the list', 'It makes the loop faster', 'It removes the dummy node'], 0, 'Overwriting next cuts the forward link, so the unreversed tail must be saved first.'),
        q('m3-reverse-q2', 'm3', 'm3-reversing-linked-lists', 'At the end of `reverse_list`, which pointer is the new head?', ['prev', 'current', 'nxt', 'head'], 0, 'current is None after the last step; prev is the last processed node, the new head.'),
        q('m3-reverse-q3', 'm3', 'm3-reversing-linked-lists', 'In `reverse_between`, what does `start` refer to?', ['The first node of the sublist, which ends up at the sublist’s tail', 'The node before the sublist', 'The last node of the whole list', 'The dummy node'], 0, 'The start node stays put while later nodes are inserted in front of it, so it becomes the sublist tail.'),
      ],
      [
        q('m3-reverse-f1', 'm3', 'm3-reversing-linked-lists', 'How many passes does iterative reversal need over a list of n nodes?', ['One pass', 'Two passes', 'log n passes', 'n passes'], 0, 'Each node is processed once.'),
        q('m3-reverse-f2', 'm3', 'm3-reversing-linked-lists', 'What is the new head after reversing 1 → 2 → 3?', ['Node 3', 'Node 1', 'Node 2', 'None'], 0, 'The old tail becomes the new head.'),
      ],
    ),
  }),

  lesson({
    slug: 'm3-merge-copy-lru',
    moduleId: 'm3',
    title: 'Merging Lists and the LRU Cache',
    summary: 'Combine linked-list skills to merge, copy, and build a constant-time cache.',
    minutes: 80,
    objectives: [
      'Merge two sorted linked lists with a dummy node.',
      'Explain how a hash map plus a doubly linked list gives an O(1) LRU cache.',
      'Describe how a random-pointer list is copied by interleaving nodes.',
    ],
    beginner: [
      'Merging two sorted lists is like merging two sorted arrays, but there is no index. Keep a dummy tail. Compare the front nodes of both lists, attach the smaller one to the tail, and advance that list. When one list runs out, attach the other in one step.',
      'An LRU (least recently used) cache holds a fixed number of key-value pairs. `get` returns a value and marks it recently used. `put` inserts or updates a key and evicts the least recently used key if the cache is full. Both must be O(1).',
      'A dictionary alone gives O(1) lookup, but it does not tell us which key is least recently used. A doubly linked list can move any node to the front in O(1) if we hold that node. So store a dictionary from key to node, and keep the list ordered from most recent at the front to least recent at the back. Use dummy head and tail nodes to remove the boundary cases.',
      'Copying a list with random pointers is another pointer puzzle. First clone each node and insert it directly after its original, so `A → A′ → B → B′`. Then set each clone’s random pointer to the original’s random pointer’s clone. Finally split the interleaved list into two lists. This uses O(1) extra space beyond the copied nodes.',
    ],
    analogy: {
      title: 'A desk with limited space',
      text: 'Your desk holds three folders. When you use a folder, you put it on top of the pile. When a new folder arrives and the desk is full, you remove the folder at the bottom. The pile is the doubly linked list; a label index is the hash map that lets you find any folder instantly.',
    },
    visual: {
      caption: 'LRU cache with capacity 2.',
      steps: [
        { label: 'put(1, 1)', text: 'Cache: [1]. Map: 1 → node 1.' },
        { label: 'put(2, 2)', text: 'Cache: [2, 1] (most recent first). Map: 1, 2.' },
        { label: 'get(1)', text: 'Found. Move 1 to front. Cache: [1, 2]. Return 1.' },
        { label: 'put(3, 3)', text: 'Full. Evict least recent key 2 from the back. Cache: [3, 1].' },
        { label: 'get(2)', text: 'Key 2 is absent. Return -1. Cache unchanged.' },
        { label: 'put(1, 9)', text: 'Key exists. Update value and move to front: [1, 3].' },
      ],
    },
    walkthrough: [
      { title: 'Merge with a dummy tail', text: 'Set `tail = dummy`. While both lists are non-empty, link the smaller front node to `tail.next` and advance that list. After the loop, attach whichever list remains. Return `dummy.next`.' },
      { title: 'Remember the LRU invariant', text: 'Most recently used is at the front; least recently used is at the back. Every `get` or `put` touches a key, so move its node to the front. When size exceeds capacity, remove `tail.prev` from both the list and the map.' },
      { title: 'Remove and insert are one job', text: 'Write two helper methods. `_remove(node)` links node.prev to node.next and node.next to node.prev. `_add_front(node)` inserts node just after the dummy head. With both, moving a node to the front is `_remove(node); _add_front(node)`.' },
    ],
    code: {
      title: 'LRU cache: hash map + doubly linked list',
      code: `class Node:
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
        node.next = self.head.next
        node.prev = self.head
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
      lineByLine: [
        { line: 'self.head, self.tail = Node(), Node()', explain: 'Two sentinel nodes bookend the list so add and remove never need None checks.' },
        { line: 'self.head.next, self.tail.prev = self.tail, self.head', explain: 'Starts with an empty list where head and tail point to each other.' },
        { line: 'node.prev.next = node.next', explain: 'Bypasses node from its predecessor.' },
        { line: 'node.next.prev = node.prev', explain: 'Bypasses node from its successor. Together these two lines detach any node in O(1).' },
        { line: 'node.next = self.head.next; node.prev = self.head', explain: 'Links the new node into the list just after the head.' },
        { line: 'self.head.next.prev = node; self.head.next = node', explain: 'Fixes the old first node’s prev pointer, then makes head point to the new node.' },
        { line: 'lru = self.tail.prev', explain: 'The node just before the tail is the least recently used node.' },
        { line: 'del self.nodes[lru.key]', explain: 'Removes the evicted key from the map so the size stays correct.' },
      ],
    },
    complexity: {
      time: 'O(1) per get/put, O(n + m) to merge two lists',
      timeWhy: 'Map lookup and node splicing are constant time. Merging follows each node of both lists once.',
      space: 'O(capacity) for the cache, O(1) extra for merging',
      spaceWhy: 'The cache stores at most capacity nodes and map entries. Merging reuses existing nodes.',
    },
    mistakes: [
      'Storing values instead of node references in the map; moving a node then requires a linear search.',
      'Updating an existing key without moving it to the front. It becomes most recently used even when only its value changes.',
      'Forgetting the dummy head and tail, leading to None-pointer bugs on a one-element cache.',
      'Evicting before checking whether the key already exists, which drops a recently used key when updating.',
    ],
    recognize: {
      when: 'Use a dummy merge for any sorted-list merge. Recognise LRU when the problem asks for a fixed-capacity cache with get/put in O(1). Use the hash-map + linked-list pair whenever you need O(1) lookup plus O(1) removal or recency ordering.',
      signals: ['“Merge two sorted lists”', '“LRU cache”, “get and put in O(1)”', '“Copy list with random pointer”', 'Need both fast lookup and dynamic ordering'],
      avoid: 'Do not use an LRU cache if access order does not matter; a plain dictionary is simpler. Do not merge lists by repeatedly scanning from the head; that becomes O(n²).',
    },
    quiz: [
      q('m3-lru-q1', 'm3', 'm3-merge-copy-lru', 'Which pair of structures gives an O(1) LRU cache?', ['Hash map and doubly linked list', 'Array and stack', 'Binary heap and queue', 'Two hash maps'], 0, 'The map finds a node by key; the doubly linked list moves or removes it in O(1).'),
      q('m3-lru-q2', 'm3', 'm3-merge-copy-lru', 'In the LRU list used here, which key is evicted?', ['The node just before the tail', 'The node just after the head', 'The newest key', 'The key with the largest value'], 0, 'Most recent is at the front, so the least recent sits at the back, just before the tail sentinel.'),
      q('m3-lru-q3', 'm3', 'm3-merge-copy-lru', 'What happens when merging two lists and one becomes empty?', ['Attach the remaining nodes of the other list in one step', 'Restart the merge from the dummy', 'Return None', 'Sort both lists again'], 0, 'The rest is already sorted and only needs one pointer link.'),
    ],
    exercises: [
      ex({
        id: 'm3-lru-e1',
        title: 'Merge two sorted lists',
        prompt: 'Merge two sorted linked lists and return the sorted head. Reuse the existing nodes. Both inputs may be empty.',
        method: 'merge_two_lists',
        signature: 'self, list1: ListNode | None, list2: ListNode | None',
        argTypes: ['ListNode', 'ListNode'],
        returnType: 'listNode',
        solution: `class Solution:
    def merge_two_lists(self, list1, list2):
        dummy = ListNode()
        tail = dummy
        while list1 is not None and list2 is not None:
            if list1.val <= list2.val:
                tail.next = list1
                list1 = list1.next
            else:
                tail.next = list2
                list2 = list2.next
            tail = tail.next
        tail.next = list1 if list1 is not None else list2
        return dummy.next
`,
        hints: ['Use a dummy node and a tail pointer.', 'Attach the smaller front node, then advance only that list and tail.', 'Attach the leftover list after the loop.'],
        tests: [t('interleaved', [[1, 2, 4], [1, 3, 4]], [1, 1, 2, 3, 4, 4]), t('both empty', [[], []], []), t('one empty', [[], [0]], [0]), t('all smaller', [[1, 2], [3, 4]], [1, 2, 3, 4])],
      }),
      designExercise({
        id: 'm3-lru-e2',
        title: 'Design an LRU cache',
        prompt: 'Implement `LRUCache(capacity)` with `get(key)` and `put(key, value)`. Both must run in O(1) average time. `get` returns -1 for a missing key.',
        className: 'LRUCache',
        argTypes: [],
        starter: `class LRUCache:
    def __init__(self, capacity: int):
        # TODO: set up the map and the doubly linked list
        pass

    def get(self, key: int) -> int:
        # TODO
        return -1

    def put(self, key: int, value: int) -> None:
        # TODO
        pass
`,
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
        hints: ['Map key to its node, not to the value.', 'Use dummy head and tail to avoid special cases.', 'On an update, move the existing node to the front too.'],
        tests: [
          t('standard', [['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]], [null, null, null, 1, null, -1, null, -1, 3, 4]),
          t('capacity one', [['LRUCache', 'put', 'get', 'put', 'get', 'get'], [[1], [2, 1], [2], [3, 2], [2], [3]]], [null, null, 1, null, -1, 2]),
          t('update existing', [['LRUCache', 'put', 'put', 'put', 'get'], [[2], [1, 1], [2, 2], [1, 9], [2]]], [null, null, null, null, 2]),
        ],
      }),
    ],
    practice: [
      { problemId: 21, note: 'Use a dummy node; attach the leftover list after the loop.' },
      { problemId: 146, note: 'Build both get and put in O(1). Test updating an existing key.' },
      { problemId: 234, note: 'Combine merging/reversal ideas: find the middle, reverse, compare.' },
    ],
    finalAssessment: final(
      [
        q('m3-lru-q1', 'm3', 'm3-merge-copy-lru', 'Which pair of structures gives an O(1) LRU cache?', ['Hash map and doubly linked list', 'Array and stack', 'Binary heap and queue', 'Two hash maps'], 0, 'The map finds a node by key; the doubly linked list moves or removes it in O(1).'),
        q('m3-lru-q2', 'm3', 'm3-merge-copy-lru', 'In the LRU list used here, which key is evicted?', ['The node just before the tail', 'The node just after the head', 'The newest key', 'The key with the largest value'], 0, 'Most recent is at the front, so the least recent sits at the back, just before the tail sentinel.'),
        q('m3-lru-q3', 'm3', 'm3-merge-copy-lru', 'What happens when merging two lists and one becomes empty?', ['Attach the remaining nodes of the other list in one step', 'Restart the merge from the dummy', 'Return None', 'Sort both lists again'], 0, 'The rest is already sorted and only needs one pointer link.'),
      ],
      [
        q('m3-lru-f1', 'm3', 'm3-merge-copy-lru', 'When updating an existing key in an LRU cache, what else must happen?', ['Move its node to the most-recent end', 'Increase the capacity by one', 'Evict the next key', 'Delete all cached entries'], 0, 'An update is a use, so the key becomes the most recently used.'),
        q('m3-lru-f2', 'm3', 'm3-merge-copy-lru', 'Why does copying a random-pointer list by interleaving use O(1) extra space?', ['Each clone is linked through the existing next pointers instead of a separate map', 'Random pointers are ignored', 'The copy shares values only', 'Python copies lists automatically'], 0, 'The original list itself temporarily stores the mapping from original node to clone.'),
      ],
    ),
  }),

  lesson({
    slug: 'm4-stacks',
    moduleId: 'm4',
    title: 'Stacks, Monotonic Stacks, and Expression Evaluation',
    summary: 'Use last-in-first-out order to match pairs, evaluate expressions, and find next greater elements.',
    minutes: 75,
    objectives: [
      'Implement a stack with a Python list and explain its O(1) operations.',
      'Use a monotonic stack for next greater element and daily temperatures.',
      'Evaluate postfix and infix expressions with a stack.',
    ],
    beginner: [
      'A stack is a last-in-first-out (LIFO) collection. You can push an item on top, pop the top item, and peek at the top. All three are O(1) with a Python list using `append()` and `pop()` at the end.',
      'Stacks are ideal when the most recent unfinished thing must be handled first: matching brackets, undo operations, function calls, and expression evaluation. A closing bracket must match the nearest unmatched opening bracket, which is exactly the stack top.',
      'A monotonic stack stores indices or values in sorted order. For “next greater element to the right”, keep a decreasing stack of unresolved indices. When a new value is larger than the value at the stack top, that new value is the next greater element for the top index. Pop it and record the answer. Each index is pushed and popped once, so the algorithm is O(n).',
      'To evaluate Reverse Polish Notation (postfix), push numbers. On an operator, pop the right operand first, then the left operand, compute, and push the result. For infix expressions, one stack holds values and another holds operators; apply operators according to precedence and parentheses.',
    ],
    analogy: {
      title: 'A stack of plates',
      text: 'You add a clean plate on top and take the top plate when you need one. You cannot pull out a middle plate without lifting the ones above it. A monotonic stack is a stack of plates sorted by size: when a bigger plate arrives, it hides and resolves every smaller plate on top.',
    },
    visual: {
      caption: 'Daily temperatures [73, 74, 75, 71, 69, 72, 76, 73].',
      steps: [
        { label: 'Day 0 (73)', text: 'Stack empty. Push index 0. Stack: [0].' },
        { label: 'Day 1 (74)', text: '74 > 73. Pop 0; answer[0] = 1 - 0 = 1. Push 1. Stack: [1].' },
        { label: 'Day 2 (75)', text: '75 > 74. Pop 1; answer[1] = 1. Push 2. Stack: [2].' },
        { label: 'Day 3 (71)', text: '71 < 75. Push 3. Stack: [2, 3].' },
        { label: 'Day 4 (69)', text: '69 < 71. Push 4. Stack: [2, 3, 4].' },
        { label: 'Day 5 (72)', text: 'Pop 4 (69): answer 1. Pop 3 (71): answer 2. 72 < 75, stop. Push 5. Stack: [2, 5].' },
        { label: 'Day 6 (76)', text: 'Pop 5 (72): answer 1. Pop 2 (75): answer 4. Push 6. Stack: [6].' },
        { label: 'Finish', text: 'Remaining indices have no warmer future day, so their answers stay 0.' },
      ],
    },
    walkthrough: [
      { title: 'Bracket matching', text: 'Keep a stack of expected closing brackets. For each opening bracket, push its partner. For each closing bracket, the stack must not be empty and its top must equal the current character. At the end, the stack must be empty.' },
      { title: 'Next greater element', text: 'Traverse left to right. While the stack is non-empty and the current value is greater than the value at the stack top, pop the top index and record the current index as its answer. Push the current index. Any indices left at the end have no greater element to the right.' },
      { title: 'Postfix evaluation', text: 'For each token: if it is a number, push it. Otherwise pop `b`, then pop `a`; push `a op b`. Order matters for subtraction and division. At the end, the stack holds exactly one number.' },
    ],
    code: {
      title: 'Daily temperatures with a monotonic stack',
      code: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    answer = [0] * len(temperatures)
    stack: list[int] = []
    for day, temp in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < temp:
            previous = stack.pop()
            answer[previous] = day - previous
        stack.append(day)
    return answer


def eval_rpn(tokens: list[str]) -> int:
    stack: list[int] = []
    for token in tokens:
        if token not in {"+", "-", "*", "/"}:
            stack.append(int(token))
            continue
        right, left = stack.pop(), stack.pop()
        if token == "+":
            stack.append(left + right)
        elif token == "-":
            stack.append(left - right)
        elif token == "*":
            stack.append(left * right)
        else:
            stack.append(int(left / right))
    return stack[-1]
`,
      lineByLine: [
        { line: 'answer = [0] * len(temperatures)', explain: 'Unanswered days keep 0, which is the required value when no warmer day exists.' },
        { line: 'stack: list[int] = []', explain: 'The stack stores day indices whose warmer day has not been found yet.' },
        { line: 'while stack and temperatures[stack[-1]] < temp:', explain: 'Today resolves every earlier day on top that is colder than today.' },
        { line: 'previous = stack.pop()', explain: 'Removes the resolved index so it is never processed again.' },
        { line: 'answer[previous] = day - previous', explain: 'The number of days to wait is the difference between the two indices.' },
        { line: 'right, left = stack.pop(), stack.pop()', explain: 'Postfix operands appear left then right. Pop right first.' },
        { line: 'stack.append(int(left / right))', explain: 'Division truncates toward zero, which matches the problem rules for these tokens.' },
      ],
    },
    complexity: {
      time: 'O(n)',
      timeWhy: 'Each index or token is pushed once and popped at most once, even though there is a nested while loop.',
      space: 'O(n)',
      spaceWhy: 'The stack and answer array can each hold n items.',
    },
    mistakes: [
      'Popping in the wrong order in expression evaluation, which breaks subtraction and division.',
      'Pushing values instead of indices in Daily Temperatures, making it impossible to compute the distance.',
      'Using `<=` instead of `<` when equal temperatures should not count as warmer.',
      'Forgetting to check that the stack is empty before peeking or popping.',
    ],
    recognize: {
      when: 'Use a stack for nesting and matching, undo history, or evaluating expressions. Use a monotonic stack when you need the next or previous greater/smaller element for each position.',
      signals: ['“Valid parentheses”, “nested brackets”', '“Next greater/smaller element”, “distance to warmer day”', '“Largest rectangle in histogram”, “trapping rain water”', '“Evaluate expression”, “decode nested string”'],
      avoid: 'Do not use a monotonic stack if the required order is not monotonic; for arbitrary range queries use a segment tree or sparse table. Do not use a stack when you need first-in-first-out order; that is a queue.',
    },
    quiz: [
      q('m4-stacks-q1', 'm4', 'm4-stacks', 'Which operation order makes a Python list act as an O(1) stack?', ['append and pop at the end', 'insert at 0 and pop at 0', 'sort then pop', 'index by the middle'], 0, 'End operations do not shift elements. Front operations are O(n).'),
      q('m4-stacks-q2', 'm4', 'm4-stacks', 'In `[2, 1, 5, 3]`, what is the next greater element to the right for 2?', ['5', '1', '3', 'None'], 0, 'Skipping 1, the first value to the right that is greater than 2 is 5.'),
      q('m4-stacks-q3', 'm4', 'm4-stacks', 'Why pop right before left when evaluating postfix subtraction?', ['The right operand was pushed last', 'The left operand is always smaller', 'Subtraction is commutative', 'It makes the stack sorted'], 0, 'For tokens ["a", "b", "-"], b is on top. The result is a - b, not b - a.'),
    ],
    exercises: [
      ex({
        id: 'm4-stacks-e1',
        title: 'Valid brackets',
        prompt: 'Return True if the string of `()[]{}` brackets is valid. Every opening bracket must close in the correct order.',
        method: 'is_valid',
        signature: 'self, s: str',
        argTypes: ['string'],
        solution: `class Solution:
    def is_valid(self, s: str) -> bool:
        pairs = {")": "(", "]": "[", "}": "{"}
        stack = []
        for char in s:
            if char in pairs:
                if not stack or stack[-1] != pairs[char]:
                    return False
                stack.pop()
            else:
                stack.append(char)
        return not stack
`,
        hints: ['Push opening brackets.', 'For a closing bracket, the top must be its matching opener.', 'At the end, no opening bracket may remain.'],
        tests: [t('valid', ['()[]{}'], true), t('nested', ['{[]}'], true), t('wrong order', ['(]'], false), t('unclosed', ['(('], false), t('empty', [''], true)],
      }),
      ex({
        id: 'm4-stacks-e2',
        title: 'Next greater element',
        prompt: 'For each value in `nums`, return the first greater value to its right, or -1 if none exists. Use a monotonic stack.',
        method: 'next_greater',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def next_greater(self, nums: list[int]) -> list[int]:
        result = [-1] * len(nums)
        stack = []
        for i, value in enumerate(nums):
            while stack and nums[stack[-1]] < value:
                result[stack.pop()] = value
            stack.append(i)
        return result
`,
        hints: ['Store unresolved indices in the stack.', 'When a larger value arrives, resolve all smaller values on top.', 'Remaining entries keep -1.'],
        tests: [t('mixed', [[2, 1, 2, 4, 3]], [4, 2, 4, -1, -1]), t('decreasing', [[5, 4, 3]], [-1, -1, -1]), t('increasing', [[1, 2, 3]], [2, 3, -1]), t('duplicates', [[1, 1, 2]], [2, 2, -1])],
      }),
    ],
    practice: [
      { problemId: 20, note: 'Use a dictionary of closing-to-opening brackets and one stack.' },
      { problemId: 739, note: 'Store indices. The stack holds days still waiting for warmth.' },
      { problemId: 155, note: 'Keep a second stack of minimum values alongside the main stack.' },
    ],
    finalAssessment: final(
      [
        q('m4-stacks-q1', 'm4', 'm4-stacks', 'Which operation order makes a Python list act as an O(1) stack?', ['append and pop at the end', 'insert at 0 and pop at 0', 'sort then pop', 'index by the middle'], 0, 'End operations do not shift elements. Front operations are O(n).'),
        q('m4-stacks-q2', 'm4', 'm4-stacks', 'In `[2, 1, 5, 3]`, what is the next greater element to the right for 2?', ['5', '1', '3', 'None'], 0, 'Skipping 1, the first value to the right that is greater than 2 is 5.'),
        q('m4-stacks-q3', 'm4', 'm4-stacks', 'Why pop right before left when evaluating postfix subtraction?', ['The right operand was pushed last', 'The left operand is always smaller', 'Subtraction is commutative', 'It makes the stack sorted'], 0, 'For tokens ["a", "b", "-"], b is on top. The result is a - b, not b - a.'),
      ],
      [
        q('m4-stacks-f1', 'm4', 'm4-stacks', 'Even with a while loop inside a for loop, why is the monotonic-stack algorithm O(n)?', ['Each index is pushed once and popped at most once in total', 'The while loop runs only once', 'Python optimises nested loops', 'The stack has constant size'], 0, 'Total pops are bounded by total pushes, which is n.'),
        q('m4-stacks-f2', 'm4', 'm4-stacks', 'Which value for token order ["4", "13", "5", "/", "+"] is correct?', ['6', '8', '2', '4'], 0, '13 / 5 truncates to 2, then 4 + 2 = 6.'),
      ],
    ),
  }),

  lesson({
    slug: 'm4-queues-deques',
    moduleId: 'm4',
    title: 'Queues, Deques, and Monotonic Queues',
    summary: 'Process items in arrival order and maintain the best value in a sliding range.',
    minutes: 70,
    objectives: [
      'Implement a queue with collections.deque and with two stacks.',
      'Use a deque for O(1) operations at both ends.',
      'Maintain a monotonic deque for sliding-window maximum.',
    ],
    beginner: [
      'A queue is first-in-first-out (FIFO). New items join at the back (enqueue), and the oldest item leaves from the front (dequeue). A Python list is a poor queue because `pop(0)` shifts every remaining element and costs O(n). Use `collections.deque`, whose `append` and `popleft` are O(1).',
      'A deque (double-ended queue) supports O(1) insertion and removal at both ends. Use it for BFS, sliding-window algorithms, and any problem where both the front and back change.',
      'A queue can also be built from two stacks. The `in` stack receives pushes. When you need to pop or peek and `out` is empty, move every item from `in` to `out`; the oldest item ends up on top. Each item moves at most once, so the amortised cost is O(1).',
      'A monotonic deque keeps candidate indices for a sliding-window maximum in decreasing value order. When a new value arrives, pop smaller values from the back; they can never be the maximum while the new value is in the window. Remove the front index when it falls out of the window. The front is always the current maximum.',
    ],
    analogy: {
      title: 'A ticket line and a VIP queue',
      text: 'A queue is a ticket line: first to arrive is first to be served. A deque is a line with a door at both ends. A monotonic queue is a line where a taller person arriving at the back makes every shorter person behind them irrelevant: those shorter people leave before they can ever be at the front while the taller person is still in line.',
    },
    visual: {
      caption: 'Sliding-window maximum of [1, 3, -1, -3, 5, 3, 6, 7] with k = 3.',
      steps: [
        { label: '1, 3, -1', text: 'Deque holds indices [1, 2] with values [3, -1]. Index 0 was popped when 3 arrived. Max = 3.' },
        { label: 'Add -3', text: 'Index 1 is in window [1..3]. Deque [1, 2, 3], values [3, -1, -3]. Max = 3.' },
        { label: 'Add 5', text: 'Pop smaller values -3, -1, 3. Deque [4]. Max = 5.' },
        { label: 'Add 3', text: 'Deque [4, 5], values [5, 3]. Max = 5.' },
        { label: 'Add 6', text: 'Pop 3 and 5. Deque [6]. Max = 6.' },
        { label: 'Add 7', text: 'Pop 6. Deque [7]. Max = 7.' },
        { label: 'Answers', text: '[3, 3, 5, 5, 6, 7].' },
      ],
    },
    walkthrough: [
      { title: 'Use deque as a queue', text: '`queue = deque()`, `queue.append(x)` to enqueue, `queue.popleft()` to dequeue. Check `if queue:` before reading `queue[0]` or popping.' },
      { title: 'Two-stack queue', text: 'Push onto `in_stack`. For pop or peek, if `out_stack` is empty, pop everything from `in_stack` and push it onto `out_stack`. Then pop or read the top of `out_stack`. `empty()` is true when both stacks are empty.' },
      { title: 'Monotonic deque for window maximum', text: 'For each right index: pop from the back while the back value is less than or equal to the current value; push right. If the front index is outside the window (`< right - k + 1`), remove it. Once right ≥ k - 1, the front value is the maximum of the current window.' },
    ],
    code: {
      title: 'Sliding-window maximum with a monotonic deque',
      code: `from collections import deque


def max_sliding_window(nums: list[int], k: int) -> list[int]:
    candidates: deque[int] = deque()
    answer: list[int] = []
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
      lineByLine: [
        { line: 'candidates: deque[int] = deque()', explain: 'Stores indices, not values, so we can tell when an index leaves the window.' },
        { line: 'while candidates and nums[candidates[-1]] <= value:', explain: 'A newer, larger value dominates every smaller or equal value at the back.' },
        { line: 'candidates.append(right)', explain: 'Adds the current index as a future maximum candidate.' },
        { line: 'window_start = right - k + 1', explain: 'The left edge of the window ending at right. It is negative until the first full window.' },
        { line: 'if candidates[0] < window_start:', explain: 'Removes the front only if it has fallen outside the window. At most one index expires per step.' },
        { line: 'if window_start >= 0:', explain: 'Start recording answers when the window has k elements.' },
        { line: 'answer.append(nums[candidates[0]])', explain: 'The deque is decreasing, so the front is the largest value in the current window.' },
      ],
    },
    complexity: {
      time: 'O(n)',
      timeWhy: 'Each index is appended once and removed at most once from either end of the deque.',
      space: 'O(k) for the deque, O(n) for the answer',
      spaceWhy: 'The deque holds at most k candidate indices. The output list holds n - k + 1 answers.',
    },
    mistakes: [
      'Using `list.pop(0)` as a queue; use deque.',
      'Storing values instead of indices in the monotonic deque, so expired candidates cannot be identified.',
      'Forgetting `<=` in the back-pop rule, leaving equal values that are dominated by the newer one.',
      'Removing the front index before adding the current index or reading out of an empty deque.',
    ],
    recognize: {
      when: 'Use BFS queues for level-order traversal and shortest paths in unweighted graphs. Use a monotonic deque when you need the max or min of every sliding window of fixed size k, or when a DP transition needs the best value in a moving window.',
      signals: ['“Sliding window maximum/minimum”', '“First item to arrive is served first”', 'BFS on a tree or graph', '“Jump game” variants with a window of reachable indices'],
      avoid: 'Do not use a monotonic deque for variable-size windows with arbitrary validity unless you adapt the expiry logic carefully. Do not use a deque as a stack by mixing ends without a clear reason.',
    },
    quiz: [
      q('m4-queues-q1', 'm4', 'm4-queues-deques', 'Which deque methods give an O(1) queue?', ['append and popleft', 'append and pop at the end', 'insert(0) and pop', 'sort and popleft'], 0, 'Appending at the back and removing from the front are both O(1) on deque.'),
      q('m4-queues-q2', 'm4', 'm4-queues-deques', 'In the sliding-window maximum, why pop smaller values from the back?', ['They can never be the maximum while the new larger value is in the window', 'They are duplicates', 'The window must be sorted', 'To keep the deque empty'], 0, 'The new value is newer and at least as large, so it outlives and dominates them.'),
      q('m4-queues-q3', 'm4', 'm4-queues-deques', 'In a two-stack queue, when are items moved from in_stack to out_stack?', ['When out_stack is empty and a pop or peek is needed', 'After every push', 'Only when the queue is empty', 'Never; both stacks are searched'], 0, 'Moving only when needed gives each item an amortised O(1) cost.'),
    ],
    exercises: [
      designExercise({
        id: 'm4-queues-e1',
        title: 'Implement a queue with two stacks',
        prompt: 'Implement `MyQueue` with `push(x)`, `pop()`, `peek()`, and `empty()`. Use two stacks. Amortised cost per operation must be O(1).',
        className: 'MyQueue',
        argTypes: [],
        starter: `class MyQueue:
    def __init__(self):
        # TODO: create two stacks
        pass

    def push(self, x: int) -> None:
        pass

    def pop(self) -> int:
        pass

    def peek(self) -> int:
        pass

    def empty(self) -> bool:
        pass
`,
        solution: `class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def push(self, x: int) -> None:
        self.in_stack.append(x)

    def _move(self) -> None:
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())

    def pop(self) -> int:
        self._move()
        return self.out_stack.pop()

    def peek(self) -> int:
        self._move()
        return self.out_stack[-1]

    def empty(self) -> bool:
        return not self.in_stack and not self.out_stack
`,
        hints: ['Push always goes to in_stack.', 'Move only when out_stack is empty.', 'After moving, the oldest element is at the top of out_stack.'],
        tests: [
          t('mixed', [['MyQueue', 'push', 'push', 'peek', 'pop', 'empty'], [[], [1], [2], [], [], []]], [null, null, null, 1, 1, false]),
          t('refill', [['MyQueue', 'push', 'pop', 'push', 'push', 'pop', 'pop', 'empty'], [[], [1], [], [2], [3], [], [], []]], [null, null, 1, null, null, 2, 3, true]),
        ],
      }),
      ex({
        id: 'm4-queues-e2',
        title: 'Evaluate Reverse Polish Notation',
        prompt: 'Evaluate an expression in postfix form. Valid operators are +, -, *, /. Division truncates toward zero. Return the integer result.',
        method: 'eval_rpn',
        signature: 'self, tokens: list[str]',
        argTypes: ['string[]'],
        solution: `class Solution:
    def eval_rpn(self, tokens: list[str]) -> int:
        stack = []
        for token in tokens:
            if token not in {"+", "-", "*", "/"}:
                stack.append(int(token))
                continue
            right, left = stack.pop(), stack.pop()
            if token == "+":
                stack.append(left + right)
            elif token == "-":
                stack.append(left - right)
            elif token == "*":
                stack.append(left * right)
            else:
                stack.append(int(left / right))
        return stack[-1]
`,
        hints: ['Push numbers as integers.', 'For an operator, pop the right operand, then the left.', 'Use int(left / right) for truncation toward zero.'],
        tests: [t('classic', [['2', '1', '+', '3', '*']], 9), t('division', [['4', '13', '5', '/', '+']], 6), t('negative', [['4', '3', '-']], 1), t('nested', [['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+']], 22)],
      }),
    ],
    practice: [
      { problemId: 239, note: 'Store indices in a deque. Remove expired indices before recording the answer.' },
      { problemId: 20, note: 'A stack is the simplest LIFO structure for bracket matching.' },
      { problemId: 739, note: 'Compare monotonic stack with monotonic deque: both remove dominated entries.' },
    ],
    finalAssessment: final(
      [
        q('m4-queues-q1', 'm4', 'm4-queues-deques', 'Which deque methods give an O(1) queue?', ['append and popleft', 'append and pop at the end', 'insert(0) and pop', 'sort and popleft'], 0, 'Appending at the back and removing from the front are both O(1) on deque.'),
        q('m4-queues-q2', 'm4', 'm4-queues-deques', 'In the sliding-window maximum, why pop smaller values from the back?', ['They can never be the maximum while the new larger value is in the window', 'They are duplicates', 'The window must be sorted', 'To keep the deque empty'], 0, 'The new value is newer and at least as large, so it outlives and dominates them.'),
        q('m4-queues-q3', 'm4', 'm4-queues-deques', 'In a two-stack queue, when are items moved from in_stack to out_stack?', ['When out_stack is empty and a pop or peek is needed', 'After every push', 'Only when the queue is empty', 'Never; both stacks are searched'], 0, 'Moving only when needed gives each item an amortised O(1) cost.'),
      ],
      [
        q('m4-queues-f1', 'm4', 'm4-queues-deques', 'What is the cost of `list.pop(0)` on a Python list of length n?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 0, 'All later elements shift left by one position.'),
        q('m4-queues-f2', 'm4', 'm4-queues-deques', 'For window size k, what is the maximum number of indices in a monotonic-deque state?', ['k', 'n', 'n - k', '2k'], 0, 'Indices older than the window are removed, so at most the current window contributes.'),
      ],
    ),
  }),

  lesson({
    slug: 'm5-hash-maps-sets',
    moduleId: 'm5',
    title: 'Hash Maps, Hash Sets, and Collisions',
    summary: 'Understand what happens inside a hash table and use maps and sets to remove nested loops.',
    minutes: 70,
    objectives: [
      'Explain hashing, buckets, collisions, and average O(1) operations.',
      'Choose a map or a set for lookup, counting, and deduplication.',
      'Use a “seen” map to solve pair and duplicate problems in one pass.',
    ],
    beginner: [
      'A hash table stores key-value pairs in an array of buckets. To store or look up a key, it computes `hash(key)`, maps that number to a bucket index, and checks the bucket. With a good hash and few collisions, this is O(1) on average.',
      'A collision happens when two different keys map to the same bucket. Real hash tables handle collisions with chaining (each bucket is a small list) or open addressing (probe for another empty slot). If many keys collide, lookup degrades toward O(n). Python dictionaries and sets resize to keep the load factor low.',
      'Keys must be hashable and immutable in practice: numbers, strings, tuples of hashable values. Lists and dictionaries are not hashable because changing them would change their hash. Values can be anything.',
      'Use a set when you only care whether a key exists. Use a dict when you need data attached to the key: a count, an index, a list of positions, or a group. Both turn a linear “is it there?” scan into an average O(1) check, often removing one loop from an O(n²) solution.',
    ],
    analogy: {
      title: 'Lockers with labels',
      text: 'A hash table is a wall of numbered lockers. A hash function turns each name into a locker number. Two names might map to the same locker; then the locker holds a small list, or the next locker is tried. If every locker is labelled and the wall is large enough, finding a name takes one quick look.',
    },
    visual: {
      caption: 'Insert keys 12, 5, 19, 7 into 5 buckets using key % 5.',
      steps: [
        { label: '12', text: '12 % 5 = 2. Bucket 2: [12].' },
        { label: '5', text: '5 % 5 = 0. Bucket 0: [5].' },
        { label: '19', text: '19 % 5 = 4. Bucket 4: [19].' },
        { label: '7', text: '7 % 5 = 2. Bucket 2 already has 12. Collision! Bucket 2: [12, 7].' },
        { label: 'Lookup 7', text: 'Hash to bucket 2, then scan its small chain: 12, 7. Found.' },
        { label: 'Why resize', text: 'With more keys than buckets, chains grow and lookup slows. Resizing to more buckets keeps chains short.' },
      ],
    },
    walkthrough: [
      { title: 'Two sum with a seen map', text: 'For each index i and value x, compute `needed = target - x`. If needed is in the map, return the earlier index and i. Otherwise store `seen[x] = i`. Checking before inserting prevents using the same index twice.' },
      { title: 'Choose set or map', text: 'If you only ask “have I seen this value?”, use a set. If you need the index, count, or grouped values, use a dict. If you need the count after a check, use `counts.get(key, 0)`.' },
      { title: 'Key design', text: 'For composite keys, use a tuple. For order-independent groups, sort the parts or build a count tuple. A key must contain everything that makes two items “the same” for your problem, and nothing that should keep them different.' },
    ],
    code: {
      title: 'Two sum in one pass',
      code: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for index, value in enumerate(nums):
        needed = target - value
        if needed in seen:
            return [seen[needed], index]
        seen[value] = index
    return []
`,
      lineByLine: [
        { line: 'seen: dict[int, int] = {}', explain: 'Maps each value seen so far to the index where it appeared.' },
        { line: 'for index, value in enumerate(nums):', explain: 'Processes each element once, in order.' },
        { line: 'needed = target - value', explain: 'The only partner that would complete the pair with the current value.' },
        { line: 'if needed in seen:', explain: 'An average O(1) lookup for the partner among earlier elements.' },
        { line: 'return [seen[needed], index]', explain: 'Returns both original indices. The earlier one comes first.' },
        { line: 'seen[value] = index', explain: 'Records the current value after checking, so one index cannot be used twice.' },
      ],
    },
    complexity: {
      time: 'O(n) average',
      timeWhy: 'One pass with average O(1) map lookup and insertion per element. Worst case O(n²) if every key collides.',
      space: 'O(n)',
      spaceWhy: 'The map may store every element’s value and index.',
    },
    mistakes: [
      'Adding the current value to the map before checking, allowing the same index to pair with itself.',
      'Using a list as a dictionary key, which raises TypeError.',
      'Assuming dict and set are O(1) in the worst case; state “average” unless you can guarantee hashing quality.',
      'Storing a value when you need its index; both loops and lookups need the information the problem asks for.',
    ],
    recognize: {
      when: 'Use hashing when you need fast membership, counting, positions, complement lookup, or grouping, and the order of elements does not support two pointers.',
      signals: ['“Find a pair that sums to…”, unsorted input', '“Contains duplicate”, “first unique”, “majority”', '“Two strings are isomorphic/anagrams”', '“Group items by a computed key”', 'Need to replace an O(n) lookup inside a loop'],
      avoid: 'Do not use hashing when you need sorted order or range queries; use sorting, binary search, or a tree. Do not assume hashing gives O(1) worst-case time. For tiny fixed alphabets, a list of counts can be simpler.',
    },
    quiz: [
      q('m5-hash-q1', 'm5', 'm5-hash-maps-sets', 'What is the average time for a dictionary lookup by key?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'A hash function maps the key to a bucket, which is checked directly on average.'),
      q('m5-hash-q2', 'm5', 'm5-hash-maps-sets', 'What is a collision in a hash table?', ['Two different keys map to the same bucket', 'A key is looked up twice', 'Two values are equal', 'The table runs out of keys'], 0, 'Different keys can share a bucket index; the table must resolve that sharing.'),
      q('m5-hash-q3', 'm5', 'm5-hash-maps-sets', 'Why does the Two Sum loop check `needed in seen` before `seen[value] = index`?', ['So the same index cannot be used twice', 'To keep the map sorted', 'To make the array immutable', 'To avoid returning indices'], 0, 'Checking first ensures the partner comes from an earlier position.'),
    ],
    exercises: [
      ex({
        id: 'm5-hash-e1',
        title: 'Contains duplicate',
        prompt: 'Return True if any value appears at least twice in `nums`, otherwise False. Aim for O(n) average time.',
        method: 'contains_duplicate',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def contains_duplicate(self, nums: list[int]) -> bool:
        seen = set()
        for value in nums:
            if value in seen:
                return True
            seen.add(value)
        return False
`,
        hints: ['Track seen values in a set.', 'Return True immediately when a value repeats.', 'Return False after the loop.'],
        tests: [t('duplicate', [[1, 2, 3, 1]], true), t('unique', [[1, 2, 3, 4]], false), t('empty', [[]], false), t('adjacent', [[5, 5]], true)],
      }),
      ex({
        id: 'm5-hash-e2',
        title: 'First unique character',
        prompt: 'Return the index of the first character in `s` that appears exactly once. Return -1 if none exists.',
        method: 'first_uniq_char',
        signature: 'self, s: str',
        argTypes: ['string'],
        solution: `class Solution:
    def first_uniq_char(self, s: str) -> int:
        counts: dict[str, int] = {}
        for char in s:
            counts[char] = counts.get(char, 0) + 1
        for index, char in enumerate(s):
            if counts[char] == 1:
                return index
        return -1
`,
        hints: ['Count every character first.', 'Then scan left to right and return the first count equal to 1.', 'Return -1 after the scan.'],
        tests: [t('first', ['leetcode'], 0), t('later', ['loveleetcode'], 2), t('none', ['aabb'], -1), t('single', ['z'], 0)],
      }),
    ],
    practice: [
      { problemId: 1, note: 'Store value → index. Check the needed partner before inserting.' },
      { problemId: 217, note: 'Compare a set solution with sorting. State the complexity of each.' },
      { problemId: 383, note: 'Build counts for one string, then consume them with the other.' },
    ],
    finalAssessment: final(
      [
        q('m5-hash-q1', 'm5', 'm5-hash-maps-sets', 'What is the average time for a dictionary lookup by key?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'A hash function maps the key to a bucket, which is checked directly on average.'),
        q('m5-hash-q2', 'm5', 'm5-hash-maps-sets', 'What is a collision in a hash table?', ['Two different keys map to the same bucket', 'A key is looked up twice', 'Two values are equal', 'The table runs out of keys'], 0, 'Different keys can share a bucket index; the table must resolve that sharing.'),
        q('m5-hash-q3', 'm5', 'm5-hash-maps-sets', 'Why does the Two Sum loop check `needed in seen` before `seen[value] = index`?', ['So the same index cannot be used twice', 'To keep the map sorted', 'To make the array immutable', 'To avoid returning indices'], 0, 'Checking first ensures the partner comes from an earlier position.'),
      ],
      [
        q('m5-hash-f1', 'm5', 'm5-hash-maps-sets', 'When does a hash-table lookup degrade toward O(n)?', ['When many keys collide into the same bucket', 'When keys are strings', 'When the table has a prime number of buckets', 'When values are integers'], 0, 'A long collision chain must be scanned linearly.'),
        q('m5-hash-f2', 'm5', 'm5-hash-maps-sets', 'Which object can be used as a dictionary key?', ['A tuple of integers', 'A list of integers', 'A dictionary', 'A set of integers'], 0, 'Tuples of hashable values are hashable; lists, dicts, and sets are not.'),
      ],
    ),
  }),

  lesson({
    slug: 'm5-hashing-patterns',
    moduleId: 'm5',
    title: 'Hashing Patterns: Grouping, Counting, and Prefixes',
    summary: 'Turn many lookup problems into one-pass maps with well-designed keys.',
    minutes: 70,
    objectives: [
      'Group items by a canonical key in O(n).',
      'Use count maps for top-k and frequency problems.',
      'Combine prefix sums with a hash map to count subarrays.',
    ],
    beginner: [
      'Hashing patterns repeat across many problems. The most common are complement lookup (Two Sum), membership (Contains Duplicate), frequency counting (Top K Frequent), grouping by a computed key (Group Anagrams), and prefix hashing (Subarray Sum Equals K).',
      'Grouping needs a canonical key: a value that is the same for items that belong together and different for items that do not. Anagrams share the same sorted letters or the same letter-count tuple. Coordinates on the same line, paths with the same slope, and states with equal counts all use the same idea.',
      'In frequency problems, build a `counts` map first, then choose among the keys by count. Sorting the distinct keys by count costs O(d log d) for d distinct values. A heap gives O(d log k), which you will meet in Module 8. For many problems, sorting distinct keys is fast enough.',
      'Prefix hashing combines prefix sums with a count map. Maintain the running prefix sum. Before adding the current prefix, add the number of earlier prefixes equal to `prefix - target`. Initialise the map with `{0: 1}`. This counts subarrays, including negative numbers, in O(n).',
    ],
    analogy: {
      title: 'Sorting mail into pigeonholes',
      text: 'Grouping anagrams is like sorting mail by a code computed from the address. Every piece with the same code goes into the same pigeonhole. You do not compare every piece of mail with every other piece; you compute the code once and go straight to the right pigeonhole.',
    },
    visual: {
      caption: 'Group ["eat", "tea", "tan", "ate", "nat", "bat"].',
      steps: [
        { label: '"eat"', text: 'Count key: (1,0,0,0,1,0,…,1). New group: ["eat"].' },
        { label: '"tea"', text: 'Same count key. Append: ["eat", "tea"].' },
        { label: '"tan"', text: 'New count key. Create ["tan"].' },
        { label: '"ate"', text: 'First key. Append: ["eat", "tea", "ate"].' },
        { label: '"nat"', text: 'Second key. Append: ["tan", "nat"].' },
        { label: '"bat"', text: 'New key. Create ["bat"]. Result: three groups.' },
      ],
    },
    walkthrough: [
      { title: 'Build the canonical key', text: 'Choose the cheapest key that captures equality. Sorting each word is O(L log L) per word. A 26-count tuple is O(L). For lowercase words, the tuple avoids sorting.' },
      { title: 'Group in a dict of lists', text: 'Use `groups.setdefault(key, []).append(word)`. After one pass, `list(groups.values())` is the answer. The order of groups and items in each group follows insertion order and is accepted when the problem allows any order.' },
      { title: 'Top k frequent', text: 'Count values in a dictionary. Sort `counts.items()` by count descending and take the first k keys. Ties may appear in any order unless the problem specifies one; tests should not depend on tie order.' },
      { title: 'Subarray sum with prefix hashing', text: 'Set `prefix = 0` and `counts = {0: 1}`. For each value: `prefix += value`; add `counts.get(prefix - k, 0)` to the answer; then increment `counts[prefix]`. The order matters because it counts subarrays ending at the current position.' },
    ],
    code: {
      title: 'Group anagrams with a count-tuple key',
      code: `from collections import defaultdict


def group_anagrams(words: list[str]) -> list[list[str]]:
    groups: dict[tuple[int, ...], list[str]] = defaultdict(list)
    for word in words:
        counts = [0] * 26
        for char in word:
            counts[ord(char) - ord("a")] += 1
        groups[tuple(counts)].append(word)
    return list(groups.values())
`,
      lineByLine: [
        { line: 'groups: dict[tuple[int, ...], list[str]] = defaultdict(list)', explain: 'A dictionary whose missing values are created as empty lists automatically.' },
        { line: 'counts = [0] * 26', explain: 'Counts for lowercase letters. A fresh list is needed for every word.' },
        { line: 'counts[ord(char) - ord("a")] += 1', explain: 'Maps each letter to an index from 0 to 25 and increments it.' },
        { line: 'groups[tuple(counts)].append(word)', explain: 'Lists are unhashable, so convert counts to a tuple key. Words with the same key are anagrams.' },
        { line: 'return list(groups.values())', explain: 'Each value is one group. The outer list holds all groups.' },
      ],
    },
    complexity: {
      time: 'O(total characters) for grouping',
      timeWhy: 'Each character is counted once and each key is built once. Hash operations are average O(1).',
      space: 'O(total characters)',
      spaceWhy: 'The dictionary keys and grouped words together store all input characters.',
    },
    mistakes: [
      'Reusing the same counts list across words without clearing it.',
      'Using a mutable list as a dict key instead of converting to a tuple or string.',
      'For sorting top-k counts with ties and comparing against a fixed order in tests; tie order can differ.',
      'Adding the current prefix to the map before counting `prefix - k`, which counts empty subarrays when k = 0.',
    ],
    recognize: {
      when: 'Use a count map when you see “frequency”, “top k”, “majority”, or “can we form X from Y”. Use a grouping key when items must be put into equivalence classes. Use prefix hashing when you count or detect subarrays with a target sum or balance.',
      signals: ['“Group anagrams”, “group by property”', '“Top k frequent”, “sort by frequency”', '“Subarray sum equals k”, “longest subarray with equal 0s and 1s”', '“First non-repeating”, “can form”'],
      avoid: 'Do not sort keys inside a hot loop if a count tuple is cheaper. Do not use prefix hashing when all values are positive and a sliding window is simpler. Do not forget prefix maps cost O(n) space.',
    },
    quiz: [
      q('m5-patterns-q1', 'm5', 'm5-hashing-patterns', 'Why convert the counts list to a tuple before using it as a dictionary key?', ['Lists are unhashable; tuples of integers are hashable', 'Tuples sort the counts automatically', 'Lists are slower to iterate', 'A tuple makes the key mutable'], 0, 'Dictionary keys must be hashable. A tuple of counts is immutable and hashable.'),
      q('m5-patterns-q2', 'm5', 'm5-hashing-patterns', 'For nums = [1, 1, 1] and k = 2, how many subarrays sum to k?', ['2', '1', '3', '0'], 0, 'The subarrays are [1,1] at indices 0–1 and 1–2.'),
      q('m5-patterns-q3', 'm5', 'm5-hashing-patterns', 'What does `defaultdict(list)` do when a missing key is accessed?', ['Creates an empty list for that key', 'Raises KeyError', 'Returns None', 'Deletes the key'], 0, 'The factory function list() builds the default value.'),
    ],
    exercises: [
      ex({
        id: 'm5-patterns-e1',
        title: 'Top k frequent elements',
        prompt: 'Return the k values that appear most often in `nums`. Values with equal counts may appear in any order; tests use distinct counts.',
        method: 'top_k_frequent',
        signature: 'self, nums: list[int], k: int',
        argTypes: ['int[]', 'int'],
        solution: `class Solution:
    def top_k_frequent(self, nums: list[int], k: int) -> list[int]:
        counts: dict[int, int] = {}
        for value in nums:
            counts[value] = counts.get(value, 0) + 1
        ordered = sorted(counts, key=lambda value: counts[value], reverse=True)
        return ordered[:k]
`,
        hints: ['Count occurrences in a dict.', 'Sort the distinct keys by count descending.', 'Slice the first k keys.'],
        tests: [t('basic', [[1, 1, 1, 2, 2, 3], 2], [1, 2]), t('one', [[1], 1], [1]), t('three', [[4, 4, 5, 5, 5, 6], 2], [5, 4])],
      }),
      ex({
        id: 'm5-patterns-e2',
        title: 'Longest consecutive sequence',
        prompt: 'Return the length of the longest run of consecutive integers in `nums`. Aim for O(n) average time with a set.',
        method: 'longest_consecutive',
        signature: 'self, nums: list[int]',
        argTypes: ['int[]'],
        solution: `class Solution:
    def longest_consecutive(self, nums: list[int]) -> int:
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
        hints: ['Put all values in a set.', 'Only start counting at value if value - 1 is absent.', 'Extend upward while value + length exists.'],
        tests: [t('classic', [[100, 4, 200, 1, 3, 2]], 4), t('two runs', [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], 9), t('empty', [[]], 0), t('single', [[5]], 1)],
      }),
    ],
    practice: [
      { problemId: 49, note: 'Use a count-tuple key to group words in one pass.' },
      { problemId: 347, note: 'Count first. Then sort distinct values or use a heap in Module 8.' },
      { problemId: 560, note: 'Combine a running prefix with a count map initialised to {0: 1}.' },
    ],
    finalAssessment: final(
      [
        q('m5-patterns-q1', 'm5', 'm5-hashing-patterns', 'Why convert the counts list to a tuple before using it as a dictionary key?', ['Lists are unhashable; tuples of integers are hashable', 'Tuples sort the counts automatically', 'Lists are slower to iterate', 'A tuple makes the key mutable'], 0, 'Dictionary keys must be hashable. A tuple of counts is immutable and hashable.'),
        q('m5-patterns-q2', 'm5', 'm5-hashing-patterns', 'For nums = [1, 1, 1] and k = 2, how many subarrays sum to k?', ['2', '1', '3', '0'], 0, 'The subarrays are [1,1] at indices 0–1 and 1–2.'),
        q('m5-patterns-q3', 'm5', 'm5-hashing-patterns', 'What does `defaultdict(list)` do when a missing key is accessed?', ['Creates an empty list for that key', 'Raises KeyError', 'Returns None', 'Deletes the key'], 0, 'The factory function list() builds the default value.'),
      ],
      [
        q('m5-patterns-f1', 'm5', 'm5-hashing-patterns', 'What is the worst-case time to build a prefix-hash count over n elements?', ['O(n²) if all keys collide, O(n) average', 'Always O(n)', 'Always O(log n)', 'Always O(n log n)'], 0, 'Average hash operations are O(1), but adversarial collisions can force linear bucket scans.'),
        q('m5-patterns-f2', 'm5', 'm5-hashing-patterns', 'In “longest consecutive sequence”, why only start counting when `value - 1` is absent?', ['To ensure each run is counted once from its true start', 'To skip negative numbers', 'To sort the set', 'To make every run length 1'], 0, 'Other values in the run would repeat work and still give no longer answer. Each run starts exactly once.'),
      ],
    ),
  }),
];
