"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/providers/ThemeProvider";

type Node = {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
};

/**
 * Subtle neural-constellation / snow drift canvas tailored for an AI/ML & Research portfolio.
 * Gently drifting nodes form faint synaptic links when close; pauses when tab is hidden.
 */
export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(48, Math.max(20, Math.floor(width / 32)));
    const linkDist = 105;
    const nodes: Node[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 1.7,
      vy: 0.22 + Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.24,
      alpha: 0.24 + Math.random() * 0.46,
      phase: Math.random() * Math.PI * 2,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let hidden = document.hidden;
    const onVis = () => {
      hidden = document.hidden;
      if (!hidden) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);

    const draw = () => {
      if (hidden) return;
      ctx.clearRect(0, 0, width, height);
      const isNight = themeRef.current === "night";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.phase += 0.011;
        n.x += n.vx + Math.sin(n.phase) * 0.18;
        n.y += n.vy;

        if (n.y > height + 8) {
          n.y = -8;
          n.x = Math.random() * width;
        }
        if (n.x > width + 8) n.x = -8;
        if (n.x < -8) n.x = width + 8;

        // Draw faint neural edges to nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const strength = (1 - dist / linkDist) * (isNight ? 0.15 : 0.075);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = isNight
              ? `rgba(255, 251, 244, ${strength.toFixed(3)})`
              : `rgba(30, 58, 138, ${strength.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = isNight
          ? `rgba(255, 251, 244, ${(n.alpha * 0.68).toFixed(2)})`
          : `rgba(30, 58, 138, ${(n.alpha * 0.22).toFixed(2)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
