"use client";

import { useState } from "react";
import { m } from "framer-motion";

/**
 * A blade of light cuts the quote in two and the halves close again. It plays
 * when the quote scrolls into view and again on hover or tap. The real text is
 * always there, so nothing is lost without JavaScript or motion.
 */
export function SlashQuote({ text, attribution }: { text: string; attribution: string }) {
  const [cut, setCut] = useState(0);
  const quote = `“${text}”`;

  return (
    <m.blockquote
      onViewportEnter={() => setCut((n) => n + 1)}
      viewport={{ once: true, amount: "all" }}
      onPointerEnter={() => setCut((n) => n + 1)}
      className="mt-12 w-fit border-l-2 border-[var(--color-accent-pink)] pl-4 text-sm italic text-[var(--color-text)]"
    >
      <span key={cut} className={cut > 0 ? "slash slash-play" : "slash"}>
        <span className="slash-text">{quote}</span>
        {cut > 0 && (
          <>
            <span className="slash-half slash-top" aria-hidden>
              {quote}
            </span>
            <span className="slash-half slash-bottom" aria-hidden>
              {quote}
            </span>
            <span className="slash-blade" aria-hidden />
          </>
        )}
      </span>
      <cite className="mt-1 block not-italic text-xs text-[var(--color-text-muted)]">
        — {attribution}
      </cite>
    </m.blockquote>
  );
}
