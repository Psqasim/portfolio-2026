import { m } from "framer-motion";
import { useContent } from "@/components/i18n/ContentProvider";
import type { EducationEntry } from "@/types";

export function EducationTimeline({ entries }: { entries: EducationEntry[] }) {
  const { language, ui } = useContent();
  const { current, program } = ui.about;

  return (
    <ol className="relative flex flex-col gap-6 ps-8">
      <m.span
        aria-hidden
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
        className="pointer-events-none absolute start-[7px] origin-top top-2 bottom-2 w-px bg-gradient-to-b from-[#f472b6] via-[#c084fc]/50 to-[#94a3b8]"
      />
      {entries.map((entry, index) => (
        <m.li
          key={`${entry.institution}-${entry.dateRange}`}
          data-testid="education-entry"
          data-current={entry.current ? "true" : undefined}
          initial={{ opacity: 0, x: language.dir === "rtl" ? -24 : 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15 + index * 0.2, ease: "easeOut" }}
          className="relative"
        >
          <span
            aria-hidden
            className={
              "absolute -start-[25px] top-1.5 inline-block h-3 w-3 rounded-full ring-4 ring-[var(--color-bg-navy)] " +
              (entry.current
                ? "timeline-now bg-[#f472b6] shadow-[0_0_0_6px_color-mix(in_oklab,#f472b6_20%,transparent)]"
                : "bg-[#94a3b8] dark:bg-[#475569]")
            }
          />
          <div className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
              {entry.dateRange}
              {entry.current ? ` · ${current}` : ""}
            </span>
            <h3 className="text-base font-semibold text-[var(--color-text)]">
              <bdi>{entry.institution}</bdi>
            </h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              {entry.isProgram ? `${program} ` : ""}
              <bdi>{entry.credential}</bdi>
            </p>
          </div>
        </m.li>
      ))}
    </ol>
  );
}
