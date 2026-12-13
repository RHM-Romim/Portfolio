"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { site } from "@content/site";
import { playThemeToggleSound } from "@/lib/sound";

type Theme = "day" | "night";
type ToggleOrigin = { x: number; y: number };

type ThemeContextValue = {
  theme: Theme;
  toggle: (origin?: ToggleOrigin) => void;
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

  const toggle = useCallback((origin?: ToggleOrigin) => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "night" ? "day" : "night";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (site.soundEffects) {
      playThemeToggleSound(next === "night");
    }

    const applyTheme = () => {
      root.dataset.theme = next;
      localStorage.setItem("theme", next);
      setTheme(next);
      syncMetaThemeColor();
    };

    if (reduced) {
      applyTheme();
      return;
    }

    // Use GPU-composited View Transitions API when supported (Chrome, Edge, Safari 18+, Android/iOS)
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (typeof doc.startViewTransition === "function") {
      const x = origin?.x ?? window.innerWidth - 56;
      const y = origin?.y ?? 72;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          applyTheme();
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          /* ignore if interrupted */
        });
      return;
    }

    // Smooth synchronized CSS fallback for browsers without View Transitions
    root.classList.add("theme-transitioning");
    applyTheme();
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
    }, 460);
  }, []);

  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
