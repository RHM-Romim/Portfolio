"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Book, Saved } from "jiggicons-react";
import { site } from "@content/site";
import type { Publication } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EvidenceSideCard } from "@/components/widgets/EvidenceGallery";
import { playSoftConfirm } from "@/lib/sound";

function BibtexCopy({ bibtex }: { bibtex: string }) {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  async function copy() {
    try {
      await navigator.clipboard.writeText(bibtex);
      if (site.soundEffects) playSoftConfirm();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line/70 bg-surface/80 px-2 py-0.5 font-mono text-[11px] text-subtle transition-colors hover:border-accent/50 hover:text-accent"
    >
      {copied ? (
        <Saved variant="duotone" size={12} animate="mount" className="text-accent" />
      ) : (
        <Book variant="duotone" size={12} animate="hover" />
      )}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={reduced ? false : { opacity: 0, y: 2 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -2 }}
          transition={{ duration: 0.14 }}
          className={copied ? "text-accent" : undefined}
        >
          {copied ? "BibTeX copied" : "Copy BibTeX"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function AuthorList({ authors }: { authors: string }) {
  const marker = "Md. Robiul Hasan Murshed Romim";
  const idx = authors.indexOf(marker);
  if (idx === -1) return <>{authors}</>;
  return (
    <>
      {authors.slice(0, idx)}
      <strong className="font-medium text-fg">{marker}</strong>
      {authors.slice(idx + marker.length)}
    </>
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
            <li key={pub.title} className="relative space-y-1">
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
              <p className="text-[13px] text-subtle">
                <AuthorList authors={pub.authors} />
              </p>
              {pub.bibtex && (
                <div className="pt-0.5">
                  <BibtexCopy bibtex={pub.bibtex} />
                </div>
              )}
              <EvidenceSideCard items={pub.evidence} />
            </li>
          ))}
        </ul>
      </section>
    </MotionSection>
  );
}
