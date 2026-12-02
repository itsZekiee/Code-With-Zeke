import { asc, desc, eq } from "drizzle-orm";
import { getDb } from "./index";
import {
  experiences,
  playgroundItems,
  projects,
  type ExperienceRow,
  type PlaygroundItemRow,
} from "./schema";
import {
  FALLBACK_EXPERIENCES,
  FALLBACK_PLAYGROUND_ITEMS,
  FALLBACK_PROJECTS,
  PROJECT_CASE_META,
  type PortfolioExperience,
  type PortfolioPlaygroundItem,
  type PortfolioProject,
  type RoleFocus,
} from "@/lib/fallback-data";

const METRIC_TONES = ["blue", "peach", "mint", "pink"] as const;
const PLAYGROUND_TONES = ["yellow", "blue", "mint", "pink", "peach"] as const;

export async function getProjects(filter?: RoleFocus | "all"): Promise<PortfolioProject[]> {
  const db = getDb();

  let items: PortfolioProject[] = FALLBACK_PROJECTS;

  if (db) {
    try {
      const rows = await db.query.projects.findMany({
        orderBy: [desc(projects.featured), asc(projects.sortOrder), desc(projects.publishedAt)],
        with: {
          projectTags: {
            with: {
              tag: true,
            },
          },
          metrics: true,
        },
      });

      if (rows.length > 0) {
        items = rows.map((row) => ({
          id: row.id,
          slug: row.slug,
          title: row.title,
          subtitle: row.subtitle,
          roleFocus: row.roleFocus,
          summary: row.summary,
          challengeMd: row.challengeMd,
          solutionMd: row.solutionMd,
          architectureMd: row.architectureMd,
          coverImageUrl: row.coverImageUrl,
          liveUrl: row.liveUrl,
          repoUrl: row.repoUrl,
          featured: row.featured,
          sortOrder: row.sortOrder,
          publishedAt: (row.publishedAt ?? row.createdAt).toISOString(),
          tags: row.projectTags.map((pt) => ({
            id: pt.tag.id,
            name: pt.tag.name,
            category: pt.tag.category,
          })),
          metrics: row.metrics.map((m, idx) => ({
            id: m.id,
            label: m.label,
            value: m.value,
            tone: METRIC_TONES[idx % METRIC_TONES.length],
          })),
          caseMeta: PROJECT_CASE_META[row.slug] ?? {
            role: "Full-Stack Developer & UI Designer",
            timeline: "8 Weeks",
            team: "Product Team",
            tools: "Next.js, TypeScript, PostgreSQL",
            attribution: "Solo Build",
            theme: "paper",
            tradeoffs: [],
          },
        }));
      }
    } catch (error) {
      console.warn("[db] Falling back to editorial project data:", error);
    }
  }

  if (!filter || filter === "all") {
    return items;
  }

  return items.filter(
    (project) => project.roleFocus === filter || project.roleFocus === "both"
  );
}

export async function getProjectBySlug(slug: string): Promise<PortfolioProject | null> {
  const all = await getProjects("all");
  return all.find((project) => project.slug === slug) ?? null;
}

export async function getExperiences(): Promise<PortfolioExperience[]> {
  const db = getDb();

  if (db) {
    try {
      const rows: ExperienceRow[] = await db
        .select()
        .from(experiences)
        .orderBy(asc(experiences.sortOrder));

      if (rows.length > 0) {
        return rows.map((row) => ({
          id: row.id,
          companyName: row.companyName,
          companyLogoUrl: row.companyLogoUrl,
          roleTitle: row.roleTitle,
          discipline: row.discipline,
          location: row.location,
          startDate: row.startDate,
          endDate: row.endDate,
          highlightsJson: row.highlightsJson,
          sortOrder: row.sortOrder,
        }));
      }
    } catch (error) {
      console.warn("[db] Falling back to editorial experience data:", error);
    }
  }

  return FALLBACK_EXPERIENCES;
}

export async function getPlaygroundItems(): Promise<PortfolioPlaygroundItem[]> {
  const db = getDb();

  if (db) {
    try {
      const rows: PlaygroundItemRow[] = await db
        .select()
        .from(playgroundItems)
        .where(eq(playgroundItems.isVisible, true))
        .orderBy(desc(playgroundItems.createdAt));

      if (rows.length > 0) {
        return rows.map((row, idx) => ({
          id: row.id,
          slug: row.slug,
          title: row.title,
          description: row.description,
          demoType: row.demoType,
          previewUrl: row.previewUrl,
          sourceUrl: row.sourceUrl,
          isVisible: row.isVisible,
          createdAt: row.createdAt.toISOString(),
          stickerLabel: row.demoType,
          tone: PLAYGROUND_TONES[idx % PLAYGROUND_TONES.length],
        }));
      }
    } catch (error) {
      console.warn("[db] Falling back to editorial playground data:", error);
    }
  }

  return FALLBACK_PLAYGROUND_ITEMS;
}
