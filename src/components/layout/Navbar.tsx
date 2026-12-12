"use client";

import Link from "next/link";
import { Lightbulb, WeatherMoon } from "jiggicons-react";
import { useTheme } from "@/providers/ThemeProvider";
import { useSeason } from "@/features/seasons/SeasonProvider";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const { meta } = useSeason();
  const isNight = theme === "night";

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-2xl items-center justify-between px-5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-fg transition-opacity hover:opacity-80"
        >
          <span>RHM Romim</span>
        </a>

        <div className="flex items-center gap-4">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 text-[13px] text-subtle sm:flex"
          >
            <a href="#experience" className="transition-colors hover:text-fg">
              Experience
            </a>
            <a href="#projects" className="transition-colors hover:text-fg">
              Projects
            </a>
            <a href="#publications" className="transition-colors hover:text-fg">
              Research
            </a>
            <Link href="/resume/" className="transition-colors hover:text-fg">
              CV
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <span
              title={`${meta.nameEn} (${meta.nameBn}) — auto-synced to Bangladesh calendar`}
              className="hidden rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-subtle sm:inline-flex"
            >
              {meta.nameEn} · {meta.nameBn}
            </span>

            <button
              type="button"
              onClick={toggle}
              aria-label={isNight ? "Switch to light mode" : "Switch to dark mode"}
              title={isNight ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-card text-fg transition-colors hover:border-accent/50 hover:text-accent"
            >
              {isNight ? (
                <Lightbulb variant="duotone" size={16} animate="hover" />
              ) : (
                <WeatherMoon variant="duotone" size={16} animate="hover" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
