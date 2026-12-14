import type { Project } from "@content/schema";
import { AppBadge } from "@/components/ui/AppBadge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/TagList";
import { EvidenceSideCard } from "@/components/widgets/EvidenceGallery";

export function FeaturedProject({ project: p }: { project: Project }) {
  return (
    <MotionSection delay={0.06}>
      <section>
        <SectionHeading icon="flash">Featured project</SectionHeading>
        <div className="relative space-y-2">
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
          {p.highlights.length > 0 && (
            <ul className="space-y-1 text-muted">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span aria-hidden className="shrink-0 text-subtle">
                    –
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
          <TagList items={p.tags} variant="mono" className="pt-1" />
          <EvidenceSideCard items={p.evidence} />
        </div>
      </section>
    </MotionSection>
  );
}
