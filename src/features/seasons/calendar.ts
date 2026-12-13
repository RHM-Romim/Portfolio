export type SeasonId =
  | "grishma"
  | "barsha"
  | "sharat"
  | "hemanta"
  | "sheet"
  | "basanta";

export type FestivalId = "boishakh" | "ekushey" | "independence" | "victory" | "eid";

export const SEASON_IDS: readonly SeasonId[] = [
  "grishma",
  "barsha",
  "sharat",
  "hemanta",
  "sheet",
  "basanta",
] as const;

export function isSeasonId(value: string | null | undefined): value is SeasonId {
  return Boolean(value && (SEASON_IDS as readonly string[]).includes(value));
}

function getDhakaParts(date: Date, timeZone = "Asia/Dhaka") {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = Number(parts.find((p) => p.type === "year")?.value ?? 2026);
  const month = Number(parts.find((p) => p.type === "month")?.value ?? 1);
  const day = Number(parts.find((p) => p.type === "day")?.value ?? 1);
  return { year, month, day };
}

export function getSeasonFromMonthDay(month: number, day: number): SeasonId {
  const md = month * 100 + day;

  if (md >= 414 && md <= 614) return "grishma";
  if (md >= 615 && md <= 815) return "barsha";
  if (md >= 816 && md <= 1016) return "sharat";
  if (md >= 1017 && md <= 1215) return "hemanta";
  if (md >= 214 && md <= 413) return "basanta";
  return "sheet"; // Dec 16 – Feb 13
}

/**
 * Maps any Date to Bangladesh's revised Bangla calendar six seasons (ষড়ঋতু)
 * using Asia/Dhaka local date:
 * - Grishma (Summer): Apr 14 – Jun 14
 * - Barsha (Monsoon): Jun 15 – Aug 15
 * - Sharat (Autumn): Aug 16 – Oct 16
 * - Hemanta (Late Autumn): Oct 17 – Dec 15
 * - Sheet (Winter): Dec 16 – Feb 13
 * - Basanta (Spring): Feb 14 – Apr 13
 */
export function getSeasonFromDate(date: Date = new Date(), timeZone = "Asia/Dhaka"): SeasonId {
  const { month, day } = getDhakaParts(date, timeZone);
  return getSeasonFromMonthDay(month, day);
}

/** Parses an ISO date string like "2026-12-13T17:00" (Asia/Dhaka) into its Bangladesh season. */
export function getSeasonFromIsoDate(iso: string | null | undefined): SeasonId | null {
  if (!iso) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return null;
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!month || !day) return null;
  return getSeasonFromMonthDay(month, day);
}

/**
 * Detects short Bangladesh national/cultural festival windows in Asia/Dhaka time.
 */
export function getActiveFestival(
  date: Date = new Date(),
  timeZone = "Asia/Dhaka",
  eidDates: readonly string[] = [],
): FestivalId | null {
  const { year, month, day } = getDhakaParts(date, timeZone);
  const iso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  if (eidDates.includes(iso)) return "eid";

  const md = month * 100 + day;
  if (md === 414) return "boishakh";
  if (md === 221) return "ekushey";
  if (md === 326) return "independence";
  if (md === 1216) return "victory";
  return null;
}
