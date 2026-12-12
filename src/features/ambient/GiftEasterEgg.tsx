"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Confetti, Gift } from "jiggicons-react";
import { useSeason } from "@/features/seasons/SeasonProvider";

const particles = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  return {
    dx: Math.cos(angle) * (24 + (i % 3) * 10),
    dy: Math.sin(angle) * (24 + (i % 3) * 10),
    color: i % 2 === 0 ? "#fbbf24" : "#fda4af",
  };
});

/** Bottom row: subtle Bangladesh season label on left + interactive gift easter egg on right. */
export function GiftEasterEgg({ message }: { message: string }) {
  const [opened, setOpened] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const reduced = useReducedMotion();
  const { meta, respectful } = useSeason();

  function handleOpen() {
    setOpened(true);
    setBurstKey((k) => k + 1);
  }

  return (
    <div className="mt-2 flex items-center justify-between gap-4 select-none">
      <span className="font-notes text-[14px] text-subtle">
        {meta.nameEn.toLowerCase()} · {meta.nameBn} in rajshahi
      </span>

      {!respectful && (
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end">
            <span
              className={`font-notes text-[15px] leading-none transition-colors ${
                opened ? "text-accent" : "text-subtle"
              }`}
            >
              {opened ? message : "open gift"}
            </span>
            {opened ? (
              <svg width="96" height="8" viewBox="0 0 96 8" fill="none" className="mt-0.5 text-accent">
                <path
                  d="M2 5 Q48 1 94 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                width="30"
                height="14"
                viewBox="0 0 30 14"
                fill="none"
                className="mt-0.5 mr-1 text-subtle/80"
              >
                <path
                  d="M2 3 C12 2, 20 5, 27 10"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <path
                  d="M22 10 L27.5 10.5 L26 5.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>

          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open gift"
            className="group relative flex size-10 cursor-pointer items-center justify-center rounded-xl border border-line/70 bg-bg/80 transition-transform duration-150 hover:scale-105 hover:border-accent"
          >
            {opened ? (
              <Confetti variant="duotone" size={22} animate="mount" className="text-accent" />
            ) : (
              <Gift variant="duotone" size={22} animate="hover" className="text-accent" />
            )}

            {burstKey > 0 && !reduced && (
              <span key={burstKey} aria-hidden className="pointer-events-none absolute inset-0">
                {particles.map((p, i) => (
                  <motion.span
                    key={i}
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{ x: p.dx, y: p.dy, scale: 0, opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    style={{ backgroundColor: p.color }}
                    className="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  />
                ))}
              </span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
