"use client";

import { useState } from "react";
import { Mail, Saved } from "jiggicons-react";
import { HandNote } from "@/components/ui/HandNote";

export function EmailCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex cursor-pointer items-center gap-1.5 text-left underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
    >
      {copied ? (
        <Saved variant="duotone" size={15} animate="mount" className="shrink-0 text-accent" />
      ) : (
        <Mail variant="duotone" size={15} animate="hover" className="shrink-0 text-subtle group-hover:text-accent" />
      )}
      <span className="break-all">{email}</span>
      {copied && <HandNote className="ml-1 text-[15px] no-underline">copied :)</HandNote>}
    </button>
  );
}
