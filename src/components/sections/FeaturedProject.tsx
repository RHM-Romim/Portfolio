import type { Project } from "@content/schema";
import { AppBadge } from "@/components/ui/AppBadge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProject({ project: p }: { project: Project }) {
  return (
    <section>
      <SectionHeading>The one I keep building</SectionHeading>
      <div className="space-y-2">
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
        {p.highlights.length > 0 && (
          <ul className="text-muted">
            {p.highlights.map((h) => (
              <li key={h}>- {h}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
