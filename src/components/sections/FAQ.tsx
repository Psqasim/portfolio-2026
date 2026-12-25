"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useContent } from "@/components/i18n/ContentProvider";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FAQ() {
  const { faqs, ui } = useContent();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <FadeInSection id="faq" className="py-24">
      <div className="mx-auto w-full max-w-3xl px-6 md:px-10">
        <SectionHeader title={ui.faq.title} kanji={ui.faq.accent} />
        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <div
                key={item.question}
                data-testid="faq-item"
                className={
                  "rounded-xl border bg-[var(--color-card)] transition-colors " +
                  (open
                    ? "border-[var(--color-accent-pink)]"
                    : "border-[var(--color-border)] hover:border-[var(--color-accent-pink)]")
                }
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-start text-base font-semibold text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-pink)]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden
                      className={
                        "h-5 w-5 shrink-0 text-[var(--color-accent-pink)] transition-transform duration-300 " +
                        (open ? "rotate-180" : "rotate-0")
                      }
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open ? (
                    <m.div
                      key="panel"
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {item.answer}
                      </p>
                    </m.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </FadeInSection>
  );
}
