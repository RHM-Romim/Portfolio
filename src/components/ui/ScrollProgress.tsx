"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Ultra-thin 1.5px seasonal-accent reading progress hairline at the top edge.
 * Pure GPU transform (`scaleX`), zero layout reflow, and respects prefers-reduced-motion.
 */
export function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[1.5px] origin-left bg-accent/70 will-change-transform"
    />
  );
}
