import type { SeasonId } from "./calendar";

export type LiveWeather = {
  tempC: number;
  weatherCode: number;
  precipitationMm: number;
  condition: string;
  serverTime?: string; // Authoritative Asia/Dhaka ISO timestamp from Open-Meteo
  fetchedAt: number;
};

const CACHE_KEY = "portfolio_live_weather_v3";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

/** Human-readable short condition label from WMO weather code + actual precipitation. */
export function describeWeatherCode(code: number, precipitationMm = 0): string {
  if (code === 0) return "clear";
  if (code <= 3) return "partly cloudy";
  if (code === 45 || code === 48) return "foggy";
  if (code >= 51 && code <= 57) return precipitationMm >= 0.2 ? "drizzle" : "cloudy";
  if (code >= 61 && code <= 67) return "rain";
  if (code >= 71 && code <= 77) return "snow";
  if (code >= 80 && code <= 82) return "showers";
  if (code >= 95 && code <= 99) return "thunderstorm";
  return "mild";
}

/**
 * Anchors to Bangladesh's revised Bangla calendar season, and only overrides when
 * live Rajshahi weather is genuinely significant (real rainfall >= 0.5mm, cold snap <= 16°C,
 * dense cool fog, or heatwave >= 34°C) — so trace 0.03mm drizzle in December never
 * falsely switches Hemanta into Monsoon (Barsha).
 */
export function mapWeatherToSeason(
  tempC: number,
  weatherCode: number,
  calendarSeason: SeasonId,
  precipitationMm = 0,
): SeasonId {
  // Real rainfall (moderate/heavy rain, showers, or thunderstorm with >= 0.5mm precip) -> Barsha
  const isSignificantRain =
    ((weatherCode >= 61 && weatherCode <= 67) ||
      (weatherCode >= 80 && weatherCode <= 82) ||
      (weatherCode >= 95 && weatherCode <= 99)) &&
    precipitationMm >= 0.5;
  if (isSignificantRain) return "barsha";

  // Genuine cold snap or cool winter fog -> Sheet
  const isCoolFog = (weatherCode === 45 || weatherCode === 48) && tempC <= 18;
  if (isCoolFog || tempC <= 16) return "sheet";

  // Genuine extreme heatwave -> Grishma (36°C+ so warm Hemanta/Basanta afternoons stay true to season)
  if (tempC >= 36) return "grishma";

  // Otherwise stay faithful to the real Bangladesh calendar season
  return calendarSeason;
}

/** Fetches current weather from Open-Meteo (free, no API key, CORS-enabled) with 15m cache. */
export async function fetchLiveWeather(
  latitude: number,
  longitude: number,
  timeZone = "Asia/Dhaka",
): Promise<LiveWeather | null> {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw) as LiveWeather;
      if (Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
        return cached;
      }
    }
  } catch {
    /* ignore storage errors */
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,precipitation&timezone=${encodeURIComponent(timeZone)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      current?: {
        time?: string;
        temperature_2m?: number;
        weather_code?: number;
        precipitation?: number;
      };
    };

    const tempC = data.current?.temperature_2m;
    const weatherCode = data.current?.weather_code;
    const precipitationMm = data.current?.precipitation ?? 0;
    const serverTime = data.current?.time;
    if (typeof tempC !== "number" || typeof weatherCode !== "number") return null;

    const weather: LiveWeather = {
      tempC: Math.round(tempC),
      weatherCode,
      precipitationMm,
      condition: describeWeatherCode(weatherCode, precipitationMm),
      serverTime,
      fetchedAt: Date.now(),
    };

    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(weather));
    } catch {
      /* ignore */
    }
    return weather;
  } catch {
    return null;
  }
}
