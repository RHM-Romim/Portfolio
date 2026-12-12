"use client";

import { SeasonalCanvas } from "@/features/seasons/SeasonalCanvas";
import { SeasonalDecor } from "@/features/seasons/SeasonalDecor";
import { PullCordToggle } from "./PullCordToggle";

/** Modular Bangladesh seasonal ambient overlay layer. Controlled by `site.ambientEffects`. */
export function AmbientLayer({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <>
      <SeasonalCanvas />
      <SeasonalDecor />
      <PullCordToggle />
    </>
  );
}
