"use client";

import { useState } from "react";

const PRESET_SWATCHES = [
  { name: "Sticky Yellow", hex: "#F7D154" },
  { name: "Pastel Blue", hex: "#C7D9F8" },
  { name: "Pastel Mint", hex: "#BDE8CC" },
  { name: "Pastel Pink", hex: "#F7C6D0" },
  { name: "Pastel Peach", hex: "#FDE2B8" },
];

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export default function DesignTokenWorkbench() {
  const [surfaceHex, setSurfaceHex] = useState("#F7D154");
  const [inkHex, setInkHex] = useState("#141413");
  const [radius, setRadius] = useState(14);
  const [shadowOffset, setShadowOffset] = useState(4);

  const ratio = contrastRatio(surfaceHex, inkHex);
  const passesAAA = ratio >= 7;
  const passesAA = ratio >= 4.5;

  return (
    <div className="space-y-4">
      {/* Live Specimen */}
      <div
        className="border-2 border-[var(--border-strong)] p-5 transition-all"
        style={{
          backgroundColor: surfaceHex,
          color: inkHex,
          borderRadius: `${radius}px`,
          boxShadow: `${shadowOffset}px ${shadowOffset}px 0px #141413`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
            LIVE SPECIMEN · WCAG {passesAAA ? "AAA" : passesAA ? "AA" : "FAIL"}
          </span>
          <span className="rounded bg-black/10 px-2 py-0.5 font-mono text-xs font-bold">
            {ratio.toFixed(2)}:1
          </span>
        </div>
        <p className="mt-2 font-display text-3xl leading-none tracking-wide">
          TACTILE TOKEN CARD
        </p>
        <p className="mt-1.5 text-sm leading-snug opacity-90">
          Every pastel accent in this portfolio is paired with dark ink to
          preserve legibility without sacrificing scrapbook warmth.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        {PRESET_SWATCHES.map((swatch) => (
          <button
            key={swatch.hex}
            type="button"
            onClick={() => setSurfaceHex(swatch.hex)}
            className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-2.5 py-1 font-mono text-[11px] font-semibold cursor-pointer ${
              surfaceHex === swatch.hex ? "ring-2 ring-[var(--accent-selection)]" : ""
            }`}
            style={{ backgroundColor: swatch.hex, color: "#141413" }}
          >
            {swatch.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            setInkHex((prev) => (prev === "#141413" ? "#57534E" : "#141413"))
          }
          className="rounded-full border border-[var(--border-strong)] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--ink-primary)] cursor-pointer"
        >
          Ink: {inkHex}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-1">
        <label className="block font-mono text-[11px] font-semibold text-[var(--ink-secondary)]">
          Radius: {radius}px
          <input
            type="range"
            min={0}
            max={28}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="mt-1 w-full accent-[var(--ink-primary)]"
          />
        </label>
        <label className="block font-mono text-[11px] font-semibold text-[var(--ink-secondary)]">
          Shadow: {shadowOffset}px
          <input
            type="range"
            min={0}
            max={10}
            value={shadowOffset}
            onChange={(e) => setShadowOffset(Number(e.target.value))}
            className="mt-1 w-full accent-[var(--ink-primary)]"
          />
        </label>
      </div>
    </div>
  );
}
