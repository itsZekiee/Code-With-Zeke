import { eq, notInArray } from "drizzle-orm";
import { getDb } from "./index";
import {
  experiences,
  playgroundItems,
  projectMetrics,
  projects,
  projectTags,
  tags,
} from "./schema";
import {
  FALLBACK_EXPERIENCES,
  FALLBACK_PLAYGROUND_ITEMS,
  FALLBACK_PROJECTS,
} from "@/lib/fallback-data";

async function seed() {
  const db = getDb();
  if (!db) {
    console.error("DATABASE_URL is not set. Configure .env before running db:seed.");
    process.exit(1);
  }

  console.log("Seeding Web Portfolio V3 database...");

  // 1. Upsert tags
  const tagMap = new Map<string, string>();
  const uniqueTags = new Map<string, { name: string; category: "role" | "tech" | "ui" }>();

  for (const project of FALLBACK_PROJECTS) {
    for (const tag of project.tags) {
      uniqueTags.set(tag.name, { name: tag.name, category: tag.category });
    }
  }

  for (const tag of uniqueTags.values()) {
    const [inserted] = await db
      .insert(tags)
      .values({ name: tag.name, category: tag.category })
      .onConflictDoUpdate({
        target: tags.name,
        set: { category: tag.category },
      })
      .returning({ id: tags.id, name: tags.name });

    tagMap.set(inserted.name, inserted.id);
  }

  // 2. Remove stale projects and upsert current projects, project_tags, and project_metrics
  const activeSlugs = FALLBACK_PROJECTS.map((project) => project.slug);
  if (activeSlugs.length > 0) {
    await db.delete(projects).where(notInArray(projects.slug, activeSlugs));
  }

  for (const project of FALLBACK_PROJECTS) {
    const [upserted] = await db
      .insert(projects)
      .values({
        slug: project.slug,
        title: project.title,
        subtitle: project.subtitle,
        roleFocus: project.roleFocus,
        summary: project.summary,
        challengeMd: project.challengeMd,
        solutionMd: project.solutionMd,
        architectureMd: project.architectureMd,
        coverImageUrl: project.coverImageUrl,
        liveUrl: project.liveUrl,
        repoUrl: project.repoUrl,
        featured: project.featured,
        sortOrder: project.sortOrder,
        publishedAt: new Date(project.publishedAt),
      })
      .onConflictDoUpdate({
        target: projects.slug,
        set: {
          title: project.title,
          subtitle: project.subtitle,
          roleFocus: project.roleFocus,
          summary: project.summary,
          challengeMd: project.challengeMd,
          solutionMd: project.solutionMd,
          architectureMd: project.architectureMd,
          coverImageUrl: project.coverImageUrl,
          liveUrl: project.liveUrl,
          repoUrl: project.repoUrl,
          featured: project.featured,
          sortOrder: project.sortOrder,
          updatedAt: new Date(),
        },
      })
      .returning({ id: projects.id });

    await db.delete(projectTags).where(eq(projectTags.projectId, upserted.id));
    for (const tag of project.tags) {
      const tagId = tagMap.get(tag.name);
      if (tagId) {
        await db
          .insert(projectTags)
          .values({ projectId: upserted.id, tagId })
          .onConflictDoNothing();
      }
    }

    await db.delete(projectMetrics).where(eq(projectMetrics.projectId, upserted.id));
    if (project.metrics.length > 0) {
      await db.insert(projectMetrics).values(
        project.metrics.map((metric) => ({
          projectId: upserted.id,
          label: metric.label,
          value: metric.value,
        }))
      );
    }
  }

  // 3. Reset and insert experiences cleanly
  await db.delete(experiences);
  await db.insert(experiences).values(
    FALLBACK_EXPERIENCES.map((exp) => ({
      companyName: exp.companyName,
      companyLogoUrl: exp.companyLogoUrl,
      roleTitle: exp.roleTitle,
      discipline: exp.discipline,
      location: exp.location,
      startDate: exp.startDate,
      endDate: exp.endDate,
      highlightsJson: exp.highlightsJson,
      sortOrder: exp.sortOrder,
    }))
  );

  // 4. Upsert playground items
  for (const item of FALLBACK_PLAYGROUND_ITEMS) {
    await db
      .insert(playgroundItems)
      .values({
        slug: item.slug,
        title: item.title,
        description: item.description,
        demoType: item.demoType,
        previewUrl: item.previewUrl,
        sourceUrl: item.sourceUrl,
        isVisible: item.isVisible,
      })
      .onConflictDoUpdate({
        target: playgroundItems.slug,
        set: {
          title: item.title,
          description: item.description,
          demoType: item.demoType,
          previewUrl: item.previewUrl,
          sourceUrl: item.sourceUrl,
          isVisible: item.isVisible,
        },
      });
  }

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
