import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_PROFILE } from "@/lib/fallback-data";

export function Footer() {
  return (
    <footer className="border-t-2 border-[var(--border-strong)] bg-[var(--bg-paper-warm)] px-3 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="font-display text-2xl tracking-wide text-[var(--ink-primary)]">
            {SITE_PROFILE.brandName.toUpperCase()}
          </p>
          <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
            {SITE_PROFILE.domain} · {SITE_PROFILE.fullName} ·{" "}
            {SITE_PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SITE_PROFILE.socials.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--pastel-yellow)]"
            >
              {social.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ))}
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--pastel-mint)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--pastel-yellow)]"
          >
            {SITE_PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
