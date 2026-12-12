"use client";

import { Book, Briefcase, Cube, Flash, Laptop, Trophy } from "jiggicons-react";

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
    <h2 className="mb-4 flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.14em] text-subtle uppercase">
      {Icon && (
        <Icon variant="duotone" size={14} animate="hover" className="shrink-0 text-accent" />
      )}
      <span>{children}</span>
    </h2>
  );
}
