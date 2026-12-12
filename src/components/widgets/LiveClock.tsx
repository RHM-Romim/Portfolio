"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

function RollingChar({ char }: { char: string }) {
  const reduced = useReducedMotion();
  const isDigit = /\d/.test(char);

  if (!isDigit || reduced) {
    return <span>{char}</span>;
  }

  return (
    <span className="relative inline-flex h-[1.25em] w-[0.62em] justify-center overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={char}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center"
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

  if (!note) {
    return (
      <span className="inline-flex items-baseline text-subtle tabular-nums">
        {location} |&nbsp;
        {chars.map((c, i) => (
          <RollingChar key={i} char={c} />
        ))}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setShowNote((v) => !v)}
      title="Click for a note"
      className="cursor-pointer text-right transition-colors hover:text-accent"
    >
      {showNote ? (
        <span className="font-notes text-[15px] text-accent">{note}</span>
      ) : (
        <span className="inline-flex items-baseline text-subtle tabular-nums">
          {location} |&nbsp;
          {chars.map((c, i) => (
            <RollingChar key={i} char={c} />
          ))}
        </span>
      )}
    </button>
  );
}
