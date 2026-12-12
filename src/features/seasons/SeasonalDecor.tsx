"use client";

import { seasonsConfig } from "@content/seasons";
import { useSeason } from "./SeasonProvider";

/**
 * Refined ambient seasonal aurora backdrop (Linear / Vercel aesthetic).
 * Subtly tints the top viewport with the active Bangladesh season's color temperature.
 */
export function SeasonalDecor() {
  const { festival } = useSeason();

  return (
    <>
      {festival && (
        <div
          aria-hidden
          className={`fixed inset-x-0 top-0 z-50 h-[2px] ${
            festival === "victory" || festival === "independence"
              ? "bg-gradient-to-r from-[#006a4e] via-[#f42a41] to-[#006a4e]"
              : festival === "boishakh"
                ? "bg-gradient-to-r from-[#dc2626] via-[#ffffff] to-[#dc2626]"
                : festival === "ekushey"
                  ? "bg-neutral-500/70"
                  : "bg-gradient-to-r from-amber-400 via-emerald-500 to-amber-400"
          }`}
        />
      )}

      {/* Subtle radial seasonal glow + architectural dot grid at top of viewport */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% -10%, var(--glow), transparent 72%)",
        }}
      />

      {festival && (
        <div className="sr-only">{seasonsConfig.festivals[festival].label}</div>
      )}
    </>
  );
}
