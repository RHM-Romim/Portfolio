import type { Project } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MoreProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <MotionSection delay={0.08}>
      <section>
        <SectionHeading icon="cube">Additional Projects</SectionHeading>
        <div className="space-y-3">
          {projects.map((p) => (
            <article
              key={p.name}
              className="rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent/40"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-[15px] leading-snug font-semibold tracking-tight text-fg">
                  {p.url ? <ExternalLink href={p.url}>{p.name}</ExternalLink> : p.name}
                </h3>
                {p.period && (
                  <span className="shrink-0 font-mono text-[11.5px] text-subtle whitespace-nowrap">
                    {p.period}
                  </span>
                )}
              </div>

              <p className="mt-2 text-[14px] leading-relaxed text-muted">{p.description}</p>

              {p.tags.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-1.5">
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
          ))}
        </div>
      </section>
    </MotionSection>
  );
}
