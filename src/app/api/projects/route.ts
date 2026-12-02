import { NextResponse, type NextRequest } from "next/server";
import { getProjects } from "@/db/queries";
import { projectFilterSchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const roleParam = request.nextUrl.searchParams.get("role") ?? "all";
  const parsed = projectFilterSchema.safeParse(roleParam);
  const role = parsed.success ? parsed.data : "all";

  const projects = await getProjects(role);

  // Public read projection — never exposes any internal/PII data
  return NextResponse.json(
    {
      role,
      count: projects.length,
      projects: projects.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        subtitle: p.subtitle,
        roleFocus: p.roleFocus,
        summary: p.summary,
        featured: p.featured,
        publishedAt: p.publishedAt,
        tags: p.tags,
        metrics: p.metrics,
      })),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    }
  );
}
