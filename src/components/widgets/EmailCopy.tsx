"use client";

import { useState } from "react";
import { Mail, Saved } from "jiggicons-react";

export function EmailCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={email}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 text-[13px] font-medium text-fg transition-colors hover:border-accent/50 hover:text-accent"
    >
      {copied ? (
        <Saved variant="duotone" size={15} animate="mount" className="text-accent" />
      ) : (
        <Mail variant="duotone" size={15} animate="hover" className="text-subtle" />
      )}
      <span>{copied ? "Email copied" : "Copy email"}</span>
    </button>
  );
}
