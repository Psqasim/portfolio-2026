import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { languagePath, locales } from "@/data/locales";
import { en } from "@/data/locales/en";

export const metadata: Metadata = {
  title: "Page not found · Muhammad Qasim",
  robots: { index: false },
};

/** One page for every unknown address, so it answers in all languages. */
export default function NotFound() {
  const { title, text } = en.ui.notFound;

  return (
    <SiteDocument messages={en}>
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-16 pt-28">
        <span
          aria-hidden
          lang="ja"
          className="pointer-events-none absolute right-6 top-24 select-none font-[var(--font-jp)] text-[10rem] leading-none text-[var(--color-accent-purple)]/10 md:text-[16rem]"
        >
          迷子
        </span>
        <div className="relative flex flex-col items-center gap-4 text-center">
          <p className="font-[var(--font-mono)] text-8xl font-bold tracking-tight text-[var(--color-accent-purple)] drop-shadow-[0_0_24px_var(--color-accent-purple)] md:text-9xl">
            404
          </p>
          <h1 className="text-2xl font-bold text-[var(--color-text)] md:text-3xl">
            {title}
          </h1>
          <p className="max-w-md text-sm text-[var(--color-text-muted)]">{text}</p>
          <div className="mt-4 h-px w-16 bg-gradient-to-r from-transparent via-[var(--color-accent-pink)] to-transparent" />
          <ul className="mt-2 flex flex-wrap items-center justify-center gap-3">
            {locales.map(({ language, ui }, i) => (
              <li key={language.code}>
                <a
                  href={languagePath(language)}
                  lang={language.htmlLang}
                  dir={language.dir}
                  className={
                    "inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] " +
                    (i === 0
                      ? "bg-[var(--color-accent-pink)] text-[#0a0e1a] shadow-[0_0_24px_-6px_var(--color-accent-pink)]"
                      : "border border-[var(--color-accent-purple)] text-[var(--color-text)]")
                  }
                >
                  {ui.notFound.home}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </SiteDocument>
  );
}
