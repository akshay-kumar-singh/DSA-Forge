import React from 'react';
import { clsx } from 'clsx';
import type { AnswerLines } from '@/lib/google/types';

/**
 * Renders a model answer (see AnswerLines): paragraphs, "- " bullets with
 * "  - " sub-bullets, "1. " numbered steps, ``` code blocks, and inline
 * **bold** and `code`. Deliberately tiny — the answers are written for it.
 */
type Block =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: { text: string; sub: string[] }[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'code'; lines: string[] };

function toBlocks(lines: AnswerLines): Block[] {
  const blocks: Block[] = [];
  let code: string[] | null = null;
  for (const raw of lines) {
    if (raw.trim() === '```') {
      if (code) { blocks.push({ kind: 'code', lines: code }); code = null; } else code = [];
      continue;
    }
    if (code) { code.push(raw); continue; }
    const last = blocks[blocks.length - 1];
    if (/^ {2}- /.test(raw) && last?.kind === 'ul' && last.items.length) { last.items[last.items.length - 1].sub.push(raw.slice(4)); continue; }
    if (raw.startsWith('- ')) {
      if (last?.kind === 'ul') last.items.push({ text: raw.slice(2), sub: [] });
      else blocks.push({ kind: 'ul', items: [{ text: raw.slice(2), sub: [] }] });
      continue;
    }
    const num = /^\d+\. (.*)$/.exec(raw);
    if (num) {
      if (last?.kind === 'ol') last.items.push(num[1]);
      else blocks.push({ kind: 'ol', items: [num[1]] });
      continue;
    }
    if (raw.trim()) blocks.push({ kind: 'p', text: raw });
  }
  if (code) blocks.push({ kind: 'code', lines: code });
  return blocks;
}

/** **bold** and `code` inside a line. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? <strong key={i} className="gp-t1 font-semibold">{p.slice(2, -2)}</strong>
          : p.startsWith('`') && p.endsWith('`') && p.length > 1 ? <code key={i} className="gp-code">{p.slice(1, -1)}</code>
            : <React.Fragment key={i}>{p}</React.Fragment>,
      )}
    </>
  );
}

export default function RichText({ lines, className }: { lines: AnswerLines; className?: string }) {
  const blocks = toBlocks(lines);
  return (
    <div className={clsx('gp-rich', className)}>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case 'p': return <p key={i}><Inline text={b.text} /></p>;
          case 'ol': return <ol key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>;
          case 'code': return <pre key={i} className="gp-pre"><code>{b.lines.join('\n')}</code></pre>;
          case 'ul': return (
            <ul key={i}>
              {b.items.map((it, j) => (
                <li key={j}>
                  <Inline text={it.text} />
                  {it.sub.length > 0 && <ul>{it.sub.map((s, k) => <li key={k}><Inline text={s} /></li>)}</ul>}
                </li>
              ))}
            </ul>
          );
        }
      })}
    </div>
  );
}
