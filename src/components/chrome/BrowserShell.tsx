"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Mail, Sparkles } from "lucide-react";
import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import { SITE_PROFILE } from "@/lib/fallback-data";

const NAV_ITEMS = [
  { label: "HOME", href: "/" },
  { label: "WORKS", href: "/#works" },
  { label: "PLAYGROUND", href: "/playground" },
  { label: "ABOUT", href: "/#about" },
  { label: "EXPERIENCE", href: "/#experience" },
];

export function BrowserShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [copiedDomain, setCopiedDomain] = useState(false);

  async function copyDomain() {
    try {
      await navigator.clipboard.writeText(`https://${SITE_PROFILE.domain}`);
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-paper)] shadow-[0_18px_50px_rgba(20,20,19,0.14)]">
      {/* Crisp Browser-Window Top Chrome */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border-strong)] bg-[var(--bg-paper)]/95 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
          {/* Left: Navigation Tabs */}
          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap items-center gap-1 sm:gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.href === "/" && pathname === "/") ||
                (item.href === "/playground" && pathname.startsWith("/playground")) ||
                (item.href === "/#works" && pathname.startsWith("/projects"));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider transition-colors sm:text-xs ${
                    isActive
                      ? "border-[var(--border-strong)] bg-[var(--pastel-yellow)] text-[var(--ink-primary)] shadow-[2px_2px_0_#141413]"
                      : "border-transparent text-[var(--ink-secondary)] hover:border-[var(--border-subtle)] hover:bg-white hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {isActive && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Center: Interactive Browser Domain Bar ("Code With Zeke") */}
          <button
            type="button"
            onClick={copyDomain}
            title="Click to copy Code With Zeke URL"
            className="hidden items-center gap-1.5 rounded-full border border-[var(--border-strong)]/25 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold text-[var(--ink-secondary)] transition-all hover:border-[var(--border-strong)] hover:bg-[var(--pastel-blue)]/40 hover:text-[var(--ink-primary)] md:inline-flex cursor-pointer"
          >
            {copiedDomain ? (
              <>
                <Check className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                <span>Copied codewithzeke.dev</span>
              </>
            ) : (
              <>
                <Image
                  src="/images/code-with-zeke-icon.png"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full object-contain"
                />
                <span className="font-bold text-[var(--ink-primary)]">
                  {SITE_PROFILE.brandName.toLowerCase()}
                </span>
                <span className="opacity-50">·</span>
                <span>{SITE_PROFILE.domain}</span>
              </>
            )}
          </button>

          {/* Right: macOS Traffic Lights + Contact Pill */}
          <div className="flex items-center gap-3">
            <div
              className="hidden items-center gap-1.5 sm:flex"
              aria-hidden="true"
            >
              <span className="h-3 w-3 rounded-full border border-black/15 bg-[#FB7185]" />
              <span className="h-3 w-3 rounded-full border border-black/15 bg-[#FBBF24]" />
              <span className="h-3 w-3 rounded-full border border-black/15 bg-[#4ADE80]" />
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--ink-primary)] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--bg-paper)] transition-transform hover:-translate-y-0.5 hover:bg-[#2a2a28] sm:text-xs"
            >
              <Mail className="h-3 w-3" aria-hidden="true" />
              CONTACT
            </Link>
          </div>
        </div>
        <ScrollProgressBar />
      </header>

      {children}
    </div>
  );
}
