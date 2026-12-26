import type { ArgType, Harness, TestCase } from './types';

/**
 * Builds the Python harness appended to student code before it is sent to the
 * isolated execution service. The student never runs code on our server.
 */
export function buildPythonHarness(harness: Harness): string {
  const argTypes = harness.argTypes ?? [];
  return `
# ---- DSA Mastery 90 test harness (do not edit) ----
import json as _json, sys as _sys

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def _build_list(values):
    dummy = ListNode()
    tail = dummy
    for value in values:
        tail.next = ListNode(value)
        tail = tail.next
    return dummy.next

def _dump_list(node):
    values, seen = [], set()
    while node is not None:
        if id(node) in seen:
            values.append("<cycle>")
            break
        seen.add(id(node))
        values.append(node.val)
        node = node.next
    return values

def _build_tree(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = [root]
    i = 1
    while queue and i < len(values):
        node = queue.pop(0)
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i])
            queue.append(node.right)
        i += 1
    return root

def _dump_tree(root):
    if root is None:
        return []
    out, queue = [], [root]
    while queue:
        node = queue.pop(0)
        if node is None:
            out.append(None)
            continue
        out.append(node.val)
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out

_ARG_TYPES = ${JSON.stringify(argTypes)}
_HARNESS = ${JSON.stringify(harness)}

def _convert(value, kind):
    if kind == "ListNode":
        return _build_list(value) if value is not None else None
    if kind == "ListNode[]":
        return [_build_list(v) if v is not None else None for v in value]
    if kind == "cycleList":
        values, pos = value
        head = _build_list(values)
        if head is not None and pos >= 0:
            tail = head
            while tail.next is not None:
                tail = tail.next
            entry = head
            for _ in range(pos):
                entry = entry.next
            tail.next = entry
        return head
    if kind == "TreeNode":
        return _build_tree(value)
    return value

def _result(value):
    return_type = _HARNESS.get("returnType", "json")
    if return_type == "listNode":
        return _dump_list(value)
    if return_type == "treeNode":
        return _dump_tree(value)
    if return_type == "none":
        return None
    return value

def _run_case(payload):
    kind = _HARNESS["kind"]
    if kind == "design":
        operations, arguments = payload
        obj = None
        output = []
        for operation, args in zip(operations, arguments):
            if obj is None:
                obj = globals()[operation](*args)
                output.append(None)
            else:
                converted = [_convert(a, _ARG_TYPES[i] if i < len(_ARG_TYPES) else "json") for i, a in enumerate(args)]
                output.append(_result(getattr(obj, operation)(*converted)))
        return output
    args = [_convert(a, _ARG_TYPES[i] if i < len(_ARG_TYPES) else "json") for i, a in enumerate(payload)]
    if kind == "function":
        target = globals()[_HARNESS["name"]]
    else:
        target = getattr(Solution(), _HARNESS["name"])
    result = target(*args)
    return_type = _HARNESS.get("returnType", "json")
    if return_type == "firstArg":
        return _convert(args[0], "json") if isinstance(args[0], (list, int, str, dict)) else _result(args[0])
    if return_type == "lastArg":
        return args[-1]
    return _result(result)

_payload = _json.loads(_sys.stdin.read() or "[]")
print(_json.dumps(_run_case(_payload), separators=(",", ":"), ensure_ascii=False))
`;
}

export function buildProgram(code: string, harness: Harness): string {
  return `${code}\n${buildPythonHarness(harness)}`;
}

export function testToStdin(test: TestCase): string {
  return JSON.stringify(test.input);
}

export function stringifyExpected(value: unknown): string {
  return JSON.stringify(value);
}

export function parseActual(stdout: string): { ok: true; value: unknown } | { ok: false; error: string } {
  const lines = stdout
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const last = lines[lines.length - 1];
  if (!last) return { ok: false, error: 'No output was printed.' };
  try {
    return { ok: true, value: JSON.parse(last) as unknown };
  } catch {
    return { ok: false, error: `Output was not valid JSON: ${last.slice(0, 160)}` };
  }
}

export function deepEqual(actual: unknown, expected: unknown): boolean {
  if (Object.is(actual, expected)) return true;
  if (typeof actual !== typeof expected) return false;
  if (Array.isArray(actual) && Array.isArray(expected)) {
    if (actual.length !== expected.length) return false;
    return actual.every((value, index) => deepEqual(value, expected[index]));
  }
  if (actual && expected && typeof actual === 'object' && typeof expected === 'object') {
    const a = actual as Record<string, unknown>;
    const b = expected as Record<string, unknown>;
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;
    return aKeys.every((key) => key in b && deepEqual(a[key], b[key]));
  }
  return false;
}

/** Used by content tests to pick the right mock execution for each test. */
export type { ArgType };
