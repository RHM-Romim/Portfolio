import type { Publication } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Publications({ items }: { items: Publication[] }) {
  if (items.length === 0) return null;
  return (
    <MotionSection delay={0.2}>
      <section>
        <SectionHeading icon="book">Publications</SectionHeading>
        <ul className="space-y-3">
          {items.map((pub) => (
            <li key={pub.title} className="space-y-1">
              <div className="flex items-start justify-between gap-4">
                {pub.url ? (
                  <ExternalLink href={pub.url}>{pub.title}</ExternalLink>
                ) : (
                  <span className="font-medium">{pub.title}</span>
                )}
                <span className="shrink-0 text-subtle">{pub.year}</span>
              </div>
              <p className="text-muted">
                {pub.venue}
                {pub.status ? ` (${pub.status})` : ""}
              </p>
              <p className="text-subtle">{pub.authors}</p>
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
