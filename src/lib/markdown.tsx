import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-[var(--ink-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-paper-warm)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--ink-primary)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

/**
 * Safe structured Markdown renderer — produces React nodes only,
 * never calling dangerouslySetInnerHTML.
 */
export function SafeMarkdown({ content }: { content: string }) {
  const lines = content.trim().split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-list`} className="my-3 space-y-2 pl-5 list-disc marker:text-[var(--ink-primary)]">
        {listItems.map((item, idx) => (
          <li key={idx} className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {renderInline(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }

    if (line.startsWith("### ")) {
      flushList(`h3-${idx}`);
      blocks.push(
        <h3
          key={`h3-${idx}`}
          className="mt-5 mb-2 font-display text-2xl tracking-wide text-[var(--ink-primary)] first:mt-0"
        >
          {line.slice(4)}
        </h3>
      );
      return;
    }

    if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
      return;
    }

    flushList(`p-${idx}`);
    blocks.push(
      <p key={`p-${idx}`} className="my-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
        {renderInline(line)}
      </p>
    );
  });

  flushList("end");

  return <div className="space-y-1">{blocks}</div>;
}
