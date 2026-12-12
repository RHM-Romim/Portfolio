import type { Education as Item } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education({ items }: { items: Item[] }) {
  if (items.length === 0) return null;
  return (
    <MotionSection delay={0.25}>
      <section>
        <SectionHeading icon="trophy">Education</SectionHeading>
        <ul className="space-y-2">
          {items.map((ed) => (
            <li key={ed.institution} className="space-y-0.5">
              <div className="flex justify-between gap-4">
                <span className="font-medium">- {ed.institution}</span>
                <span className="shrink-0 text-subtle">
                  {ed.start} – {ed.end}
                </span>
              </div>
              <p className="pl-3 text-muted">
                {ed.degree}
                {ed.detail ? ` · ${ed.detail}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
