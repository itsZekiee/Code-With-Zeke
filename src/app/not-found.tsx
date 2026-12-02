import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SelectionBox } from "@/components/ui/SelectionBox";

export default function NotFound() {
  return (
    <section className="paper-ruled flex min-h-[60vh] flex-col items-center justify-center px-6 py-20 text-center">
      <SelectionBox label="HTTP · 404">
        <h1 className="font-display text-6xl text-[var(--ink-primary)] sm:text-7xl">
          PAGE NOT FOUND
        </h1>
      </SelectionBox>
      <p className="mt-5 max-w-md text-sm text-[var(--ink-secondary)] sm:text-base">
        The case study or playground route you requested doesn&apos;t exist or
        has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--pastel-yellow)] px-5 py-2.5 font-mono text-xs font-bold text-[var(--ink-primary)] shadow-[var(--shadow-tactile)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        RETURN HOME
      </Link>
    </section>
  );
}
