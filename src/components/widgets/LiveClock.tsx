"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSeason } from "@/features/seasons/SeasonProvider";

function RollingChar({ char }: { char: string }) {
  const reduced = useReducedMotion();
  const isDigit = /\d/.test(char);

  if (!isDigit || reduced) {
    return <span className="leading-none">{char}</span>;
  }

  return (
    <span className="relative inline-flex h-[1.15em] w-[0.62em] items-center justify-center overflow-hidden leading-none">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={char}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center leading-none"
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Rolling-digit live clock + click-to-toggle playful location note (bidyut.cc style). */
export function LiveClock({
  location,
  timeZone,
  note,
}: {
  location: string;
  timeZone: string;
  note?: string;
}) {
  const [time, setTime] = useState("");
  const [showNote, setShowNote] = useState(false);
  const { meta, weather } = useSeason();
  const displayNote = weather
    ? `${weather.tempC}°c · ${weather.condition} · ${meta.nameEn.toLowerCase()}`
    : meta.note || note;

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()).toLowerCase());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  const chars = (time || "--:-- --").split("");

  const clockEl = (
    <span className="inline-flex items-center text-[13px] leading-none text-subtle tabular-nums whitespace-nowrap">
      <span>{location}</span>
      <span className="mx-1.5 opacity-50">|</span>
      <span className="inline-flex items-center">
        {chars.map((c, i) => (
          <RollingChar key={i} char={c} />
        ))}
      </span>
    </span>
  );

  if (!displayNote) return clockEl;

  return (
    <button
      type="button"
      onClick={() => setShowNote((v) => !v)}
      title="Click for seasonal note"
      className="inline-flex cursor-pointer items-center text-right transition-colors hover:text-accent"
    >
      {showNote ? (
        <span className="font-notes text-[15px] leading-none text-accent">{displayNote}</span>
      ) : (
        clockEl
      )}
    </button>
  );
}
