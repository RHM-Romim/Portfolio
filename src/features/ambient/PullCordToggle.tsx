"use client";

import { useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useTheme } from "@/providers/ThemeProvider";
import { unlockAudio } from "@/lib/sound";

const BASE_CORD = 52;

/**
 * Bespoke Quantum Bloch-Sphere / Celestial Astrolabe pull-cord switch:
 * - Honors Romim's AI/ML & Hybrid Quantum–HPC focus (Bloch-sphere orbital meridians
 *   switching |0⟩ Day ↔ |1⟩ Night) while harmonizing with all 6 Bangladesh seasonal accents.
 * - Pulling the cord mechanically rotates the orbital meridian in real time (`pullRotate`),
 *   keeping the elastic dashed cord mathematically locked to the top bail with 0px gap.
 * - Zero expensive CSS blur filters; GPU-cheap radial aura stays strictly inside mobile viewports.
 */
export function PullCordToggle() {
  const { theme, toggle } = useTheme();
  const isNight = theme === "night";
  const draggedRef = useRef(false);
  const reduced = useReducedMotion();

  const y = useMotionValue(0);
  // Cord is position:absolute at top:0, so stretching its height by `y` keeps it locked to the bail.
  const cordHeight = useTransform(y, (latest) => Math.max(24, BASE_CORD + latest + 2));
  // Pulling downward mechanically rotates the inner quantum meridian ring like a precision instrument.
  const pullRotate = useTransform(y, [0, 48], [0, 72]);

  return (
    <div className="absolute top-0 right-5 z-30 flex items-start gap-2 select-none md:fixed md:right-12">
      {/* Handwritten annotation + curved arrow (only on >=1024px where margins stay clear) */}
      <div className="pointer-events-none mt-[48px] hidden items-center gap-1.5 lg:flex">
        <span className="font-notes text-[16px] leading-none text-subtle">
          {isNight ? "pull for morning" : "pull for evening"}
        </span>
        <svg
          width="38"
          height="20"
          viewBox="0 0 38 20"
          fill="none"
          className="mt-1 text-subtle/80"
        >
          <motion.path
            d="M2 7 C13 2, 25 4, 34 13"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={reduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M28.5 13.5 L34.5 13.5 L33.5 7.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      {/* Stretching dashed cord (absolute) + draggable Quantum Bloch-Sphere pendant */}
      <div className="relative flex w-11 flex-col items-center">
        {/* Elastic dashed SVG string anchored to top edge, always attached to the pendant bail */}
        <motion.div
          style={{ height: cordHeight }}
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden"
        >
          <svg width="6" height="100%" className="h-full w-1.5">
            <line
              x1="3"
              y1="0"
              x2="3"
              y2="100%"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeDasharray="3 3"
              className="text-subtle/65"
            />
          </svg>
        </motion.div>

        {/* Draggable / clickable Bloch-Sphere astrolabe pendant positioned at BASE_CORD */}
        <motion.button
          type="button"
          style={{ y, marginTop: BASE_CORD }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 48 }}
          dragElastic={0.18}
          dragMomentum={false}
          onPointerDown={() => unlockAudio()}
          onDragStart={() => {
            draggedRef.current = true;
          }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 18) toggle();
            animate(y, 0, { type: "spring", stiffness: 460, damping: 28 });
            window.setTimeout(() => {
              draggedRef.current = false;
            }, 60);
          }}
          onClick={() => {
            if (!draggedRef.current) toggle();
          }}
          whileHover={reduced ? undefined : { scale: 1.07 }}
          whileTap={reduced ? undefined : { scale: 0.95 }}
          aria-label={isNight ? "Pull for morning (day mode)" : "Pull for evening (night mode)"}
          className="group relative flex touch-none cursor-grab flex-col items-center rounded-full will-change-transform active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {/* GPU-cheap soft seasonal radial aura (no CSS blur filter, sized to never overflow mobile) */}
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[66px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300 md:size-[74px]"
            style={{
              opacity: isNight ? 0.78 : 0.25,
              background: isNight
                ? "radial-gradient(circle, color-mix(in srgb, var(--accent) 42%, white) 0%, color-mix(in srgb, var(--accent) 16%, transparent) 44%, transparent 72%)"
                : "radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 68%)",
            }}
          />

          {/* Precision-turned metallic suspension collar / bail */}
          <span
            aria-hidden
            className="relative z-10 -mb-[1px] h-[5px] w-[9px] rounded-t-[3px] border border-accent/40 bg-gradient-to-r from-surface via-bg to-surface shadow-2xs"
          />

          {/* Optical crystal Bloch-Sphere medallion (42×42px) */}
          <span
            className="relative flex size-[42px] items-center justify-center rounded-full border transition-[background,border-color,box-shadow] duration-300"
            style={
              isNight
                ? {
                    borderColor: "color-mix(in srgb, var(--accent) 55%, rgba(255,255,255,0.28))",
                    background:
                      "radial-gradient(circle at 30% 24%, color-mix(in srgb, var(--accent) 28%, #2a303a) 0%, color-mix(in srgb, var(--bg) 82%, #1d232c) 62%, color-mix(in srgb, var(--bg) 96%, black) 100%)",
                    boxShadow:
                      "0 4px 18px -2px color-mix(in srgb, var(--accent) 34%, transparent), inset 0 1px 1px rgba(255,255,255,0.28), inset 0 -3px 6px rgba(0,0,0,0.45)",
                  }
                : {
                    borderColor: "color-mix(in srgb, var(--accent) 42%, var(--line))",
                    background:
                      "radial-gradient(circle at 30% 24%, #ffffff 0%, color-mix(in srgb, var(--bg) 92%, white) 58%, color-mix(in srgb, var(--accent) 14%, var(--bg)) 100%)",
                    boxShadow:
                      "0 5px 14px -4px color-mix(in srgb, var(--accent) 28%, rgba(0,0,0,0.14)), inset 0 1px 2px rgba(255,255,255,0.95), inset 0 -2px 5px color-mix(in srgb, var(--accent) 14%, transparent)",
                  }
            }
          >
            {/* Subtle top-left watch-crystal specular arc */}
            <span
              aria-hidden
              className="pointer-events-none absolute top-[3px] left-[6px] h-[5px] w-[12px] -rotate-24 rounded-full bg-white/45 transition-opacity duration-300"
              style={{ opacity: isNight ? 0.28 : 0.72 }}
            />

            {/* Precision Bloch-Sphere / Astrolabe SVG */}
            <svg
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden
              className="size-[38px] overflow-visible"
            >
              {/* Outer precision calibration ring + 4 cardinal astrolabe ticks */}
              <circle
                cx="22"
                cy="22"
                r="17.5"
                stroke="currentColor"
                strokeWidth="0.7"
                className="text-accent/35"
              />
              <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="text-accent/55">
                <line x1="22" y1="3.4" x2="22" y2="5.4" />
                <line x1="22" y1="38.6" x2="22" y2="40.6" />
                <line x1="3.4" y1="22" x2="5.4" y2="22" />
                <line x1="38.6" y1="22" x2="40.6" y2="22" />
              </g>

              {/* Dashed Bloch-sphere equatorial plane (|0⟩ ↔ |1⟩ axis) */}
              <ellipse
                cx="22"
                cy="22"
                rx="14.2"
                ry="4.4"
                stroke="currentColor"
                strokeWidth="0.8"
                strokeDasharray="2.1 2.1"
                className="text-accent/45"
              />

              {/* Rotating tilted quantum meridian + orbiting qubit node (turns as you pull!) */}
              <motion.g
                style={{
                  rotate: reduced ? 0 : pullRotate,
                  transformOrigin: "22px 22px",
                }}
              >
                <g
                  transform={isNight ? "rotate(32 22 22)" : "rotate(-32 22 22)"}
                  className="transition-transform duration-500 ease-out group-hover:rotate-12"
                  style={{ transformOrigin: "22px 22px" }}
                >
                  <ellipse
                    cx="22"
                    cy="22"
                    rx="14.2"
                    ry="5.6"
                    stroke="currentColor"
                    strokeWidth="0.95"
                    className={isNight ? "text-accent/85" : "text-accent/70"}
                  />
                  {/* Orbiting quantum node / satellite */}
                  <circle
                    cx={isNight ? "8.8" : "35.2"}
                    cy="20.4"
                    r="2.1"
                    fill="currentColor"
                    className={isNight ? "text-fg" : "text-accent"}
                  />
                  <circle
                    cx={isNight ? "8.8" : "35.2"}
                    cy="20.4"
                    r="3.4"
                    fill="currentColor"
                    className="text-accent/25"
                  />
                </g>
              </motion.g>

              {/* Center Celestial / Qubit State Core: Day Sun (|0⟩) ↔ Night Crescent (|1⟩) */}
              <motion.g
                initial={false}
                animate={{
                  rotate: isNight ? -18 : 0,
                  scale: 1,
                }}
                transition={
                  reduced
                    ? { duration: 0.1 }
                    : { type: "spring", stiffness: 360, damping: 24 }
                }
                style={{ transformOrigin: "22px 22px" }}
              >
                {isNight ? (
                  <>
                    {/* Crisp luminous crescent moon + pinpoint star sparks */}
                    <path
                      d="M25.6 25.1 A6.2 6.2 0 1 1 19.2 16.4 A4.9 4.9 0 0 0 25.6 25.1 Z"
                      fill="currentColor"
                      className="text-fg"
                    />
                    <circle cx="26.5" cy="17.2" r="1.05" fill="currentColor" className="text-accent" />
                    <circle cx="28.3" cy="20.3" r="0.65" fill="currentColor" className="text-fg/75" />
                  </>
                ) : (
                  <>
                    {/* Precision radiant solar/qubit core + 4 delicate diamond axis rays */}
                    <circle cx="22" cy="22" r="4.6" fill="currentColor" className="text-accent" />
                    <circle cx="20.8" cy="20.8" r="1.35" fill="#ffffff" fillOpacity="0.6" />
                    <g
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      className="text-accent/85"
                    >
                      <line x1="22" y1="13.4" x2="22" y2="15.3" />
                      <line x1="22" y1="28.7" x2="22" y2="30.6" />
                      <line x1="13.4" y1="22" x2="15.3" y2="22" />
                      <line x1="28.7" y1="22" x2="30.6" y2="22" />
                    </g>
                  </>
                )}
              </motion.g>
            </svg>
          </span>
        </motion.button>
      </div>
    </div>
  );
}
