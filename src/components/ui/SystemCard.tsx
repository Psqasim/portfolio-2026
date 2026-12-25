import Image from "next/image";
import { Github, Instagram, ExternalLink } from "lucide-react";
import type { System } from "@/types";
import { useContent } from "@/components/i18n/ContentProvider";
import { Badge } from "@/components/ui/Badge";
import { GlowCard } from "@/components/ui/GlowCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { fill } from "@/lib/fill";

export function SystemCard({ system }: { system: System }) {
  const { ui } = useContent();

  return (
    <TiltCard>
      <GlowCard
        id={`system-${system.slug}`}
        data-testid="system-card"
        className="flex h-full flex-col gap-4 overflow-hidden"
      >
        {system.image ? (
          <div className="image-box -mx-6 -mt-6 relative h-[140px] md:h-[180px] overflow-hidden rounded-t-xl border-b border-[var(--color-border)] bg-[var(--color-bg-navy)]">
            <Image
              src={system.image}
              alt={fill(ui.systems.preview, { name: system.name })}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <Badge variant={system.status} data-testid="system-status">
              {ui.status[system.status]}
            </Badge>
            {system.roleBadge ? (
              <Badge variant="ROLE">{system.roleBadge}</Badge>
            ) : null}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-[var(--color-text)]">
            <bdi>{system.name}</bdi>
          </h3>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {system.tagline}
          </p>
          {system.description ? (
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {system.description}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {system.metrics.map((m) => (
            <div
              key={m.label}
              data-testid="system-metric"
              className="metric rounded-md border border-[var(--color-border)] px-3 py-2 max-[359px]:px-2"
            >
              <div className="font-[var(--font-mono)] text-lg max-[359px]:text-sm font-bold text-[var(--color-accent-cyan)]">
                <bdi>{m.value}</bdi>
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {system.tech.map((t) => (
            <span
              key={t}
              data-testid="system-tech"
              className="rounded-full border border-[var(--color-border)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]"
            >
              <bdi>{t}</bdi>
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          {system.githubUrl ? (
            <a
              href={system.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="system-github"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-accent-pink)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden />
              GitHub
            </a>
          ) : null}
          {system.instagramUrl ? (
            <a
              href={system.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="system-instagram"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-accent-pink)]"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden />
              Instagram
            </a>
          ) : null}
          {system.liveUrl ? (
            <a
              href={system.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="system-live"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-accent-cyan)]/15 px-3 py-1.5 text-xs font-medium text-[var(--color-accent-cyan)] hover:bg-[var(--color-accent-cyan)]/25"
            >
              <ExternalLink className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
              {system.liveLabel ?? ui.systems.live}
            </a>
          ) : null}
        </div>
      </GlowCard>
    </TiltCard>
  );
}
