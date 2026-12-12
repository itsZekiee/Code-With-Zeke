import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch, Scale } from "lucide-react";
import { StickyNote } from "@/components/ui/StickyNote";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SafeMarkdown } from "@/lib/markdown";
import { getProjectBySlug, getProjects } from "@/db/queries";

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getProjects("all");
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} Case Study`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const publishedDate = new Date(project.publishedAt)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();

  return (
    <article className="paper-ruled px-3 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Back Breadcrumb */}
        <Link
          href="/#works"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-[var(--ink-primary)] transition-colors hover:bg-[var(--pastel-yellow)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          BACK TO FEATURED WORKS
        </Link>

        {/* Top Header + 4 Pastel Sticky Metadata Cards (inspired by Wayline reference) */}
        <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--ink-muted)]">
              <span>{publishedDate}</span>
              <span>·</span>
              <span className="font-semibold text-[var(--ink-primary)]">
                {project.caseMeta.attribution}
              </span>
            </div>
            <h1 className="mt-2 font-display text-6xl leading-none tracking-wide text-[var(--ink-primary)] sm:text-7xl">
              {project.title.toUpperCase()}
            </h1>
            <p className="mt-4 text-lg font-medium leading-relaxed text-[var(--ink-secondary)]">
              {project.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="rounded-md border border-[var(--border-strong)]/25 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[var(--ink-primary)]"
                >
                  {tag.name}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs font-bold text-[var(--bg-paper)] hover:bg-[#2a2a28]"
                >
                  LIVE PREVIEW
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--border-strong)] bg-white px-4 py-2 font-mono text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--pastel-mint)]"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  VIEW SOURCE
                </a>
              ) : null}
            </div>
          </div>

          {/* 4 Pastel Sticky Notes: Role, Timeline, Team, Tools */}
          <StaggerGroup stagger={0.08} className="grid grid-cols-2 gap-3 lg:col-span-5">
            <StaggerItem>
              <StickyNote tone="blue" withTape className="h-full">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-80">
                  ROLE
                </p>
                <p className="mt-1 text-xs font-bold leading-snug">
                  {project.caseMeta.role}
                </p>
              </StickyNote>
            </StaggerItem>
            <StaggerItem>
              <StickyNote tone="peach" withTape className="h-full">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-80">
                  TIMELINE
                </p>
                <p className="mt-1 text-xs font-bold leading-snug">
                  {project.caseMeta.timeline}
                </p>
              </StickyNote>
            </StaggerItem>
            <StaggerItem>
              <StickyNote tone="mint" withTape className="h-full">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-80">
                  TEAM
                </p>
                <p className="mt-1 text-xs font-bold leading-snug">
                  {project.caseMeta.team}
                </p>
              </StickyNote>
            </StaggerItem>
            <StaggerItem>
              <StickyNote tone="pink" withTape className="h-full">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-80">
                  TOOLS
                </p>
                <p className="mt-1 text-xs font-bold leading-snug">
                  {project.caseMeta.tools}
                </p>
              </StickyNote>
            </StaggerItem>
          </StaggerGroup>
        </header>

        {/* Hero Visual */}
        <Reveal className="mt-10">
          <div
            className="overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-white shadow-[var(--shadow-tactile)]"
            style={
              project.caseMeta.coverBg
                ? { backgroundColor: project.caseMeta.coverBg }
                : undefined
            }
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.coverImageUrl}
                alt={`${project.title} interface showcase`}
                width={960}
                height={600}
                priority
                className={`h-full w-full ${
                  project.caseMeta.coverFit === "contain"
                    ? "object-contain p-3"
                    : project.caseMeta.coverFit === "cover-left"
                      ? "object-cover object-left"
                      : "object-cover"
                }`}
              />
            </div>
          </div>
        </Reveal>

        {/* 1. Problem & UX Process */}
        <StaggerGroup stagger={0.1} className="mt-12 grid gap-6 md:grid-cols-2">
          <StaggerItem>
            <div className="h-full rounded-2xl border-2 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-tactile)]">
              <span className="inline-block rounded bg-[var(--pastel-pink)] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase">
                01 · PROBLEM &amp; RESEARCH
              </span>
              <div className="mt-4">
                <SafeMarkdown content={project.challengeMd} />
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-2xl border-2 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-tactile)]">
              <span className="inline-block rounded bg-[var(--pastel-mint)] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase">
                02 · UX PROCESS &amp; SOLUTION
              </span>
              <div className="mt-4">
                <SafeMarkdown content={project.solutionMd} />
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* 2. System Architecture / Tech Stack */}
        <Reveal className="mt-8">
          <section className="rounded-2xl border-2 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-tactile)] sm:p-8">
            <span className="inline-block rounded bg-[var(--pastel-blue)] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase">
              03 · SYSTEM ARCHITECTURE &amp; TECH STACK
            </span>
            <div className="mt-4">
              <SafeMarkdown content={project.architectureMd} />
            </div>
          </section>
        </Reveal>

        {/* 3. Key UI & Engineering Tradeoffs */}
        {project.caseMeta.tradeoffs.length > 0 ? (
          <Reveal className="mt-8">
            <section className="rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-paper-warm)] p-6 shadow-[var(--shadow-tactile)] sm:p-8">
              <div className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-[var(--ink-primary)]" aria-hidden="true" />
                <h2 className="font-display text-3xl tracking-wide text-[var(--ink-primary)]">
                  KEY UI &amp; ENGINEERING TRADEOFFS
                </h2>
              </div>

              <StaggerGroup stagger={0.1} className="mt-5 grid gap-4 md:grid-cols-2">
                {project.caseMeta.tradeoffs.map((tradeoff) => (
                  <StaggerItem key={tradeoff.title}>
                    <div className="h-full rounded-xl border-2 border-[var(--border-strong)] bg-white p-5">
                      <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                        {tradeoff.title}
                      </h3>
                      <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
                        Decision: {tradeoff.decision}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {tradeoff.rationale}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </section>
          </Reveal>
        ) : null}

        {/* 4. Outcomes & Metrics ("The results" sticky callout cards) */}
        <Reveal className="mt-10">
          <section className="rounded-2xl border-2 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-tactile)] sm:p-8">
            <p className="font-hand text-2xl font-semibold text-[var(--ink-secondary)]">
              the results
            </p>
            <h2 className="mt-1 font-display text-4xl tracking-wide text-[var(--ink-primary)]">
              OUTCOMES &amp; METRICS
            </h2>

            <StaggerGroup stagger={0.09} className="mt-6 grid gap-4 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <StaggerItem key={metric.id}>
                  <StickyNote
                    tone={metric.tone ?? "blue"}
                    withTape
                    className="h-full p-5"
                  >
                    <p className="font-display text-5xl leading-none text-[var(--ink-primary)]">
                      {metric.value}
                    </p>
                    <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                      {metric.label}
                    </p>
                  </StickyNote>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>
        </Reveal>
      </div>
    </article>
  );
}
