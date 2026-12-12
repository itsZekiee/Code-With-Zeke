"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, GraduationCap, Palette, ShieldCheck, Sparkles } from "lucide-react";
import { PolaroidFrame } from "@/components/ui/PolaroidFrame";
import { StickyNote } from "@/components/ui/StickyNote";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import {
  InteractiveDisplayText,
  InteractiveHighlight,
} from "@/components/ui/InteractiveText";
import { CAPABILITY_GROUPS, SITE_PROFILE } from "@/lib/fallback-data";

const SKILL_NOTES: Record<string, string> = {
  Figma:
    "Wireframing, auto-layout components, and starter UI kits for DevPaths mentees and OJT web projects.",
  "Tailwind CSS":
    "Utility-first responsive systems paired with CSS custom properties for consistent spacing and contrast.",
  "Alpine.js":
    "Lightweight declarative interactivity used alongside Laravel Blade in Secure Vote Ph.",
  "UI/UX Journeys":
    "User flow mapping and iterative prototyping grounded in the Google UX Design Certificate.",
  "WCAG AA Accessibility":
    "Semantic landmarks, keyboard focus states, and ≥4.5:1 text contrast even on pastel surfaces.",
  "Motion & Micro-interactions":
    "Tactile Framer Motion transitions and scroll reveals respecting prefers-reduced-motion.",
  "Design Tokens":
    "Centralized color, typography, and surface variables that keep design and code synchronized.",
  "JavaScript & TypeScript":
    "Strict typing across React/Next.js frontends, Zod validation schemas, and serverless API routes.",
  "React & Next.js":
    "App Router SSG/ISR architecture, dynamic lazy loading, and component composition (Beyond The Grind & Portfolio V3).",
  "PHP & Laravel":
    "Full-stack MVC architecture, Eloquent ORM, CSRF/RBAC hardening, and ballot integrity in Secure Vote Ph.",
  Angular:
    "Component-driven TypeScript frontend architecture and reactive form patterns from academic & lab builds.",
  "Java & Spring Boot":
    "Object-oriented backend foundations and mentoring junior students in Java under DevPaths.",
  "C & C#":
    "Core programming fundamentals, data structures, and C# mentorship tracks under Zypher Studio.",
  "MySQL · PostgreSQL · SQLite":
    "Normalized schemas, foreign-key integrity, composite indexes, and Drizzle/Eloquent queries.",
  Firebase:
    "Rapid auth and real-time document sync for prototype web apps.",
  "REST APIs":
    "Resource-oriented endpoints, strict payload validation, and read-only/dispatch APIs across Fun Shot, Colony, and Turtle Ant.",
  "Git / GitHub & Linux":
    "Branching/PR code reviews, CLI workflows, and security-conscious server environments.",
};

export function AboutCapabilitiesSection() {
  const [selectedSkill, setSelectedSkill] = useState<string>("Figma");

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="paper-ruled border-b-2 border-[var(--border-strong)] px-3 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Scrapbook Bio Row */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal x={-18} y={10} className="flex justify-center lg:col-span-3">
            <motion.div
              whileHover={{ scale: 1.04, y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
            >
              <PolaroidFrame
                src="/images/polaroid-portrait.svg"
                alt="Niel Ezequiel Dungao (Zeke) editorial portrait illustration"
                caption="zeke · pup-sm bsit"
                rotate="-rotate-3"
                className="w-52"
              />
            </motion.div>
          </Reveal>

          <StaggerGroup stagger={0.08} className="text-center lg:col-span-6">
            <StaggerItem>
              <span className="inline-block rounded-md border border-[var(--border-strong)] bg-white px-3 py-1 font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] shadow-[2px_2px_0_#141413]">
                WHAT&apos;S UP
              </span>
            </StaggerItem>
            <StaggerItem>
              <h2
                id="about-heading"
                className="mt-4 font-display text-5xl tracking-wide text-[var(--ink-primary)]"
              >
                <InteractiveDisplayText text="ABOUT & CAPABILITIES" />
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                I&apos;m <strong>{SITE_PROFILE.fullName} (Zeke)</strong>, a{" "}
                <strong>{SITE_PROFILE.roleTitle}</strong> and BSIT graduate from{" "}
                <strong>
                  Polytechnic University of the Philippines – Santa Maria
                  Bulacan Campus (2022–2026)
                </strong>
                , where I earned{" "}
                <InteractiveHighlight
                  label="Consistent President's Lister"
                  tone="yellow"
                  note="Maintained top academic standing across BSIT semesters from 2022 to 2026."
                />{" "}
                honors and founded{" "}
                <InteractiveHighlight
                  label="Zypher Studio Developer Group"
                  tone="blue"
                  note="Student-led developer community mentoring juniors in Web Dev, C#, and Java via DevPaths."
                />
                .
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                My approach bridges user-centered UI/UX training (
                <InteractiveHighlight
                  label="Google UX Design Certificate"
                  tone="pink"
                  note="User research, wireframing, prototyping, and accessible design workflows."
                />
                ) with a security-conscious full-stack mindset shaped by{" "}
                <InteractiveHighlight
                  label="CWPT"
                  tone="mint"
                  note="Certified Web Penetration Tester — applied to input validation, auth, and ballot integrity."
                />{" "}
                and competitive CTFs (
                <InteractiveHighlight
                  label="HackForGov, Trend University & Binary Badlands"
                  tone="peach"
                  note="Hands-on web exploitation, forensics, and defensive security problem solving."
                />
                ).
              </p>
            </StaggerItem>

            <StaggerItem className="mt-5">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)]/20 bg-[var(--pastel-yellow)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--ink-primary)]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Consistent President&apos;s Lister
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)]/20 bg-[var(--pastel-mint)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--ink-primary)]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  CWPT &amp; Competitive CTFs
                </span>
              </div>
            </StaggerItem>
          </StaggerGroup>

          <Reveal x={18} y={10} className="flex justify-center lg:col-span-3">
            <motion.div
              whileHover={{ scale: 1.04, y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
            >
              <PolaroidFrame
                src="/images/polaroid-desk.svg"
                alt="Zeke's coding and Figma design desk illustration"
                caption="figma, code & coffee"
                rotate="rotate-3"
                className="w-52"
              />
            </motion.div>
          </Reveal>
        </div>

        {/* Interactive Skill Inspector Bar */}
        <Reveal delay={0.08} className="mt-10">
          <div className="rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-paper-warm)] px-4 py-3 shadow-xs">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
              <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Click any skill tag:
              </span>
              <AnimatePresence mode="wait">
                <motion.p
                  key={selectedSkill}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm"
                >
                  <strong className="font-mono text-[var(--ink-primary)]">
                    {selectedSkill}:
                  </strong>{" "}
                  {SKILL_NOTES[selectedSkill] ??
                    "Applied across academic, OJT, and Zypher Studio builds."}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* Structured Dual-Role Capability Matrix */}
        <StaggerGroup stagger={0.12} className="mt-6 grid gap-6 md:grid-cols-2">
          {/* UI & Design Systems */}
          <StaggerItem>
            <div className="h-full rounded-2xl border-2 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-tactile)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[var(--border-strong)] bg-[var(--pastel-pink)]">
                  <Palette
                    className="h-5 w-5 text-[var(--ink-primary)]"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-[var(--ink-primary)]">
                    {CAPABILITY_GROUPS.ui.title.toUpperCase()}
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    UX Journeys, Accessibility &amp; Component Styling
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {CAPABILITY_GROUPS.ui.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {CAPABILITY_GROUPS.ui.skills.map((skill) => {
                  const isActive = selectedSkill === skill.label;
                  return (
                    <motion.button
                      key={skill.label}
                      type="button"
                      whileHover={{ y: -2, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedSkill(skill.label)}
                      className="cursor-pointer rounded-full focus-visible:outline-2"
                    >
                      <StickyNote
                        tone={skill.tone}
                        className={`!rounded-full !px-3.5 !py-1.5 !shadow-none transition-all ${
                          isActive
                            ? "ring-2 ring-[var(--accent-selection)] ring-offset-1"
                            : ""
                        }`}
                      >
                        <span className="font-mono text-xs font-bold">
                          {skill.label}
                        </span>
                      </StickyNote>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </StaggerItem>

          {/* Full-Stack Engineering */}
          <StaggerItem>
            <div className="h-full rounded-2xl border-2 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-tactile)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[var(--border-strong)] bg-[var(--pastel-blue)]">
                  <Code2
                    className="h-5 w-5 text-[var(--ink-primary)]"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-[var(--ink-primary)]">
                    {CAPABILITY_GROUPS.fullstack.title.toUpperCase()}
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    Web Frameworks, Databases, REST APIs &amp; Linux
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {CAPABILITY_GROUPS.fullstack.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {CAPABILITY_GROUPS.fullstack.skills.map((skill) => {
                  const isActive = selectedSkill === skill.label;
                  return (
                    <motion.button
                      key={skill.label}
                      type="button"
                      whileHover={{ y: -2, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedSkill(skill.label)}
                      className="cursor-pointer rounded-full focus-visible:outline-2"
                    >
                      <StickyNote
                        tone={skill.tone}
                        className={`!rounded-full !px-3.5 !py-1.5 !shadow-none transition-all ${
                          isActive
                            ? "ring-2 ring-[var(--accent-selection)] ring-offset-1"
                            : ""
                        }`}
                      >
                        <span className="font-mono text-xs font-bold">
                          {skill.label}
                        </span>
                      </StickyNote>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
