"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@content/site";
import { lockBodyScroll, preloadImage } from "@/lib/lightbox";
import { playSoftTick, unlockAudio } from "@/lib/sound";

interface AvatarLightboxProps {
  src: string;
  fullSrc?: string;
  name: string;
  role: string;
  location: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AvatarLightbox({ src, fullSrc, name, role, location }: AvatarLightboxProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const modalSrc = fullSrc || src;

  const warmPortrait = useCallback(() => {
    preloadImage(modalSrc);
  }, [modalSrc]);

  const handleOpen = useCallback(() => {
    warmPortrait();
    if (site.soundEffects) playSoftTick();
    setOpen(true);
  }, [warmPortrait]);

  const handleClose = useCallback(() => {
    if (site.soundEffects) playSoftTick();
    setOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!open) return;

    const unlockScroll = lockBodyScroll();
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, handleClose]);

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        onMouseEnter={warmPortrait}
        onFocus={warmPortrait}
        onPointerDown={() => {
          unlockAudio();
          warmPortrait();
        }}
        onClick={handleOpen}
        whileHover={prefersReduced ? undefined : { scale: 1.25 }}
        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        aria-label={`View portrait photo of ${name}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="group relative z-10 mt-0.5 size-[50px] shrink-0 cursor-zoom-in rounded-xl border-[1.5px] border-accent/55 bg-bg p-[2px] shadow-xs transition-[border-color,box-shadow] duration-200 hover:z-20 hover:border-accent/90 hover:shadow-[0_8px_20px_-6px_color-mix(in_srgb,var(--accent)_45%,transparent)] focus-visible:z-20 sm:mt-0"
      >
        <span className="block size-full overflow-hidden rounded-[9px] bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={name}
            width={48}
            height={48}
            className="size-full object-cover object-top"
          />
        </span>
      </motion.button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="avatar-lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0.1 : 0.2, ease: "easeOut" }}
                onClick={handleClose}
                className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-bg/92 p-6 will-change-[opacity]"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Portrait of ${name}`}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
                  transition={{
                    duration: prefersReduced ? 0.12 : 0.24,
                    ease: EASE_OUT_EXPO,
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex w-full max-w-[332px] cursor-default flex-col items-center gap-3.5 will-change-transform"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-accent/35 bg-surface shadow-2xl ring-1 ring-accent/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={modalSrc}
                      alt={name}
                      width={640}
                      height={640}
                      onClick={handleClose}
                      className="size-full cursor-zoom-out object-cover"
                    />
                    <button
                      ref={closeBtnRef}
                      type="button"
                      onClick={handleClose}
                      aria-label="Close portrait preview"
                      className="absolute top-2.5 right-2.5 flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 transition-colors hover:bg-black/70 hover:text-white"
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
                  </div>

                  <div className="text-center">
                    <p className="text-[14px] font-medium text-fg">{name}</p>
                    <p className="text-[12.5px] text-muted">
                      {role} · {location}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
