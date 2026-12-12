"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Theme = "day" | "night";
const Ctx = createContext<{ theme: Theme; toggle: () => void }>({
  theme: "day",
  toggle: () => {},
});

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
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "day" ? "night" : "day")), []);
  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
