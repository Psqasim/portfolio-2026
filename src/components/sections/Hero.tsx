"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { useContent } from "@/components/i18n/ContentProvider";
import { AgentCore } from "@/components/hero/AgentCore";
import { CircuitGrid } from "@/components/ui/CircuitGrid";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { smoothScrollTo } from "@/lib/scroll";
import { CV_PATH } from "@/lib/site";

export function Hero() {
  const { personal, ui } = useContent();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <CircuitGrid />

      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-10 py-24 grid gap-12 md:grid-cols-2 md:items-center">
        <div className="hero-text space-y-6">
          <p
            lang="ja"
            className="font-[var(--font-mono)] text-sm text-[var(--color-accent-cyan)] uppercase tracking-wider">
            {personal.japaneseName}
          </p>
          <h1 className="hero-gleam text-4xl md:text-6xl font-bold leading-tight tracking-tight">
            {personal.fullName}
          </h1>
          <p className="hero-gleam hero-gleam-late text-xl md:text-2xl text-[var(--color-accent-pink)] font-semibold">
            {personal.title}
          </p>
          <p className="text-base md:text-lg text-[var(--color-text-muted)] max-w-xl">
            {personal.heroDescription}
          </p>
          <p className="font-[var(--font-mono)] text-sm text-[var(--color-text-muted)]">
            {personal.heroMetrics}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#systems"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo("#systems");
              }}
              className="hero-button hero-button-main inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent-pink)] px-5 py-3 text-sm font-semibold text-[#0a0e1a] shadow-[0_0_24px_-6px_var(--color-accent-pink)]"
            >
              {ui.hero.viewWork}
            </Link>
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("chat:open"));
              }}
              className="hero-button inline-flex items-center gap-2 rounded-lg border border-[var(--color-accent-purple)] px-5 py-3 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-accent-purple)]/10 hover:text-[var(--color-accent-purple)]"
            >
              {ui.hero.askAgent}
            </button>
            <a
              href={CV_PATH}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="hero-button inline-flex items-center gap-2 rounded-lg border border-[var(--color-accent-cyan)]/60 px-5 py-3 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-accent-cyan)]/10 hover:text-[var(--color-accent-cyan)]"
            >
              <Download className="h-4 w-4" aria-hidden />
              {ui.hero.downloadCv}
            </a>
          </div>
        </div>

        <div className="relative flex min-w-0 flex-col gap-6">
          <AgentCore className="h-[190px] md:h-[clamp(240px,38vh,400px)]" />
          <TerminalCard />
        </div>
      </div>
    </section>
  );
}
