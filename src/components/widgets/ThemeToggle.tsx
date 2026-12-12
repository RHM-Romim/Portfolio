"use client";

import { useTheme } from "@/providers/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={(e) => toggle({ x: e.clientX, y: e.clientY })}
      aria-label="Toggle theme"
      className="fixed top-4 right-4 cursor-pointer rounded-full border border-line px-3 py-1 font-notes text-[14px] text-subtle transition-colors hover:text-accent"
    >
      {theme === "day" ? "go night" : "go day"}
    </button>
  );
}
