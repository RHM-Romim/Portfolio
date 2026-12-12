import type { Experience as Item } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience({ items }: { items: Item[] }) {
  return (
    <MotionSection delay={0.04}>
      <section id="experience" className="scroll-mt-20">
        <SectionHeading icon="briefcase">Experience</SectionHeading>
        <div className="space-y-4">
          {items.map((e) => (
            <div
              key={`${e.company}-${e.start}`}
              className="rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent/35"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-[15.5px] font-semibold tracking-tight text-fg">
                    {e.role}
                  </h3>
                  <p className="text-[13.5px] font-medium text-accent">{e.company}</p>
                </div>
                <span className="font-mono text-[12px] text-subtle whitespace-nowrap">
                  {e.start} — {e.end}
                </span>
              </div>

              {e.highlights.length > 0 && (
                <ul className="mt-3.5 space-y-1.5 text-[14px] text-muted">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </MotionSection>
  );
}
