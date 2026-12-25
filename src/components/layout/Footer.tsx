"use client";

import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { useContent } from "@/components/i18n/ContentProvider";

const SECTIONS = [
  "home",
  "systems",
  "skills",
  "about",
  "achievements",
  "faq",
  "contact",
] as const;

const PLATFORM_ICON: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: Github,
  linkedin: Linkedin,
  x: Twitter,
  email: Mail,
};

export function Footer() {
  const { personal, ui } = useContent();

  return (
    <footer
      role="contentinfo"
      className="mt-24 border-t pb-[var(--tab-bar-space)] border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)]"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              MUHAMMAD QASIM
            </h2>
            <p
              lang="ja"
              className="font-[var(--font-jp)] text-lg text-[var(--color-text-muted)]">
              {personal.japaneseName}
            </p>
            <p className="max-w-md text-sm text-[var(--color-text-muted)]">
              {personal.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <nav aria-label={ui.nav.footerLabel}>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {SECTIONS.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="text-[var(--color-text)] hover:text-[var(--color-accent-pink)]"
                    >
                      {ui.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex gap-3">
              {personal.socials.map((s) => {
                const Icon = PLATFORM_ICON[s.platform] ?? Mail;
                const isPlaceholder = s.href === "#";
                return (
                  <a
                    key={s.platform}
                    href={s.href}
                    target={isPlaceholder ? undefined : "_blank"}
                    rel={isPlaceholder ? undefined : "noopener noreferrer"}
                    aria-disabled={isPlaceholder || undefined}
                    data-placeholder={isPlaceholder ? "true" : undefined}
                    title={isPlaceholder ? ui.contact.comingSoon : s.label}
                    onClick={(event) => {
                      if (isPlaceholder) event.preventDefault();
                    }}
                    className={
                      "inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] " +
                      (isPlaceholder
                        ? "cursor-not-allowed text-[var(--color-text-muted)] opacity-60"
                        : "text-[var(--color-text)] hover:border-[var(--color-accent-pink)] hover:text-[var(--color-accent-pink)]")
                    }
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    <span className="sr-only">{s.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <blockquote className="mt-12 border-l-2 border-[var(--color-accent-pink)] pl-4 text-sm italic text-[var(--color-text)]">
          &ldquo;{personal.quote.text}&rdquo;
          <cite className="mt-1 block not-italic text-xs text-[var(--color-text-muted)]">
            — {personal.quote.attribution}
          </cite>
        </blockquote>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-muted)] md:flex-row md:items-center md:justify-between">
          <span>{personal.copyright}</span>
          <span>
            {ui.footer.note}
          </span>
        </div>
      </div>
    </footer>
  );
}
