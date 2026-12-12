"use client";

import { seasonsConfig } from "@content/seasons";
import { useSeason } from "@/features/seasons/SeasonProvider";

export function Footer({ name, location }: { name: string; location: string }) {
  const { meta, festival } = useSeason();

  return (
    <footer className="mt-4 border-t border-line pt-6 text-[12.5px] text-subtle">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {name}</p>
        <p className="font-mono text-[11.5px]">
          {festival
            ? seasonsConfig.festivals[festival].label
            : `${location} · ${meta.nameEn} (${meta.nameBn})`}
        </p>
      </div>
    </footer>
  );
}
