"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { seasonsConfig, type FestivalId, type SeasonId, type SeasonMeta } from "@content/seasons";
import {
  getActiveFestival,
  getSeasonFromDate,
  getSeasonFromIsoDate,
  isSeasonId,
} from "./calendar";
import { fetchLiveWeather, mapWeatherToSeason, type LiveWeather } from "./weather";
import { syncMetaThemeColor } from "@/providers/ThemeProvider";

type SeasonContextValue = {
  season: SeasonId;
  festival: FestivalId | null;
  meta: SeasonMeta;
  weather: LiveWeather | null;
  respectful: boolean;
  isPreview: boolean;
  setSeason: (next: SeasonId) => void;
  resetToLive: () => void;
};

const defaultSeason: SeasonId =
  seasonsConfig.mode !== "auto" ? seasonsConfig.mode : "hemanta";

const SeasonContext = createContext<SeasonContextValue>({
  season: defaultSeason,
  festival: null,
  meta: seasonsConfig.seasons[defaultSeason],
  weather: null,
  respectful: false,
  isPreview: false,
  setSeason: () => {},
  resetToLive: () => {},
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
  const [isPreview, setIsPreview] = useState(false);
  const manualOverrideRef = useRef(false);
  const liveSeasonRef = useRef<SeasonId>(defaultSeason);

  const applySeason = useCallback((next: SeasonId) => {
    setSeasonState(next);
    document.documentElement.dataset.season = next;
    syncMetaThemeColor(undefined, next);
  }, []);

  const setSeason = useCallback(
    (next: SeasonId) => {
      manualOverrideRef.current = true;
      setIsPreview(next !== liveSeasonRef.current);
      applySeason(next);
    },
    [applySeason],
  );

  const resetToLive = useCallback(() => {
    manualOverrideRef.current = false;
    setIsPreview(false);
    applySeason(liveSeasonRef.current);
    // Clean any ?season= query param from the address bar without reloading
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("season")) {
        url.searchParams.delete("season");
        window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      }
    } catch {
      /* ignore */
    }
  }, [applySeason]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const querySeason = params.get("season");
    const deviceCalendarSeason = getSeasonFromDate(new Date(), "Asia/Dhaka");
    liveSeasonRef.current = deviceCalendarSeason;

    const hasExplicitOverride = isSeasonId(querySeason) || seasonsConfig.mode !== "auto";
    if (hasExplicitOverride) {
      manualOverrideRef.current = true;
      setIsPreview(isSeasonId(querySeason));
    }

    const initialSeason: SeasonId = isSeasonId(querySeason)
      ? querySeason
      : seasonsConfig.mode !== "auto"
        ? seasonsConfig.mode
        : deviceCalendarSeason;

    applySeason(initialSeason);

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

    if (!seasonsConfig.liveWeather) return;

    let cancelled = false;
    const syncLiveWeather = () => {
      fetchLiveWeather(
        seasonsConfig.coordinates.latitude,
        seasonsConfig.coordinates.longitude,
        "Asia/Dhaka",
      ).then((live) => {
        if (cancelled || !live) return;
        setWeather(live);
        // Anchor to authoritative Asia/Dhaka date returned by Open-Meteo so even a wrong device clock shows the true Bangladesh season
        const authoritativeCalendar =
          getSeasonFromIsoDate(live.serverTime) ?? getSeasonFromDate(new Date(), "Asia/Dhaka");
        const weatherSeason = mapWeatherToSeason(
          live.tempC,
          live.weatherCode,
          authoritativeCalendar,
          live.precipitationMm,
        );
        liveSeasonRef.current = weatherSeason;
        if (!manualOverrideRef.current) {
          setIsPreview(false);
          applySeason(weatherSeason);
        }
      });
    };

    syncLiveWeather();
    const onVis = () => {
      if (!document.hidden) syncLiveWeather();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [applySeason]);

  const meta = seasonsConfig.seasons[season];
  const respectful = Boolean(festival && seasonsConfig.festivals[festival].respectful);

  return (
    <SeasonContext.Provider
      value={{ season, festival, meta, weather, respectful, isPreview, setSeason, resetToLive }}
    >
      {children}
    </SeasonContext.Provider>
  );
}

export const useSeason = () => useContext(SeasonContext);
