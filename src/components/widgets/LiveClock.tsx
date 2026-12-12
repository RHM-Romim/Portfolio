"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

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
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center leading-none"
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Crisp monospace live clock for Asia/Dhaka. */
export function LiveClock({
  location,
  timeZone,
}: {
  location: string;
  timeZone: string;
}) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()).toUpperCase());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  const chars = (time || "--:-- --").split("");

  return (
    <span className="inline-flex items-center font-mono text-[12px] tracking-wide text-subtle tabular-nums whitespace-nowrap">
      <span>{location}</span>
      <span className="mx-2 opacity-40">/</span>
      <span className="inline-flex items-center">
        {chars.map((c, i) => (
          <RollingChar key={i} char={c} />
        ))}
      </span>
    </span>
  );
}
