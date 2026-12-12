import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Test the exact Bangladesh six-season date mapping logic (Asia/Dhaka)
function getDhakaParts(date, timeZone = "Asia/Dhaka") {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  return {
    year: Number(parts.find((p) => p.type === "year").value),
    month: Number(parts.find((p) => p.type === "month").value),
    day: Number(parts.find((p) => p.type === "day").value),
  };
}

function getSeasonFromDate(date, timeZone = "Asia/Dhaka") {
  const { month, day } = getDhakaParts(date, timeZone);
  const md = month * 100 + day;
  if (md >= 414 && md <= 614) return "grishma";
  if (md >= 615 && md <= 815) return "barsha";
  if (md >= 816 && md <= 1016) return "sharat";
  if (md >= 1017 && md <= 1215) return "hemanta";
  if (md >= 214 && md <= 413) return "basanta";
  return "sheet";
}

function getActiveFestival(date, timeZone = "Asia/Dhaka", eidDates = []) {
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

test("Bangladesh revised Bangla calendar season boundaries", () => {
  const cases = [
    ["2026-04-14T06:00:00Z", "grishma"],
    ["2026-06-14T06:00:00Z", "grishma"],
    ["2026-06-15T06:00:00Z", "barsha"],
    ["2026-08-15T06:00:00Z", "barsha"],
    ["2026-08-16T06:00:00Z", "sharat"],
    ["2026-10-16T06:00:00Z", "sharat"],
    ["2026-10-17T06:00:00Z", "hemanta"],
    ["2026-12-12T06:00:00Z", "hemanta"],
    ["2026-12-15T06:00:00Z", "hemanta"],
    ["2026-12-16T06:00:00Z", "sheet"],
    ["2027-01-15T06:00:00Z", "sheet"],
    ["2027-02-13T06:00:00Z", "sheet"],
    ["2027-02-14T06:00:00Z", "basanta"],
    ["2027-04-13T06:00:00Z", "basanta"],
  ];

  for (const [iso, expected] of cases) {
    assert.equal(getSeasonFromDate(new Date(iso)), expected, `Failed for ${iso}`);
  }
});

test("Bangladesh festival date detection", () => {
  assert.equal(getActiveFestival(new Date("2026-04-14T06:00:00Z")), "boishakh");
  assert.equal(getActiveFestival(new Date("2026-02-21T06:00:00Z")), "ekushey");
  assert.equal(getActiveFestival(new Date("2026-03-26T06:00:00Z")), "independence");
  assert.equal(getActiveFestival(new Date("2026-12-16T06:00:00Z")), "victory");
  assert.equal(getActiveFestival(new Date("2026-03-20T06:00:00Z"), "Asia/Dhaka", ["2026-03-20"]), "eid");
  assert.equal(getActiveFestival(new Date("2026-12-12T06:00:00Z")), null);
});

function mapWeatherToSeason(tempC, weatherCode, calendarSeason) {
  const isRainy =
    (weatherCode >= 51 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82) ||
    (weatherCode >= 95 && weatherCode <= 99);
  if (isRainy) return "barsha";
  if (weatherCode === 45 || weatherCode === 48 || tempC <= 18) return "sheet";
  if (tempC >= 32) return "grishma";
  if (tempC >= 26) {
    if (calendarSeason === "basanta" || calendarSeason === "grishma") return calendarSeason;
    if (weatherCode <= 2) return "sharat";
    return "hemanta";
  }
  if (calendarSeason === "basanta" || calendarSeason === "sharat") return calendarSeason;
  return "hemanta";
}

test("Live weather pattern maps accurately to Bangladesh seasons", () => {
  assert.equal(mapWeatherToSeason(28, 63, "hemanta"), "barsha"); // rain -> barsha
  assert.equal(mapWeatherToSeason(25, 95, "grishma"), "barsha"); // thunderstorm -> barsha
  assert.equal(mapWeatherToSeason(15, 0, "hemanta"), "sheet"); // cool <= 18C -> sheet
  assert.equal(mapWeatherToSeason(22, 45, "hemanta"), "sheet"); // foggy -> sheet
  assert.equal(mapWeatherToSeason(35, 0, "basanta"), "grishma"); // hot >= 32C -> grishma
  assert.equal(mapWeatherToSeason(29, 1, "hemanta"), "sharat"); // warm & clear -> sharat
  assert.equal(mapWeatherToSeason(23, 2, "hemanta"), "hemanta"); // mild -> hemanta
  assert.equal(mapWeatherToSeason(24, 0, "basanta"), "basanta"); // mild spring -> basanta
});

// WCAG 2.1 contrast verification across all 12 seasonal + 2 Ekushey palettes in seasons.css
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function luminance([r, g, b]) {
  const s = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}

function contrast(hex1, hex2) {
  const l1 = luminance(hexToRgb(hex1));
  const l2 = luminance(hexToRgb(hex2));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test("All 6x2 seasonal palettes + Ekushey pass WCAG AA contrast", () => {
  const css = fs.readFileSync(path.join(process.cwd(), "src/styles/seasons.css"), "utf8");
  const blocks = [...css.matchAll(/(\[data-(?:season|festival)="[^"]+"[^\n{]*)\{([^}]+)\}/g)];
  assert.ok(blocks.length >= 14, `Expected >= 14 palette blocks, found ${blocks.length}`);

  for (const [, selector, body] of blocks) {
    const vars = Object.fromEntries(
      [...body.matchAll(/--(bg|fg|muted|subtle|accent):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [
        m[1],
        m[2],
      ]),
    );
    assert.ok(vars.bg && vars.fg && vars.muted && vars.subtle && vars.accent, `Missing vars in ${selector}`);

    const fgRatio = contrast(vars.fg, vars.bg);
    const mutedRatio = contrast(vars.muted, vars.bg);
    const subtleRatio = contrast(vars.subtle, vars.bg);
    const accentRatio = contrast(vars.accent, vars.bg);

    assert.ok(fgRatio >= 4.5, `${selector} fg contrast ${fgRatio.toFixed(2)} < 4.5`);
    assert.ok(mutedRatio >= 4.5, `${selector} muted contrast ${mutedRatio.toFixed(2)} < 4.5`);
    assert.ok(subtleRatio >= 3.0, `${selector} subtle contrast ${subtleRatio.toFixed(2)} < 3.0`);
    assert.ok(accentRatio >= 4.5, `${selector} accent contrast ${accentRatio.toFixed(2)} < 4.5`);
  }
});
