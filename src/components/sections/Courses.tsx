import type { Course } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Courses({ items }: { items: Course[] }) {
  if (items.length === 0) return null;

  return (
    <MotionSection delay={0.1}>
      <section>
        <SectionHeading icon="book">Courses &amp; certifications</SectionHeading>
        <ul className="space-y-2">
          {items.map((c) => (
            <li
              key={`${c.title}-${c.provider}`}
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5"
            >
              <span className="font-medium">
                {c.url ? <ExternalLink href={c.url}>{c.title}</ExternalLink> : c.title}
              </span>
              <span className="text-[13px] text-subtle">
                {c.provider}
                {c.year ? ` · ${c.year}` : ""}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
