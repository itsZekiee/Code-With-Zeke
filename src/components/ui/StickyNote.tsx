import type { ReactNode } from "react";

export type StickyTone = "yellow" | "blue" | "mint" | "pink" | "peach";

const TONE_MAP: Record<StickyTone, string> = {
  yellow: "bg-[var(--pastel-yellow)] text-[var(--ink-primary)]",
  blue: "bg-[var(--pastel-blue)] text-[var(--ink-primary)]",
  mint: "bg-[var(--pastel-mint)] text-[var(--ink-primary)]",
  pink: "bg-[var(--pastel-pink)] text-[var(--ink-primary)]",
  peach: "bg-[var(--pastel-peach)] text-[var(--ink-primary)]",
};

interface StickyNoteProps {
  tone?: StickyTone;
  rotate?: string;
  withTape?: boolean;
  className?: string;
  children: ReactNode;
}

export function StickyNote({
  tone = "yellow",
  rotate = "",
  withTape = false,
  className = "",
  children,
}: StickyNoteProps) {
  return (
    <div
      className={`tilt-sticker relative rounded-md border border-[var(--border-strong)]/20 px-4 py-3 shadow-[0_4px_12px_rgba(20,20,19,0.08)] ${TONE_MAP[tone]} ${rotate} ${className}`}
    >
      {withTape ? (
        <span
          aria-hidden="true"
          className="tape-strip pointer-events-none absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-2 rounded-[2px]"
        />
      ) : null}
      {children}
    </div>
  );
}
