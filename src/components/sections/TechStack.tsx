"use client";

import { useContent } from "@/components/i18n/ContentProvider";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";

export function TechStack() {
  const { language, skillCategories, ui } = useContent();

  return (
    <FadeInSection id="skills" className="py-24">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <SectionHeader title={ui.skills.title} kanji={ui.skills.accent} />
        <div className="flex flex-col gap-10">
          {skillCategories.map((category, idx) => {
            const direction = idx % 2 === 0 ? "left" : "right";
            return (
              <div key={category.slug} data-testid="skill-category">
                <div className="mb-4 flex items-baseline gap-3 px-1">
                  <h3 className="text-lg font-semibold text-[var(--color-text)]">
                    {category.label}
                  </h3>
                  <span
                    aria-hidden
                    lang={language.accentLang}
                    className="font-[var(--font-jp)] text-sm text-[var(--color-accent-purple)]/80"
                  >
                    {category.kanji}
                  </span>
                </div>
                <InfiniteMarquee direction={direction} speedSeconds={28}>
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      data-testid="skill-item"
                      className="flex shrink-0 items-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent-cyan)] hover:shadow-[0_0_16px_-4px_var(--color-accent-cyan)]"
                    >
                      <span
                        aria-hidden
                        className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-[var(--color-accent-purple)]/10 font-[var(--font-mono)] text-[10px] uppercase text-[var(--color-accent-purple)]"
                      >
                        {skill.name.slice(0, 2)}
                      </span>
                      <span className="whitespace-nowrap">{skill.name}</span>
                    </div>
                  ))}
                </InfiniteMarquee>
              </div>
            );
          })}
        </div>
      </div>
    </FadeInSection>
  );
}
