"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Drop, Leaf, Lightbulb, Star, WeatherMoon } from "jiggicons-react";
import { useTheme } from "@/providers/ThemeProvider";
import { useSeason } from "@/features/seasons/SeasonProvider";

/**
 * Minimal architectural pull-cord theme switch.
 * Drag down or click to switch Day / Night for the current Bangladesh season.
 */
export function PullCordToggle() {
  const { theme, toggle } = useTheme();
  const { season } = useSeason();
  const isNight = theme === "night";
  const draggedRef = useRef(false);

  const renderIcon = () => {
    if (isNight) return <Lightbulb variant="duotone" size={16} animate="hover" />;
    if (season === "barsha") return <Drop variant="duotone" size={16} animate="hover" />;
    if (season === "hemanta" || season === "basanta")
      return <Leaf variant="duotone" size={16} animate="hover" />;
    if (season === "grishma") return <Star variant="duotone" size={16} animate="hover" />;
    return <WeatherMoon variant="duotone" size={16} animate="hover" />;
  };

  return (
    <div className="absolute top-0 right-4 z-30 flex items-start gap-2 select-none md:fixed md:right-8">
      <span className="pointer-events-none mt-11 hidden font-mono text-[10.5px] tracking-wider text-subtle/80 uppercase sm:inline">
        {isNight ? "day" : "night"}
      </span>

      <motion.button
        type="button"
        drag="y"
        dragConstraints={{ top: 0, bottom: 34 }}
        dragElastic={0.2}
        dragSnapToOrigin
        onDragStart={() => {
          draggedRef.current = true;
        }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 16) toggle();
          setTimeout(() => {
            draggedRef.current = false;
          }, 80);
        }}
        onClick={() => {
          if (!draggedRef.current) toggle();
        }}
        whileHover={{ y: 2 }}
        whileTap={{ y: 9 }}
        aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
        title={isNight ? "Pull or click for day mode" : "Pull or click for night mode"}
        className="group flex cursor-grab flex-col items-center active:cursor-grabbing focus-visible:outline-none"
      >
        <span className="h-9 w-px bg-line transition-colors group-hover:bg-accent" />
        <span className="flex size-8 items-center justify-center rounded-full border border-line bg-bg/95 text-accent shadow-xs backdrop-blur-xs transition-colors duration-200 group-hover:border-accent">
          {renderIcon()}
        </span>
      </motion.button>
    </div>
  );
}
