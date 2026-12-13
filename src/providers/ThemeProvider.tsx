"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { site } from "@content/site";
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

function syncMetaThemeColor() {
  try {
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    if (!bg) return;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = bg;
  } catch {
    /* ignore */
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("day");
  const hydrated = useRef(false);
  const transitionTimer = useRef<number | null>(null);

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
    syncMetaThemeColor();
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    syncMetaThemeColor();
  }, [theme]);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "night" ? "day" : "night";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (site.soundEffects) {
      playThemeToggleSound(next === "night");
    }

    if (!reduced) {
      root.classList.add("theme-transitioning");
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
      transitionTimer.current = window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
      }, 320);
    }

    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
    syncMetaThemeColor();
  }, []);

  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
