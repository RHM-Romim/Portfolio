"use client";

import { AmbientCanvas } from "./AmbientCanvas";
import { BotRunner } from "./BotRunner";
import { PullCordToggle } from "./PullCordToggle";
import { StringLights } from "./StringLights";

/** Modular bidyut.cc-inspired ambient overlay layer. Controlled by `site.ambientEffects`. */
export function AmbientLayer({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <>
      <AmbientCanvas />
      <StringLights />
      <PullCordToggle />
      <BotRunner />
    </>
  );
}
