import type { Experience as Item } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience({ items }: { items: Item[] }) {
  return (
    <MotionSection delay={0.05}>
      <section>
        <SectionHeading icon="briefcase">Where I&apos;ve worked</SectionHeading>
        <ul className="space-y-3">
          {items.map((e) => (
            <li key={`${e.company}-${e.start}`} className="space-y-1">
              <div className="flex justify-between gap-4">
                <span className="font-medium">- {e.company}</span>
                <span className="text-right text-muted">
                  {e.role} | {e.start} – {e.end}
                </span>
              </div>
              {e.highlights.length > 0 && (
                <ul className="space-y-0.5 pl-3 text-muted">
                  {e.highlights.map((h) => (
                    <li key={h}>· {h}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
