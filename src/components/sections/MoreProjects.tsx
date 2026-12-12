import type { Project } from "@content/schema";
import { AppBadge } from "@/components/ui/AppBadge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MoreProjects({ projects }: { projects: Project[] }) {
  return (
    <MotionSection delay={0.15}>
      <section>
        <SectionHeading icon="cube">More I&apos;ve built</SectionHeading>
        <ul className="space-y-4">
          {projects.map((p) => (
            <li key={p.name} className="space-y-1">
              <div className="flex items-start justify-between gap-4">
                <span className="flex items-center gap-2">
                  <AppBadge {...p.badge} />
                  {p.url ? (
                    <ExternalLink href={p.url}>{p.displayUrl ?? p.name}</ExternalLink>
                  ) : (
                    <span className="font-medium">{p.name}</span>
                  )}
                </span>
                {p.period && <span className="shrink-0 text-subtle">{p.period}</span>}
              </div>
              <p className="text-muted">{p.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
