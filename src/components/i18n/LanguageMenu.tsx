"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { MouseEvent } from "react";
import Image from "next/image";
import { Check, Globe } from "lucide-react";
import { useContent } from "@/components/i18n/ContentProvider";
import { rememberLanguage } from "@/components/i18n/languageChoice";
import { cn } from "@/lib/cn";

type LanguageMenuProps = {
  /** Section being read, so the other language opens at the same one. */
  section: string | null;
};

/** Globe button with the languages as plain links, so they work without JS. */
export function LanguageMenu({ section }: LanguageMenuProps) {
  const { language, languages, ui } = useContent();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const [first] = languages;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function choose(event: MouseEvent<HTMLAnchorElement>, code: string) {
    rememberLanguage(code);
    if (code !== language.code) return;
    // Already here: just close the menu.
    event.preventDefault();
    setOpen(false);
    buttonRef.current?.focus();
  }

  const hash = section && section !== "home" ? `#${section}` : "";

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${ui.nav.language}: ${language.label}`}
        title={ui.nav.language}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        // The pseudo-element makes the touch area 44px, as on the theme button.
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text)] after:absolute after:-inset-1.5 after:content-[''] hover:border-[var(--color-accent-pink)] hover:text-[var(--color-accent-pink)]"
      >
        <Globe className="h-4 w-4" aria-hidden />
      </button>
      <ul
        id={listId}
        hidden={!open}
        className="system-text absolute end-0 top-full mt-3 max-h-[calc(100dvh-5rem-var(--tab-bar-space))] w-44 overflow-y-auto overscroll-contain rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-1.5 shadow-xl"
      >
        {languages.map(({ code, htmlLang, label, flag }) => {
          const current = code === language.code;
          return (
            <li key={code}>
              <a
                href={(code === first?.code ? "/" : `/${code}`) + hash}
                lang={htmlLang}
                hrefLang={htmlLang}
                aria-current={current ? "true" : undefined}
                onClick={(event) => choose(event, code)}
                className={cn(
                  "flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-sm text-[var(--color-text)] hover:bg-[var(--color-border)]/40",
                  current && "font-semibold",
                )}
              >
                <span className="flex items-center gap-3">
                  <Image
                    src={`/flags/${flag}.svg`}
                    alt=""
                    width={24}
                    height={16}
                    className="h-4 w-6 rounded-[3px] ring-1 ring-[var(--color-border)]"
                  />
                  {label}
                </span>
                {current ? (
                  <Check
                    className="h-4 w-4 text-[var(--color-accent-pink)]"
                    aria-hidden
                  />
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
