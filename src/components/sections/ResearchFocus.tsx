import type { Research } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ResearchFocus({ research }: { research: Research }) {
  return (
    <MotionSection delay={0.05}>
      <section className="space-y-2">
        <SectionHeading icon="book">Research interests</SectionHeading>
        {research.summary && <p className="text-muted">{research.summary}</p>}
        <div className="flex flex-wrap gap-1.5">
          {research.interests.map((topic) => (
            <span
              key={topic}
              className="rounded-md border border-line/70 bg-surface/80 px-2 py-0.5 text-[12px] text-fg/90"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>
    </MotionSection>
  );
}
