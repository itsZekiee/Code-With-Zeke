/**
 * Lightweight observability & privacy-friendly analytics hooks.
 * Safely no-ops when Sentry / Plausible / PostHog env vars are omitted.
 */

export function trackEvent(
  eventName: string,
  props?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;

  const w = window as unknown as {
    plausible?: (event: string, opts?: { props?: Record<string, string | number | boolean> }) => void;
    posthog?: { capture: (event: string, properties?: Record<string, string | number | boolean>) => void };
  };

  try {
    if (typeof w.plausible === "function") {
      w.plausible(eventName, props ? { props } : undefined);
    }
    if (w.posthog && typeof w.posthog.capture === "function") {
      w.posthog.capture(eventName, props);
    }
  } catch {
    // Never let telemetry disrupt UX
  }
}

export function reportServerError(context: string, error: unknown): void {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[observability:${context}]`, message);
  // Hook point for @sentry/nextjs captureException when NEXT_PUBLIC_SENTRY_DSN is configured.
}
