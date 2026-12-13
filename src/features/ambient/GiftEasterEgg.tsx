"use client";

import { useEffect, useState } from "react";
import { seasonsConfig } from "@content/seasons";
import { site } from "@content/site";
import { SEASON_IDS } from "@/features/seasons/calendar";
import { useSeason } from "@/features/seasons/SeasonProvider";
import { isSoundMuted, playSoftTick, setSoundMuted } from "@/lib/sound";

/** Quiet seasonal footer bar: live Rajshahi weather + subtle mute switch + 6-season preview dots. */
export function GiftEasterEgg() {
  const { season, meta, weather, setSeason } = useSeason();
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(isSoundMuted());
  }, []);

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next && site.soundEffects) playSoftTick();
  }

  return (
    <footer className="mt-4 flex items-center justify-between gap-3 border-t border-line/60 pt-4 text-[12px] text-subtle select-none">
      <span className="font-mono text-[11px] tracking-wide">
        {meta.nameEn} · {meta.nameBn}
        {weather ? ` · ${weather.tempC}°C ${weather.condition}` : ""}
      </span>

      <div className="flex items-center gap-3">
        {site.soundEffects && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute UI sounds" : "Mute UI sounds"}
            aria-pressed={muted}
            title={muted ? "Unmute sounds" : "Mute sounds"}
            className="inline-flex cursor-pointer items-center text-subtle transition-colors hover:text-accent"
          >
            {muted ? (
              <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
                <path
                  d="M2.5 6.2H5L8.5 3.3V12.7L5 9.8H2.5V6.2Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 6.2L14 9.8M14 6.2L11 9.8"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
                <path
                  d="M2.5 6.2H5L8.5 3.3V12.7L5 9.8H2.5V6.2Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 5.6C11.9 6.4 11.9 9.6 11 10.4M12.8 4C14.4 5.8 14.4 10.2 12.8 12"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        )}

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
      </div>
    </footer>
  );
}
