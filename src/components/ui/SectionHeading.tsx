import { HandNote } from "./HandNote";

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2">
      <HandNote className="text-[15px]">{children}</HandNote>
    </h2>
  );
}
