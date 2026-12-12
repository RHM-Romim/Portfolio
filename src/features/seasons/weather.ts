import type { SeasonId } from "./calendar";

export type LiveWeather = {
  tempC: number;
  weatherCode: number;
  condition: string;
  fetchedAt: number;
};

const CACHE_KEY = "portfolio_live_weather_v1";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

/** Human-readable short condition label from WMO weather interpretation code. */
export function describeWeatherCode(code: number): string {
  if (code === 0) return "clear";
  if (code <= 3) return "partly cloudy";
  if (code === 45 || code === 48) return "foggy";
  if (code >= 51 && code <= 57) return "drizzle";
  if (code >= 61 && code <= 67) return "rain";
  if (code >= 71 && code <= 77) return "snow";
  if (code >= 80 && code <= 82) return "showers";
  if (code >= 95 && code <= 99) return "thunderstorm";
  return "mild";
}

/**
 * Maps live weather (temperature in °C + WMO code) to the most fitting Bangladesh season,
 * using the revised Bangla calendar season as context for mild transitional weather.
 */
export function mapWeatherToSeason(
  tempC: number,
  weatherCode: number,
  calendarSeason: SeasonId,
): SeasonId {
  // Rain, drizzle, showers, or thunderstorms -> Barsha (Monsoon)
  const isRainy =
    (weatherCode >= 51 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82) ||
    (weatherCode >= 95 && weatherCode <= 99);
  if (isRainy) return "barsha";

  // Fog / mist or cool winter temperature -> Sheet (Winter)
  const isFoggy = weatherCode === 45 || weatherCode === 48;
  if (isFoggy || tempC <= 18) return "sheet";

  // High heat -> Grishma (Summer)
  if (tempC >= 32) return "grishma";

  // Warm weather (26–31.9°C)
  if (tempC >= 26) {
    if (calendarSeason === "basanta" || calendarSeason === "grishma") return calendarSeason;
    if (weatherCode <= 2) return "sharat";
    return "hemanta";
  }

  // Mild pleasant weather (18.1–25.9°C)
  if (calendarSeason === "basanta" || calendarSeason === "sharat") return calendarSeason;
  return "hemanta";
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
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=${encodeURIComponent(timeZone)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      current?: { temperature_2m?: number; weather_code?: number };
    };

    const tempC = data.current?.temperature_2m;
    const weatherCode = data.current?.weather_code;
    if (typeof tempC !== "number" || typeof weatherCode !== "number") return null;

    const weather: LiveWeather = {
      tempC: Math.round(tempC),
      weatherCode,
      condition: describeWeatherCode(weatherCode),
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
