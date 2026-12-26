'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const KEYWORDS = new Set([
  'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except',
  'False', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'None', 'nonlocal', 'not',
  'or', 'pass', 'raise', 'return', 'True', 'try', 'while', 'with', 'yield', 'match', 'case',
]);

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Lightweight Python tokenizer for display only (no eval, no dependencies).
 * Returns escaped HTML with token spans for the editor overlay and code blocks.
 */
export function highlightPython(source: string): string {
  const pattern =
    /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b[A-Za-z_]\w*\b)|(\b\d+(?:\.\d+)?\b)/g;
  let output = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source)) !== null) {
    output += escapeHtml(source.slice(lastIndex, match.index));
    const [text, comment, string, word, number] = match;
    if (comment) {
      output += `<span class="tok-com">${escapeHtml(text)}</span>`;
    } else if (string) {
      output += `<span class="tok-str">${escapeHtml(text)}</span>`;
    } else if (number) {
      output += `<span class="tok-num">${escapeHtml(text)}</span>`;
    } else if (word) {
      if (KEYWORDS.has(word)) {
        output += `<span class="tok-kw">${escapeHtml(word)}</span>`;
      } else if (source[match.index + word.length] === '(') {
        output += `<span class="tok-fn">${escapeHtml(word)}</span>`;
      } else {
        output += escapeHtml(word);
      }
    }
    lastIndex = match.index + text.length;
  }
  output += escapeHtml(source.slice(lastIndex));
  // A trailing newline keeps the overlay the same height as the textarea while typing.
  return `${output}\n`;
}

export function PythonCodeBlock({
  code,
  title,
  maxHeight,
}: {
  code: string;
  title?: string;
  maxHeight?: number;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-block">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--sand-tint)] px-3 py-2">
        <span className="flex items-center gap-1.5 text-[0.72rem] font-semibold tracking-wide text-[var(--muted)]">
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" aria-hidden />
          {title ?? 'Python 3'}
        </span>
        <button type="button" onClick={copy} className="btn btn-sm" aria-label="Copy code">
          {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="code-pre" style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}>
        <code dangerouslySetInnerHTML={{ __html: highlightPython(code) }} />
      </pre>
    </div>
  );
}
