"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Bot } from "jiggicons-react";

/**
 * Interactive AI Bot companion (bidyut.cc "press 'r' to run" easter egg).
 * Press 'r' (or click) to let the AI bot roam; press 's' (or click) to stop.
 */
export function BotRunner() {
  const [running, setRunning] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "r" || e.key === "R") setRunning(true);
      if (e.key === "s" || e.key === "S") setRunning(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.botRunning = running ? "true" : "false";
    return () => {
      delete document.documentElement.dataset.botRunning;
    };
  }, [running]);

  return (
    <>
      {/* Top-left anchor & handwritten callout (desktop) */}
      <div className="fixed top-16 left-6 z-30 hidden items-start gap-2 select-none lg:flex">
        <button
          type="button"
          onClick={() => setRunning((v) => !v)}
          aria-label={running ? "Stop AI bot runner" : "Run AI bot"}
          className="group flex size-10 cursor-pointer items-center justify-center rounded-xl border border-line/70 bg-bg/80 backdrop-blur-xs transition-all hover:scale-105 hover:border-accent"
        >
          <Bot
            variant="duotone"
            size={22}
            animate="hover"
            className={running ? "text-accent" : "text-fg"}
          />
        </button>

        <div className="pointer-events-none mt-1 flex flex-col items-start">
          <svg
            width="28"
            height="16"
            viewBox="0 0 28 16"
            fill="none"
            className="-ml-1 text-subtle/80"
          >
            <path
              d="M24 12 C15 11, 8 8, 3 3"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M8 3 L2.5 2.5 L3.5 8"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-notes text-[14px] leading-none text-subtle">
            {running ? "press 's' to stop" : "press 'r' to run"}
          </span>
        </div>
      </div>

      {/* Roaming bot sprite when active */}
      {running && !reduced && (
        <motion.div
          aria-hidden
          initial={{ x: 40, y: 80, opacity: 0, scale: 0.7 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: [40, 260, 120, 320, 60, 40],
            y: [80, 140, 340, 460, 260, 80],
            rotate: [0, 8, -8, 10, -6, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none fixed top-0 left-0 z-20 flex size-10 items-center justify-center rounded-full bg-accent/12 text-accent backdrop-blur-[2px]"
        >
          <Bot variant="duotone" size={24} animate="mount" />
        </motion.div>
      )}
    </>
  );
}
