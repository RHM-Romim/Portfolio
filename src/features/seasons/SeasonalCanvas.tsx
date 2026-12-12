"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/providers/ThemeProvider";
import { useSeason } from "./SeasonProvider";
import type { SeasonId } from "./calendar";

type Particle = {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  alpha: number;
  phase: number;
  variant: number;
};

type Ripple = { x: number; y: number; r: number; maxR: number; alpha: number };

/**
 * Unified seasonal particle engine for Bangladesh's six seasons:
 * - grishma: drifting crimson krishnachura petals
 * - barsha: angled monsoon rain streaks + click water ripples + rare gentle night flash
 * - sharat: cotton-soft kash phool fluff motes
 * - hemanta: golden rice grains & autumn dry leaves
 * - sheet: slow winter fog/mist motes
 * - basanta: red-orange shimul & palash petals
 */
export function SeasonalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const { season, respectful } = useSeason();

  const themeRef = useRef(theme);
  themeRef.current = theme;
  const seasonRef = useRef<SeasonId>(season);
  seasonRef.current = season;

  useEffect(() => {
    if (respectful) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const makeParticles = (s: SeasonId): Particle[] => {
      const mobile = width < 768;
      const base = s === "barsha" ? (mobile ? 26 : 46) : mobile ? 18 : 36;
      return Array.from({ length: base }, () => {
        if (s === "barsha") {
          return {
            x: Math.random() * (width + 120),
            y: Math.random() * height,
            size: 10 + Math.random() * 10,
            vx: -1.1 - Math.random() * 0.6,
            vy: 5.5 + Math.random() * 3.5,
            rot: 0,
            vrot: 0,
            alpha: 0.22 + Math.random() * 0.28,
            phase: Math.random() * Math.PI * 2,
            variant: 0,
          };
        }
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size:
            s === "sheet"
              ? 2 + Math.random() * 3.5
              : s === "sharat"
                ? 2.2 + Math.random() * 2.5
                : 3 + Math.random() * 3.5,
          vx: (Math.random() - 0.5) * 0.35,
          vy:
            s === "sheet"
              ? 0.16 + Math.random() * 0.26
              : s === "sharat"
                ? 0.22 + Math.random() * 0.35
                : 0.36 + Math.random() * 0.55,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.025,
          alpha: 0.28 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          variant: Math.random() > 0.5 ? 1 : 0,
        };
      });
    };

    let particles = makeParticles(season);
    const ripples: Ripple[] = [];
    let flashAlpha = 0;
    let lastFlash = performance.now();

    const onClick = (e: MouseEvent) => {
      if (seasonRef.current !== "barsha") return;
      if (ripples.length > 8) ripples.shift();
      ripples.push({ x: e.clientX, y: e.clientY, r: 4, maxR: 46, alpha: 0.35 });
    };
    window.addEventListener("click", onClick);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = makeParticles(seasonRef.current);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let hidden = document.hidden;
    const onVis = () => {
      hidden = document.hidden;
      if (!hidden) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);

    const draw = (now: number) => {
      if (hidden) return;
      ctx.clearRect(0, 0, width, height);
      const isNight = themeRef.current === "night";
      const s = seasonRef.current;

      // Rare, gentle lightning glow in Barsha night mode (>= 22s interval, never a harsh strobe)
      if (s === "barsha" && isNight && now - lastFlash > 22000 && Math.random() < 0.002) {
        flashAlpha = 0.09;
        lastFlash = now;
      }
      if (flashAlpha > 0.002) {
        ctx.fillStyle = `rgba(186, 230, 253, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
        flashAlpha *= 0.88;
      }

      // Draw Barsha click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 1.4;
        rp.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = isNight
          ? `rgba(125, 211, 252, ${rp.alpha.toFixed(3)})`
          : `rgba(14, 94, 106, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        if (rp.r >= rp.maxR || rp.alpha < 0.02) ripples.splice(i, 1);
      }

      for (const p of particles) {
        p.phase += 0.015;
        p.rot += p.vrot;

        if (s === "barsha") {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y > height + 20 || p.x < -20) {
            p.y = -20;
            p.x = Math.random() * (width + 120);
          }
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 2.2, p.y + p.size);
          ctx.strokeStyle = isNight
            ? `rgba(125, 211, 252, ${(p.alpha * 0.7).toFixed(2)})`
            : `rgba(14, 94, 106, ${(p.alpha * 0.55).toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          continue;
        }

        p.x += p.vx + Math.sin(p.phase) * (s === "sharat" ? 0.35 : 0.25);
        p.y += p.vy;
        if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x > width + 12) p.x = -12;
        if (p.x < -12) p.x = width + 12;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (s === "grishma" || s === "basanta") {
          // Krishnachura (crimson-orange) or Shimul/Palash (vermilion-rose) petals
          const color =
            s === "grishma"
              ? isNight
                ? `rgba(251, 146, 60, ${(p.alpha * 0.65).toFixed(2)})`
                : `rgba(194, 65, 12, ${(p.alpha * 0.45).toFixed(2)})`
              : isNight
                ? `rgba(253, 164, 175, ${(p.alpha * 0.7).toFixed(2)})`
                : `rgba(190, 18, 60, ${(p.alpha * 0.42).toFixed(2)})`;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.85, p.size * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (s === "hemanta") {
          // Golden rice grain / autumn leaf
          ctx.fillStyle = isNight
            ? `rgba(252, 211, 77, ${(p.alpha * 0.68).toFixed(2)})`
            : `rgba(161, 98, 7, ${(p.alpha * 0.42).toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.9, p.size * (p.variant ? 0.32 : 0.45), 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (s === "sharat") {
          // Cotton-like kash phool fluff
          ctx.fillStyle = isNight
            ? `rgba(224, 242, 254, ${(p.alpha * 0.6).toFixed(2)})`
            : `rgba(29, 78, 216, ${(p.alpha * 0.2).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Sheet: soft winter fog/mist motes
          ctx.fillStyle = isNight
            ? `rgba(226, 232, 240, ${(p.alpha * 0.48).toFixed(2)})`
            : `rgba(51, 65, 85, ${(p.alpha * 0.16).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [season, respectful]);

  if (respectful) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
