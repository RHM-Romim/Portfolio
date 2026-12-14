"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { EvidenceItem } from "@content/schema";
import { site } from "@content/site";
import { playSoftTick, unlockAudio } from "@/lib/sound";

export type LightboxSlide = {
  src: string;
  label: string;
  caption?: string;
};

function resolveAsset(src: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("/") && basePath ? `${basePath}${src}` : src;
}

interface MediaLightboxProps {
  slides: LightboxSlide[];
  index: number | null;
  onChangeIndex: (next: number | null) => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

/** Reusable multi-image spring lightbox with keyboard & button navigation. */
export function MediaLightbox({
  slides,
  index,
  onChangeIndex,
  returnFocusRef,
}: MediaLightboxProps) {
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const isOpen = index !== null && slides[index] !== undefined;
  const total = slides.length;

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => {
    if (site.soundEffects) playSoftTick();
    onChangeIndex(null);
    requestAnimationFrame(() => {
      returnFocusRef?.current?.focus();
    });
  }, [onChangeIndex, returnFocusRef]);

  const step = useCallback(
    (delta: number) => {
      if (index === null || total <= 1) return;
      if (site.soundEffects) playSoftTick();
      onChangeIndex((index + delta + total) % total);
    },
    [index, total, onChangeIndex],
  );

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close, step]);

  if (!mounted) return null;

  const active = isOpen ? slides[index] : null;

  return createPortal(
    <AnimatePresence>
      {active && index !== null && (
        <motion.div
          key="evidence-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.18 }}
          onClick={close}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-bg/85 p-5 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.label}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
            transition={
              reduced
                ? { duration: 0.12 }
                : { type: "spring", stiffness: 420, damping: 32 }
            }
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[680px] cursor-default flex-col items-center gap-3"
          >
            <div className="relative flex max-h-[76dvh] w-full items-center justify-center overflow-hidden rounded-2xl border border-accent/35 bg-surface shadow-2xl ring-1 ring-accent/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveAsset(active.src)}
                alt={active.caption ?? active.label}
                className="max-h-[76dvh] w-auto max-w-full object-contain"
              />

              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                aria-label="Close preview"
                className="absolute top-2.5 right-2.5 flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-white"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M3 3l8 8M11 3l-8 8" />
                </svg>
              </button>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-2.5 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-white"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8.5 3L4.5 7l4 4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-white"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5.5 3l4 4-4 4" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col items-center gap-0.5 text-center">
              <p className="text-[13.5px] font-medium text-fg">
                {active.label}
                {total > 1 && (
                  <span className="ml-2 font-mono text-[11px] font-normal text-subtle">
                    {index + 1} / {total}
                  </span>
                )}
              </p>
              {active.caption && (
                <p className="max-w-[520px] text-[12.5px] text-muted">{active.caption}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/**
 * Editorial right-side evidence thumbnail card / stacked deck:
 * - Desktop (lg+): Floats cleanly in the open right margin directly beside its parent entry,
 *   keeping the central 476px editorial column 100% aligned and uncramped.
 * - Mobile / Tablet (< lg): Renders as a compact inline thumbnail chip with zero horizontal overflow.
 * - Renders nothing when `items` is empty.
 */
export function EvidenceSideCard({ items }: { items: EvidenceItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  if (!items || items.length === 0) return null;

  const primary = items[0];
  const secondary = items[1];
  const extraCount = items.length - 1;

  const openGallery = (e: React.MouseEvent<HTMLButtonElement>) => {
    lastTriggerRef.current = e.currentTarget;
    if (site.soundEffects) playSoftTick();
    setOpenIndex(0);
  };

  return (
    <>
      {/* Desktop (lg+): Right-margin editorial card / fanned print stack */}
      <div className="hidden lg:block lg:absolute lg:top-0.5 lg:left-[calc(100%+24px)] lg:z-10 lg:w-[98px]">
        <button
          type="button"
          onPointerDown={unlockAudio}
          onClick={openGallery}
          aria-label={`View evidence: ${primary.label}${extraCount > 0 ? ` and ${extraCount} more` : ""}`}
          className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <div className="relative">
            {/* Subtle peeking card behind when 2+ evidence images exist */}
            {secondary && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rotate-[2.5deg] translate-x-0.5 translate-y-0.5 overflow-hidden rounded-md border border-line/80 bg-surface opacity-70 shadow-2xs transition-transform duration-200 group-hover:translate-x-1 group-hover:rotate-[5deg]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveAsset(secondary.src)}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
            )}

            {/* Front framed evidence card (compact 16:10 so it never overflows shorter entries like Education) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line/90 bg-bg shadow-xs ring-1 ring-accent/20 transition-[transform,border-color,box-shadow] duration-200 group-hover:scale-[1.06] group-hover:border-accent/65 group-hover:shadow-md group-hover:ring-accent/45">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveAsset(primary.src)}
                alt={primary.caption ?? primary.label}
                loading="lazy"
                className="size-full object-cover"
              />
              {extraCount > 0 && (
                <span className="absolute right-1 bottom-1 rounded bg-black/65 px-1 py-px font-mono text-[9px] leading-tight text-white/95 backdrop-blur-xs">
                  +{extraCount}
                </span>
              )}
            </div>
          </div>

          <p className="mt-1 truncate font-mono text-[10px] leading-tight text-subtle transition-colors group-hover:text-accent">
            {primary.label}
          </p>
        </button>
      </div>

      {/* Mobile & Tablet (< lg): Clean compact inline preview chip with real thumbnail */}
      <div className="pt-1.5 lg:hidden">
        <button
          type="button"
          onPointerDown={unlockAudio}
          onClick={openGallery}
          aria-label={`View evidence: ${primary.label}${extraCount > 0 ? ` and ${extraCount} more` : ""}`}
          className="group inline-flex cursor-zoom-in items-center gap-2 rounded-lg border border-line/80 bg-surface/85 p-1 pr-2.5 transition-colors hover:border-accent/60"
        >
          <span className="relative block h-[32px] w-[44px] shrink-0 overflow-hidden rounded border border-line/70 bg-bg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveAsset(primary.src)}
              alt=""
              loading="lazy"
              className="size-full object-cover"
            />
          </span>
          <span className="font-mono text-[11px] text-subtle transition-colors group-hover:text-accent">
            {primary.label}
            {extraCount > 0 ? ` +${extraCount}` : ""}
          </span>
        </button>
      </div>

      <MediaLightbox
        slides={items}
        index={openIndex}
        onChangeIndex={setOpenIndex}
        returnFocusRef={lastTriggerRef}
      />
    </>
  );
}
