import type { Experience as Item } from "@content/schema";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience({ items }: { items: Item[] }) {
  return (
    <section>
      <SectionHeading>Where I&apos;ve worked</SectionHeading>
      <ul className="space-y-1">
        {items.map((e) => (
          <li key={`${e.company}-${e.start}`} className="flex justify-between gap-4">
            <span>- {e.company}</span>
            <span className="text-right text-muted">
              {e.role} | {e.start} – {e.end}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
