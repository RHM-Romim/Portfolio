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
  const veilRef = useRef<HTMLDivElement | null>(null);
  const veilAnimRef = useRef<Animation | null>(null);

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

    return () => {
      veilAnimRef.current?.cancel();
      veilRef.current?.remove();
    };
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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevBg = getComputedStyle(root).getPropertyValue("--bg").trim();

    if (site.soundEffects) {
      playThemeToggleSound(next === "night");
    }

    // Flip all tokens atomically in 1 frame (0 mismatched gradients or per-node style recalc)
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
    syncMetaThemeColor(next);

    // Pure GPU-composited single-layer dissolve from previous --bg -> transparent (60fps even on low-end mobile)
    if (!reduced && prevBg && typeof Element.prototype.animate === "function") {
      veilAnimRef.current?.cancel();
      let veil = veilRef.current;
      if (!veil) {
        veil = document.createElement("div");
        veil.setAttribute("aria-hidden", "true");
        veil.style.cssText =
          "position:fixed;inset:0;z-index:85;pointer-events:none;will-change:opacity;opacity:0;";
        document.body.appendChild(veil);
        veilRef.current = veil;
      }
      veil.style.backgroundColor = prevBg;
      const anim = veil.animate([{ opacity: 0.72 }, { opacity: 0 }], {
        duration: 210,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      });
      veilAnimRef.current = anim;
    }
  }, []);

  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
