import type { Project } from "@content/schema";
import { AppBadge } from "@/components/ui/AppBadge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EvidenceSideCard } from "@/components/widgets/EvidenceGallery";

export function MoreProjects({
  projects,
  heading = "Other projects",
}: {
  projects: Project[];
  heading?: string;
}) {
  if (projects.length === 0) return null;

  return (
    <MotionSection delay={0.08}>
      <section>
        <SectionHeading icon="cube">{heading}</SectionHeading>
        <ul className="space-y-4">
          {projects.map((p) => (
            <li key={p.name} className="relative space-y-1.5">
              <div className="flex items-start justify-between gap-3">
                <span className="flex items-start gap-2">
                  <span className="mt-[2px]">
                    <AppBadge {...p.badge} />
                  </span>
                  {p.url ? (
                    <ExternalLink href={p.url}>{p.displayUrl ?? p.name}</ExternalLink>
                  ) : (
                    <span className="font-medium">{p.name}</span>
                  )}
                </span>
                {p.period && (
                  <span className="shrink-0 text-[13px] text-subtle whitespace-nowrap">
                    {p.period}
                  </span>
                )}
              </div>
              <p className="text-muted">{p.description}</p>
              {p.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-line/70 bg-surface/80 px-2 py-0.5 font-mono text-[11px] text-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <EvidenceSideCard items={p.evidence} />
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
