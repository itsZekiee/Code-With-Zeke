import type { ReactNode } from "react";

interface SelectionBoxProps {
  children: ReactNode;
  label?: string;
  className?: string;
}

/**
 * Figma-inspired bounding box with crisp corner anchor handles.
 */
export function SelectionBox({ children, label, className = "" }: SelectionBoxProps) {
  return (
    <div
      className={`relative inline-block border-2 border-[var(--accent-selection)] bg-white/85 px-6 py-2 shadow-sm ${className}`}
    >
      {label ? (
        <span className="absolute -top-6 left-0 rounded bg-[var(--accent-selection)] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-white">
          {label}
        </span>
      ) : null}

      {/* Four Figma-style anchor handles */}
      <span
        aria-hidden="true"
        className="absolute -left-1.5 -top-1.5 h-3 w-3 border-2 border-[var(--accent-selection)] bg-white"
      />
      <span
        aria-hidden="true"
        className="absolute -right-1.5 -top-1.5 h-3 w-3 border-2 border-[var(--accent-selection)] bg-white"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-2 border-[var(--accent-selection)] bg-white"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-2 border-[var(--accent-selection)] bg-white"
      />

      {children}
    </div>
  );
}
