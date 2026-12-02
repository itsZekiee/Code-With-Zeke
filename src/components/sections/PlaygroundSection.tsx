"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { StickyNote } from "@/components/ui/StickyNote";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { InteractiveDisplayText } from "@/components/ui/InteractiveText";
import type { PortfolioPlaygroundItem } from "@/lib/fallback-data";

const DesignTokenWorkbench = dynamic(
  () => import("@/components/playground/DesignTokenWorkbench"),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 animate-pulse rounded-xl border border-black/10 bg-[var(--bg-paper-warm)]" />
    ),
  }
);

const ShaderCanvasSketch = dynamic(
  () => import("@/components/playground/ShaderCanvasSketch"),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 animate-pulse rounded-xl border border-black/10 bg-[var(--bg-paper-warm)]" />
    ),
  }
);

const ApiResilienceSandbox = dynamic(
  () => import("@/components/playground/ApiResilienceSandbox"),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 animate-pulse rounded-xl border border-black/10 bg-[var(--bg-paper-warm)]" />
    ),
  }
);

interface PlaygroundSectionProps {
  items: PortfolioPlaygroundItem[];
  showFullLink?: boolean;
}

export function PlaygroundSection({
  items,
  showFullLink = true,
}: PlaygroundSectionProps) {
  return (
    <section
      id="playground"
      aria-labelledby="playground-heading"
      className="paper-dots border-b-2 border-[var(--border-strong)] px-3 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-hand text-2xl font-semibold text-[var(--ink-secondary)]">
                interactive sandboxes &amp; sketches
              </p>
              <h2
                id="playground-heading"
                className="mt-1 font-display text-5xl tracking-wide text-[var(--ink-primary)] sm:text-6xl"
              >
                <InteractiveDisplayText text="JUST FOR FUN" />
              </h2>
            </div>

            {showFullLink ? (
              <Link
                href="/playground"
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--border-strong)] bg-white px-4 py-2 font-mono text-xs font-bold text-[var(--ink-primary)] shadow-[var(--shadow-tactile)] transition-all hover:-translate-y-0.5 hover:bg-[var(--pastel-yellow)]"
              >
                OPEN FULL PLAYGROUND
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </Reveal>

        <StaggerGroup stagger={0.11} className="mt-10 grid gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <motion.article
                id={item.slug}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col justify-between rounded-2xl border-2 border-[var(--border-strong)] bg-white p-5 shadow-[var(--shadow-tactile)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <StickyNote
                      tone={item.tone}
                      withTape
                      className="!px-3 !py-1 !shadow-none"
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
                        {item.stickerLabel}
                      </span>
                    </StickyNote>
                    <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                      {item.demoType}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl tracking-wide text-[var(--ink-primary)]">
                    {item.title.toUpperCase()}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.description}
                  </p>

                  <div className="mt-4">
                    {item.slug === "token-workbench" && <DesignTokenWorkbench />}
                    {item.slug === "kinetic-ink-field" && <ShaderCanvasSketch />}
                    {item.slug === "api-resilience-sandbox" && (
                      <ApiResilienceSandbox />
                    )}
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
