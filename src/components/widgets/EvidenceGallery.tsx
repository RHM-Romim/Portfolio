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

/** Reusable multi-image spring lightbox (0 KB image download until opened). */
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
 * Quiet inline monospace evidence pills (Option 1):
 * renders nothing when empty; opens the multi-photo lightbox on click with 0 KB initial load.
 */
export function EvidencePills({ items }: { items: EvidenceItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  if (!items || items.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5 pt-1">
      {items.map((item, idx) => (
        <button
          key={`${item.src}-${item.label}`}
          type="button"
          onPointerDown={unlockAudio}
          onClick={(e) => {
            lastTriggerRef.current = e.currentTarget;
            if (site.soundEffects) playSoftTick();
            setOpenIndex(idx);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line/70 bg-surface/80 px-2 py-0.5 font-mono text-[11px] text-subtle transition-colors hover:border-accent/50 hover:text-accent"
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="3" width="12" height="10" rx="2" />
            <circle cx="6" cy="6.8" r="1" />
            <path d="M14 10.5l-3.2-3.2L4.5 13" />
          </svg>
          <span>{item.label}</span>
        </button>
      ))}

      <MediaLightbox
        slides={items}
        index={openIndex}
        onChangeIndex={setOpenIndex}
        returnFocusRef={lastTriggerRef}
      />
    </div>
  );
}
