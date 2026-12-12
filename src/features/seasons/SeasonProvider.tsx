"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { seasonsConfig, type FestivalId, type SeasonId, type SeasonMeta } from "@content/seasons";
import { getActiveFestival, getSeasonFromDate, isSeasonId } from "./calendar";
import { fetchLiveWeather, mapWeatherToSeason, type LiveWeather } from "./weather";

type SeasonContextValue = {
  season: SeasonId;
  festival: FestivalId | null;
  meta: SeasonMeta;
  weather: LiveWeather | null;
  respectful: boolean;
  setSeason: (next: SeasonId) => void;
};

const defaultSeason: SeasonId =
  seasonsConfig.mode !== "auto" ? seasonsConfig.mode : "hemanta";

const SeasonContext = createContext<SeasonContextValue>({
  season: defaultSeason,
  festival: null,
  meta: seasonsConfig.seasons[defaultSeason],
  weather: null,
  respectful: false,
  setSeason: () => {},
});

const validFestivals: readonly FestivalId[] = [
  "boishakh",
  "ekushey",
  "independence",
  "victory",
  "eid",
];

export function SeasonProvider({ children }: { children: React.ReactNode }) {
  const [season, setSeasonState] = useState<SeasonId>(defaultSeason);
  const [festival, setFestival] = useState<FestivalId | null>(null);
  const [weather, setWeather] = useState<LiveWeather | null>(null);
  const manualOverrideRef = useRef(false);

  const setSeason = useCallback((next: SeasonId) => {
    manualOverrideRef.current = true;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      root.classList.add("theme-transitioning");
      window.setTimeout(() => root.classList.remove("theme-transitioning"), 460);
    }
    setSeasonState(next);
    root.dataset.season = next;
    try {
      const bg = getComputedStyle(root).getPropertyValue("--bg").trim();
      const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (bg && meta) meta.content = bg;
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const querySeason = params.get("season");
    const calendarSeason = getSeasonFromDate(new Date(), "Asia/Dhaka");

    const hasExplicitOverride = isSeasonId(querySeason) || seasonsConfig.mode !== "auto";
    if (hasExplicitOverride) manualOverrideRef.current = true;

    const initialSeason: SeasonId = isSeasonId(querySeason)
      ? querySeason
      : seasonsConfig.mode !== "auto"
        ? seasonsConfig.mode
        : calendarSeason;

    setSeasonState(initialSeason);
    document.documentElement.dataset.season = initialSeason;

    if (seasonsConfig.festivalsEnabled) {
      const qf = params.get("festival") as FestivalId | null;
      const resolvedFestival =
        qf && validFestivals.includes(qf)
          ? qf
          : getActiveFestival(new Date(), "Asia/Dhaka", seasonsConfig.eidDates);
      setFestival(resolvedFestival);
      if (resolvedFestival) {
        document.documentElement.dataset.festival = resolvedFestival;
      } else {
        delete document.documentElement.dataset.festival;
      }
    }

    // Fetch live Rajshahi weather and adapt season dynamically unless manually overridden
    if (seasonsConfig.liveWeather) {
      let cancelled = false;
      fetchLiveWeather(
        seasonsConfig.coordinates.latitude,
        seasonsConfig.coordinates.longitude,
        "Asia/Dhaka",
      ).then((live) => {
        if (cancelled || !live) return;
        setWeather(live);
        if (!manualOverrideRef.current) {
          const weatherSeason = mapWeatherToSeason(live.tempC, live.weatherCode, calendarSeason);
          setSeasonState(weatherSeason);
          document.documentElement.dataset.season = weatherSeason;
        }
      });
      return () => {
        cancelled = true;
      };
    }
  }, []);

  const meta = seasonsConfig.seasons[season];
  const respectful = Boolean(festival && seasonsConfig.festivals[festival].respectful);

  return (
    <SeasonContext.Provider value={{ season, festival, meta, weather, respectful, setSeason }}>
      {children}
    </SeasonContext.Provider>
  );
}

export const useSeason = () => useContext(SeasonContext);
