"use client";

import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { EvidenceItem } from "@content/schema";
import { site } from "@content/site";
import { lockBodyScroll, preloadImage } from "@/lib/lightbox";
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

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 44 : dir < 0 ? -44 : 0,
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -44 : dir < 0 ? 44 : 0,
    opacity: 0,
    scale: 0.985,
  }),
};

interface MediaLightboxProps {
  slides: LightboxSlide[];
  index: number | null;
  onChangeIndex: (next: number | null) => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Silky 60/120fps multi-image lightbox:
 * - Zero scrollbar-removal jump (compensated lockBodyScroll)
 * - Pure GPU transform + opacity (no animated full-screen backdrop-blur over 60fps canvas)
 * - Directional slide + crossfade transitions, swipe gestures, keyboard arrows, & dot indicators
 * - Preloads adjacent slides so switching between images is instantaneous
 */
export function MediaLightbox({
  slides,
  index,
  onChangeIndex,
  returnFocusRef,
}: MediaLightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [direction, setDirection] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const isOpen = index !== null && slides[index] !== undefined;
  const total = slides.length;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Preload current + neighbor slides as soon as opened or changed
  useEffect(() => {
    if (!isOpen || index === null) return;
    preloadImage(resolveAsset(slides[index].src));
    if (total > 1) {
      preloadImage(resolveAsset(slides[(index + 1) % total].src));
      preloadImage(resolveAsset(slides[(index - 1 + total) % total].src));
    }
  }, [isOpen, index, slides, total]);

  const close = useCallback(() => {
    if (site.soundEffects) playSoftTick();
    setDirection(0);
    onChangeIndex(null);
    requestAnimationFrame(() => {
      returnFocusRef?.current?.focus();
    });
  }, [onChangeIndex, returnFocusRef]);

  const goTo = useCallback(
    (target: number) => {
      if (index === null || total <= 1 || target === index) return;
      if (site.soundEffects) playSoftTick();
      setDirection(target > index ? 1 : -1);
      onChangeIndex(target);
    },
    [index, total, onChangeIndex],
  );

  const step = useCallback(
    (delta: number) => {
      if (index === null || total <= 1) return;
      if (site.soundEffects) playSoftTick();
      setDirection(delta);
      onChangeIndex((index + delta + total) % total);
    },
    [index, total, onChangeIndex],
  );

  useEffect(() => {
    if (!isOpen) return;
    const unlockScroll = lockBodyScroll();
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
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close, step]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (total <= 1) return;
    if (info.offset.x < -48 || info.velocity.x < -300) {
      step(1);
    } else if (info.offset.x > 48 || info.velocity.x > 300) {
      step(-1);
    }
  };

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
          transition={{ duration: reduced ? 0.1 : 0.2, ease: "easeOut" }}
          onClick={close}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-bg/92 p-4 will-change-[opacity] sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.label}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
            transition={{
              duration: reduced ? 0.12 : 0.24,
              ease: EASE_OUT_EXPO,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[700px] cursor-default flex-col items-center gap-3 will-change-transform"
          >
            {/* Stable image stage — fixed responsive height prevents jumps between differently-shaped slides */}
            <div className="relative flex h-[min(64dvh,470px)] w-full items-center justify-center overflow-hidden rounded-2xl border border-accent/30 bg-surface/60 shadow-2xl ring-1 ring-accent/15">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={`${index}-${active.src}`}
                  custom={direction}
                  variants={reduced ? undefined : slideVariants}
                  initial={reduced ? { opacity: 0 } : "enter"}
                  animate={reduced ? { opacity: 1 } : "center"}
                  exit={reduced ? { opacity: 0 } : "exit"}
                  transition={{
                    duration: reduced ? 0.12 : 0.26,
                    ease: EASE_OUT_EXPO,
                  }}
                  drag={total > 1 && !reduced ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleDragEnd}
                  className={`absolute inset-0 flex items-center justify-center p-2 will-change-transform sm:p-3 ${
                    total > 1 ? "cursor-grab active:cursor-grabbing" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveAsset(active.src)}
                    alt={active.caption ?? active.label}
                    draggable={false}
                    className="max-h-full max-w-full rounded-xl object-contain select-none"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-20 flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 transition-colors hover:bg-black/70 hover:text-white"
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
                    className="absolute top-1/2 left-3 z-20 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 transition-colors hover:bg-black/70 hover:text-white"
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
                    className="absolute top-1/2 right-3 z-20 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 transition-colors hover:bg-black/70 hover:text-white"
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

            {/* Smooth caption crossfade + clickable slide dots */}
            <div className="flex min-h-[46px] flex-col items-center gap-1.5 text-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${index}-${active.label}`}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="flex flex-col items-center gap-0.5"
                >
                  <p className="text-[13.5px] font-medium text-fg">
                    {active.label}
                    {total > 1 && (
                      <span className="ml-2 font-mono text-[11px] font-normal text-subtle">
                        {index + 1} / {total}
                      </span>
                    )}
                  </p>
                  {active.caption && (
                    <p className="max-w-[540px] text-[12.5px] text-muted">{active.caption}</p>
                  )}
                </motion.div>
              </AnimatePresence>

              {total > 1 && (
                <div className="flex items-center gap-1.5 pt-0.5" role="tablist" aria-label="Gallery slides">
                  {slides.map((s, i) => {
                    const isActive = i === index;
                    return (
                      <button
                        key={`${s.src}-${i}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Slide ${i + 1}: ${s.label}`}
                        onClick={() => goTo(i)}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                          isActive
                            ? "w-5 bg-accent"
                            : "w-1.5 bg-line hover:bg-subtle"
                        }`}
                      />
                    );
                  })}
                </div>
              )}

              <p className="pt-0.5 font-mono text-[10px] tracking-wide text-subtle/75">
                {total > 1 ? "esc to close · ← → to browse" : "esc or click outside to close"}
              </p>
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
 * - Preloads full-res images on hover/focus so opening & multi-slide switching are instant.
 * - Desktop (lg+): Floats cleanly in the open right margin directly beside its parent entry.
 * - Mobile / Tablet (< lg): Compact inline thumbnail chip with 0px horizontal overflow.
 */
export function EvidenceSideCard({ items }: { items: EvidenceItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  if (!items || items.length === 0) return null;

  const primary = items[0];
  const secondary = items[1];
  const extraCount = items.length - 1;

  const warmImages = () => {
    for (const item of items) {
      preloadImage(resolveAsset(item.src));
    }
  };

  const openGallery = (e: React.MouseEvent<HTMLButtonElement>) => {
    lastTriggerRef.current = e.currentTarget;
    warmImages();
    if (site.soundEffects) playSoftTick();
    setOpenIndex(0);
  };

  return (
    <>
      {/* Desktop (lg+): Right-margin editorial card / fanned print stack */}
      <div className="hidden lg:block lg:absolute lg:top-0.5 lg:left-[calc(100%+18px)] xl:left-[calc(100%+24px)] lg:z-10 lg:w-[98px]">
        <button
          type="button"
          onMouseEnter={warmImages}
          onFocus={warmImages}
          onPointerDown={() => {
            unlockAudio();
            warmImages();
          }}
          onClick={openGallery}
          title={`Click to inspect ${primary.label}`}
          aria-label={`View evidence: ${primary.label}${extraCount > 0 ? ` and ${extraCount} more` : ""}`}
          className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <div className="relative">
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

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line/90 bg-bg shadow-xs ring-1 ring-accent/20 transition-[transform,border-color,box-shadow] duration-200 group-hover:scale-[1.06] group-hover:border-accent/65 group-hover:shadow-md group-hover:ring-accent/45">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveAsset(primary.src)}
                alt={primary.caption ?? primary.label}
                loading="lazy"
                className="size-full object-cover"
              />
              {/* Subtle expand cue on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute top-1 right-1 flex size-4 items-center justify-center rounded bg-black/55 text-white/95 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              >
                <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M7.5 1.5H10.5V4.5M4.5 10.5H1.5V7.5M10.5 1.5L6.8 5.2M1.5 10.5L5.2 6.8" />
                </svg>
              </span>
              {extraCount > 0 && (
                <span className="absolute right-1 bottom-1 rounded bg-black/65 px-1 py-px font-mono text-[9px] leading-tight text-white/95">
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
          onTouchStart={warmImages}
          onPointerDown={() => {
            unlockAudio();
            warmImages();
          }}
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
