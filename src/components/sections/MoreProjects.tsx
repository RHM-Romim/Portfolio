import type { Project } from "@content/schema";
import { AppBadge } from "@/components/ui/AppBadge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MoreProjects({ projects }: { projects: Project[] }) {
  return (
    <section>
      <SectionHeading>More I&apos;ve built</SectionHeading>
      <ul className="space-y-4">
        {projects.map((p) => (
          <li key={p.url} className="space-y-1">
            <span className="flex items-center gap-2">
              <AppBadge {...p.badge} />
              <ExternalLink href={p.url}>{p.displayUrl ?? p.url}</ExternalLink>
            </span>
            <p className="text-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
