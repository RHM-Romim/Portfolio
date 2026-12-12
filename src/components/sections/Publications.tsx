"use client";

import { useState } from "react";
import { Book, Saved } from "jiggicons-react";
import type { Publication } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

function BibtexCopy({ bibtex }: { bibtex: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-[11px] font-medium text-subtle transition-colors hover:border-accent/50 hover:text-accent"
    >
      {copied ? (
        <Saved variant="duotone" size={13} animate="mount" className="text-accent" />
      ) : (
        <Book variant="duotone" size={13} animate="hover" />
      )}
      <span>{copied ? "Copied BibTeX" : "Copy BibTeX"}</span>
    </button>
  );
}

export function Publications({ items }: { items: Publication[] }) {
  if (items.length === 0) return null;
  return (
    <MotionSection delay={0.09}>
      <section id="publications" className="scroll-mt-20">
        <SectionHeading icon="book">Publications</SectionHeading>
        <div className="space-y-3">
          {items.map((pub) => (
            <article
              key={pub.title}
              className="rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                  {pub.venue}
                  {pub.status ? ` · ${pub.status}` : ""}
                </span>
                <span className="font-mono text-[12px] text-subtle">{pub.year}</span>
              </div>

              <h3 className="mt-2.5 text-[15px] leading-snug font-semibold tracking-tight text-fg">
                {pub.url ? <ExternalLink href={pub.url}>{pub.title}</ExternalLink> : pub.title}
              </h3>

              <p className="mt-2 text-[13.5px] text-muted">{pub.authors}</p>

              {pub.bibtex && (
                <div className="mt-3.5">
                  <BibtexCopy bibtex={pub.bibtex} />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </MotionSection>
  );
}
