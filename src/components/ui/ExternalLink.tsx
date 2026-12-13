"use client";

import { Book, Download, Globe, Mail, Rocket, Send } from "jiggicons-react";
import type { SocialIcon } from "@content/schema";
import { cn } from "@/lib/cn";

const socialIconMap = {
  globe: Globe,
  rocket: Rocket,
  download: Download,
  mail: Mail,
  send: Send,
  book: Book,
} as const;

type Props = {
  href: string;
  external?: boolean;
  tooltip?: string;
  icon?: SocialIcon;
  className?: string;
  children: React.ReactNode;
};

export function ExternalLink({
  href,
  external = true,
  tooltip,
  icon,
  className,
  children,
}: Props) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const resolvedHref = href.startsWith("/") && basePath ? `${basePath}${href}` : href;
  const Icon = icon ? socialIconMap[icon] : null;

  return (
    <a
      href={resolvedHref}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group relative inline-flex items-center gap-1 underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:text-accent",
        className,
      )}
    >
      {Icon && <Icon variant="duotone" size={14} animate="hover" className="shrink-0" />}
      <span>{children}</span>
      {tooltip && (
        <span
          role="tooltip"
          className="pointer-events-none absolute top-full left-1/2 z-30 mt-1.5 -translate-x-1/2 translate-y-1 rounded-md bg-accent px-2 py-0.5 text-[11px] whitespace-nowrap text-bg no-underline shadow-sm opacity-0 transition-[opacity,transform] duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          {tooltip}
        </span>
      )}
    </a>
  );
}
