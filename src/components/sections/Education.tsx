import type { Education as Item } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education({ items }: { items: Item[] }) {
  if (items.length === 0) return null;
  return (
    <MotionSection delay={0.1}>
      <section>
        <SectionHeading icon="trophy">Education</SectionHeading>
        <div className="space-y-3">
          {items.map((ed) => (
            <div
              key={ed.institution}
              className="flex flex-col justify-between gap-2 rounded-xl border border-line bg-card p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-0.5">
                <h3 className="text-[15px] font-semibold tracking-tight text-fg">
                  {ed.degree}
                </h3>
                <p className="text-[13.5px] text-muted">{ed.institution}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                <span className="font-mono text-[12px] text-subtle whitespace-nowrap">
                  {ed.start} — {ed.end}
                </span>
                {ed.detail && (
                  <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                    {ed.detail}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </MotionSection>
  );
}
