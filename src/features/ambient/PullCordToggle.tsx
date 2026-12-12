"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Lightbulb, WeatherMoon } from "jiggicons-react";
import { useTheme } from "@/providers/ThemeProvider";

/**
 * Pullable / clickable hanging theme ornament (bidyut.cc "pull for eve" style).
 * Drag down or click to switch between Day and Night mode.
 */
export function PullCordToggle() {
  const { theme, toggle } = useTheme();
  const isNight = theme === "night";
  const draggedRef = useRef(false);

  return (
    <div className="absolute top-0 right-4 z-30 flex items-start gap-1.5 select-none md:fixed md:right-10">
      {/* Handwritten callout + curved arrow */}
      <div className="pointer-events-none mt-12 hidden flex-col items-end sm:flex">
        <span className="font-notes text-[14px] leading-none text-subtle">
          {isNight ? "pull for day" : "pull for night"}
        </span>
        <svg
          width="36"
          height="20"
          viewBox="0 0 36 20"
          fill="none"
          className="mt-0.5 mr-1 text-subtle/80"
        >
          <path
            d="M2 4 C14 3, 24 7, 32 14"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M27 14 L32.5 14.5 L31 9"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Hanging cord + pullable orb */}
      <motion.button
        type="button"
        drag="y"
        dragConstraints={{ top: 0, bottom: 42 }}
        dragElastic={0.22}
        dragSnapToOrigin
        onDragStart={() => {
          draggedRef.current = true;
        }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 18) {
            toggle();
          }
          setTimeout(() => {
            draggedRef.current = false;
          }, 80);
        }}
        onClick={() => {
          if (!draggedRef.current) toggle();
        }}
        whileHover={{ y: 3 }}
        whileTap={{ y: 12 }}
        aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
        className="group flex cursor-grab flex-col items-center active:cursor-grabbing focus-visible:outline-none"
      >
        {/* Cord */}
        <span className="h-11 w-[1.5px] bg-line transition-colors group-hover:bg-accent" />
        {/* Glossy ornament orb */}
        <span
          className={`flex size-9 items-center justify-center rounded-full border transition-all duration-300 ${
            isNight
              ? "border-amber-200/50 bg-gradient-to-b from-amber-300 to-amber-500 text-indigo-950 shadow-[0_0_18px_rgba(251,191,36,0.45),inset_0_1px_1px_rgba(255,255,255,0.65)]"
              : "border-indigo-900/20 bg-gradient-to-b from-indigo-800 to-indigo-950 text-[#fffbf4] shadow-[0_4px_12px_rgba(30,58,138,0.28),inset_0_1px_1px_rgba(255,255,255,0.35)]"
          }`}
        >
          {isNight ? (
            <Lightbulb variant="duotone" size={18} animate="hover" />
          ) : (
            <WeatherMoon variant="duotone" size={18} animate="hover" />
          )}
        </span>
      </motion.button>
    </div>
  );
}
