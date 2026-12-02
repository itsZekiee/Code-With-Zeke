"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type HighlightTone = "yellow" | "blue" | "mint" | "pink" | "peach";

const TONE_BG: Record<HighlightTone, string> = {
  yellow: "bg-[var(--pastel-yellow)]",
  blue: "bg-[var(--pastel-blue)]",
  mint: "bg-[var(--pastel-mint)]",
  pink: "bg-[var(--pastel-pink)]",
  peach: "bg-[var(--pastel-peach)]",
};

/**
 * Playful per-character spring hover for bold condensed display headlines.
 */
export function InteractiveDisplayText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap justify-center ${className}`}>
      {text.split("").map((char, idx) =>
        char === " " ? (
          <span key={`sp-${idx}`} className="w-[0.28em]" aria-hidden="true">
            &nbsp;
          </span>
        ) : (
          <motion.span
            key={`${char}-${idx}`}
            whileHover={{
              y: -7,
              rotate: idx % 2 === 0 ? -4 : 4,
              color: "#2563EB",
            }}
            transition={{ type: "spring", stiffness: 420, damping: 16 }}
            className="inline-block cursor-default"
          >
            {char}
          </motion.span>
        )
      )}
    </span>
  );
}

/**
 * Clickable phrase inside a sentence that cycles through curated alternatives.
 */
export function CyclePhrase({
  phrases,
  tone = "yellow",
}: {
  phrases: string[];
  tone?: HighlightTone;
}) {
  const [index, setIndex] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setIndex((prev) => (prev + 1) % phrases.length)}
      title="Click to cycle phrase"
      className={`group relative mx-1 inline-flex items-center rounded-md border border-[var(--border-strong)]/30 px-2 py-0.5 align-baseline transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer ${TONE_BG[tone]}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={phrases[index]}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="inline-block"
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/**
 * Interactive highlighted word/term with a tactile hover lift and click-to-toggle note tooltip.
 */
export function InteractiveHighlight({
  label,
  note,
  tone = "mint",
}: {
  label: string;
  note: string;
  tone?: HighlightTone;
}) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-block">
      <motion.button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        className={`rounded px-1.5 py-0.5 font-semibold text-[var(--ink-primary)] underline decoration-[var(--border-strong)]/40 decoration-dashed underline-offset-4 transition-colors cursor-pointer ${TONE_BG[tone]}`}
      >
        {label}
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-56 -translate-x-1/2 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--surface-ink)] px-3 py-2 text-left font-mono text-[11px] font-normal leading-snug text-[var(--bg-paper)] shadow-lg"
          >
            {note}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
