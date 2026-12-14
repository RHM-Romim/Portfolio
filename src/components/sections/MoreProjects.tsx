import type { Project } from "@content/schema";
import { AppBadge } from "@/components/ui/AppBadge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/TagList";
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
              <TagList items={p.tags} variant="mono" className="pt-0.5" />
              <EvidenceSideCard items={p.evidence} />
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
