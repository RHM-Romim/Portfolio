import type { Project } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProject({ project: p }: { project: Project }) {
  return (
    <MotionSection delay={0.06}>
      <section id="projects" className="scroll-mt-20">
        <SectionHeading icon="flash">Featured Engineering Work</SectionHeading>
        <article className="rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent/40">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-[16px] leading-snug font-semibold tracking-tight text-fg">
              {p.url ? <ExternalLink href={p.url}>{p.name}</ExternalLink> : p.name}
            </h3>
            {p.period && (
              <span className="shrink-0 rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-accent whitespace-nowrap">
                {p.period}
              </span>
            )}
          </div>

          <p className="mt-2 text-[14px] leading-relaxed text-muted">{p.description}</p>

          {p.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[13.5px] text-muted">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          {p.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[11px] text-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </article>
      </section>
    </MotionSection>
  );
}
