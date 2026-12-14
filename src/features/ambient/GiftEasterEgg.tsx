"use client";

import { useEffect, useState } from "react";
import { seasonsConfig } from "@content/seasons";
import { site } from "@content/site";
import { SEASON_IDS } from "@/features/seasons/calendar";
import { useSeason } from "@/features/seasons/SeasonProvider";
import { isSoundMuted, playSoftTick, setSoundMuted } from "@/lib/sound";

/** Quiet seasonal footer bar: live Rajshahi weather + subtle mute switch + 6-season preview dots. */
export function GiftEasterEgg() {
  const { season, meta, weather, isPreview, setSeason, resetToLive } = useSeason();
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
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] tracking-wide">
        <span>
          {meta.nameEn} · {meta.nameBn}
          {weather ? ` · ${weather.tempC}°C ${weather.condition}` : ""}
        </span>
        {isPreview && (
          <button
            type="button"
            onClick={() => {
              if (site.soundEffects) playSoftTick();
              resetToLive();
            }}
            title="Return to live Rajshahi season"
            className="cursor-pointer rounded px-1 py-0.5 text-[10px] text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:decoration-accent"
          >
            live ↺
          </button>
        )}
      </div>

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

          <button
            type="button"
            onClick={() => {
              if (site.soundEffects) playSoftTick();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Back to top"
            title="Back to top"
            className="shrink-0 cursor-pointer font-mono text-[11px] whitespace-nowrap text-subtle transition-colors hover:text-accent"
          >
            ↑ top
          </button>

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
