"use client";

import { seasonsConfig } from "@content/seasons";
import { useSeason } from "./SeasonProvider";

/**
 * Custom minimal fine-line seasonal SVG motifs for Bangladesh's six seasons (ষড়ঋতু).
 * Designed with architectural restraint: hairline strokes, subtle accent highlights,
 * and a clean top fade scrim so scrolled typography never clashes.
 */
export function SeasonalDecor() {
  const { season, festival } = useSeason();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-20 bg-gradient-to-b from-bg via-bg/85 to-transparent pb-4 select-none"
    >
      {/* Thin 2px festival accent bar when active */}
      {festival && (
        <div
          className={`h-[2px] w-full ${
            festival === "victory" || festival === "independence"
              ? "bg-gradient-to-r from-[#006a4e] via-[#f42a41] to-[#006a4e]"
              : festival === "boishakh"
                ? "bg-gradient-to-r from-[#dc2626] via-[#ffffff] to-[#dc2626]"
                : festival === "ekushey"
                  ? "bg-neutral-500/60"
                  : "bg-gradient-to-r from-amber-400 via-emerald-500 to-amber-400"
          }`}
        />
      )}

      {/* 1. Grishma: Minimal sun-arc & delicate geometric solar rays */}
      {season === "grishma" && (
        <svg viewBox="0 0 1440 52" fill="none" preserveAspectRatio="none" className="h-[44px] w-full">
          <path
            d="M 0 18 Q 720 44 1440 18"
            stroke="var(--accent)"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M 520 26 Q 720 4 920 26"
            stroke="var(--accent)"
            strokeOpacity="0.34"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          {[360, 720, 1080].map((x) => (
            <circle key={x} cx={x} cy={x === 720 ? 30 : 25} r="2.2" fill="var(--accent)" fillOpacity="0.45" />
          ))}
        </svg>
      )}

      {/* 2. Barsha: Minimal monsoon horizon & concentric water ripple arcs */}
      {season === "barsha" && (
        <svg viewBox="0 0 1440 52" fill="none" preserveAspectRatio="none" className="h-[44px] w-full">
          <path
            d="M 0 22 Q 360 36 720 22 T 1440 22"
            stroke="var(--accent)"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          {[280, 720, 1160].map((x) => (
            <g key={x} transform={`translate(${x}, 24)`}>
              <ellipse cx="0" cy="0" rx="18" ry="4" stroke="var(--accent)" strokeOpacity="0.24" strokeWidth="0.9" />
              <ellipse cx="0" cy="0" rx="8" ry="1.8" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="0.9" />
            </g>
          ))}
        </svg>
      )}

      {/* 3. Sharat: Whisper-thin sweeping wind & kash-grass curves */}
      {season === "sharat" && (
        <svg viewBox="0 0 1440 52" fill="none" preserveAspectRatio="none" className="h-[44px] w-full">
          <path
            d="M 0 16 C 320 40, 560 8, 900 28 C 1140 42, 1300 18, 1440 20"
            stroke="var(--accent)"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <path
            d="M 180 28 C 460 12, 740 38, 1120 18"
            stroke="var(--accent)"
            strokeOpacity="0.14"
            strokeWidth="0.9"
          />
        </svg>
      )}

      {/* 4. Hemanta: Fine-line golden harvest grain stem along top edge */}
      {season === "hemanta" && (
        <svg viewBox="0 0 1440 52" fill="none" preserveAspectRatio="none" className="h-[44px] w-full">
          <path
            d="M 0 20 Q 480 38 960 22 Q 1200 14 1440 24"
            stroke="var(--accent)"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          {[220, 480, 740, 1000, 1240].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${22 + (i % 2) * 5})`}>
              <path
                d="M -6 2 Q 0 -3 6 2 Q 0 5 -6 2 Z"
                stroke="var(--accent)"
                strokeOpacity="0.42"
                strokeWidth="0.9"
                fill="var(--accent)"
                fillOpacity="0.14"
              />
            </g>
          ))}
        </svg>
      )}

      {/* 5. Sheet: Minimal topographic winter mist contour lines */}
      {season === "sheet" && (
        <svg viewBox="0 0 1440 52" fill="none" preserveAspectRatio="none" className="h-[44px] w-full">
          <path
            d="M 0 18 Q 360 32 720 18 T 1440 18"
            stroke="var(--accent)"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M 0 30 Q 360 16 720 30 T 1440 30"
            stroke="var(--accent)"
            strokeOpacity="0.13"
            strokeWidth="1"
          />
        </svg>
      )}

      {/* 6. Basanta: Fine-line botanical stem with minimal geometric buds */}
      {season === "basanta" && (
        <svg viewBox="0 0 1440 52" fill="none" preserveAspectRatio="none" className="h-[44px] w-full">
          <path
            d="M 0 22 Q 380 38 760 20 Q 1120 6 1440 24"
            stroke="var(--accent)"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          {[260, 580, 920, 1220].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${21 + (i % 2) * 5})`}>
              <circle cx="0" cy="0" r="3" stroke="var(--accent)" strokeOpacity="0.48" strokeWidth="0.9" fill="var(--accent)" fillOpacity="0.16" />
              <circle cx="7" cy="2" r="1.6" fill="var(--accent)" fillOpacity="0.32" />
            </g>
          ))}
        </svg>
      )}

      {festival && (
        <div className="mx-auto -mt-1 flex justify-center">
          <span className="rounded-full bg-bg/90 px-2.5 py-0.5 font-notes text-[13px] text-subtle shadow-xs backdrop-blur-xs">
            {seasonsConfig.festivals[festival].label}
          </span>
        </div>
      )}
    </div>
  );
}
