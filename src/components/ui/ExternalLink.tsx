import { cn } from "@/lib/cn";

type Props = {
  href: string;
  external?: boolean;
  tooltip?: string;
  className?: string;
  children: React.ReactNode;
};

export function ExternalLink({ href, external = true, tooltip, className, children }: Props) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const resolvedHref = href.startsWith("/") && basePath ? `${basePath}${href}` : href;

  return (
    <a
      href={resolvedHref}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group relative underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:text-accent",
        className,
      )}
    >
      {children}
      {tooltip && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded-md bg-accent px-2 py-0.5 text-xs whitespace-nowrap text-bg no-underline opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {tooltip}
        </span>
      )}
    </a>
  );
}
