import type { BadgeColor } from "@content/schema";

const gradients: Record<BadgeColor, string> = {
  indigo: "from-indigo-400 to-indigo-700",
  green: "from-green-400 to-green-700",
  amber: "from-amber-300 to-amber-600",
  rose: "from-rose-400 to-rose-700",
  sky: "from-sky-400 to-sky-700",
  violet: "from-violet-400 to-violet-700",
};

export function AppBadge({
  letter,
  color,
  logo,
}: {
  letter: string;
  color: BadgeColor;
  logo?: string;
}) {
  if (logo) {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const src = logo.startsWith("/") && basePath ? `${basePath}${logo}` : logo;
    const isSvg = logo.endsWith(".svg");
    return (
      <span
        aria-hidden
        className={
          isSvg
            ? "inline-flex size-[20px] shrink-0 items-center justify-center overflow-hidden rounded-[5px] shadow-[0_1px_2px_rgba(0,0,0,0.22)]"
            : "inline-flex size-[20px] shrink-0 items-center justify-center overflow-hidden rounded-[5px] border border-black/10 bg-white/95 p-[1.5px] shadow-[0_1px_2px_rgba(0,0,0,0.16)]"
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={20} height={20} className="size-full object-contain" />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={`inline-flex size-[18px] shrink-0 items-center justify-center rounded-[5px] bg-gradient-to-b ${gradients[color]} text-[10px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1.5px_0_rgba(0,0,0,0.28),0_1px_2px_rgba(0,0,0,0.25)]`}
    >
      {letter}
    </span>
  );
}
