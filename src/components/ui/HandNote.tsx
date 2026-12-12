import { cn } from "@/lib/cn";

export function HandNote({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("font-notes text-[13px] text-subtle", className)}>{children}</span>
  );
}
