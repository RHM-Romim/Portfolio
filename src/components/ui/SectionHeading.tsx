"use client";

import { Book, Briefcase, Cube, Flash, Laptop, Trophy } from "jiggicons-react";
import { HandNote } from "./HandNote";

export type SectionIcon = "briefcase" | "flash" | "cube" | "book" | "trophy" | "laptop";

const iconMap = {
  briefcase: Briefcase,
  flash: Flash,
  cube: Cube,
  book: Book,
  trophy: Trophy,
  laptop: Laptop,
} as const;

export function SectionHeading({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: SectionIcon;
}) {
  const Icon = icon ? iconMap[icon] : null;
  return (
    <h2 className="mb-2.5 flex items-center gap-1.5">
      {Icon && (
        <Icon
          variant="duotone"
          size={15}
          animate="hover"
          className="shrink-0 text-subtle transition-colors hover:text-accent"
        />
      )}
      <HandNote className="text-[16px] leading-none">{children}</HandNote>
    </h2>
  );
}
