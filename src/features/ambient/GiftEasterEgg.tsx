"use client";

import { seasonsConfig } from "@content/seasons";
import { site } from "@content/site";
import { SEASON_IDS } from "@/features/seasons/calendar";
import { useSeason } from "@/features/seasons/SeasonProvider";
import { playSoftTick } from "@/lib/sound";

/** Quiet seasonal footer bar showing live Rajshahi weather + 6-season preview dots. */
export function GiftEasterEgg() {
  const { season, meta, weather, setSeason } = useSeason();

  return (
    <footer className="mt-4 flex items-center justify-between gap-4 border-t border-line/60 pt-4 text-[12px] text-subtle select-none">
      <span className="font-mono text-[11px] tracking-wide">
        {meta.nameEn} · {meta.nameBn}
        {weather ? ` · ${weather.tempC}°C ${weather.condition}` : ""}
      </span>

      <div
        role="group"
        aria-label="Preview Bangladesh seasons"
        className="flex items-center gap-1.5"
      >
        {SEASON_IDS.map((id) => {
          const item = seasonsConfig.seasons[id];
          const active = id === season;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                if (site.soundEffects) playSoftTick();
                setSeason(id);
              }}
              title={`${item.nameEn} (${item.nameBn})`}
              aria-label={`Preview ${item.nameEn}`}
              aria-pressed={active}
              className={`size-2 cursor-pointer rounded-full transition-all duration-200 ${
                active
                  ? "scale-125 bg-accent"
                  : "bg-line hover:scale-110 hover:bg-subtle"
              }`}
            />
          );
        })}
      </div>
    </footer>
  );
}
