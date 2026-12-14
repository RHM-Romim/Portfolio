import type { Research } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/TagList";

export function ResearchFocus({ research }: { research: Research }) {
  return (
    <MotionSection delay={0.05}>
      <section className="space-y-2">
        <SectionHeading icon="book">Research interests</SectionHeading>
        {research.summary && <p className="text-muted">{research.summary}</p>}
        <TagList items={research.interests} variant="sans" />
      </section>
    </MotionSection>
  );
}
