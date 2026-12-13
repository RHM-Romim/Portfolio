"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { seasonsConfig } from "@content/seasons";
import { site } from "@content/site";
import { isSeasonId } from "@/features/seasons/calendar";
import { playThemeToggleSound } from "@/lib/sound";

type Theme = "day" | "night";

type ThemeContextValue = {
  theme: Theme;
  toggle: () => void;
};

const Ctx = createContext<ThemeContextValue>({
  theme: "day",
  toggle: () => {},
});

export function syncMetaThemeColor(themeOverride?: Theme, seasonOverride?: string) {
  try {
    const root = document.documentElement;
    const t = themeOverride ?? (root.dataset.theme === "night" ? "night" : "day");
    const s = seasonOverride ?? root.dataset.season;
    const seasonKey = isSeasonId(s) ? s : "hemanta";
    const metaInfo = seasonsConfig.seasons[seasonKey];
    const color = t === "night" ? metaInfo.nightThemeColor : metaInfo.dayThemeColor;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = color;
  } catch {
    /* ignore */
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("day");
  const hydrated = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const attr = document.documentElement.dataset.theme;
    const initial: Theme =
      saved === "night" || saved === "day"
        ? saved
        : attr === "night" || attr === "day"
          ? attr
          : "day";
    hydrated.current = true;
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
    syncMetaThemeColor(initial);
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    syncMetaThemeColor(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "night" ? "day" : "night";

    if (site.soundEffects) {
      playThemeToggleSound(next === "night");
    }

    // Native CSS @property transition on <html> handles smooth, interruptible 60/120fps crossfade
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
    syncMetaThemeColor(next);
  }, []);

  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
