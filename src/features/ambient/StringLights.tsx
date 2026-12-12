"use client";

import { useTheme } from "@/providers/ThemeProvider";

const desktopBulbs = [
  { x: 90, y: 24, color: "#fbbf24" },
  { x: 200, y: 36, color: "#fda4af" },
  { x: 315, y: 40, color: "#fef3c7" },
  { x: 430, y: 35, color: "#fbbf24" },
  { x: 540, y: 22, color: "#fda4af" },
  { x: 655, y: 34, color: "#fef3c7" },
  { x: 775, y: 40, color: "#fbbf24" },
  { x: 895, y: 34, color: "#fda4af" },
  { x: 1010, y: 22, color: "#fef3c7" },
  { x: 1125, y: 35, color: "#fbbf24" },
  { x: 1245, y: 39, color: "#fda4af" },
  { x: 1355, y: 28, color: "#fef3c7" },
];

const mobileBulbs = [
  { x: 65, y: 28, color: "#fbbf24" },
  { x: 140, y: 38, color: "#fda4af" },
  { x: 215, y: 40, color: "#fef3c7" },
  { x: 290, y: 36, color: "#fbbf24" },
  { x: 355, y: 26, color: "#fda4af" },
];

/** Top catenary string of fairy lights with subtle top fade scrim so scrolled text never clashes. */
export function StringLights() {
  const { theme } = useTheme();
  const isNight = theme === "night";

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-20 bg-gradient-to-b from-bg via-bg/85 to-transparent pb-3 select-none"
    >
      {/* Desktop string */}
      <svg
        viewBox="0 0 1440 68"
        fill="none"
        preserveAspectRatio="none"
        className="hidden h-[54px] w-full md:block"
      >
        <defs>
          <filter id="bulb-glow-d" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M 0 10 Q 270 52 540 16 Q 775 54 1010 16 Q 1230 52 1440 12"
          stroke={isNight ? "rgba(255,251,244,0.28)" : "rgba(23,23,23,0.16)"}
          strokeWidth="1.2"
        />
        {desktopBulbs.map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y})`}>
            <rect
              x="-2.2"
              y="-3"
              width="4.4"
              height="4"
              rx="1"
              fill={isNight ? "rgba(255,251,244,0.45)" : "rgba(23,23,23,0.28)"}
            />
            {isNight && (
              <circle
                cx="0"
                cy="6"
                r="10"
                fill={b.color}
                opacity="0.22"
                filter="url(#bulb-glow-d)"
              />
            )}
            <ellipse
              cx="0"
              cy="5.5"
              rx="3.6"
              ry="5"
              fill={isNight ? b.color : "rgba(255,255,255,0.9)"}
              stroke={isNight ? b.color : "rgba(23,23,23,0.22)"}
              strokeWidth="1"
              filter={isNight ? "url(#bulb-glow-d)" : undefined}
            />
          </g>
        ))}
      </svg>

      {/* Mobile compact string */}
      <svg
        viewBox="0 0 420 58"
        fill="none"
        preserveAspectRatio="none"
        className="block h-[44px] w-full md:hidden"
      >
        <defs>
          <filter id="bulb-glow-m" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M 0 12 Q 210 52 420 12"
          stroke={isNight ? "rgba(255,251,244,0.28)" : "rgba(23,23,23,0.16)"}
          strokeWidth="1.2"
        />
        {mobileBulbs.map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y})`}>
            <rect
              x="-2"
              y="-3"
              width="4"
              height="3.5"
              rx="1"
              fill={isNight ? "rgba(255,251,244,0.45)" : "rgba(23,23,23,0.28)"}
            />
            <ellipse
              cx="0"
              cy="5"
              rx="3.3"
              ry="4.5"
              fill={isNight ? b.color : "rgba(255,255,255,0.9)"}
              stroke={isNight ? b.color : "rgba(23,23,23,0.22)"}
              strokeWidth="1"
              filter={isNight ? "url(#bulb-glow-m)" : undefined}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
