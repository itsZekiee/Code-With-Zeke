"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  GitBranch,
  Scale,
} from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { InteractiveDisplayText } from "@/components/ui/InteractiveText";
import type { PortfolioProject } from "@/lib/fallback-data";
import type { RoleFilter } from "./HeroSection";

interface FeaturedWorksSectionProps {
  projects: PortfolioProject[];
  activeRole: RoleFilter;
}

const ROLE_BADGE_COPY: Record<PortfolioProject["roleFocus"], string> = {
  both: "FULL-STACK + UI",
  fullstack: "FULL-STACK",
  ui: "UI & SYSTEMS",
};

function formatPublishedDate(iso: string): string {
  const date = new Date(iso);
  return date
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
}

export function FeaturedWorksSection({
  projects,
  activeRole,
}: FeaturedWorksSectionProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const filtered =
    activeRole === "all"
      ? projects
      : projects.filter(
          (project) =>
            project.roleFocus === activeRole || project.roleFocus === "both"
        );

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="paper-ruled border-b-2 border-[var(--border-strong)] px-3 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-hand text-2xl font-semibold text-[var(--ink-secondary)]">
                selected case studies
              </p>
              <h2
                id="works-heading"
                className="mt-1 font-display text-5xl tracking-wide text-[var(--ink-primary)] sm:text-6xl"
              >
                <InteractiveDisplayText text="FEATURED WORKS" />
              </h2>
            </div>
            <p className="max-w-sm font-mono text-xs leading-relaxed text-[var(--ink-muted)]">
              Showing {filtered.length} of {projects.length} case studies. Every
              project documents UX decisions, system architecture, tradeoffs,
              and outcomes.
            </p>
          </div>
        </Reveal>

        {/* Stacked Editorial Folder Cards with Animated Filtering */}
        <motion.div layout className="mt-10 space-y-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const isDark = project.caseMeta.theme === "dark";
              const isYellow = project.caseMeta.theme === "yellow";
              const isExpanded = expandedSlug === project.slug;

              const cardSurface = isDark
                ? "bg-[var(--surface-ink)] text-[var(--bg-paper)] border-[var(--border-strong)]"
                : isYellow
                  ? "bg-[var(--pastel-yellow)] text-[var(--ink-primary)] border-[var(--border-strong)]"
                  : "bg-white text-[var(--ink-primary)] border-[var(--border-strong)]";

              const mutedText = isDark
                ? "text-stone-300"
                : "text-[var(--ink-secondary)]";

              const tabSurface = isDark
                ? "bg-[var(--surface-ink)] text-[var(--pastel-yellow)]"
                : isYellow
                  ? "bg-[var(--pastel-yellow)] text-[var(--ink-primary)]"
                  : "bg-[var(--pastel-blue)] text-[var(--ink-primary)]";

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.06, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group"
                >
                  {/* Folder Tab */}
                  <div className="flex items-center gap-2 pl-4">
                    <span
                      className={`inline-flex items-center gap-2 rounded-t-lg border-2 border-b-0 border-[var(--border-strong)] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider ${tabSurface}`}
                    >
                      PROJECT 0{index + 1} · {ROLE_BADGE_COPY[project.roleFocus]}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                      {project.caseMeta.attribution}
                    </span>
                  </div>

                  {/* Folder Body */}
                  <div
                    className={`rounded-2xl rounded-tl-none border-2 p-6 shadow-[var(--shadow-tactile)] transition-transform duration-200 group-hover:-translate-y-0.5 md:p-8 ${cardSurface}`}
                  >
                    <div className="grid gap-6 md:grid-cols-12 md:items-center">
                      {/* Copy & Metrics */}
                      <div className="flex flex-col justify-between md:col-span-6">
                        <div>
                          <p
                            className={`font-mono text-[11px] tracking-widest ${mutedText}`}
                          >
                            {formatPublishedDate(project.publishedAt)}
                          </p>
                          <h3 className="mt-2 font-display text-4xl tracking-wide sm:text-5xl">
                            {project.title.toUpperCase()}
                          </h3>
                          <p
                            className={`mt-2 text-base font-semibold leading-snug ${mutedText}`}
                          >
                            {project.subtitle}
                          </p>
                          <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>
                            {project.summary}
                          </p>

                          {/* Tags */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag.id}
                                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold transition-transform hover:-translate-y-0.5 ${
                                  isDark
                                    ? "border-stone-600 bg-stone-800 text-stone-100"
                                    : "border-[var(--border-strong)]/20 bg-white/85 text-[var(--ink-primary)]"
                                }`}
                              >
                                {tag.name}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Key Metrics Row */}
                        <div className="mt-6 grid grid-cols-3 gap-2">
                          {project.metrics.slice(0, 3).map((metric) => (
                            <motion.div
                              key={metric.id}
                              whileHover={{ y: -2 }}
                              className={`rounded-lg border p-2.5 ${
                                isDark
                                  ? "border-stone-700 bg-stone-900/90"
                                  : "border-[var(--border-strong)]/20 bg-[var(--bg-paper)]"
                              }`}
                            >
                              <p className="font-display text-2xl leading-none">
                                {metric.value}
                              </p>
                              <p
                                className={`mt-1 font-mono text-[10px] leading-tight ${mutedText}`}
                              >
                                {metric.label}
                              </p>
                            </motion.div>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <Link
                            href={`/projects/${project.slug}`}
                            className={`inline-flex items-center gap-2 rounded-lg border-2 px-4 py-2 font-mono text-xs font-bold tracking-wider transition-transform hover:-translate-y-0.5 ${
                              isDark
                                ? "border-[var(--pastel-yellow)] bg-[var(--pastel-yellow)] text-[var(--ink-primary)] hover:bg-white"
                                : "border-[var(--border-strong)] bg-[var(--ink-primary)] text-[var(--bg-paper)] hover:bg-[#2a2a28]"
                            }`}
                          >
                            READ CASE STUDY
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          {project.caseMeta.tradeoffs.length > 0 ? (
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() =>
                                setExpandedSlug(isExpanded ? null : project.slug)
                              }
                              className={`inline-flex items-center gap-1 rounded-lg border px-3 py-2 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                                isDark
                                  ? "border-stone-600 bg-stone-800/80 text-stone-100 hover:bg-stone-700"
                                  : "border-[var(--border-strong)]/30 bg-white/80 text-[var(--ink-primary)] hover:bg-white"
                              }`}
                            >
                              <Scale className="h-3 w-3" aria-hidden="true" />
                              {isExpanded ? "Hide Tradeoffs" : "Peek Tradeoffs"}
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          ) : null}

                          {project.repoUrl ? (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline-offset-4 hover:underline ${mutedText}`}
                            >
                              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                              Source
                            </a>
                          ) : null}

                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline-offset-4 hover:underline ${mutedText}`}
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              Live
                            </a>
                          ) : null}
                        </div>
                      </div>

                      {/* Cover Artwork */}
                      <div className="md:col-span-6">
                        <Link
                          href={`/projects/${project.slug}`}
                          aria-label={`Open ${project.title} case study`}
                          className="block overflow-hidden rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-paper-warm)] shadow-md"
                          style={
                            project.caseMeta.coverBg
                              ? { backgroundColor: project.caseMeta.coverBg }
                              : undefined
                          }
                        >
                          <div className="relative aspect-[16/10] w-full">
                            <Image
                              src={project.coverImageUrl}
                              alt={`${project.title} case study preview`}
                              width={960}
                              height={600}
                              className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                                project.caseMeta.coverFit === "contain"
                                  ? "object-contain p-2"
                                  : project.caseMeta.coverFit === "cover-left"
                                    ? "object-cover object-left"
                                    : "object-cover"
                              }`}
                            />
                          </div>
                        </Link>
                      </div>
                    </div>

                    {/* Interactive Inline Tradeoffs Peek */}
                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div
                            className={`mt-6 grid gap-3 border-t pt-5 md:grid-cols-2 ${
                              isDark
                                ? "border-stone-700"
                                : "border-[var(--border-strong)]/20"
                            }`}
                          >
                            {project.caseMeta.tradeoffs.map((t) => (
                              <div
                                key={t.title}
                                className={`rounded-xl border p-4 ${
                                  isDark
                                    ? "border-stone-700 bg-stone-900/80"
                                    : "border-[var(--border-strong)]/20 bg-[var(--bg-paper)]"
                                }`}
                              >
                                <p className="font-mono text-[11px] font-bold uppercase tracking-wider">
                                  {t.title}
                                </p>
                                <p className={`mt-1.5 text-xs font-semibold ${mutedText}`}>
                                  {t.decision}
                                </p>
                                <p className={`mt-1 text-xs leading-relaxed opacity-85 ${mutedText}`}>
                                  {t.rationale}
                                </p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
