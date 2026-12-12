"use client";

import { useRef } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { useTheme } from "@/providers/ThemeProvider";
import { useSeason } from "@/features/seasons/SeasonProvider";
import type { SeasonId } from "@/features/seasons/calendar";

function SeasonEmblem({ season, isNight }: { season: SeasonId; isNight: boolean }) {
  const stroke = isNight ? "rgba(30, 41, 59, 0.58)" : "rgba(255, 255, 255, 0.85)";
  const fill = isNight ? "rgba(30, 41, 59, 0.2)" : "rgba(255, 255, 255, 0.25)";

  if (season === "sheet") {
    // Detailed 6-arm snowflake etched on the pearl sphere (matching reference)
    return (
      <svg viewBox="0 0 32 32" fill="none" className="size-6">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 16 16)`}>
            <line x1="16" y1="16" x2="16" y2="5" stroke={stroke} strokeWidth="1.25" strokeLinecap="round" />
            <path d="M13.3 9.5 L16 7.2 L18.7 9.5" stroke={stroke} strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 12.6 L16 10.8 L18 12.6" stroke={stroke} strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <circle cx="16" cy="16" r="1.6" fill={stroke} />
      </svg>
    );
  }

  if (season === "barsha") {
    // Monsoon raindrop & ripple
    return (
      <svg viewBox="0 0 32 32" fill="none" className="size-5">
        <path
          d="M16 6 C16 6 22 13.5 22 18 A6 6 0 1 1 10 18 C10 13.5 16 6 16 6 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M13.5 18.5 A2.8 2.8 0 0 0 16 21" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (season === "grishma") {
    // Radiant summer sun emblem
    return (
      <svg viewBox="0 0 32 32" fill="none" className="size-6">
        <circle cx="16" cy="16" r="4.5" fill={fill} stroke={stroke} strokeWidth="1.3" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="16"
            y1="8.5"
            x2="16"
            y2="5.8"
            transform={`rotate(${deg} 16 16)`}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );
  }

  if (season === "sharat") {
    // Soft autumn cloud & crescent
    return (
      <svg viewBox="0 0 32 32" fill="none" className="size-6">
        <path
          d="M10.5 21.5 H22 A3.5 3.5 0 0 0 22.3 14.5 A5 5 0 0 0 12.8 13.2 A3.8 3.8 0 0 0 10.5 21.5 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (season === "hemanta") {
    // Harvest leaf / paddy emblem
    return (
      <svg viewBox="0 0 32 32" fill="none" className="size-6">
        <path
          d="M9 23 C10 14, 15 9, 23 9 C23 17, 18 22, 9 23 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M9 23 L21 11" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  // Basanta: 5-petal spring blossom
  return (
    <svg viewBox="0 0 32 32" fill="none" className="size-6">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="16"
          cy="10.2"
          rx="2.6"
          ry="4.3"
          transform={`rotate(${deg} 16 16)`}
          fill={fill}
          stroke={stroke}
          strokeWidth="1.1"
        />
      ))}
      <circle cx="16" cy="16" r="1.8" fill={stroke} />
    </svg>
  );
}

/**
 * Interactive 3D pearl/glass hanging ornament with stretching dashed cord,
 * soft night halo glow, and handwritten "pull for evening / pull for morning" cue.
 */
export function PullCordToggle() {
  const { theme, toggle } = useTheme();
  const { season } = useSeason();
  const isNight = theme === "night";
  const draggedRef = useRef(false);
  const orbRef = useRef<HTMLButtonElement>(null);

  const y = useMotionValue(0);
  const cordHeight = useTransform(y, (latest) => Math.max(46, 52 + latest));

  const triggerToggle = () => {
    const rect = orbRef.current?.getBoundingClientRect();
    if (rect) {
      toggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    } else {
      toggle();
    }
  };

  return (
    <div className="absolute top-0 right-5 z-30 flex items-start gap-2 select-none md:fixed md:right-12">
      {/* Handwritten annotation + curved arrow (only on >=1024px where margins stay clear) */}
      <div className="pointer-events-none mt-[46px] hidden items-center gap-1.5 lg:flex">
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
          <path
            d="M2 7 C13 2, 25 4, 34 13"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M28.5 13.5 L34.5 13.5 L33.5 7.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Stretching dashed hanging cord + 3D sphere ornament */}
      <div className="relative flex flex-col items-center">
        {/* Elastic dashed SVG string anchored to top edge */}
        <motion.div
          style={{ height: cordHeight }}
          className="pointer-events-none flex justify-center overflow-visible"
        >
          <svg width="6" height="100%" className="h-full w-1.5 overflow-visible">
            <line
              x1="3"
              y1="0"
              x2="3"
              y2="100%"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeDasharray="3 3"
              className="text-subtle/70"
            />
          </svg>
        </motion.div>

        {/* Draggable / clickable 3D ornament sphere */}
        <motion.button
          ref={orbRef}
          type="button"
          style={{ y }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 52 }}
          dragElastic={0.25}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 320, bounceDamping: 18 }}
          onDragStart={() => {
            draggedRef.current = true;
          }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 20) triggerToggle();
            setTimeout(() => {
              draggedRef.current = false;
            }, 80);
          }}
          onClick={() => {
            if (!draggedRef.current) triggerToggle();
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          aria-label={isNight ? "Pull for morning (day mode)" : "Pull for evening (night mode)"}
          title={isNight ? "Pull or click for morning" : "Pull or click for evening"}
          className="group relative -mt-1 flex touch-none cursor-grab flex-col items-center active:cursor-grabbing focus-visible:outline-none"
        >
          {/* Ambient radial halo behind ornament in night mode (sized to stay inside mobile viewport) */}
          {isNight && (
            <span
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-lg transition-opacity duration-500 group-hover:opacity-85"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 70%)",
              }}
            />
          )}

          {/* Tiny metallic ornament cap */}
          <span
            aria-hidden
            className="h-1.5 w-2.5 rounded-t-[2px] border border-black/15 bg-gradient-to-r from-neutral-400 via-neutral-200 to-neutral-400 shadow-xs"
          />

          {/* 3D pearl/glass sphere */}
          <span
            className="relative flex size-10 items-center justify-center rounded-full transition-shadow duration-500"
            style={
              isNight
                ? {
                    background:
                      "radial-gradient(circle at 34% 28%, #ffffff 0%, #e5e9f0 48%, #b9c3d0 85%, #94a3b8 100%)",
                    boxShadow:
                      "0 0 24px rgba(255,255,255,0.38), inset -3px -4px 8px rgba(15,23,42,0.22), inset 2px 2px 5px rgba(255,255,255,0.9)",
                  }
                : {
                    background:
                      "radial-gradient(circle at 34% 28%, color-mix(in srgb, var(--accent) 72%, white) 0%, var(--accent) 62%, color-mix(in srgb, var(--accent) 75%, black) 100%)",
                    boxShadow:
                      "0 6px 16px rgba(0,0,0,0.18), inset -3px -4px 7px rgba(0,0,0,0.25), inset 2px 2px 5px rgba(255,255,255,0.45)",
                  }
            }
          >
            {/* Subtle specular shine dot */}
            <span
              aria-hidden
              className="pointer-events-none absolute top-1.5 left-2 h-2 w-2.5 -rotate-25 rounded-full bg-white/60 blur-[1px]"
            />
            <SeasonEmblem season={season} isNight={isNight} />
          </span>
        </motion.button>
      </div>
    </div>
  );
}
