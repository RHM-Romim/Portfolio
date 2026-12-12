import type { SkillGroup } from "@content/schema";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  if (groups.length === 0) return null;
  return (
    <section>
      <SectionHeading>Tools &amp; stack</SectionHeading>
      <ul className="space-y-1.5">
        {groups.map((g) => (
          <li key={g.category} className="text-muted">
            <span className="font-medium text-fg">{g.category}:</span>{" "}
            {g.items.join(", ")}
          </li>
        ))}
      </ul>
    </section>
  );
}
