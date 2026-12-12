"use client";

import { SeasonalDecor } from "@/features/seasons/SeasonalDecor";

/** Clean seasonal atmospheric layer. Controlled by `site.ambientEffects`. */
export function AmbientLayer({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;
  return <SeasonalDecor />;
}
