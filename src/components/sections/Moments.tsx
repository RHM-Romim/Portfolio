"use client";

import { useRef, useState } from "react";
import type { Moment } from "@content/schema";
import { site } from "@content/site";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaLightbox, type LightboxSlide } from "@/components/widgets/EvidenceGallery";
import { preloadImage } from "@/lib/lightbox";
import { playSoftTick, unlockAudio } from "@/lib/sound";

function resolveAsset(src: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("/") && basePath ? `${basePath}${src}` : src;
}

/**
 * Quiet horizontal photo strip shown only in the "All" tab (Option 3 Moments strip).
 * Automatically hidden while `content/moments.ts` is empty.
 */
export function Moments({ items }: { items: Moment[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  if (!items || items.length === 0) return null;

  const slides: LightboxSlide[] = items.map((m) => ({
    src: m.src,
    label: m.date ? `${m.title} · ${m.date}` : m.title,
    caption: m.caption,
  }));

  return (
    <MotionSection delay={0.14}>
      <section>
        <SectionHeading icon="trophy">Moments &amp; recognition</SectionHeading>
        <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1">
          {items.map((m, idx) => (
            <button
              key={`${m.src}-${m.title}`}
              type="button"
              onMouseEnter={() => preloadImage(resolveAsset(m.src))}
              onFocus={() => preloadImage(resolveAsset(m.src))}
              onPointerDown={() => {
                unlockAudio();
                preloadImage(resolveAsset(m.src));
              }}
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                if (site.soundEffects) playSoftTick();
                setOpenIndex(idx);
              }}
              aria-label={`View photo: ${m.title}`}
              className="group w-[124px] shrink-0 snap-start cursor-zoom-in space-y-1 text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-line/80 bg-surface transition-colors group-hover:border-accent/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveAsset(m.src)}
                  alt={m.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <p className="truncate text-[11.5px] font-medium text-muted transition-colors group-hover:text-fg">
                {m.title}
              </p>
            </button>
          ))}
        </div>

        <MediaLightbox
          slides={slides}
          index={openIndex}
          onChangeIndex={setOpenIndex}
          returnFocusRef={lastTriggerRef}
        />
      </section>
    </MotionSection>
  );
}
