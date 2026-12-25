"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { useContent } from "@/components/i18n/ContentProvider";
import { cn } from "@/lib/cn";

export function SectionHeader({
  title,
  kanji,
  shine = false,
  className,
}: {
  title: string;
  kanji?: string;
  /** Lets a light pass over the kanji once, when it comes into view. */
  shine?: boolean;
  className?: string;
}) {
  const { language } = useContent();
  const [seen, setSeen] = useState(false);

  return (
    <div className={cn("relative mb-10", className)}>
      {kanji ? (
        <m.span
          aria-hidden
          lang={language.accentLang}
          onViewportEnter={shine ? () => setSeen(true) : undefined}
          viewport={{ once: true, amount: "all" }}
          className={cn(
            "absolute -top-4 end-0 font-[var(--font-jp)] text-6xl md:text-7xl leading-none text-[var(--color-accent-purple)]/15 select-none pointer-events-none",
            seen && "kanji-shine",
          )}
        >
          {kanji}
        </m.span>
      ) : null}
      <h2 className="relative text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-text)]">
        {title}
      </h2>
      <div className="mt-3 h-px w-16 bg-gradient-to-r rtl:bg-gradient-to-l from-[var(--color-accent-pink)] to-transparent" />
    </div>
  );
}
