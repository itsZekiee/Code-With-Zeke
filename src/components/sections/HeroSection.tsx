"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Code2, Layers, Sparkles } from "lucide-react";
import { SelectionBox } from "@/components/ui/SelectionBox";
import {
  DraggableSticker,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import {
  CyclePhrase,
  InteractiveDisplayText,
  InteractiveHighlight,
} from "@/components/ui/InteractiveText";
import { SITE_PROFILE } from "@/lib/fallback-data";
import { trackEvent } from "@/lib/observability";

export type RoleFilter = "all" | "fullstack" | "ui";

interface HeroSectionProps {
  activeRole: RoleFilter;
  onChangeRole: (role: RoleFilter) => void;
}

const ROLE_OPTIONS: Array<{
  id: RoleFilter;
  label: string;
  tagline: string;
}> = [
  {
    id: "all",
    label: "All Work",
    tagline:
      "Junior dual-role craft: thoughtful UI/UX design + reliable, security-conscious backends.",
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    tagline:
      "PHP/Laravel, Next.js, TypeScript, REST APIs, MySQL/PostgreSQL & OWASP-aware backend work.",
  },
  {
    id: "ui",
    label: "UI & Systems",
    tagline:
      "Figma, Tailwind CSS, Alpine.js, Google UX principles, WCAG AA contrast & tactile layouts.",
  },
];

export function HeroSection({ activeRole, onChangeRole }: HeroSectionProps) {
  const activeOption =
    ROLE_OPTIONS.find((opt) => opt.id === activeRole) ?? ROLE_OPTIONS[0];

  return (
    <section
      aria-labelledby="hero-heading"
      className="paper-ruled relative overflow-hidden border-b-2 border-[var(--border-strong)] px-3 py-14 sm:px-6 sm:py-20"
    >
      {/* Interactive Draggable Pastel Scrapbook Stickers & Hero Images (1.8s smooth transition) */}
      <div className="hidden lg:block">
        {/* Left column stickers */}
        <DraggableSticker
          initialRotate={-6}
          duration={1.8}
          className="absolute left-5 top-10 z-10"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-mint)] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            JUNIOR FULL-STACK
          </span>
        </DraggableSticker>

        <DraggableSticker
          initialRotate={5}
          duration={1.8}
          className="absolute left-14 top-28 z-10 hidden xl:block"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-blue)] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wide text-[var(--ink-primary)] shadow-sm">
            &lt;TypeScript /&gt;
          </span>
        </DraggableSticker>

        <DraggableSticker
          initialRotate={-4}
          duration={1.8}
          className="absolute left-4 top-[42%] z-10"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-yellow)] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            NEXT.JS · REACT
          </span>
        </DraggableSticker>

        {/* Left floating circular portrait sticker */}
        <DraggableSticker
          initialRotate={-8}
          duration={1.8}
          className="absolute left-14 top-[57%] z-10"
        >
          <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[var(--border-strong)] bg-white p-0.5 shadow-md">
            <Image
              src="/images/polaroid-portrait.svg"
              alt="Zeke portrait badge"
              width={64}
              height={64}
              priority
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </DraggableSticker>

        <DraggableSticker
          initialRotate={4}
          duration={1.8}
          className="absolute left-5 bottom-24 z-10 hidden xl:block"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-pink)] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            PHP · LARAVEL
          </span>
        </DraggableSticker>

        <DraggableSticker
          initialRotate={-3}
          duration={1.8}
          className="absolute left-10 bottom-10 z-10"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-peach)] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            ZYPHER STUDIO FOUNDER
          </span>
        </DraggableSticker>

        {/* Right column stickers */}
        <DraggableSticker
          initialRotate={6}
          duration={1.8}
          className="absolute right-5 top-10 z-10"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-peach)] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            UI &amp; UX DESIGNER
          </span>
        </DraggableSticker>

        <DraggableSticker
          initialRotate={-5}
          duration={1.8}
          className="absolute right-14 top-28 z-10 hidden xl:block"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-pink)] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            FIGMA · TOKENS
          </span>
        </DraggableSticker>

        <DraggableSticker
          initialRotate={4}
          duration={1.8}
          className="absolute right-4 top-[42%] z-10"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-mint)] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            TAILWIND · ALPINE
          </span>
        </DraggableSticker>

        {/* Right floating circular studio sticker */}
        <DraggableSticker
          initialRotate={8}
          duration={1.8}
          className="absolute right-14 top-[57%] z-10"
        >
          <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[var(--border-strong)] bg-white p-0.5 shadow-md">
            <Image
              src="/images/polaroid-studio.svg"
              alt="Design stationery badge"
              width={64}
              height={64}
              priority
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </DraggableSticker>

        <DraggableSticker
          initialRotate={-4}
          duration={1.8}
          className="absolute right-5 bottom-24 z-10 hidden xl:block"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-yellow)] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            SQL · REST APIs
          </span>
        </DraggableSticker>

        <DraggableSticker
          initialRotate={3}
          duration={1.8}
          className="absolute right-10 bottom-10 z-10"
        >
          <span className="inline-block rounded border border-black/15 bg-[var(--pastel-blue)] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] shadow-sm">
            CWPT · CTF MINDSET
          </span>
        </DraggableSticker>
      </div>

      <StaggerGroup
        stagger={0.07}
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <StaggerItem>
          <p className="font-hand text-2xl font-semibold text-[var(--ink-secondary)]">
            hi, I&apos;m {SITE_PROFILE.fullName} — call me
          </p>
        </StaggerItem>

        <StaggerItem className="mt-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
          >
            <SelectionBox label="CODEWITHZEKE.DEV · PORTFOLIO V3">
              <h1
                id="hero-heading"
                className="font-display text-5xl leading-none tracking-wider text-[var(--ink-primary)] sm:text-7xl lg:text-8xl"
              >
                <InteractiveDisplayText text={SITE_PROFILE.name} />
              </h1>
            </SelectionBox>
          </motion.div>
        </StaggerItem>

        {/* Availability pill */}
        <StaggerItem className="mt-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)]/20 bg-white/90 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wide text-[var(--ink-secondary)] shadow-xs">
            <span
              aria-hidden="true"
              className="relative flex h-2.5 w-2.5 items-center justify-center"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            {SITE_PROFILE.availability}
          </div>
        </StaggerItem>

        {/* Interactive Dual-Role Headline */}
        <StaggerItem>
          <h2 className="mt-6 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            I build
            <CyclePhrase
              tone="yellow"
              phrases={[
                "thoughtful web apps",
                "accessible interfaces",
                "security-minded systems",
              ]}
            />
            with{" "}
            <InteractiveHighlight
              label="clean UI"
              tone="pink"
              note="Figma design systems, Tailwind CSS, WCAG AA contrast & tactile micro-interactions."
            />{" "}
            and{" "}
            <InteractiveHighlight
              label="reliable backends"
              tone="blue"
              note="PHP/Laravel, Next.js API routes, MySQL/PostgreSQL & OWASP-aware validation."
            />
            .
          </h2>
        </StaggerItem>

        <StaggerItem>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {SITE_PROFILE.subheadline}
          </p>
        </StaggerItem>

        {/* Quick Social Links (GitHub, LinkedIn, Figma, Instagram) */}
        <StaggerItem className="mt-5">
          <div
            aria-label="Social and portfolio links"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {SITE_PROFILE.socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-white px-3 py-1 font-mono text-xs font-bold text-[var(--ink-primary)] transition-colors hover:bg-[var(--pastel-yellow)]"
              >
                {social.label}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </motion.a>
            ))}
          </div>
        </StaggerItem>

        {/* Interactive Role Switcher Lens with Sliding Pill */}
        <StaggerItem className="mt-7 w-full max-w-lg">
          <div
            role="tablist"
            aria-label="Filter portfolio by role lens"
            className="inline-flex w-full flex-wrap items-center justify-center gap-1.5 rounded-xl border-2 border-[var(--border-strong)] bg-white p-1.5 shadow-[var(--shadow-tactile)]"
          >
            {ROLE_OPTIONS.map((option) => {
              const selected = activeRole === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    onChangeRole(option.id);
                    trackEvent("role_filter_changed", { role: option.id });
                  }}
                  className="relative flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 font-mono text-xs font-bold tracking-wide text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  {selected ? (
                    <motion.span
                      layoutId="role-switcher-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--pastel-yellow)] ring-1 ring-[var(--border-strong)]"
                    />
                  ) : null}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {option.id === "all" && (
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {option.id === "fullstack" && (
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {option.id === "ui" && (
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 min-h-[1.25rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeOption.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="font-mono text-xs text-[var(--ink-muted)]"
              >
                Lens: {activeOption.tagline}
              </motion.p>
            </AnimatePresence>
          </div>
        </StaggerItem>

        {/* Primary CTAs */}
        <StaggerItem className="mt-7">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href="#works"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--ink-primary)] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-[var(--bg-paper)] shadow-[var(--shadow-tactile)]"
            >
              EXPLORE CASE STUDIES
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[var(--border-strong)] bg-white px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] transition-colors hover:bg-[var(--pastel-mint)]"
            >
              GET IN TOUCH
            </motion.a>
          </div>
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}
