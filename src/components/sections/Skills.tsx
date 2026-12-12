import type { SkillGroup } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  if (groups.length === 0) return null;
  return (
    <MotionSection delay={0.11}>
      <section>
        <SectionHeading icon="laptop">Technical Stack</SectionHeading>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {groups.map((g) => (
            <div key={g.category} className="rounded-xl border border-line bg-card p-4 space-y-2.5">
              <h3 className="font-mono text-[11.5px] font-semibold tracking-wider text-fg uppercase">
                {g.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-bg px-2 py-0.5 text-[12px] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </MotionSection>
  );
}
