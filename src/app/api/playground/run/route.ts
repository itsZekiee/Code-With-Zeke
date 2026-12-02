import { NextResponse, type NextRequest } from "next/server";
import { playgroundRunSchema } from "@/lib/validation";
import {
  checkRateLimit,
  extractClientIp,
  hashClientSubnet,
} from "@/lib/rate-limit";
import { getProjects } from "@/db/queries";

export async function POST(request: NextRequest) {
  const start = performance.now();
  const ipHash = hashClientSubnet(extractClientIp(request));

  // Sliding-window rate limit: 15 sandbox runs per minute per hashed subnet
  const rate = checkRateLimit(`playground:${ipHash}`, 15, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Rate limit reached (429). Retry in ${rate.retryAfterSeconds}s.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = playgroundRunSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Unknown sandbox scenario." },
      { status: 400 }
    );
  }

  const { scenario } = parsed.data;
  let cacheHeader = "HIT (ISR 3600s)";
  let payloadSummary = "Served pre-rendered case study snapshot from edge cache.";

  if (scenario === "postgres_read") {
    const projects = await getProjects("all");
    cacheHeader = "BYPASS (Live Drizzle Query / Typed Fallback)";
    payloadSummary = `Loaded ${projects.length} projects with normalized tags & metrics.`;
  } else if (scenario === "rate_limit_probe") {
    cacheHeader = "DYNAMIC (Sliding Window Counter)";
    payloadSummary = `Hashed subnet key verified; ${rate.remaining} runs remaining in current 60s window.`;
  }

  const latencyMs = Math.max(1, Math.round(performance.now() - start));

  return NextResponse.json(
    {
      ok: true,
      status: 200,
      scenario,
      latencyMs,
      remainingQuota: rate.remaining,
      cacheHeader,
      payloadSummary,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "X-RateLimit-Remaining": String(rate.remaining),
      },
    }
  );
}
