"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { smoothScrollTo } from "@/lib/scroll";
import { useScrollSpy } from "@/lib/useScrollSpy";
import { useContent } from "@/components/i18n/ContentProvider";
import { LanguageMenu } from "@/components/i18n/LanguageMenu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileTabBar } from "@/components/layout/MobileTabBar";

const SECTIONS = [
  "home",
  "systems",
  "skills",
  "about",
  "achievements",
  "faq",
  "contact",
] as const;

export function Navbar() {
  const { nav } = useContent().ui;
  const sectionIds = useMemo(() => [...SECTIONS], []);
  const active = useScrollSpy(sectionIds);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function onNavClick(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    smoothScrollTo(id, 72);
  }

  return (
    <>
      <header
        className={
          "side-safe fixed inset-x-0 top-0 z-40 transition-colors " +
          (scrolled
            ? "border-b border-[var(--color-border)] bg-[var(--color-bg-navy)]/80 backdrop-blur"
            : "bg-transparent")
        }
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-3 md:px-10">
          <nav
            aria-label={nav.primaryLabel}
            className="flex flex-1 items-center justify-between gap-4"
          >
            <a
              href="#home"
              onClick={(e) => onNavClick(e, "home")}
              aria-label={nav.homeLink}
              className="flex items-center gap-2.5 font-[var(--font-mono)] text-sm max-[359px]:gap-1.5 max-[359px]:text-xs text-[var(--color-text)] hover:text-[var(--color-accent-pink)]"
            >
              <Image
                src="/icon-192.png"
                alt=""
                width={32}
                height={32}
                priority
                className="h-8 w-8 rounded-md ring-1 ring-[var(--color-border)]"
              />
              <span dir="ltr" className="whitespace-nowrap md:max-lg:hidden">&lt;Muhammad Qasim /&gt;</span>
            </a>

            <ul className="mx-auto hidden items-center gap-4 whitespace-nowrap md:flex lg:gap-6">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    onClick={(e) => onNavClick(e, id)}
                    className={
                      "text-sm transition-colors " +
                      (active === id
                        ? "text-[var(--color-accent-pink)]"
                        : "text-[var(--color-text)] hover:text-[var(--color-accent-pink)]")
                    }
                  >
                    {nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageMenu section={active} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <MobileTabBar active={active} onNavigate={onNavClick} />
    </>
  );
}
