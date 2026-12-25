"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { smoothScrollTo } from "@/lib/scroll";
import { useScrollSpy } from "@/lib/useScrollSpy";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileTabBar } from "@/components/layout/MobileTabBar";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "systems", label: "Systems" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "achievements", label: "Achievements" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const sectionIds = useMemo(() => LINKS.map((l) => l.id), []);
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
      <nav
        aria-label="Primary"
        className={
          "side-safe fixed inset-x-0 top-0 z-40 transition-colors " +
          (scrolled
            ? "border-b border-[var(--color-border)] bg-[var(--color-bg-navy)]/80 backdrop-blur"
            : "bg-transparent")
        }
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-3 md:px-10">
          <a
            href="#home"
            onClick={(e) => onNavClick(e, "home")}
            aria-label="Muhammad Qasim — home"
            className="flex items-center gap-2.5 font-[var(--font-mono)] text-sm text-[var(--color-text)] hover:text-[var(--color-accent-pink)]"
          >
            <Image
              src="/icon-192.png"
              alt=""
              width={32}
              height={32}
              priority
              className="h-8 w-8 rounded-md ring-1 ring-[var(--color-border)]"
            />
            <span>&lt;Muhammad Qasim /&gt;</span>
          </a>

          <ul className="hidden items-center gap-6 md:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  onClick={(e) => onNavClick(e, link.id)}
                  className={
                    "text-sm transition-colors " +
                    (active === link.id
                      ? "text-[var(--color-accent-pink)]"
                      : "text-[var(--color-text)] hover:text-[var(--color-accent-pink)]")
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />
        </div>
      </nav>

      <MobileTabBar active={active} onNavigate={onNavClick} />
    </>
  );
}
