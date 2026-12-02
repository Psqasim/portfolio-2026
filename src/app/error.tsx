"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen items-center justify-center px-6 pb-16 pt-28">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="font-[var(--font-mono)] text-6xl font-bold text-[var(--color-accent-purple)] drop-shadow-[0_0_24px_var(--color-accent-purple)] md:text-7xl">
          Oops
        </p>
        <h1 className="text-2xl font-bold text-[var(--color-text)] md:text-3xl">
          Something went wrong
        </h1>
        <p className="max-w-md text-sm text-[var(--color-text-muted)]">
          An unexpected error occurred. You can try again, or head back to the
          homepage.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent-pink)] px-5 py-3 text-sm font-semibold text-[#0a0e1a] shadow-[0_0_24px_-6px_var(--color-accent-pink)] transition-transform hover:scale-[1.02]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-accent-purple)] px-5 py-3 text-sm font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-accent-purple)]/10 hover:text-[var(--color-accent-purple)]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
