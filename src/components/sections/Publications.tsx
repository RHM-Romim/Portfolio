"use client";

import { useState } from "react";
import { Book, Saved } from "jiggicons-react";
import type { Publication } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { HandNote } from "@/components/ui/HandNote";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

function BibtexCopy({ bibtex }: { bibtex: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={copy}
        className="inline-flex cursor-pointer items-center gap-1 rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-subtle transition-colors hover:text-accent"
      >
        {copied ? (
          <Saved variant="duotone" size={12} animate="mount" className="text-accent" />
        ) : (
          <Book variant="duotone" size={12} animate="hover" />
        )}
        <span>{copied ? "BibTeX copied" : "Copy BibTeX"}</span>
      </button>
      {copied && <HandNote className="text-[14px] text-accent">nice :)</HandNote>}
    </span>
  );
}

export function Publications({ items }: { items: Publication[] }) {
  if (items.length === 0) return null;
  return (
    <MotionSection delay={0.1}>
      <section>
        <SectionHeading icon="book">Publications</SectionHeading>
        <ul className="space-y-3">
          {items.map((pub) => (
            <li key={pub.title} className="space-y-1">
              <div className="flex items-start justify-between gap-3">
                {pub.url ? (
                  <ExternalLink href={pub.url}>{pub.title}</ExternalLink>
                ) : (
                  <span className="font-medium">{pub.title}</span>
                )}
                <span className="shrink-0 text-[13px] text-subtle whitespace-nowrap">
                  {pub.year}
                </span>
              </div>
              <p className="text-muted">
                {pub.venue}
                {pub.status ? ` (${pub.status})` : ""}
              </p>
              <p className="text-[13px] text-subtle">{pub.authors}</p>
              {pub.bibtex && (
                <div className="pt-0.5">
                  <BibtexCopy bibtex={pub.bibtex} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
