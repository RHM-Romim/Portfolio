import type { Research } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ResearchFocus({ research }: { research: Research }) {
  return (
    <MotionSection delay={0.05}>
      <section className="space-y-4">
        <SectionHeading icon="book">Research Focus</SectionHeading>
        <div className="rounded-xl border border-line bg-card p-5 space-y-4">
          <p className="text-[14px] leading-relaxed text-muted">{research.summary}</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {research.interests.map((topic) => (
              <div
                key={topic}
                className="flex items-center gap-2 rounded-lg border border-line/80 bg-bg px-3 py-2 text-[13px] font-medium text-fg"
              >
                <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionSection>
  );
}
