import type { Metadata } from "next";
import { profile } from "@content";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume & CV of ${profile.firstName} (${profile.name}) — ${profile.role} based in ${profile.location}.`,
  alternates: { canonical: "/resume/" },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
