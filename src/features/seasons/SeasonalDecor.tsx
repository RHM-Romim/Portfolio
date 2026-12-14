"use client";

import { seasonsConfig } from "@content/seasons";
import { useTheme } from "@/providers/ThemeProvider";
import { useSeason } from "./SeasonProvider";

const WINTER_DESKTOP = [
  { x: 110, y: 20, drop: 7, c: 0, d: 0 },
  { x: 230, y: 31, drop: 11, c: 1, d: 0.8 },
  { x: 350, y: 34, drop: 8, c: 2, d: 1.6 },
  { x: 470, y: 27, drop: 10, c: 0, d: 2.3 },
  { x: 590, y: 17, drop: 7, c: 1, d: 0.5 },
  { x: 720, y: 30, drop: 12, c: 2, d: 1.9 },
  { x: 850, y: 17, drop: 7, c: 0, d: 2.9 },
  { x: 970, y: 27, drop: 10, c: 1, d: 1.1 },
  { x: 1090, y: 34, drop: 8, c: 2, d: 2.1 },
  { x: 1210, y: 31, drop: 11, c: 0, d: 0.4 },
  { x: 1330, y: 20, drop: 7, c: 1, d: 1.5 },
];

const WINTER_MOBILE = [
  { x: 58, y: 21, drop: 7, c: 0, d: 0 },
  { x: 134, y: 32, drop: 10, c: 1, d: 1.1 },
  { x: 210, y: 36, drop: 8, c: 2, d: 2.0 },
  { x: 286, y: 32, drop: 10, c: 0, d: 0.6 },
  { x: 362, y: 21, drop: 7, c: 1, d: 1.7 },
];

/**
 * Six bespoke, minimal top artworks — one per Bangladesh season (ষড়ঋতু).
 * Only Winter (Sheet) uses cozy fairy lights; every other season gets its own
 * creative editorial motif (monsoon cloud canopy, summer sun halo & leaves,
 * Sharat kash-phool plumes & birds, Hemanta golden paddy stalks, Basanta flowering branch).
 */
export function SeasonalDecor() {
  const { theme } = useTheme();
  const { season, festival } = useSeason();
  const isNight = theme === "night";

  const winterPalette = isNight
    ? ["#E2EEFA", "#FDE68A", "#BAE6FD"]
    : ["#4A6B8A", "#708DA8", "#5B7D9E"];
  const wireStroke = isNight ? "rgba(235, 240, 245, 0.24)" : "rgba(40, 48, 56, 0.16)";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-20 select-none md:fixed md:bg-gradient-to-b md:from-bg md:via-bg/80 md:to-transparent md:pb-5"
    >
      {/* Subtle seasonal atmospheric radial glow at top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[220px] md:fixed md:h-[260px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% -15%, color-mix(in srgb, var(--accent) 11%, transparent), transparent 72%)",
        }}
      />

      {/* Thin 2px festival ribbon when a national/cultural date matches */}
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

      {/* 1. SHEET (Winter) — Cozy Winter Fairy Lights */}
      {season === "sheet" && (
        <>
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            preserveAspectRatio="xMidYMin slice"
            className="hidden h-[66px] w-full md:block"
          >
            <defs>
              <filter id="winter-glow-d" x="-160%" y="-160%" width="420%" height="420%">
                <feGaussianBlur stdDeviation="5.5" />
              </filter>
            </defs>
            <path
              d="M 0 10 Q 300 48 590 17 Q 720 38 850 17 Q 1140 48 1440 10"
              stroke={wireStroke}
              strokeWidth="1.1"
            />
            {WINTER_DESKTOP.map((pt, i) => {
              const color = winterPalette[pt.c];
              const cy = pt.y + pt.drop;
              return (
                <g key={i} className="lantern-glow" style={{ animationDelay: `${pt.d}s` }}>
                  <line x1={pt.x} y1={pt.y} x2={pt.x} y2={cy - 3.5} stroke={wireStroke} strokeWidth="0.9" />
                  {isNight && (
                    <circle cx={pt.x} cy={cy + 2} r="15" fill={color} opacity="0.17" filter="url(#winter-glow-d)" />
                  )}
                  <g transform={`translate(${pt.x}, ${cy + 2})`}>
                    <rect x="-1.8" y="-5.8" width="3.6" height="2.2" rx="0.7" fill={wireStroke} />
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
                </g>
              );
            })}
          </svg>

          <svg
            viewBox="0 0 420 64"
            fill="none"
            preserveAspectRatio="xMidYMin slice"
            className="block h-[58px] w-full md:hidden"
          >
            <defs>
              <filter id="winter-glow-m" x="-160%" y="-160%" width="420%" height="420%">
                <feGaussianBlur stdDeviation="4.5" />
              </filter>
            </defs>
            <path d="M 0 10 Q 210 52 420 10" stroke={wireStroke} strokeWidth="1.1" />
            {WINTER_MOBILE.map((pt, i) => {
              const color = winterPalette[pt.c];
              const cy = pt.y + pt.drop;
              return (
                <g key={i} className="lantern-glow" style={{ animationDelay: `${pt.d}s` }}>
                  <line x1={pt.x} y1={pt.y} x2={pt.x} y2={cy - 3.5} stroke={wireStroke} strokeWidth="0.9" />
                  {isNight && (
                    <circle cx={pt.x} cy={cy + 2} r="13" fill={color} opacity="0.17" filter="url(#winter-glow-m)" />
                  )}
                  <g transform={`translate(${pt.x}, ${cy + 2})`}>
                    <rect x="-1.7" y="-5.5" width="3.4" height="2" rx="0.6" fill={wireStroke} />
                    <ellipse
                      cx="0"
                      cy="0.2"
                      rx="3.2"
                      ry="4.5"
                      fill={color}
                      fillOpacity={isNight ? 0.92 : 0.35}
                      stroke={color}
                      strokeWidth="0.9"
                    />
                  </g>
                </g>
              );
            })}
          </svg>
        </>
      )}

      {/* 2. BARSHA (Monsoon) — Soft Layered Rain-Cloud Canopy + Silver Rain Curtain */}
      {season === "barsha" && (
        <svg
          viewBox="0 0 1440 82"
          fill="none"
          preserveAspectRatio="xMidYMin slice"
          className="h-[72px] w-full"
        >
          <defs>
            <linearGradient id="barsha-cloud" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={isNight ? "0.22" : "0.14"} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Soft layered monsoon clouds along top horizon */}
          <path
            d="M -20 0 H 1460 V 26 Q 1340 44 1220 26 Q 1080 10 950 30 Q 820 46 690 24 Q 540 8 410 30 Q 260 46 130 24 Q 50 14 -20 28 Z"
            fill="url(#barsha-cloud)"
          />
          <path
            d="M 0 22 Q 160 36 330 20 Q 510 6 690 26 Q 880 42 1080 20 Q 1260 4 1440 24"
            stroke="var(--accent)"
            strokeOpacity={isNight ? "0.22" : "0.18"}
            strokeWidth="1"
          />
          {/* Fine vertical rain-curtain droplets hanging softly from cloud underside */}
          {[150, 310, 480, 660, 860, 1040, 1210].map((x, i) => {
            const len = 16 + (i % 3) * 8;
            const y0 = 24 + (i % 2) * 5;
            return (
              <g key={x} className="lantern-glow" style={{ animationDelay: `${i * 0.55}s` }}>
                <line
                  x1={x}
                  y1={y0}
                  x2={x - 3}
                  y2={y0 + len}
                  stroke="var(--accent)"
                  strokeOpacity={isNight ? "0.3" : "0.24"}
                  strokeWidth="0.9"
                  strokeDasharray="2 3"
                />
                <circle
                  cx={x - 3.5}
                  cy={y0 + len + 2}
                  r="1.8"
                  fill="var(--accent)"
                  fillOpacity={isNight ? "0.55" : "0.4"}
                />
              </g>
            );
          })}
        </svg>
      )}

      {/* 3. GRISHMA (Summer) — Radiant Solar Horizon Arc + Minimal Mango/Krishnachura Leaf Sprig */}
      {season === "grishma" && (
        <svg
          viewBox="0 0 1440 86"
          fill="none"
          preserveAspectRatio="xMinYMin slice"
          className="h-[78px] w-full"
        >
          <defs>
            <radialGradient id="grishma-sun" cx="14%" cy="0%" r="28%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={isNight ? "0.24" : "0.18"} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1440" height="86" fill="url(#grishma-sun)" />
          {/* Delicate concentric solar arcs peeking from upper-left */}
          <circle cx="200" cy="-14" r="38" stroke="var(--accent)" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="200" cy="-14" r="58" stroke="var(--accent)" strokeOpacity="0.14" strokeWidth="0.9" strokeDasharray="3 5" />
          {/* Minimal botanical summer sprig extending gently from left corner */}
          <g className="botanical-sway">
            <path
              d="M -6 8 C 60 22, 130 34, 210 26 C 250 22, 280 14, 315 6"
              stroke="var(--accent)"
              strokeOpacity="0.34"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            {[
              { x: 74, y: 20, r: -28 },
              { x: 122, y: 28, r: 22 },
              { x: 168, y: 28, r: -20 },
              { x: 220, y: 24, r: 18 },
              { x: 266, y: 15, r: -16 },
            ].map((lf, i) => (
              <path
                key={i}
                transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.r})`}
                d="M 0 0 Q 10 -6 22 0 Q 10 6 0 0 Z"
                fill="var(--accent)"
                fillOpacity={isNight ? "0.22" : "0.16"}
                stroke="var(--accent)"
                strokeOpacity="0.42"
                strokeWidth="0.85"
              />
            ))}
          </g>
        </svg>
      )}

      {/* 4. SHARAT (Autumn) — Feathery Kash Phool Plumes & Minimal Gliding Sky Birds */}
      {season === "sharat" && (
        <svg
          viewBox="0 0 1440 86"
          fill="none"
          preserveAspectRatio="xMinYMin slice"
          className="h-[78px] w-full"
        >
          {/* Left swaying Kash Phool plume silhouettes */}
          <g className="botanical-sway">
            <path d="M 30 0 C 52 24, 92 48, 152 60" stroke="var(--accent)" strokeOpacity="0.28" strokeWidth="1" />
            <path d="M 78 0 C 96 22, 132 40, 188 46" stroke="var(--accent)" strokeOpacity="0.2" strokeWidth="0.9" />
            {[
              { x: 112, y: 48, rx: 18, ry: 4.5, rot: 14 },
              { x: 148, y: 58, rx: 22, ry: 5, rot: 8 },
              { x: 178, y: 45, rx: 17, ry: 4, rot: 4 },
            ].map((pl, i) => (
              <ellipse
                key={i}
                cx={pl.x}
                cy={pl.y}
                rx={pl.rx}
                ry={pl.ry}
                transform={`rotate(${pl.rot} ${pl.x} ${pl.y})`}
                fill="var(--accent)"
                fillOpacity={isNight ? "0.18" : "0.12"}
                stroke="var(--accent)"
                strokeOpacity="0.3"
                strokeWidth="0.7"
              />
            ))}
          </g>

          {/* Subtle distant flying birds gliding across open Sharat sky */}
          {[
            { x: 640, y: 24, s: 1 },
            { x: 678, y: 34, s: 0.78 },
            { x: 710, y: 20, s: 0.65 },
          ].map((b, i) => (
            <path
              key={i}
              transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}
              d="M -11 3 Q -5 -4 0 1 Q 5 -4 11 3"
              stroke="var(--accent)"
              strokeOpacity="0.38"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      {/* 5. HEMANTA (Late Autumn / Harvest) — Arching Golden Paddy Stalks (ধানের শীষ) */}
      {season === "hemanta" && (
        <svg
          viewBox="0 0 1440 86"
          fill="none"
          preserveAspectRatio="xMinYMin slice"
          className="h-[78px] w-full"
        >
          {/* Left arching golden rice stalk */}
          <g className="botanical-sway">
            <path
              d="M -4 6 C 72 16, 152 34, 246 46"
              stroke="var(--accent)"
              strokeOpacity="0.36"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            {[
              { x: 96, y: 22, rot: 14 },
              { x: 124, y: 27, rot: 13 },
              { x: 152, y: 32, rot: 11 },
              { x: 180, y: 37, rot: 9 },
              { x: 208, y: 41, rot: 7 },
              { x: 234, y: 45, rot: 5 },
            ].map((gr, i) => (
              <g key={i} transform={`translate(${gr.x}, ${gr.y}) rotate(${gr.rot})`}>
                <ellipse
                  cx="0"
                  cy="-5"
                  rx="5.5"
                  ry="2.2"
                  transform="rotate(-24)"
                  fill="var(--accent)"
                  fillOpacity={isNight ? "0.28" : "0.2"}
                  stroke="var(--accent)"
                  strokeOpacity="0.45"
                  strokeWidth="0.8"
                />
                <ellipse
                  cx="2"
                  cy="5"
                  rx="5.5"
                  ry="2.2"
                  transform="rotate(24)"
                  fill="var(--accent)"
                  fillOpacity={isNight ? "0.24" : "0.16"}
                  stroke="var(--accent)"
                  strokeOpacity="0.4"
                  strokeWidth="0.8"
                />
              </g>
            ))}
          </g>

          {/* Subtle secondary stalk on upper right (clear of pull-cord) */}
          <g className="botanical-sway-right hidden lg:block">
            <path
              d="M 1180 0 C 1140 16, 1080 28, 1020 34"
              stroke="var(--accent)"
              strokeOpacity="0.24"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {[
              { x: 1118, y: 18, rot: -14 },
              { x: 1084, y: 25, rot: -10 },
              { x: 1050, y: 30, rot: -7 },
            ].map((gr, i) => (
              <g key={i} transform={`translate(${gr.x}, ${gr.y}) rotate(${gr.rot})`}>
                <ellipse
                  cx="0"
                  cy="-4.5"
                  rx="4.8"
                  ry="1.9"
                  transform="rotate(22)"
                  fill="var(--accent)"
                  fillOpacity="0.18"
                  stroke="var(--accent)"
                  strokeOpacity="0.34"
                  strokeWidth="0.75"
                />
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* 6. BASANTA (Spring) — Minimal Ink-Drawn Flowering Shimul/Cherry Branch */}
      {season === "basanta" && (
        <svg
          viewBox="0 0 1440 88"
          fill="none"
          preserveAspectRatio="xMinYMin slice"
          className="h-[80px] w-full"
        >
          <g className="botanical-sway">
            {/* Asymmetric delicate spring branch */}
            <path
              d="M -6 10 C 68 18, 148 44, 248 36 C 288 33, 326 20, 362 12"
              stroke="var(--accent)"
              strokeOpacity="0.34"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M 134 32 C 166 48, 198 58, 232 62"
              stroke="var(--accent)"
              strokeOpacity="0.24"
              strokeWidth="0.95"
              strokeLinecap="round"
            />
            {/* Minimal 5-petal blossoms along branch */}
            {[
              { x: 116, y: 28, s: 1.05 },
              { x: 204, y: 38, s: 0.9 },
              { x: 228, y: 60, s: 0.78 },
              { x: 298, y: 26, s: 0.85 },
            ].map((fl, i) => (
              <g key={i} transform={`translate(${fl.x}, ${fl.y}) scale(${fl.s})`}>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-4.8"
                    rx="2.3"
                    ry="3.9"
                    transform={`rotate(${deg})`}
                    fill="var(--accent)"
                    fillOpacity={isNight ? "0.34" : "0.22"}
                    stroke="var(--accent)"
                    strokeOpacity="0.52"
                    strokeWidth="0.75"
                  />
                ))}
                <circle cx="0" cy="0" r="1.5" fill="var(--accent)" fillOpacity="0.7" />
              </g>
            ))}
          </g>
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
