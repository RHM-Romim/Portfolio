import type { Experience as Item } from "@content/schema";
import { AppBadge } from "@/components/ui/AppBadge";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EvidenceSideCard } from "@/components/widgets/EvidenceGallery";

export function Experience({
  items,
  heading = "Where I've worked",
}: {
  items: Item[];
  heading?: string;
}) {
  if (items.length === 0) return null;

  return (
    <MotionSection delay={0.04}>
      <section>
        <SectionHeading icon="briefcase">{heading}</SectionHeading>
        <ul className="space-y-3">
          {items.map((e) => (
            <li key={`${e.company}-${e.start}`} className="relative space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className="inline-flex items-center gap-2 font-medium whitespace-nowrap">
                  {e.badge && <AppBadge {...e.badge} />}
                  <span>{e.company}</span>
                </span>
                <span className="text-muted">
                  {e.role}{" "}
                  <span className="text-subtle whitespace-nowrap">
                    | {e.start} – {e.end}
                  </span>
                </span>
              </div>
              {e.highlights.length > 0 && (
                <ul className="space-y-1 text-muted">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span aria-hidden className="shrink-0 text-subtle">
                        –
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              <EvidenceSideCard items={e.evidence} />
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
