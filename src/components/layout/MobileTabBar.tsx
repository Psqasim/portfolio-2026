"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import {
  CircleHelp,
  Ellipsis,
  House,
  Layers,
  Mail,
  Trophy,
  User,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { useContent } from "@/components/i18n/ContentProvider";
import { cn } from "@/lib/cn";
import type { UiText } from "@/data/locales/types";
import { useKeyboardOpen } from "@/components/layout/useKeyboardOpen";

type NavItem = { id: keyof UiText["nav"]; icon: LucideIcon };

const TABS: NavItem[] = [
  { id: "home", icon: House },
  { id: "systems", icon: Layers },
  { id: "about", icon: User },
  { id: "contact", icon: Mail },
];

const MORE: NavItem[] = [
  { id: "skills", icon: Wrench },
  { id: "achievements", icon: Trophy },
  { id: "faq", icon: CircleHelp },
];

type MobileTabBarProps = {
  active: string | null;
  onNavigate: (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => void;
};

/**
 * Bottom navigation below the `md` breakpoint. globals.css hides it while the
 * chat or the on-screen keyboard is open (see .tab-bar).
 */
export function MobileTabBar({
  active: current,
  onNavigate,
}: MobileTabBarProps) {
  const { nav } = useContent().ui;
  const sheetRef = useRef<HTMLDialogElement>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  useKeyboardOpen();

  // The sheet belongs to the phone layout: close it if the screen gets wide.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => {
      if (desktop.matches) sheetRef.current?.close();
    };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const moreActive = MORE.some((item) => item.id === current);

  function openSheet() {
    sheetRef.current?.showModal();
    setSheetOpen(true);
  }

  function navigate(event: ReactMouseEvent<HTMLAnchorElement>, id: string) {
    sheetRef.current?.close();
    onNavigate(event, id);
    // Continue from the section, as a normal in-page link would.
    const section = document.getElementById(id);
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  }

  return (
    <>
      <nav
        aria-label={nav.sectionsLabel}
        data-testid="mobile-tab-bar"
        className="tab-bar fixed z-40 rounded-[28px] border border-[var(--color-border)] bg-[var(--color-card)]/80 shadow-lg shadow-[var(--color-accent-purple)]/15 backdrop-blur-xl md:hidden"
      >
        <ul className="flex h-full items-stretch px-1.5">
          {TABS.map((tab) => (
            <li key={tab.id} className="min-w-0 flex-1">
              <a
                href={`#${tab.id}`}
                aria-current={current === tab.id ? "true" : undefined}
                onClick={(event) => navigate(event, tab.id)}
                className={tabClass(current === tab.id)}
              >
                <TabFace
                  icon={tab.icon}
                  label={nav[tab.id]}
                  active={current === tab.id}
                />
              </a>
            </li>
          ))}
          <li className="min-w-0 flex-1">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={sheetOpen}
              aria-current={moreActive ? "true" : undefined}
              onClick={openSheet}
              className={tabClass(moreActive)}
            >
              <TabFace
                icon={Ellipsis}
                label={nav.more}
                active={moreActive}
              />
            </button>
          </li>
        </ul>
      </nav>

      {/* Native modal dialog: traps focus, closes on Escape, returns focus. */}
      <dialog
        ref={sheetRef}
        aria-labelledby="more-sheet-title"
        onClose={() => setSheetOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="more-sheet fixed inset-x-0 bottom-0 top-auto m-0 w-full max-w-none rounded-t-[28px] border-t border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)]"
      >
        <div className="px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 id="more-sheet-title" className="px-3 text-base font-semibold">
              {nav.more}
            </h2>
            <button
              type="button"
              aria-label={nav.closeMenu}
              onClick={() => sheetRef.current?.close()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <ul className="flex flex-col gap-1">
            {MORE.map(({ id, icon: Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={current === id ? "true" : undefined}
                  onClick={(event) => navigate(event, id)}
                  className={cn(
                    "flex min-h-13 items-center gap-4 rounded-2xl px-3 text-base",
                    current === id
                      ? "bg-[var(--color-accent-pink)]/10 font-semibold"
                      : "hover:bg-[var(--color-border)]/40",
                  )}
                >
                  <Icon
                    className="h-5 w-5 text-[var(--color-accent-pink)]"
                    aria-hidden
                  />
                  {nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}

function tabClass(active: boolean): string {
  return cn(
    "flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-3xl text-[11px] leading-tight transition-colors",
    active
      ? "font-semibold text-[var(--color-text)]"
      : "font-medium text-[var(--color-text-muted)]",
  );
}

type TabFaceProps = { icon: LucideIcon; label: string; active: boolean };

function TabFace({ icon: Icon, label, active }: TabFaceProps) {
  return (
    <>
      <span
        className={cn(
          "flex h-7 w-12 items-center justify-center rounded-full transition-colors",
          active &&
            "bg-[var(--color-accent-pink)]/15 text-[var(--color-accent-pink)]",
        )}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="max-w-full whitespace-nowrap">{label}</span>
    </>
  );
}
