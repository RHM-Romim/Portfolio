"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mail, Saved } from "jiggicons-react";
import { site } from "@content/site";
import { HandNote } from "@/components/ui/HandNote";
import { playSoftConfirm } from "@/lib/sound";

export function EmailCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      if (site.soundEffects) playSoftConfirm();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
      <button
        type="button"
        onClick={copy}
        className="group inline-flex max-w-full cursor-pointer items-center gap-1.5 text-left transition-colors duration-150 hover:text-accent"
      >
        {copied ? (
          <Saved variant="duotone" size={15} animate="mount" className="shrink-0 text-accent" />
        ) : (
          <Mail
            variant="duotone"
            size={15}
            animate="hover"
            className="shrink-0 text-subtle group-hover:text-accent"
          />
        )}
        <span className="truncate text-[13px] underline decoration-line underline-offset-4 transition-colors group-hover:decoration-accent sm:text-[14px]">
          {email}
        </span>
      </button>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85, x: -4 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, x: -2 }}
            transition={{ type: "spring", stiffness: 460, damping: 28 }}
          >
            <HandNote className="text-[14px] whitespace-nowrap text-accent">copied</HandNote>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
