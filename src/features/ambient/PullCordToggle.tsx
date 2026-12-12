"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Drop, Leaf, Lightbulb, Star, WeatherMoon } from "jiggicons-react";
import { useTheme } from "@/providers/ThemeProvider";
import { useSeason } from "@/features/seasons/SeasonProvider";

/**
 * Pullable / clickable hanging seasonal ornament.
 * Drag down or click to switch between Day and Night mode for the current Bangladesh season.
 */
export function PullCordToggle() {
  const { theme, toggle } = useTheme();
  const { season } = useSeason();
  const isNight = theme === "night";
  const draggedRef = useRef(false);

  const renderIcon = () => {
    if (isNight) return <Lightbulb variant="duotone" size={18} animate="hover" />;
    if (season === "barsha") return <Drop variant="duotone" size={18} animate="hover" />;
    if (season === "hemanta" || season === "basanta")
      return <Leaf variant="duotone" size={18} animate="hover" />;
    if (season === "grishma") return <Star variant="duotone" size={18} animate="hover" />;
    return <WeatherMoon variant="duotone" size={18} animate="hover" />;
  };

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
          if (info.offset.y > 18) toggle();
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
        <span className="h-11 w-[1.5px] bg-line transition-colors group-hover:bg-accent" />
        <span className="flex size-9 items-center justify-center rounded-full border border-line/60 bg-accent text-bg shadow-[0_4px_14px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-colors duration-500">
          {renderIcon()}
        </span>
      </motion.button>
    </div>
  );
}
