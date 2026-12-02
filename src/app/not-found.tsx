import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-16 pt-28">
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-24 select-none font-[var(--font-jp)] text-[10rem] leading-none text-[var(--color-accent-purple)]/10 md:text-[16rem]"
      >
        迷子
      </span>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <p className="font-[var(--font-mono)] text-8xl font-bold tracking-tight text-[var(--color-accent-purple)] drop-shadow-[0_0_24px_var(--color-accent-purple)] md:text-9xl">
          404
        </p>
        <h1 className="text-2xl font-bold text-[var(--color-text)] md:text-3xl">
          Page not found
        </h1>
        <p className="max-w-md text-sm text-[var(--color-text-muted)]">
          This page doesn&apos;t exist or has moved. Head back to the homepage.
        </p>
        <div className="mt-4 h-px w-16 bg-gradient-to-r from-transparent via-[var(--color-accent-pink)] to-transparent" />
        <Link
          href="/"
          className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent-pink)] px-5 py-3 text-sm font-semibold text-[#0a0e1a] shadow-[0_0_24px_-6px_var(--color-accent-pink)] transition-transform hover:scale-[1.02]"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
