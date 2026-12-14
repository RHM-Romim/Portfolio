import type { Education as Item } from "@content/schema";
import { AppBadge } from "@/components/ui/AppBadge";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EvidenceSideCard } from "@/components/widgets/EvidenceGallery";

export function Education({ items }: { items: Item[] }) {
  if (items.length === 0) return null;
  return (
    <MotionSection delay={0.1}>
      <section>
        <SectionHeading icon="trophy">Education</SectionHeading>
        <ul className="space-y-2">
          {items.map((ed) => (
            <li
              key={ed.institution}
              className={`relative space-y-1 ${ed.evidence.length > 0 ? "lg:min-h-[76px]" : ""}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <span className="inline-flex items-center gap-2 font-medium whitespace-nowrap">
                  {ed.badge && <AppBadge {...ed.badge} />}
                  <span>{ed.institution}</span>
                </span>
                <span className="shrink-0 text-[13px] text-subtle whitespace-nowrap">
                  {ed.start} – {ed.end}
                </span>
              </div>
              <p className="text-muted">
                {ed.degree}
                {ed.detail ? ` · ${ed.detail}` : ""}
              </p>
              <EvidenceSideCard items={ed.evidence} />
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
