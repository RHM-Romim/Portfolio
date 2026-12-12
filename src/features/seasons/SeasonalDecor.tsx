"use client";

import { seasonsConfig } from "@content/seasons";
import { useTheme } from "@/providers/ThemeProvider";
import { useSeason } from "./SeasonProvider";
import type { SeasonId } from "./calendar";

type PendantPoint = { x: number; y: number; drop: number; colorIdx: number; delay: number };

const DESKTOP_POINTS: PendantPoint[] = [
  { x: 110, y: 20, drop: 7, colorIdx: 0, delay: 0 },
  { x: 225, y: 31, drop: 11, colorIdx: 1, delay: 0.8 },
  { x: 345, y: 34, drop: 8, colorIdx: 2, delay: 1.6 },
  { x: 465, y: 27, drop: 10, colorIdx: 0, delay: 2.3 },
  { x: 585, y: 17, drop: 7, colorIdx: 1, delay: 0.5 },
  { x: 720, y: 30, drop: 12, colorIdx: 2, delay: 1.9 },
  { x: 855, y: 17, drop: 7, colorIdx: 0, delay: 2.9 },
  { x: 975, y: 27, drop: 10, colorIdx: 1, delay: 1.1 },
  { x: 1095, y: 34, drop: 8, colorIdx: 2, delay: 2.1 },
  { x: 1215, y: 31, drop: 11, colorIdx: 0, delay: 0.4 },
  { x: 1330, y: 20, drop: 7, colorIdx: 1, delay: 1.5 },
];

const MOBILE_POINTS: PendantPoint[] = [
  { x: 58, y: 21, drop: 7, colorIdx: 0, delay: 0 },
  { x: 134, y: 32, drop: 10, colorIdx: 1, delay: 1.1 },
  { x: 210, y: 36, drop: 8, colorIdx: 2, delay: 2.0 },
  { x: 286, y: 32, drop: 10, colorIdx: 0, delay: 0.6 },
  { x: 362, y: 21, drop: 7, colorIdx: 1, delay: 1.7 },
];

const SEASON_COLORS: Record<SeasonId, { day: [string, string, string]; night: [string, string, string] }> = {
  sheet: {
    day: ["#4A6B8A", "#708DA8", "#5B7D9E"],
    night: ["#E2EEFA", "#FDE68A", "#BAE6FD"],
  },
  barsha: {
    day: ["#265D63", "#C2922E", "#3B7A82"],
    night: ["#8EC2CA", "#FDE047", "#A5D8E0"],
  },
  grishma: {
    day: ["#9E4B22", "#C47B35", "#8C4A27"],
    night: ["#FDBA74", "#FCD34D", "#FB923C"],
  },
  sharat: {
    day: ["#31538A", "#5B7EB5", "#4368A3"],
    night: ["#E0F2FE", "#BAE6FD", "#CBD5E1"],
  },
  hemanta: {
    day: ["#8A621E", "#B58632", "#7A5A21"],
    night: ["#FDE68A", "#FBBF24", "#FEF3C7"],
  },
  basanta: {
    day: ["#9E435A", "#C46D82", "#873B4E"],
    night: ["#FDA4AF", "#FDE68A", "#FECDD3"],
  },
};

function SeasonalPendant({
  season,
  pt,
  color,
  isNight,
  wireStroke,
  glowId,
}: {
  season: SeasonId;
  pt: PendantPoint;
  color: string;
  isNight: boolean;
  wireStroke: string;
  glowId: string;
}) {
  const cy = pt.y + pt.drop;

  return (
    <g
      className="lantern-glow"
      style={{ animationDelay: `${pt.delay}s` }}
    >
      {/* Fine vertical drop filament */}
      <line
        x1={pt.x}
        y1={pt.y}
        x2={pt.x}
        y2={cy - 3.5}
        stroke={wireStroke}
        strokeWidth="0.9"
      />

      {/* Soft radial ambient halo in Night mode */}
      {isNight && (
        <circle
          cx={pt.x}
          cy={cy + 2}
          r={season === "sharat" ? 13 : 15}
          fill={color}
          opacity={0.16}
          filter={`url(#${glowId})`}
        />
      )}

      {/* BARSHA: Delicate glass raindrop + alternating golden Kadam blossom orb */}
      {season === "barsha" && pt.colorIdx === 1 && (
        <g transform={`translate(${pt.x}, ${cy + 2})`}>
          <circle
            cx="0"
            cy="0"
            r="4.2"
            fill={color}
            fillOpacity={isNight ? 0.9 : 0.72}
          />
          <circle
            cx="0"
            cy="0"
            r="6.2"
            stroke={color}
            strokeWidth="0.8"
            strokeDasharray="1.2 2"
            opacity={isNight ? 0.85 : 0.55}
          />
          <circle cx="-1.2" cy="-1.2" r="1" fill="#ffffff" opacity="0.65" />
        </g>
      )}

      {season === "barsha" && pt.colorIdx !== 1 && (
        <g transform={`translate(${pt.x}, ${cy + 2})`}>
          <path
            d="M 0 -5.5 C 0 -5.5 3.6 -0.2 3.6 2.2 A 3.6 3.6 0 1 1 -3.6 2.2 C -3.6 -0.2 0 -5.5 0 -5.5 Z"
            fill={color}
            fillOpacity={isNight ? 0.85 : 0.45}
            stroke={color}
            strokeWidth="0.85"
          />
          <ellipse cx="-1" cy="1.8" rx="0.7" ry="1.4" fill="#ffffff" opacity="0.75" />
        </g>
      )}

      {/* SHEET: Luminous glass winter fairy bulbs */}
      {season === "sheet" && (
        <g transform={`translate(${pt.x}, ${cy + 2})`}>
          <rect
            x="-1.8"
            y="-5.8"
            width="3.6"
            height="2.2"
            rx="0.7"
            fill={wireStroke}
          />
          <ellipse
            cx="0"
            cy="0.2"
            rx="3.4"
            ry="4.8"
            fill={color}
            fillOpacity={isNight ? 0.92 : 0.35}
            stroke={color}
            strokeWidth="0.9"
          />
          <ellipse cx="-1" cy="-1" rx="0.8" ry="1.6" fill="#ffffff" opacity="0.75" />
        </g>
      )}

      {/* SHARAT: Ethereal 4-point star glints & luminous moonlit pearls */}
      {season === "sharat" && pt.colorIdx === 0 && (
        <g transform={`translate(${pt.x}, ${cy + 2})`}>
          <path
            d="M 0 -6 Q 0.8 -0.8 5.5 0 Q 0.8 0.8 0 6 Q -0.8 0.8 -5.5 0 Q -0.8 -0.8 0 -6 Z"
            fill={color}
            fillOpacity={isNight ? 0.92 : 0.6}
          />
        </g>
      )}

      {season === "sharat" && pt.colorIdx !== 0 && (
        <g transform={`translate(${pt.x}, ${cy + 2})`}>
          <circle
            cx="0"
            cy="0"
            r="3.4"
            fill={color}
            fillOpacity={isNight ? 0.88 : 0.35}
            stroke={color}
            strokeWidth="0.85"
          />
          <circle cx="-1" cy="-1" r="1" fill="#ffffff" opacity="0.8" />
        </g>
      )}

      {/* HEMANTA: Golden harvest firefly lanterns & delicate grain drops */}
      {season === "hemanta" && (
        <g transform={`translate(${pt.x}, ${cy + 2})`}>
          <path
            d="M 0 -5.5 C 2.8 -2.8 3.2 1.8 0 5.5 C -3.2 1.8 -2.8 -2.8 0 -5.5 Z"
            fill={color}
            fillOpacity={isNight ? 0.9 : 0.48}
            stroke={color}
            strokeWidth="0.85"
          />
          <ellipse cx="-0.8" cy="-0.8" rx="0.65" ry="1.5" fill="#ffffff" opacity="0.7" />
        </g>
      )}

      {/* GRISHMA: Warm sunlit amber beads & diamond glints */}
      {season === "grishma" && (
        <g transform={`translate(${pt.x}, ${cy + 2})`}>
          {pt.colorIdx === 1 ? (
            <path
              d="M 0 -5 L 3.8 0 L 0 5 L -3.8 0 Z"
              fill={color}
              fillOpacity={isNight ? 0.9 : 0.5}
              stroke={color}
              strokeWidth="0.8"
            />
          ) : (
            <>
              <circle
                cx="0"
                cy="0"
                r="3.8"
                fill={color}
                fillOpacity={isNight ? 0.88 : 0.45}
                stroke={color}
                strokeWidth="0.85"
              />
              <circle cx="-1.1" cy="-1.1" r="1" fill="#ffffff" opacity="0.75" />
            </>
          )}
        </g>
      )}

      {/* BASANTA: Delicate hanging blossom buds & blush-gold pearls */}
      {season === "basanta" && (
        <g transform={`translate(${pt.x}, ${cy + 2})`}>
          <path
            d="M 0 -5 C 3.4 -2.2 3.8 2.2 0 5 C -3.8 2.2 -3.4 -2.2 0 -5 Z"
            fill={color}
            fillOpacity={isNight ? 0.9 : 0.48}
            stroke={color}
            strokeWidth="0.85"
          />
          <circle cx="0" cy="0" r="1.2" fill="#ffffff" opacity="0.65" />
        </g>
      )}
    </g>
  );
}

/**
 * Gorgeous, minimal season-adaptive top catenary strand with luminous glass pendants,
 * dewdrops, kadam orbs, stars, or golden harvest drops (preserving crisp aspect ratio).
 */
export function SeasonalDecor() {
  const { theme } = useTheme();
  const { season, festival } = useSeason();
  const isNight = theme === "night";

  const palette = isNight ? SEASON_COLORS[season].night : SEASON_COLORS[season].day;
  const wireStroke = isNight ? "rgba(235, 240, 245, 0.22)" : "rgba(40, 48, 56, 0.16)";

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

      {/* Desktop catenary strand (aspect-ratio preserved — never squashed!) */}
      <svg
        viewBox="0 0 1440 70"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="hidden h-[66px] w-full md:block"
      >
        <defs>
          <filter id="pendant-glow-d" x="-160%" y="-160%" width="420%" height="420%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>
        </defs>
        <path
          d="M 0 10 Q 300 48 585 17 Q 720 38 855 17 Q 1140 48 1440 10"
          stroke={wireStroke}
          strokeWidth="1.1"
        />
        {DESKTOP_POINTS.map((pt, i) => (
          <SeasonalPendant
            key={i}
            season={season}
            pt={pt}
            color={palette[pt.colorIdx]}
            isNight={isNight}
            wireStroke={wireStroke}
            glowId="pendant-glow-d"
          />
        ))}
      </svg>

      {/* Mobile catenary strand */}
      <svg
        viewBox="0 0 420 64"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="block h-[58px] w-full md:hidden"
      >
        <defs>
          <filter id="pendant-glow-m" x="-160%" y="-160%" width="420%" height="420%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>
        <path
          d="M 0 10 Q 210 52 420 10"
          stroke={wireStroke}
          strokeWidth="1.1"
        />
        {MOBILE_POINTS.map((pt, i) => (
          <SeasonalPendant
            key={i}
            season={season}
            pt={pt}
            color={palette[pt.colorIdx]}
            isNight={isNight}
            wireStroke={wireStroke}
            glowId="pendant-glow-m"
          />
        ))}
      </svg>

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
