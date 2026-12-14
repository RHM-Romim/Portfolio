"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Shared micro-staggered pill list used by Research Interests & Project tech tags.
 * Fast 18ms cascade respects prefers-reduced-motion and avoids duplicate animation code.
 */
export function TagList({
  items,
  variant = "mono",
  className = "",
}: {
  items: string[];
  variant?: "mono" | "sans";
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (items.length === 0) return null;

  const pillClass =
    variant === "mono"
      ? "rounded-md border border-line/70 bg-surface/80 px-2 py-0.5 font-mono text-[11px] text-subtle"
      : "rounded-md border border-line/70 bg-surface/80 px-2 py-0.5 text-[12px] text-fg/90";

  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item, idx) =>
        reduced ? (
          <span key={item} className={pillClass}>
            {item}
          </span>
        ) : (
          <motion.span
            key={item}
            initial={{ opacity: 0, y: 3, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.2,
              delay: Math.min(idx * 0.018, 0.14),
              ease: [0.22, 1, 0.36, 1],
            }}
            className={pillClass}
          >
            {item}
          </motion.span>
        ),
      )}
    </div>
  );
}
