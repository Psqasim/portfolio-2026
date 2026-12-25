"use client";

import { useEffect, useRef, useState } from "react";
import { useContent } from "@/components/i18n/ContentProvider";
import {
  PRELOADER_ID,
  preloaderDone,
  preloaderScript,
} from "@/components/layout/preloaderState";

/**
 * Short intro over the hero, once per session. It is part of the server HTML
 * and moves with CSS only (globals.css), so it starts with the first paint
 * instead of waiting for JavaScript, and the page renders underneath it.
 */
export function Preloader() {
  const { language, ui } = useContent();
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  // Take it out of the page once it has faded, or was never shown.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (preloaderDone()) {
      setGone(true);
      return;
    }
    const onEnd = (event: AnimationEvent) => {
      if (event.target === el) setGone(true);
    };
    el.addEventListener("animationend", onEnd);
    return () => el.removeEventListener("animationend", onEnd);
  }, []);

  if (gone) return null;

  return (
    <>
      <div
        ref={ref}
        id={PRELOADER_ID}
        data-testid="preloader"
        aria-hidden
        className="preloader fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 overflow-hidden bg-[#0a0e1a] px-6 text-center text-[#e2e8f0]"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, rgba(244,114,182,0.12), transparent 55%), linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 32px 32px, 32px 32px",
          }}
        />
        <div className="preloader-scan pointer-events-none absolute inset-0">
          <div className="h-px bg-gradient-to-r from-transparent via-[#22d3ee]/70 to-transparent" />
        </div>

        <div className="relative flex h-44 w-44 items-center justify-center">
          <div
            className="absolute inset-0 animate-[spin_3s_linear_infinite] rounded-full border border-transparent motion-reduce:animate-none"
            style={{
              borderTopColor: "#f472b6",
              borderRightColor: "#c084fc",
              borderBottomColor: "rgba(34,211,238,0.25)",
              borderLeftColor: "rgba(244,114,182,0.15)",
            }}
          />
          <div
            className="absolute inset-4 animate-[spin_4.5s_linear_infinite_reverse] rounded-full border border-transparent motion-reduce:animate-none"
            style={{
              borderTopColor: "rgba(34,211,238,0.9)",
              borderBottomColor: "rgba(192,132,252,0.55)",
            }}
          />
          <div
            lang={language.accentLang}
            className="preloader-accent text-6xl font-black text-[#f472b6] md:text-7xl"
            style={{
              textShadow:
                "0 0 24px rgba(244,114,182,0.65), 0 0 44px rgba(192,132,252,0.35)",
            }}
          >
            {ui.preloader.accent}
          </div>
        </div>

        <p className="preloader-item text-sm font-medium tracking-[0.3em] text-[#22d3ee] md:text-base">
          AGENTIC AI ENGINEER
        </p>

        <p className="preloader-item text-2xl font-semibold md:text-3xl">
          {ui.preloader.headline}
        </p>

        <div className="preloader-item relative h-1 w-56 overflow-hidden rounded-full bg-white/10">
          <div className="preloader-bar h-full rounded-full bg-gradient-to-r rtl:bg-gradient-to-l from-[#f472b6] via-[#c084fc] to-[#22d3ee]" />
        </div>

        <p
          lang={language.accentLang}
          className="preloader-item text-xs text-[#94a3b8] md:text-sm"
        >
          {ui.preloader.status}
        </p>
      </div>
      <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
    </>
  );
}
