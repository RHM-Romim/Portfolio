import type { SeasonId } from "./calendar";

export type LiveWeather = {
  tempC: number;
  weatherCode: number;
  precipitationMm: number;
  condition: string;
  aqi?: number;
  aqiLabel?: string;
  pm25?: number;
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

/** Standard US EPA AQI category label. */
export function describeUsAqi(aqi: number): string {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Sensitive";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very Unhealthy";
  return "Hazardous";
}

/**
 * Anchors to Bangladesh's revised Bangla calendar season, and only overrides when
 * live Rajshahi weather is genuinely significant (real rainfall >= 0.5mm, cold snap <= 16°C,
 * dense cool fog, or heatwave >= 34°C).
 */
export function mapWeatherToSeason(
  tempC: number,
  weatherCode: number,
  calendarSeason: SeasonId,
  precipitationMm = 0,
): SeasonId {
  const isSignificantRain =
    ((weatherCode >= 61 && weatherCode <= 67) ||
      (weatherCode >= 80 && weatherCode <= 82) ||
      (weatherCode >= 95 && weatherCode <= 99)) &&
    precipitationMm >= 0.5;
  if (isSignificantRain) return "barsha";

  const isCoolFog = (weatherCode === 45 || weatherCode === 48) && tempC <= 20;
  if (isCoolFog || tempC <= 16) return "sheet";

  if (tempC >= 34) return "grishma";

  return calendarSeason;
}

/**
 * Fetches live weather + US AQI in parallel from Open-Meteo (ECMWF / Copernicus CAMS)
 * with 15-minute sessionStorage caching. Free, no API key, CORS-enabled.
 */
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

  const tz = encodeURIComponent(timeZone);
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,precipitation&timezone=${tz}`;
  const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi,pm2_5&timezone=${tz}`;

  try {
    const [weatherRes, aqiRes] = await Promise.allSettled([
      fetch(weatherUrl, { signal: AbortSignal.timeout(6000) }),
      fetch(aqiUrl, { signal: AbortSignal.timeout(6000) }),
    ]);

    if (weatherRes.status !== "fulfilled" || !weatherRes.value.ok) return null;
    const weatherData = (await weatherRes.value.json()) as {
      current?: { temperature_2m?: number; weather_code?: number; precipitation?: number };
    };

    const tempC = weatherData.current?.temperature_2m;
    const weatherCode = weatherData.current?.weather_code;
    const precipitationMm = weatherData.current?.precipitation ?? 0;
    if (typeof tempC !== "number" || typeof weatherCode !== "number") return null;

    let aqi: number | undefined;
    let pm25: number | undefined;
    if (aqiRes.status === "fulfilled" && aqiRes.value.ok) {
      try {
        const aqiData = (await aqiRes.value.json()) as {
          current?: { us_aqi?: number; pm2_5?: number };
        };
        if (typeof aqiData.current?.us_aqi === "number") {
          aqi = Math.round(aqiData.current.us_aqi);
        }
        if (typeof aqiData.current?.pm2_5 === "number") {
          pm25 = Math.round(aqiData.current.pm2_5 * 10) / 10;
        }
      } catch {
        /* ignore AQI parse error */
      }
    }

    const weather: LiveWeather = {
      tempC: Math.round(tempC),
      weatherCode,
      precipitationMm,
      condition: describeWeatherCode(weatherCode, precipitationMm),
      aqi,
      aqiLabel: aqi !== undefined ? describeUsAqi(aqi) : undefined,
      pm25,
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
