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
  tumble: number;
  vtumble: number;
  alpha: number;
  phase: number;
  depth: number; // 0.5 (far) to 1.0 (near)
  variant: number;
};

type Ripple = { x: number; y: number; r: number; maxR: number; alpha: number };

/**
 * Custom subtle atmospheric particle overlay tailored per Bangladesh season (ষড়ঋতু):
 * - sheet (Winter): delicate 6-point snow crystals + soft falling snow
 * - barsha (Monsoon): layered angled rain streaks + water ripples + rare gentle night glow
 * - grishma (Summer): warm sunlit dust motes + fluttering krishnachura petals
 * - sharat (Autumn): buoyant floating kash phool (কাশফুল) seed wisps on a gentle breeze
 * - hemanta (Late Autumn): tumbling golden harvest leaves with fine center veins
 * - basanta (Spring): notched shimul/palash petals fluttering in a spring breeze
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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const makeParticles = (s: SeasonId): Particle[] => {
      const mobile = width < 768;
      const count =
        s === "barsha"
          ? mobile
            ? 24
            : 44
          : s === "sheet"
            ? mobile
              ? 20
              : 38
            : mobile
              ? 14
              : 26;

      return Array.from({ length: count }, () => {
        const depth = 0.55 + Math.random() * 0.45;
        if (s === "barsha") {
          return {
            x: Math.random() * (width + 140),
            y: Math.random() * height,
            size: (9 + Math.random() * 10) * depth,
            vx: (-1.0 - Math.random() * 0.5) * depth,
            vy: (5.2 + Math.random() * 3.4) * depth,
            rot: 0,
            vrot: 0,
            tumble: 0,
            vtumble: 0,
            alpha: (0.14 + Math.random() * 0.2) * depth,
            phase: Math.random() * Math.PI * 2,
            depth,
            variant: 0,
          };
        }

        if (s === "sheet") {
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            size: (2.2 + Math.random() * 3.2) * depth,
            vx: (Math.random() - 0.5) * 0.24,
            vy: (0.35 + Math.random() * 0.55) * depth,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.014,
            tumble: 0,
            vtumble: 0,
            alpha: (0.22 + Math.random() * 0.34) * depth,
            phase: Math.random() * Math.PI * 2,
            depth,
            variant: Math.random() < 0.38 ? 1 : 0, // 1 = 6-point crystal, 0 = soft snowflake
          };
        }

        if (s === "sharat") {
          // Kash phool wisps drift mostly horizontally on a light breeze
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            size: (3 + Math.random() * 3) * depth,
            vx: (0.32 + Math.random() * 0.42) * depth,
            vy: (0.08 + Math.random() * 0.16) * depth,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.012,
            tumble: 0,
            vtumble: 0,
            alpha: (0.2 + Math.random() * 0.28) * depth,
            phase: Math.random() * Math.PI * 2,
            depth,
            variant: Math.random() < 0.55 ? 1 : 0,
          };
        }

        if (s === "grishma") {
          const isPetal = Math.random() < 0.42;
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            size: (isPetal ? 3.4 + Math.random() * 2.4 : 1.5 + Math.random() * 2) * depth,
            vx: (Math.random() - 0.5) * 0.24,
            vy: isPetal ? (0.32 + Math.random() * 0.36) * depth : -(0.12 + Math.random() * 0.2) * depth,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.018,
            tumble: Math.random() * Math.PI * 2,
            vtumble: 0.018 + Math.random() * 0.018,
            alpha: (0.18 + Math.random() * 0.26) * depth,
            phase: Math.random() * Math.PI * 2,
            depth,
            variant: isPetal ? 1 : 0, // 1 = krishnachura petal, 0 = rising sunlit mote
          };
        }

        // Hemanta (autumn harvest leaves) & Basanta (spring shimul/palash petals)
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size: (3.6 + Math.random() * 2.6) * depth,
          vx: (0.14 + Math.random() * 0.26) * (Math.random() < 0.5 ? 1 : -0.4),
          vy: (0.34 + Math.random() * 0.42) * depth,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.02,
          tumble: Math.random() * Math.PI * 2,
          vtumble: 0.02 + Math.random() * 0.02,
          alpha: (0.2 + Math.random() * 0.28) * depth,
          phase: Math.random() * Math.PI * 2,
          depth,
          variant: Math.random() < 0.5 ? 1 : 0,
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
      ripples.push({ x: e.clientX, y: e.clientY, r: 3, maxR: 42, alpha: 0.3 });
    };
    window.addEventListener("click", onClick);

    const onResize = () => {
      resizeCanvas();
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

    const drawSnowCrystal = (size: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.85;
      ctx.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.lineTo(size, 0);
        ctx.stroke();
        ctx.restore();
      }
    };

    const drawKashWisp = (size: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
        ctx.stroke();
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawAutumnLeaf = (size: number, fill: string, vein: string) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.quadraticCurveTo(0, -size * 0.65, size, 0);
      ctx.quadraticCurveTo(0, size * 0.65, -size, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = vein;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(-size * 0.85, 0);
      ctx.lineTo(size * 0.8, 0);
      ctx.stroke();
    };

    const drawSpringPetal = (size: number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.75);
      ctx.bezierCurveTo(size * 0.85, -size * 0.9, size * 0.9, size * 0.45, 0, size * 0.85);
      ctx.bezierCurveTo(-size * 0.9, size * 0.45, -size * 0.85, -size * 0.9, 0, -size * 0.75);
      ctx.closePath();
      ctx.fill();
    };

    const draw = (now: number) => {
      if (hidden) return;
      ctx.clearRect(0, 0, width, height);
      const isNight = themeRef.current === "night";
      const s = seasonRef.current;

      // Barsha: rare, ultra-gentle distant lightning glow in Night mode (>= 24s apart)
      if (s === "barsha" && isNight && now - lastFlash > 24000 && Math.random() < 0.0018) {
        flashAlpha = 0.065;
        lastFlash = now;
      }
      if (flashAlpha > 0.002) {
        ctx.fillStyle = `rgba(142, 194, 202, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
        flashAlpha *= 0.88;
      }

      // Barsha: subtle ambient raindrops creating tiny ripples near bottom edge
      if (s === "barsha" && ripples.length < 4 && Math.random() < 0.025) {
        ripples.push({
          x: Math.random() * width,
          y: height - 10 - Math.random() * 40,
          r: 2,
          maxR: 18 + Math.random() * 14,
          alpha: 0.18,
        });
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.9;
        rp.alpha *= 0.94;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.38, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isNight
          ? `rgba(142, 194, 202, ${rp.alpha.toFixed(3)})`
          : `rgba(38, 93, 99, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
        if (rp.r >= rp.maxR || rp.alpha < 0.015) ripples.splice(i, 1);
      }

      for (const p of particles) {
        p.phase += 0.014;
        p.rot += p.vrot;
        p.tumble += p.vtumble;

        // 1. BARSHA (Monsoon Rain)
        if (s === "barsha") {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y > height + 20 || p.x < -20) {
            p.y = -20;
            p.x = Math.random() * (width + 140);
          }
          const grad = ctx.createLinearGradient(p.x, p.y, p.x + p.vx * 2, p.y + p.size);
          const rgb = isNight ? "142, 194, 202" : "38, 93, 99";
          grad.addColorStop(0, `rgba(${rgb}, 0)`);
          grad.addColorStop(1, `rgba(${rgb}, ${p.alpha.toFixed(2)})`);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 2, p.y + p.size);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 0.95 * p.depth;
          ctx.stroke();
          continue;
        }

        // 2. SHEET (Winter Snow)
        if (s === "sheet") {
          p.x += p.vx + Math.sin(p.phase) * 0.3 * p.depth;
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
          const color = isNight
            ? `rgba(220, 232, 245, ${p.alpha.toFixed(2)})`
            : `rgba(54, 80, 107, ${(p.alpha * 0.72).toFixed(2)})`;
          if (p.variant === 1) {
            drawSnowCrystal(p.size, color);
          } else {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          continue;
        }

        // 3. SHARAT (Kash Phool Wisps)
        if (s === "sharat") {
          p.x += p.vx;
          p.y += p.vy + Math.sin(p.phase * 1.2) * 0.28;
          if (p.x > width + 16) {
            p.x = -16;
            p.y = Math.random() * height;
          }
          if (p.y > height + 16) p.y = -16;
          if (p.y < -16) p.y = height + 16;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          const color = isNight
            ? `rgba(186, 212, 242, ${p.alpha.toFixed(2)})`
            : `rgba(49, 83, 138, ${(p.alpha * 0.65).toFixed(2)})`;
          if (p.variant === 1) {
            drawKashWisp(p.size, color);
          } else {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          continue;
        }

        // 4. GRISHMA (Rising Sunlit Dust Motes + Fluttering Krishnachura Petals)
        if (s === "grishma") {
          p.x += p.vx + Math.sin(p.phase) * 0.28;
          p.y += p.vy;
          if (p.variant === 0 && p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          } else if (p.variant === 1 && p.y > height + 12) {
            p.y = -12;
            p.x = Math.random() * width;
          }
          if (p.x > width + 12) p.x = -12;
          if (p.x < -12) p.x = width + 12;

          ctx.save();
          ctx.translate(p.x, p.y);
          if (p.variant === 1) {
            ctx.rotate(p.rot);
            ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.tumble)));
            const fill = isNight
              ? `rgba(217, 165, 124, ${p.alpha.toFixed(2)})`
              : `rgba(140, 74, 39, ${(p.alpha * 0.85).toFixed(2)})`;
            drawSpringPetal(p.size, fill);
          } else {
            const fill = isNight
              ? `rgba(232, 197, 150, ${(p.alpha * 0.75).toFixed(2)})`
              : `rgba(166, 108, 62, ${(p.alpha * 0.65).toFixed(2)})`;
            ctx.fillStyle = fill;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          continue;
        }

        // 5. HEMANTA (Tumbling Golden Harvest Leaves) & 6. BASANTA (Fluttering Spring Petals)
        p.x += p.vx + Math.sin(p.phase) * 0.34;
        p.y += p.vy;
        if (p.y > height + 14) {
          p.y = -14;
          p.x = Math.random() * width;
        }
        if (p.x > width + 14) p.x = -14;
        if (p.x < -14) p.x = width + 14;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(p.tumble)));

        if (s === "hemanta") {
          const fill = isNight
            ? `rgba(217, 192, 139, ${p.alpha.toFixed(2)})`
            : `rgba(122, 90, 33, ${(p.alpha * 0.8).toFixed(2)})`;
          const vein = isNight
            ? `rgba(240, 224, 184, ${(p.alpha * 0.6).toFixed(2)})`
            : `rgba(86, 62, 22, ${(p.alpha * 0.6).toFixed(2)})`;
          drawAutumnLeaf(p.size, fill, vein);
        } else {
          // Basanta: notched shimul / palash petal
          const fill = isNight
            ? `rgba(217, 163, 176, ${p.alpha.toFixed(2)})`
            : `rgba(135, 59, 78, ${(p.alpha * 0.8).toFixed(2)})`;
          drawSpringPetal(p.size, fill);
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
