"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useContent } from "@/components/i18n/ContentProvider";
import type { Achievement } from "@/data/achievements";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlowCard } from "@/components/ui/GlowCard";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/fill";

function Lightbox({
  item,
  onClose,
}: {
  item: Achievement;
  onClose: () => void;
}) {
  const text = useContent().ui.achievements;
  const closeRef = useRef<HTMLButtonElement>(null);
  const name = fill(item.isResult ? text.result : text.certificate, {
    title: item.title,
  });

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={name}
      data-testid="certificate-lightbox"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-0 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={item.isResult ? text.closeResult : text.close}
        className="absolute end-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition hover:border-[var(--color-accent-pink)] hover:text-[var(--color-accent-pink)]"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
      <m.div
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.96 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex max-h-full max-w-full items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={item.image}
          alt={`${item.isResult ? name : item.title} — ${item.issuer}`}
          width={1600}
          height={1100}
          sizes="100vw"
          priority
          className="h-auto max-h-screen w-full max-w-[1600px] object-contain md:max-h-[90vh] md:w-auto md:rounded-lg"
        />
      </m.div>
    </m.div>
  );
}

export function Achievements() {
  const { achievements, language, ui } = useContent();
  const text = ui.achievements;
  const [active, setActive] = useState<Achievement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <FadeInSection id="achievements" className="py-24">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <SectionHeader title={text.title} kanji={text.accent} />
        <InfiniteMarquee
          direction={language.dir === "rtl" ? "right" : "left"}
          speedSeconds={48}
          bend={16}
          arrows={{ previous: text.previous, next: text.next }}
          held={active !== null}
        >
          {(copy) =>
            achievements.map((item) => (
              <div key={item.title} className="w-[min(74vw,22rem)] shrink-0">
              <GlowCard
              data-testid="achievement-card"
              className="flex h-full flex-col overflow-hidden p-0"
            >
              <button
                type="button"
                tabIndex={copy > 0 ? -1 : undefined}
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setActive(item);
                }}
                aria-haspopup="dialog"
                aria-label={fill(item.isResult ? text.viewResult : text.view, {
                  title: item.title,
                })}
                className="flex w-full flex-1 cursor-zoom-in flex-col gap-4 p-6 text-start focus-visible:outline-none"
              >
                <div className="relative -mx-6 -mt-6 aspect-[16/11] overflow-hidden rounded-t-xl border-b border-[var(--color-border)] bg-[var(--color-bg-navy)]">
                  <Image
                    src={item.image}
                    alt={fill(
                      item.isResult ? text.previewResult : text.preview,
                      { title: item.title },
                    )}
                    fill
                    sizes="(max-width: 480px) 74vw, 352px"
                    className={cn(
                      "transition-transform duration-300 group-hover:scale-[1.03]",
                      item.isResult ? "object-contain p-3" : "object-cover",
                    )}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="text-lg font-bold text-[var(--color-text)]">
                    <bdi>{item.title}</bdi>
                  </h3>
                  {item.score ? (
                    <p className="font-[var(--font-mono)] text-3xl font-bold text-[var(--color-accent-cyan)]">
                      {item.score}
                    </p>
                  ) : null}
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {item.issuer}
                  </p>
                  {item.description ? (
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {item.description}
                    </p>
                  ) : null}
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-[var(--color-border)] text-[var(--color-text-muted)]">
                      {item.date}
                    </span>
                    {item.highlight ? (
                      <span className="inline-flex items-center rounded-full bg-[color-mix(in_oklab,var(--color-accent-pink)_12%,transparent)] px-2 py-0.5 text-xs font-medium text-[var(--color-accent-pink)] ring-1 ring-[var(--color-accent-pink)]/30">
                        {item.highlight}
                      </span>
                    ) : null}
                  </div>
                </div>
              </button>
              {item.links ? (
                <div className="flex flex-wrap gap-2 px-6 pb-6">
                  {item.links.map((link) => (
                    <a
                      key={link.href}
                      tabIndex={copy > 0 ? -1 : undefined}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="achievement-link"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-accent-pink)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </GlowCard>
              </div>
            ))
          }
        </InfiniteMarquee>
      </div>

      <AnimatePresence>
        {active ? <Lightbox key={active.image} item={active} onClose={close} /> : null}
      </AnimatePresence>
    </FadeInSection>
  );
}
