"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { seasonsConfig, type FestivalId, type SeasonId, type SeasonMeta } from "@content/seasons";
import { getActiveFestival, getSeasonFromDate, isSeasonId } from "./calendar";

type SeasonContextValue = {
  season: SeasonId;
  festival: FestivalId | null;
  meta: SeasonMeta;
  respectful: boolean;
  setSeason: (next: SeasonId) => void;
};

const defaultSeason: SeasonId =
  seasonsConfig.mode !== "auto" ? seasonsConfig.mode : "hemanta";

const SeasonContext = createContext<SeasonContextValue>({
  season: defaultSeason,
  festival: null,
  meta: seasonsConfig.seasons[defaultSeason],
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

  const setSeason = useCallback((next: SeasonId) => {
    setSeasonState(next);
    document.documentElement.dataset.season = next;
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const querySeason = params.get("season");
    const detected = getSeasonFromDate(new Date(), "Asia/Dhaka");

    const resolvedSeason: SeasonId = isSeasonId(querySeason)
      ? querySeason
      : seasonsConfig.mode !== "auto"
        ? seasonsConfig.mode
        : detected;

    setSeasonState(resolvedSeason);
    document.documentElement.dataset.season = resolvedSeason;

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
  }, []);

  const meta = seasonsConfig.seasons[season];
  const respectful = Boolean(festival && seasonsConfig.festivals[festival].respectful);

  return (
    <SeasonContext.Provider value={{ season, festival, meta, respectful, setSeason }}>
      {children}
    </SeasonContext.Provider>
  );
}

export const useSeason = () => useContext(SeasonContext);
