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
  ivx: number; // interactive impulse x
  ivy: number; // interactive impulse y
  rot: number;
  vrot: number;
  tumble: number;
  vtumble: number;
  alpha: number;
  phase: number;
  depth: number;
  variant: number;
  life?: number; // optional finite life for click-burst particles
};

type Ripple = { x: number; y: number; r: number; maxR: number; alpha: number };
type Splash = { x: number; y: number; vx: number; vy: number; r: number; alpha: number };

/**
 * Interactive atmospheric particle overlay for Bangladesh's six seasons (ষড়ঋতু):
 * - Cursor wind & proximity physics: moving your mouse swirls snow/petals/leaves,
 *   parts summer sun-bokeh, and deflects monsoon rain around an invisible umbrella.
 * - Click interaction: spawns subtle season-matched bursts / water ripples at cursor.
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

    let width = window.innerWidth;
    let height = window.innerHeight;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const isLowPowerDevice =
      (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) ||
      (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4);
    let isEcoMode = width < 768 || isLowPowerDevice;
    let dpr = isEcoMode ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isEcoMode = width < 768 || isLowPowerDevice;
      dpr = isEcoMode ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const createOne = (s: SeasonId, x?: number, y?: number, burst = false): Particle => {
      const depth = 0.58 + Math.random() * 0.42;
      const px = x ?? Math.random() * width;
      const py = y ?? Math.random() * height;
      const angle = Math.random() * Math.PI * 2;
      const burstSpeed = burst ? 1.4 + Math.random() * 2.2 : 0;

      if (s === "barsha") {
        // Three natural parallax depth tiers (far mist, mid rain, near foreground rain)
        const tierRoll = Math.random();
        const tier = tierRoll < 0.4 ? 0 : tierRoll < 0.8 ? 1 : 2;
        const rainDepth =
          tier === 0
            ? 0.4 + Math.random() * 0.16
            : tier === 1
              ? 0.62 + Math.random() * 0.18
              : 0.84 + Math.random() * 0.16;
        const vy =
          tier === 0
            ? 7.5 + Math.random() * 2.5
            : tier === 1
              ? 11 + Math.random() * 3.2
              : 15 + Math.random() * 4.2;
        // Coherent unified monsoon wind slant (~9-10 deg) so every drop shares one natural breeze
        const vx = -vy * (0.145 + (Math.random() - 0.5) * 0.016);
        const len =
          tier === 0
            ? 15 + Math.random() * 10
            : tier === 1
              ? 26 + Math.random() * 15
              : 40 + Math.random() * 20;
        const alpha =
          tier === 0
            ? 0.14 + Math.random() * 0.08
            : tier === 1
              ? 0.24 + Math.random() * 0.11
              : 0.36 + Math.random() * 0.14;
        return {
          x: x ?? Math.random() * (width + 180),
          y: py,
          size: len,
          vx,
          vy,
          ivx: 0,
          ivy: 0,
          rot: 0,
          vrot: 0,
          tumble: 0,
          vtumble: 0,
          alpha,
          phase: Math.random() * Math.PI * 2,
          depth: rainDepth,
          variant: tier,
        };
      }

      if (s === "sheet") {
        const isCrystal = Math.random() < 0.48;
        return {
          x: px,
          y: py,
          size: (isCrystal ? 9 + Math.random() * 8 : 5 + Math.random() * 6) * depth,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (0.4 + Math.random() * 0.52) * depth,
          ivx: Math.cos(angle) * burstSpeed,
          ivy: Math.sin(angle) * burstSpeed,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.014,
          tumble: 0,
          vtumble: 0,
          alpha: (isCrystal ? 0.36 + Math.random() * 0.32 : 0.26 + Math.random() * 0.28) * depth,
          phase: Math.random() * Math.PI * 2,
          depth,
          variant: isCrystal ? 1 : 0,
          life: burst ? 1 : undefined,
        };
      }

      if (s === "grishma") {
        return {
          x: px,
          y: py,
          size: (18 + Math.random() * 24) * depth,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -(0.16 + Math.random() * 0.24) * depth,
          ivx: Math.cos(angle) * burstSpeed * 0.7,
          ivy: Math.sin(angle) * burstSpeed * 0.7,
          rot: 0,
          vrot: 0,
          tumble: 0,
          vtumble: 0,
          alpha: (0.24 + Math.random() * 0.24) * depth,
          phase: Math.random() * Math.PI * 2,
          depth,
          variant: Math.random() < 0.4 ? 1 : 0,
          life: burst ? 1 : undefined,
        };
      }

      if (s === "sharat") {
        return {
          x: px,
          y: py,
          size: (14 + Math.random() * 18) * depth,
          vx: (0.34 + Math.random() * 0.42) * depth,
          vy: (0.04 + Math.random() * 0.1) * depth,
          ivx: Math.cos(angle) * burstSpeed * 0.8,
          ivy: Math.sin(angle) * burstSpeed * 0.8,
          rot: Math.random() * 0.4 - 0.2,
          vrot: (Math.random() - 0.5) * 0.005,
          tumble: 0,
          vtumble: 0,
          alpha: (0.18 + Math.random() * 0.2) * depth,
          phase: Math.random() * Math.PI * 2,
          depth,
          variant: Math.random() < 0.5 ? 1 : 0,
          life: burst ? 1 : undefined,
        };
      }

      if (s === "hemanta") {
        return {
          x: px,
          y: py,
          size: (11 + Math.random() * 10) * depth,
          vx: (0.2 + Math.random() * 0.3) * (Math.random() < 0.7 ? 1 : -0.5),
          vy: (0.36 + Math.random() * 0.42) * depth,
          ivx: Math.cos(angle) * burstSpeed,
          ivy: Math.sin(angle) * burstSpeed,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.016,
          tumble: Math.random() * Math.PI * 2,
          vtumble: 0.016 + Math.random() * 0.016,
          alpha: (0.26 + Math.random() * 0.24) * depth,
          phase: Math.random() * Math.PI * 2,
          depth,
          variant: Math.random() < 0.5 ? 1 : 0,
          life: burst ? 1 : undefined,
        };
      }

      // Basanta
      const isBlossom = Math.random() < 0.32;
      return {
        x: px,
        y: py,
        size: (isBlossom ? 10.5 + Math.random() * 6 : 10.5 + Math.random() * 8) * depth,
        vx: (0.16 + Math.random() * 0.28) * (Math.random() < 0.55 ? 1 : -1),
        vy: (0.34 + Math.random() * 0.38) * depth,
        ivx: Math.cos(angle) * burstSpeed,
        ivy: Math.sin(angle) * burstSpeed,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.018,
        tumble: Math.random() * Math.PI * 2,
        vtumble: 0.018 + Math.random() * 0.016,
        alpha: (0.34 + Math.random() * 0.26) * depth,
        phase: Math.random() * Math.PI * 2,
        depth,
        variant: isBlossom ? 1 : 0,
        life: burst ? 1 : undefined,
      };
    };

    const makeParticles = (s: SeasonId): Particle[] => {
      const mobile = width < 768;
      const count =
        s === "barsha"
          ? mobile
            ? 20
            : 88
          : s === "sheet"
            ? mobile
              ? 12
              : 40
            : s === "grishma"
              ? mobile
                ? 8
                : 26
              : s === "sharat"
                ? mobile
                  ? 8
                  : 22
                : mobile
                  ? 10
                  : 32;
      // Stratified horizontal spawn guarantees balanced left & right margin coverage from frame 1.
      return Array.from({ length: count }, (_, idx) => {
        const span = s === "barsha" ? width + 160 : width;
        const stratifiedX = ((idx + Math.random()) / count) * span;
        return createOne(s, stratifiedX);
      });
    };

    let particles = makeParticles(season);
    const ripples: Ripple[] = [];
    const splashes: Splash[] = [];
    let flashAlpha = 0;
    let lastFlash = performance.now();

    // Pointer tracking for smooth interactive cursor wind & deflection
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    const onPointerMove = (e: PointerEvent) => {
      if (pointer.active) {
        pointer.vx = Math.max(-18, Math.min(18, e.clientX - pointer.x));
        pointer.vy = Math.max(-18, Math.min(18, e.clientY - pointer.y));
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const onClick = (e: MouseEvent) => {
      const s = seasonRef.current;
      if (s === "barsha") {
        if (ripples.length > 8) ripples.shift();
        ripples.push({ x: e.clientX, y: e.clientY, r: 3, maxR: 48, alpha: 0.34 });
        if (splashes.length < 36) {
          for (let i = 0; i < 5; i++) {
            const spAngle = -Math.PI * (0.18 + Math.random() * 0.64);
            const spSpeed = 1.6 + Math.random() * 2.4;
            splashes.push({
              x: e.clientX,
              y: e.clientY,
              vx: Math.cos(spAngle) * spSpeed,
              vy: Math.sin(spAngle) * spSpeed,
              r: 1.0 + Math.random() * 0.9,
              alpha: 0.45,
            });
          }
        }
        return;
      }

      // Subtle interactive seasonal click burst (capped so performance stays locked at 60fps)
      if (particles.length < 72) {
        const burstCount = s === "sheet" ? 6 : 4;
        for (let i = 0; i < burstCount; i++) {
          particles.push(createOne(s, e.clientX, e.clientY, true));
        }
      }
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

    // --- High-craft seasonal renderers ---

    const drawDendriticSnowflake = (r: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(0.9, r * 0.09);
      ctx.lineCap = "round";

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.stroke();

        const b1 = r * 0.45;
        const b2 = r * 0.72;
        ctx.beginPath();
        ctx.moveTo(0, -b1);
        ctx.lineTo(-r * 0.26, -b1 - r * 0.22);
        ctx.moveTo(0, -b1);
        ctx.lineTo(r * 0.26, -b1 - r * 0.22);
        ctx.moveTo(0, -b2);
        ctx.lineTo(-r * 0.18, -b2 - r * 0.16);
        ctx.moveTo(0, -b2);
        ctx.lineTo(r * 0.18, -b2 - r * 0.16);
        ctx.stroke();
        ctx.restore();
      }
    };

    const drawSoftBokehSnow = (r: number, rgb: string, alpha: number) => {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
      g.addColorStop(0.5, `rgba(${rgb}, ${(alpha * 0.5).toFixed(3)})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawSummerBokeh = (r: number, rgb: string, alpha: number, ringed: boolean) => {
      const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
      g.addColorStop(0, `rgba(${rgb}, ${(alpha * (ringed ? 0.24 : 0.72)).toFixed(3)})`);
      g.addColorStop(0.7, `rgba(${rgb}, ${(alpha * (ringed ? 0.36 : 0.26)).toFixed(3)})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      if (ringed) {
        ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.65).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const drawKashCloudTuft = (r: number, rgb: string, alpha: number, withPlume: boolean) => {
      const puffs = [
        { ox: -r * 0.32, oy: 0, pr: r * 0.56 },
        { ox: 0, oy: -r * 0.16, pr: r * 0.66 },
        { ox: r * 0.36, oy: r * 0.04, pr: r * 0.5 },
      ];
      for (const pf of puffs) {
        const g = ctx.createRadialGradient(pf.ox, pf.oy, 0, pf.ox, pf.oy, pf.pr);
        g.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
        g.addColorStop(0.6, `rgba(${rgb}, ${(alpha * 0.42).toFixed(3)})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pf.ox, pf.oy, pf.pr, 0, Math.PI * 2);
        ctx.fill();
      }
      if (withPlume) {
        ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-r * 0.85, r * 0.18);
        ctx.quadraticCurveTo(0, -r * 0.08, r * 0.8, r * 0.06);
        ctx.stroke();
      }
    };

    const drawHarvestLeaf = (r: number, rgbBase: string, rgbTip: string, alpha: number) => {
      const grad = ctx.createLinearGradient(-r, 0, r, 0);
      grad.addColorStop(0, `rgba(${rgbBase}, ${alpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgbTip}, ${(alpha * 0.62).toFixed(3)})`);
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.bezierCurveTo(-r * 0.45, -r * 0.68, r * 0.45, -r * 0.58, r, 0);
      ctx.bezierCurveTo(r * 0.45, r * 0.58, -r * 0.45, r * 0.68, -r, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = `rgba(${rgbBase}, ${(alpha * 0.72).toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-r * 1.22, 0);
      ctx.lineTo(r * 0.82, 0);
      ctx.moveTo(-r * 0.25, 0);
      ctx.lineTo(r * 0.12, -r * 0.26);
      ctx.moveTo(-r * 0.25, 0);
      ctx.lineTo(r * 0.12, r * 0.26);
      ctx.moveTo(r * 0.2, 0);
      ctx.lineTo(r * 0.5, -r * 0.18);
      ctx.moveTo(r * 0.2, 0);
      ctx.lineTo(r * 0.5, r * 0.18);
      ctx.stroke();
    };

    const drawSpringPetal = (r: number, rgbBase: string, rgbTip: string, alpha: number) => {
      const grad = ctx.createLinearGradient(0, -r, 0, r);
      grad.addColorStop(0, `rgba(${rgbTip}, ${(alpha * 0.58).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgbBase}, ${alpha.toFixed(3)})`);
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(0, r * 0.85);
      ctx.bezierCurveTo(r * 0.72, r * 0.45, r * 0.78, -r * 0.52, r * 0.16, -r * 0.82);
      ctx.lineTo(0, -r * 0.56);
      ctx.lineTo(-r * 0.16, -r * 0.82);
      ctx.bezierCurveTo(-r * 0.78, -r * 0.52, -r * 0.72, r * 0.45, 0, r * 0.85);
      ctx.closePath();
      ctx.fill();
    };

    const drawSpringBlossom = (r: number, rgbBase: string, rgbTip: string, alpha: number) => {
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 5);
        ctx.translate(0, -r * 0.46);
        drawSpringPetal(r * 0.48, rgbBase, rgbTip, alpha * 0.85);
        ctx.restore();
      }
      ctx.fillStyle = `rgba(${rgbBase}, ${(alpha * 0.9).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.15, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawRainStreak = (
      len: number,
      tipRadius: number,
      rgb: string,
      nightMixVal: number,
      alpha: number,
      isForeground: boolean,
    ) => {
      // Tapered motion-blurred raindrop: razor-fine 0px tail flaring smoothly into a delicate liquid tip
      ctx.beginPath();
      ctx.moveTo(0, -len);
      ctx.quadraticCurveTo(tipRadius * 0.42, -len * 0.25, tipRadius, -tipRadius * 0.5);
      ctx.arc(0, -tipRadius * 0.5, tipRadius, 0, Math.PI, false);
      ctx.quadraticCurveTo(-tipRadius * 0.42, -len * 0.25, 0, -len);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, -len, 0, tipRadius);
      grad.addColorStop(0, `rgba(${rgb}, 0)`);
      grad.addColorStop(0.55, `rgba(${rgb}, ${(alpha * 0.38).toFixed(3)})`);
      grad.addColorStop(0.88, `rgba(${rgb}, ${(alpha * 0.85).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgb}, ${alpha.toFixed(3)})`);
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle sky-glint specular sheen at the liquid tip on foreground drops
      if (isForeground) {
        ctx.beginPath();
        ctx.arc(-tipRadius * 0.22, -tipRadius * 0.65, Math.max(0.4, tipRadius * 0.38), 0, Math.PI * 2);
        const glint = Math.min(0.65, alpha * (0.55 + nightMixVal * 0.35));
        ctx.fillStyle = `rgba(255, 255, 255, ${glint.toFixed(3)})`;
        ctx.fill();
      }
    };

    const lerpRgb = (day: [number, number, number], night: [number, number, number], t: number) =>
      `${Math.round(day[0] + (night[0] - day[0]) * t)}, ${Math.round(day[1] + (night[1] - day[1]) * t)}, ${Math.round(day[2] + (night[2] - day[2]) * t)}`;

    let nightMix = themeRef.current === "night" ? 1 : 0;
    let lastFrameTime = 0;

    const draw = (now: number) => {
      if (hidden) return;
      // Throttle canvas to ~30fps on mobile / low-RAM devices so touch scrolling & UI taps stay locked at 60fps
      if (isEcoMode && now - lastFrameTime < 33) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastFrameTime = now;
      ctx.clearRect(0, 0, width, height);
      const isNight = themeRef.current === "night";
      const targetMix = isNight ? 1 : 0;
      nightMix += (targetMix - nightMix) * 0.16;
      if (Math.abs(targetMix - nightMix) < 0.004) nightMix = targetMix;
      const s = seasonRef.current;

      // Decay pointer velocity smoothly
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      // Barsha: rare gentle night lightning glow (>= 24s apart)
      if (s === "barsha" && isNight && now - lastFlash > 24000 && Math.random() < 0.0018) {
        flashAlpha = 0.065;
        lastFlash = now;
      }
      if (flashAlpha > 0.002) {
        ctx.fillStyle = `rgba(142, 194, 202, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
        flashAlpha *= 0.88;
      }

      // Barsha: landing ripples are spawned organically when droplets reach the bottom margin

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.9;
        rp.alpha *= 0.92;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.32, 0, 0, Math.PI * 2);
        const rgbRipple = lerpRgb([64, 112, 122], [176, 216, 224], nightMix);
        ctx.strokeStyle = `rgba(${rgbRipple}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
        if (rp.r >= rp.maxR || rp.alpha < 0.015) ripples.splice(i, 1);
      }

      // Render arcing micro-splash droplets from bottom rain impacts & clicks
      if (splashes.length > 0) {
        const rgbSplash = lerpRgb([64, 112, 122], [182, 220, 228], nightMix);
        for (let i = splashes.length - 1; i >= 0; i--) {
          const sp = splashes[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.22; // gentle gravity arc
          sp.alpha *= 0.9;
          if (sp.alpha < 0.02 || sp.y > height + 10) {
            splashes.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgbSplash}, ${sp.alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      const interactRadius = s === "barsha" ? 95 : 135;

      for (let idx = particles.length - 1; idx >= 0; idx--) {
        const p = particles[idx];
        p.phase += 0.013;
        p.rot += p.vrot;
        p.tumble += p.vtumble;

        // Interactive cursor proximity wind + gentle swirl/repulsion
        let proximityGlow = 1;
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < interactRadius && dist > 0.1) {
            const force = (1 - dist / interactRadius) * 0.42 * p.depth;
            if (s === "barsha") {
              // Invisible umbrella deflection around cursor
              p.ivx += (dx / dist) * force * 2.2;
              p.ivy += (dy / dist) * force * 0.6;
            } else {
              // Smooth radial breeze + cursor wake swirl
              p.ivx += (dx / dist) * force * 0.9 + pointer.vx * force * 0.09;
              p.ivy += (dy / dist) * force * 0.7 + pointer.vy * force * 0.09;
              p.rot += pointer.vx * force * 0.008;
              proximityGlow = 1 + (1 - dist / interactRadius) * 0.45;
            }
          }
        }

        // Apply & damp interactive impulses
        p.x += p.ivx;
        p.y += p.ivy;
        p.ivx *= 0.94;
        p.ivy *= 0.94;

        // Fade out finite click-burst particles cleanly
        let effectiveAlpha = Math.min(0.85, p.alpha * proximityGlow);
        if (p.life !== undefined) {
          p.life -= 0.009;
          effectiveAlpha *= Math.max(0, p.life);
          if (p.life <= 0) {
            particles.splice(idx, 1);
            continue;
          }
        }

        // Keep the central reading column 100% distraction-free on desktop/tablet
        // (particles frame the left & right margins cleanly), and whisper-subtle on mobile.
        // NOTE: Never skip physics updates before drawing — only skip drawing below!
        if (p.life === undefined) {
          if (width >= 640) {
            const distFromCenter = Math.abs(p.x - width * 0.5);
            if (distFromCenter < 325) {
              const edgeBlend = Math.max(0, (distFromCenter - 245) / 80);
              effectiveAlpha *= edgeBlend * edgeBlend;
            }
          } else {
            effectiveAlpha *= 0.22;
          }
        }
        const shouldDraw = effectiveAlpha >= 0.015;

        // 1. BARSHA — Cinematic 3-Layer Parallax Monsoon Rain + Organic Micro-Splashes
        if (s === "barsha") {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y > height + 16 || p.x < -36) {
            // Foreground drops hitting the bottom margin burst into tiny parabolic water splashes + ripple
            const inMargin = width < 640 || Math.abs(p.x - width * 0.5) >= 265;
            if (p.y > height + 16 && p.variant === 2 && inMargin) {
              const impactY = height - 4 - Math.random() * 14;
              if (ripples.length < 7 && Math.random() < 0.45) {
                ripples.push({
                  x: p.x,
                  y: impactY,
                  r: 2,
                  maxR: 15 + Math.random() * 12,
                  alpha: 0.24,
                });
              }
              if (splashes.length < 32 && Math.random() < 0.55) {
                const countSp = 2 + (Math.random() < 0.4 ? 1 : 0);
                for (let k = 0; k < countSp; k++) {
                  const spAngle = -Math.PI * (0.2 + Math.random() * 0.6);
                  const spSpeed = 1.4 + Math.random() * 2.1;
                  splashes.push({
                    x: p.x,
                    y: impactY,
                    vx: Math.cos(spAngle) * spSpeed,
                    vy: Math.sin(spAngle) * spSpeed,
                    r: 0.85 + Math.random() * 0.65,
                    alpha: 0.36,
                  });
                }
              }
            }
            p.y = -20 - Math.random() * 90;
            p.x = Math.random() * (width + 180);
            p.ivx = 0;
            p.ivy = 0;
          }
          if (!shouldDraw) continue;

          // Align each tapered streak cleanly along its exact velocity + cursor-umbrella deflection
          const tilt = Math.atan2(-(p.vx + p.ivx), Math.max(2, p.vy + p.ivy));
          const rgb = lerpRgb([64, 112, 122], [182, 220, 228], nightMix);
          const tipRadius = p.variant === 0 ? 0.55 : p.variant === 1 ? 0.85 : 1.25;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(tilt);
          drawRainStreak(p.size, tipRadius, rgb, nightMix, effectiveAlpha, p.variant === 2);
          ctx.restore();
          continue;
        }

        // 2. SHEET — Branched 6-arm Snowflakes + Soft Bokeh Snow
        if (s === "sheet") {
          p.x += p.vx + Math.sin(p.phase) * 0.42 * p.depth;
          p.y += p.vy;
          if (p.life === undefined) {
            if (p.y > height + 24) {
              p.y = -24;
              p.x = Math.random() * width;
            }
            if (p.x > width + 24) p.x = -24;
            if (p.x < -24) p.x = width + 24;
          }
          if (!shouldDraw) continue;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          const rgb = lerpRgb([74, 102, 132], [236, 243, 252], nightMix);
          if (p.variant === 1) {
            drawDendriticSnowflake(p.size, `rgba(${rgb}, ${effectiveAlpha.toFixed(3)})`);
          } else {
            drawSoftBokehSnow(p.size, rgb, effectiveAlpha * 1.15);
          }
          ctx.restore();
          continue;
        }

        // 3. GRISHMA — Warm Rising Sun-Bokeh Orbs
        if (s === "grishma") {
          p.x += p.vx + Math.sin(p.phase * 0.8) * 0.24;
          p.y += p.vy;
          if (p.life === undefined) {
            if (p.y < -p.size * 2) {
              p.y = height + p.size * 2;
              p.x = Math.random() * width;
            }
            if (p.x > width + p.size * 2) p.x = -p.size * 2;
            if (p.x < -p.size * 2) p.x = width + p.size * 2;
          }
          if (!shouldDraw) continue;

          ctx.save();
          ctx.translate(p.x, p.y);
          const rgb = lerpRgb([168, 92, 42], [224, 172, 122], nightMix);
          drawSummerBokeh(p.size, rgb, effectiveAlpha, p.variant === 1);
          ctx.restore();
          continue;
        }

        // 4. SHARAT — Soft Airy Kash-Phool / Cloud-Cotton Wisps
        if (s === "sharat") {
          p.x += p.vx;
          p.y += p.vy + Math.sin(p.phase * 0.9) * 0.25;
          if (p.life === undefined) {
            if (p.x > width + p.size * 2) {
              p.x = -p.size * 2;
              p.y = Math.random() * height;
            }
            if (p.y > height + p.size * 2) p.y = -p.size * 2;
            if (p.y < -p.size * 2) p.y = height + p.size * 2;
          }
          if (!shouldDraw) continue;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          const rgb = lerpRgb([92, 126, 174], [198, 220, 246], nightMix);
          drawKashCloudTuft(p.size, rgb, effectiveAlpha, p.variant === 1);
          ctx.restore();
          continue;
        }

        // 5. HEMANTA — Veined Golden Autumn Harvest Leaves
        if (s === "hemanta") {
          p.x += p.vx + Math.sin(p.phase) * 0.55;
          p.y += p.vy;
          if (p.life === undefined) {
            if (p.y > height + 28) {
              p.y = -28;
              p.x = Math.random() * width;
            }
            if (p.x > width + 28) p.x = -28;
            if (p.x < -28) p.x = width + 28;
          }
          if (!shouldDraw) continue;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.tumble)));
          const rgbBase = lerpRgb([154, 112, 42], [222, 192, 124], nightMix);
          const rgbTip = lerpRgb([196, 152, 74], [244, 224, 168], nightMix);
          drawHarvestLeaf(p.size, rgbBase, rgbTip, effectiveAlpha);
          ctx.restore();
          continue;
        }

        // 6. BASANTA — Curved Spring Petals & 5-Petal Blossoms
        p.x += p.vx + Math.sin(p.phase) * 0.48;
        p.y += p.vy;
        if (p.life === undefined) {
          if (p.y > height + 26) {
            p.y = -26;
            p.x = Math.random() * width;
          }
          if (p.x > width + 26) p.x = -26;
          if (p.x < -26) p.x = width + 26;
        }
        if (!shouldDraw) continue;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.variant === 0) {
          ctx.scale(1, 0.48 + 0.52 * Math.abs(Math.cos(p.tumble)));
        }
        const rgbBase = lerpRgb([152, 62, 86], [224, 158, 174], nightMix);
        const rgbTip = lerpRgb([198, 110, 132], [246, 206, 216], nightMix);
        if (p.variant === 1) {
          drawSpringBlossom(p.size, rgbBase, rgbTip, effectiveAlpha);
        } else {
          drawSpringPetal(p.size, rgbBase, rgbTip, effectiveAlpha);
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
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
