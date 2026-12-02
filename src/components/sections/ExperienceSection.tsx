"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, Smile } from "lucide-react";
import { StickyNote } from "@/components/ui/StickyNote";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { InteractiveDisplayText } from "@/components/ui/InteractiveText";
import {
  AFFILIATIONS,
  CREDENTIALS_AND_HONORS,
  type PortfolioExperience,
} from "@/lib/fallback-data";

interface ExperienceSectionProps {
  experiences: PortfolioExperience[];
}

type ResponsibilityView = "split" | "ui" | "engineering";

function formatDateRange(start: string, end: string | null): string {
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  return `${fmt(start)} — ${end ? fmt(end) : "Present"}`;
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const [viewMode, setViewMode] = useState<ResponsibilityView>("split");
  const [wiggleCount, setWiggleCount] = useState(0);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="paper-ruled border-b-2 border-[var(--border-strong)] px-3 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Organizations, Campus & CTF Communities Strip */}
        <Reveal className="text-center">
          <p className="font-hand text-2xl font-semibold text-[var(--ink-secondary)]">
            organizations, communities &amp; ctf arenas
          </p>
        </Reveal>
        <StaggerGroup
          stagger={0.06}
          className="mt-4 flex flex-wrap items-center justify-center gap-3"
        >
          {AFFILIATIONS.map((org) => (
            <StaggerItem key={org.name} y={12}>
              <motion.div whileHover={{ y: -3, rotate: -1 }}>
                <StickyNote tone={org.tone} className="!px-4 !py-2 !shadow-xs">
                  <span className="font-mono text-xs font-bold tracking-wide">
                    {org.name}
                  </span>
                  <span className="ml-2 font-mono text-[10px] opacity-75">
                    {org.tag}
                  </span>
                </StickyNote>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Chronological Roles */}
        <div className="mt-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="experience-heading"
                  className="font-display text-5xl tracking-wide text-[var(--ink-primary)] sm:text-6xl"
                >
                  <InteractiveDisplayText text="EXPERIENCE & IMPACT" />
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[var(--ink-secondary)] sm:text-base">
                  Hands-on OJT engineering and student community leadership—with
                  a clear split between UI/UX design and full-stack development
                  contributions.
                </p>
              </div>

              {/* Interactive Responsibility Lens Toggle */}
              <div
                role="group"
                aria-label="Filter experience responsibilities"
                className="inline-flex rounded-lg border-2 border-[var(--border-strong)] bg-white p-1 shadow-xs"
              >
                {(
                  [
                    { id: "split", label: "Split View" },
                    { id: "ui", label: "UI & UX" },
                    { id: "engineering", label: "Full-Stack" },
                  ] as const
                ).map((tab) => {
                  const active = viewMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setViewMode(tab.id)}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--pastel-yellow)] text-[var(--ink-primary)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <StaggerGroup stagger={0.12} className="mt-8 space-y-6">
            {experiences.map((exp) => (
              <StaggerItem key={exp.id}>
                <article className="rounded-2xl border-2 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-tactile)] transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-3xl tracking-wide text-[var(--ink-primary)]">
                          {exp.companyName.toUpperCase()}
                        </h3>
                        <span className="rounded-full border border-[var(--border-strong)]/20 bg-[var(--pastel-yellow)] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                          {exp.highlightsJson.attribution === "lead"
                            ? "Founder & Mentor"
                            : exp.highlightsJson.attribution === "solo"
                              ? "Solo Ownership"
                              : "OJT / Team Contribution"}
                        </span>
                      </div>
                      <p className="mt-1 text-base font-semibold text-[var(--ink-secondary)]">
                        {exp.roleTitle}
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[var(--ink-muted)] sm:text-right">
                      <p className="font-semibold text-[var(--ink-primary)]">
                        {formatDateRange(exp.startDate, exp.endDate)}
                      </p>
                      <p>{exp.location}</p>
                    </div>
                  </div>

                  {/* Design vs Engineering Responsibilities */}
                  <div
                    className={`mt-5 grid gap-5 ${
                      viewMode === "split" ? "md:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {viewMode !== "engineering" ? (
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-paper)] p-4">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                          UI &amp; UX Contributions
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-secondary)]">
                          {exp.highlightsJson.designResponsibilities.map(
                            (item) => (
                              <li key={item} className="leading-relaxed">
                                • {item}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    ) : null}

                    {viewMode !== "ui" ? (
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-paper)] p-4">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                          Full-Stack &amp; Mentorship Contributions
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-secondary)]">
                          {exp.highlightsJson.engineeringResponsibilities.map(
                            (item) => (
                              <li key={item} className="leading-relaxed">
                                • {item}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    ) : null}
                  </div>

                  {/* Outcomes */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.highlightsJson.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)]/20 bg-[var(--pastel-mint)] px-3 py-1 font-mono text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        {outcome}
                      </span>
                    ))}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Certifications, Academic Honors & CTF Recognition */}
        <div className="mt-12">
          <Reveal>
            <div className="flex items-center gap-2">
              <Award
                className="h-5 w-5 text-[var(--ink-primary)]"
                aria-hidden="true"
              />
              <h3 className="font-display text-3xl tracking-wide text-[var(--ink-primary)]">
                CERTIFICATIONS, HONORS &amp; CTF RECOGNITION
              </h3>
            </div>
          </Reveal>
          <StaggerGroup
            stagger={0.09}
            className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CREDENTIALS_AND_HONORS.map((cred) => (
              <StaggerItem key={cred.title}>
                <motion.div
                  whileHover={{ y: -4, rotate: -1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="h-full"
                >
                  <StickyNote
                    tone={cred.tone}
                    withTape
                    className="flex h-full flex-col justify-between p-4"
                  >
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-75">
                      {cred.category}
                    </p>
                    <p className="mt-2 text-sm font-extrabold leading-snug text-[var(--ink-primary)]">
                      {cred.title}
                    </p>
                    <p className="mt-2 font-mono text-[11px] leading-snug text-[var(--ink-secondary)]">
                      {cred.issuer}
                    </p>
                  </StickyNote>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Interactive Smiley CTA Bridge */}
        <Reveal className="mt-14 flex flex-col items-center text-center">
          <motion.button
            type="button"
            aria-label="Say hello"
            onClick={() => setWiggleCount((c) => c + 1)}
            key={wiggleCount}
            animate={
              wiggleCount > 0
                ? { rotate: [0, -14, 14, -8, 8, 0], scale: [1, 1.12, 1] }
                : undefined
            }
            whileHover={{ scale: 1.08, rotate: 8 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.45 }}
            className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--border-strong)] bg-[var(--pastel-yellow)] shadow-[var(--shadow-tactile)] cursor-pointer"
          >
            <Smile
              className="h-9 w-9 text-[var(--ink-primary)]"
              aria-hidden="true"
            />
          </motion.button>
          <a
            href="#contact"
            className="mt-4 font-display text-4xl tracking-wide text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-selection)]"
          >
            <InteractiveDisplayText text="LET'S TALK" />
          </a>
          <p className="mt-1 max-w-md text-sm text-[var(--ink-secondary)]">
            Hiring for a Junior Full-Stack or UI Designer role, planning a
            freelance build, or want to collaborate with Zypher Studio? Drop a
            note below.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
