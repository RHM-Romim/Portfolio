"use client";

import { useState } from "react";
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
      className="cursor-pointer text-left underline decoration-line underline-offset-4 transition-colors hover:text-accent"
    >
      {email}
      {copied && <HandNote className="ml-2 no-underline">copied :)</HandNote>}
    </button>
  );
}
