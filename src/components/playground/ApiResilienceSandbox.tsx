"use client";

import { useState } from "react";
import { Play, ShieldCheck } from "lucide-react";

type Scenario = "edge_cache_hit" | "postgres_read" | "rate_limit_probe";

interface SandboxResult {
  ok: boolean;
  status: number;
  scenario: string;
  latencyMs: number;
  remainingQuota: number;
  cacheHeader: string;
  payloadSummary: string;
  timestamp: string;
}

export default function ApiResilienceSandbox() {
  const [scenario, setScenario] = useState<Scenario>("edge_cache_hit");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SandboxResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runSimulation() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/playground/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario }),
      });
      const data = (await res.json()) as SandboxResult & { error?: string };
      if (!res.ok) {
        setError(data.error ?? `HTTP ${res.status}`);
        setResult(null);
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error while calling /api/playground/run.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: "edge_cache_hit", label: "ISR Cache Hit" },
            { id: "postgres_read", label: "Postgres Query" },
            { id: "rate_limit_probe", label: "Rate-Limit Probe" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setScenario(item.id)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold cursor-pointer ${
              scenario === item.id
                ? "border-[var(--border-strong)] bg-[var(--pastel-mint)] text-[var(--ink-primary)]"
                : "border-[var(--border-subtle)] bg-white text-[var(--ink-secondary)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={runSimulation}
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs font-bold text-[var(--bg-paper)] hover:bg-[#2a2a28] disabled:opacity-60 cursor-pointer"
      >
        <Play className="h-3.5 w-3.5" aria-hidden="true" />
        {loading ? "RUNNING..." : "POST /api/playground/run"}
      </button>

      <div className="rounded-xl border-2 border-[var(--border-strong)] bg-[var(--surface-ink)] p-3.5 font-mono text-xs text-stone-100">
        {error ? (
          <p className="text-[var(--pastel-pink)]">Error: {error}</p>
        ) : result ? (
          <pre className="overflow-x-auto whitespace-pre-wrap leading-relaxed">
{JSON.stringify(
  {
    status: result.status,
    scenario: result.scenario,
    latencyMs: result.latencyMs,
    cache: result.cacheHeader,
    remainingQuota: result.remainingQuota,
    summary: result.payloadSummary,
  },
  null,
  2
)}
          </pre>
        ) : (
          <div className="flex items-center gap-2 text-stone-400">
            <ShieldCheck className="h-4 w-4 text-[var(--pastel-mint)]" />
            <span>Click Run to inspect live Zod + rate-limit response headers.</span>
          </div>
        )}
      </div>
    </div>
  );
}
