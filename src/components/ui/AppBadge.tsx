import type { BadgeColor } from "@content/schema";

const gradients: Record<BadgeColor, string> = {
  indigo: "from-indigo-400 to-indigo-700",
  green: "from-green-400 to-green-700",
  amber: "from-amber-300 to-amber-600",
  rose: "from-rose-400 to-rose-700",
  sky: "from-sky-400 to-sky-700",
  violet: "from-violet-400 to-violet-700",
};

export function AppBadge({ letter, color }: { letter: string; color: BadgeColor }) {
  return (
    <span
      aria-hidden
      className={`inline-flex size-[18px] shrink-0 items-center justify-center rounded-[5px] bg-gradient-to-b ${gradients[color]} text-[10px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1.5px_0_rgba(0,0,0,0.28),0_1px_2px_rgba(0,0,0,0.25)]`}
    >
      {letter}
    </span>
  );
}
