import type { SkillGroup } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  if (groups.length === 0) return null;
  return (
    <MotionSection delay={0.3}>
      <section>
        <SectionHeading icon="laptop">Tools &amp; stack</SectionHeading>
        <ul className="space-y-1.5">
          {groups.map((g) => (
            <li key={g.category} className="text-muted">
              <span className="font-medium text-fg">{g.category}:</span>{" "}
              {g.items.join(", ")}
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
