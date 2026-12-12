"use client";

import { useSeason } from "@/features/seasons/SeasonProvider";

/** Subtle seasonal footer caption (keeps the bottom clean for recruiters). */
export function GiftEasterEgg() {
  const { meta } = useSeason();

  return (
    <footer className="mt-2 pt-2 text-[12px] text-subtle select-none">
      <span className="font-notes text-[14px]">
        {meta.nameEn.toLowerCase()} · {meta.nameBn} · rajshahi
      </span>
    </footer>
  );
}
