"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

export default function ShaderCanvasSketch() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const [paused, setPaused] = useState(false);
  const [seed, setSeed] = useState(1);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId = 0;
    let t = seed * 1.7;

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.fillStyle = "#FAF9F5";
      ctx.fillRect(0, 0, width, height);

      const cols = 18;
      const rows = 10;
      const cellW = width / cols;
      const cellH = height / rows;
      const palette = ["#141413", "#2563EB", "#D97706", "#059669"];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = (col + 0.5) * cellW;
          const cy = (row + 0.5) * cellH;
          const nx = cx / width;
          const ny = cy / height;

          const dx = nx - pointerRef.current.x;
          const dy = ny - pointerRef.current.y;
          const dist = Math.hypot(dx, dy);

          const angle =
            Math.sin(nx * 5 + t) * Math.cos(ny * 4 - t * 0.7) * Math.PI +
            (pointerRef.current.active ? Math.atan2(dy, dx) * Math.max(0, 1 - dist * 2.2) : 0);

          const len = 10 + Math.sin(t + col * 0.4 + row * 0.3) * 4;
          const x1 = cx - Math.cos(angle) * len;
          const y1 = cy - Math.sin(angle) * len;
          const x2 = cx + Math.cos(angle) * len;
          const y2 = cy + Math.sin(angle) * len;

          ctx.strokeStyle = palette[(col + row + seed) % palette.length];
          ctx.lineWidth = 2.2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      if (!paused) {
        t += 0.025;
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(frameId);
  }, [paused, seed]);

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-paper)]">
        <canvas
          ref={canvasRef}
          width={520}
          height={260}
          aria-label="Interactive kinetic ink vector field canvas"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            pointerRef.current = {
              x: (e.clientX - rect.left) / rect.width,
              y: (e.clientY - rect.top) / rect.height,
              active: true,
            };
          }}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
          className="block aspect-[2/1] w-full cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
          Move pointer to bend the plotter vector field
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--ink-primary)] hover:bg-[var(--pastel-yellow)] cursor-pointer"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--ink-primary)] hover:bg-[var(--pastel-blue)] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reseed
          </button>
        </div>
      </div>
    </div>
  );
}
