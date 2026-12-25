"use client";

import { useState } from "react";
import { Check, Copy, Mail, MailOpen } from "lucide-react";
import { useContent } from "@/components/i18n/ContentProvider";
import { GlowCard } from "@/components/ui/GlowCard";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // The clipboard API needs https. This older way also works without it.
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

/** The whole card opens the visitor's mail app; the button copies the address. */
export function EmailCard({ email }: { email: string }) {
  const text = useContent().ui.contact;
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    if (!(await copyText(email))) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <GlowCard className="flex items-center gap-2 px-2.5 py-3.5 sm:gap-3 sm:p-5">
      <span className="mail-tile shrink-0" aria-hidden>
        <span className="mail-tile-inner">
          <Mail className="mail-tile-face h-5 w-5" />
          <MailOpen className="mail-tile-face mail-tile-back h-5 w-5" />
        </span>
      </span>
      <a
        href={`mailto:${email}`}
        dir="ltr"
        className="min-w-0 flex-1 text-xs rtl:text-right tracking-tight text-[var(--color-text)] [overflow-wrap:anywhere] after:absolute after:inset-0 after:rounded-xl group-hover:text-[var(--color-accent-pink)] min-[375px]:text-[13px] sm:text-base sm:tracking-normal"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? text.emailCopied : text.copyEmail}
        title={copied ? text.emailCopied : text.copyEmail}
        className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent-cyan)] hover:text-[var(--color-accent-cyan)]"
      >
        {copied ? (
          <Check className="h-4 w-4 text-[var(--color-accent-cyan)]" aria-hidden />
        ) : (
          <Copy className="h-4 w-4" aria-hidden />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? text.emailCopied : ""}
      </span>
    </GlowCard>
  );
}
