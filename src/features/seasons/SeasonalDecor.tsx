"use client";

import { seasonsConfig } from "@content/seasons";
import { useTheme } from "@/providers/ThemeProvider";
import { useSeason } from "./SeasonProvider";

/**
 * Top seasonal SVG motif for each of Bangladesh's 6 seasons, with a smooth top fade scrim
 * so scrolled body text never collides with the header artwork.
 */
export function SeasonalDecor() {
  const { theme } = useTheme();
  const { season, festival } = useSeason();
  const isNight = theme === "night";

  const strokeMuted = isNight ? "rgba(255,251,244,0.28)" : "rgba(23,23,23,0.16)";

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-20 bg-gradient-to-b from-bg via-bg/85 to-transparent pb-3 select-none"
    >
      {/* Thin festival ribbon when an active Bangladesh national/cultural day matches */}
      {festival && (
        <div
          className={`h-[3px] w-full ${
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

      {/* 1. Grishma: Krishnachura flame-tree branch with red blossoms */}
      {season === "grishma" && (
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="h-[46px] w-full md:h-[54px]">
          <path
            d="M 0 10 Q 320 42 680 18 Q 1060 44 1440 12"
            stroke={strokeMuted}
            strokeWidth="1.3"
          />
          {[140, 290, 450, 620, 820, 990, 1170, 1320].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${20 + (i % 3) * 8})`}>
              <circle cx="0" cy="0" r="4.5" fill={isNight ? "#fb923c" : "#dc2626"} opacity={isNight ? 0.85 : 0.72} />
              <circle cx="6" cy="3" r="3" fill={isNight ? "#fdba74" : "#ea580c"} opacity={isNight ? 0.75 : 0.65} />
              <circle cx="-5" cy="4" r="2.8" fill={isNight ? "#fed7aa" : "#f97316"} opacity={0.65} />
            </g>
          ))}
        </svg>
      )}

      {/* 2. Barsha: Rain-cloud arc with hanging golden Kadam flowers */}
      {season === "barsha" && (
        <svg viewBox="0 0 1440 62" fill="none" preserveAspectRatio="none" className="h-[46px] w-full md:h-[54px]">
          <path
            d="M 0 12 Q 260 44 540 16 Q 820 46 1100 18 Q 1280 38 1440 12"
            stroke={strokeMuted}
            strokeWidth="1.2"
          />
          {[130, 310, 490, 680, 880, 1060, 1250].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${24 + (i % 2) * 10})`}>
              <line x1="0" y1="-8" x2="0" y2="3" stroke={strokeMuted} strokeWidth="1" />
              <circle
                cx="0"
                cy="6"
                r="5.5"
                fill={isNight ? "#fde047" : "#eab308"}
                opacity={isNight ? 0.85 : 0.78}
              />
              <circle
                cx="0"
                cy="6"
                r="8"
                stroke={isNight ? "#fef08a" : "#ca8a04"}
                strokeWidth="0.9"
                strokeDasharray="1.5 2.5"
                opacity="0.7"
              />
            </g>
          ))}
        </svg>
      )}

      {/* 3. Sharat: Soft clouds & swaying Kash Phool plumes */}
      {season === "sharat" && (
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="h-[46px] w-full md:h-[54px]">
          <path
            d="M 0 14 Q 360 42 720 16 Q 1080 42 1440 14"
            stroke={strokeMuted}
            strokeWidth="1.1"
          />
          {[150, 340, 560, 790, 1020, 1240].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${20 + (i % 2) * 8})`}>
              <ellipse
                cx="0"
                cy="6"
                rx="14"
                ry="4"
                transform="rotate(-12)"
                fill={isNight ? "#e0f2fe" : "#bfdbfe"}
                opacity={isNight ? 0.45 : 0.7}
              />
              <ellipse
                cx="5"
                cy="8"
                rx="10"
                ry="3"
                transform="rotate(8)"
                fill={isNight ? "#bae6fd" : "#93c5fd"}
                opacity={isNight ? 0.35 : 0.55}
              />
            </g>
          ))}
        </svg>
      )}

      {/* 4. Hemanta: Golden Nabanna paddy-sheaf garland */}
      {season === "hemanta" && (
        <svg viewBox="0 0 1440 62" fill="none" preserveAspectRatio="none" className="h-[46px] w-full md:h-[54px]">
          <path
            d="M 0 10 Q 270 46 540 16 Q 780 48 1020 16 Q 1240 46 1440 12"
            stroke={isNight ? "rgba(252,211,77,0.34)" : "rgba(161,98,7,0.28)"}
            strokeWidth="1.3"
          />
          {[120, 260, 410, 560, 720, 880, 1040, 1200, 1340].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${20 + (i % 3) * 7})`}>
              <ellipse cx="-4" cy="4" rx="4.5" ry="2.2" transform="rotate(-25)" fill={isNight ? "#fcd34d" : "#d97706"} opacity={isNight ? 0.82 : 0.72} />
              <ellipse cx="4" cy="4" rx="4.5" ry="2.2" transform="rotate(25)" fill={isNight ? "#fde68a" : "#b45309"} opacity={isNight ? 0.76 : 0.65} />
              <ellipse cx="0" cy="8" rx="4" ry="2" transform="rotate(90)" fill={isNight ? "#fbbf24" : "#ca8a04"} opacity="0.7" />
            </g>
          ))}
        </svg>
      )}

      {/* 5. Sheet: Soft winter fog band + hanging clay khejur-rosh pots */}
      {season === "sheet" && (
        <svg viewBox="0 0 1440 62" fill="none" preserveAspectRatio="none" className="h-[46px] w-full md:h-[54px]">
          <path
            d="M 0 14 Q 360 38 720 18 Q 1080 38 1440 14"
            stroke={strokeMuted}
            strokeWidth="1.2"
          />
          <path
            d="M 0 34 Q 360 18 720 34 Q 1080 50 1440 30"
            stroke={isNight ? "rgba(203,213,225,0.14)" : "rgba(100,116,139,0.12)"}
            strokeWidth="8"
            strokeLinecap="round"
          />
          {[220, 540, 900, 1220].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${20 + (i % 2) * 6})`}>
              <line x1="0" y1="-6" x2="0" y2="2" stroke={strokeMuted} strokeWidth="1" />
              <ellipse
                cx="0"
                cy="7"
                rx="5.5"
                ry="4.8"
                fill={isNight ? "#d97706" : "#b45309"}
                opacity={isNight ? 0.75 : 0.62}
              />
              <rect x="-3.5" y="1.5" width="7" height="2" rx="1" fill={isNight ? "#fbbf24" : "#92400e"} opacity="0.8" />
            </g>
          ))}
        </svg>
      )}

      {/* 6. Basanta: Branch with red-orange Shimul & Palash flowers */}
      {season === "basanta" && (
        <svg viewBox="0 0 1440 62" fill="none" preserveAspectRatio="none" className="h-[46px] w-full md:h-[54px]">
          <path
            d="M 0 12 Q 300 44 620 16 Q 980 46 1440 14"
            stroke={strokeMuted}
            strokeWidth="1.3"
          />
          {[140, 320, 500, 700, 900, 1100, 1300].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${20 + (i % 3) * 7})`}>
              <circle cx="0" cy="0" r="4" fill={isNight ? "#fda4af" : "#e11d48"} opacity={isNight ? 0.85 : 0.74} />
              <circle cx="5" cy="3" r="3" fill={isNight ? "#fb7185" : "#f97316"} opacity="0.72" />
              <circle cx="-4" cy="4" r="2.6" fill={isNight ? "#fecdd3" : "#fb7185"} opacity="0.7" />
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
