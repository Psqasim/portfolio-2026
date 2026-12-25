"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useContent } from "@/components/i18n/ContentProvider";

type InfiniteMarqueeProps = {
  /** A function gets the copy number: copies above 0 must not take focus. */
  children: ReactNode | ((copy: number) => ReactNode);
  direction?: "left" | "right";
  speedSeconds?: number;
  /** How far items turn away at the edges, in degrees. */
  bend?: number;
  /** Adds arrows at both sides that bring the next item to the middle. */
  arrows?: { previous: string; next: string };
  /** Holds the row still, for example while a dialog is open. */
  held?: boolean;
  className?: string;
};

const STEPS = 32;
const GLIDE_MS = 500;
const READ_MS = 6000;
const SWIPE_PX = 40;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Belt = {
  step: (by: 1 | -1) => void;
  setHeld: (held: boolean) => void;
};

/**
 * Runs one row. Every item turns as if the row ran around a wide drum: flat in
 * the middle, bending away towards the edges. The positions are worked out once
 * and handed to the browser as normal animations, so nothing runs per frame.
 */
function runBelt(
  mask: HTMLElement,
  track: HTMLElement,
  options: {
    copies: number;
    addCopies: (count: number) => void;
    direction: "left" | "right";
    bend: number;
    startInMiddle: boolean;
  },
): Belt & { stop: () => void } {
  const { copies, addCopies, direction, bend, startInMiddle } = options;
  const forwards = direction === "left" ? 1 : -1;
  let loop: Animation | undefined;
  let bends: Animation[] = [];
  let centers: number[] = [];
  let width = 0;
  let setWidth = 0;
  let duration = 0;
  let visible = false;
  let hovered = false;
  let held = false;
  let reading = 0;
  let glide = 0;
  let goal: number | null = null;

  const seek = (time: number) => {
    const wrapped = ((time % duration) + duration) % duration;
    for (const animation of [loop!, ...bends]) animation.currentTime = wrapped;
  };

  const sync = () => {
    if (!loop) return;
    const running = visible && !hovered && !held && !reading && goal === null;
    const time = Number(loop.currentTime);
    for (const animation of [loop, ...bends]) {
      if (running) animation.play();
      else animation.pause();
    }
    seek(time);
  };

  /** How far the row has moved to the left, in px. */
  const position = () => {
    const progress = (Number(loop!.currentTime) % duration) / duration;
    return setWidth * (forwards > 0 ? progress : 1 - progress);
  };

  const build = () => {
    const animation = track.getAnimations()[0];
    if (!animation || reducedMotion()) return;
    width = mask.clientWidth;
    setWidth = (track.firstElementChild as HTMLElement).offsetWidth;
    const needed = Math.ceil(width / setWidth) + 1;
    if (needed > copies) {
      addCopies(needed);
      return;
    }
    loop = animation;
    duration = Number(loop.effect?.getComputedTiming().duration);
    const first = bends.length === 0;
    bends.forEach((animation) => animation.cancel());

    const half = width / 2;
    const items = Array.from(track.querySelectorAll<HTMLElement>(".marquee-set > *"));
    // Read every position before any animation starts.
    centers = items.map((item) => item.offsetLeft + item.offsetWidth / 2);
    const perspective = Math.max(600, (items[0]?.offsetWidth ?? 0) * 3);
    bends = items.map((item, index) => {
      const frames = Array.from({ length: STEPS + 1 }, (_, step) => {
        const progress = forwards > 0 ? step / STEPS : 1 - step / STEPS;
        const fromMiddle = (centers[index]! - setWidth * progress - half) / half;
        const angle = Math.max(-1.4, Math.min(1.4, fromMiddle)) * bend;
        const depth = (Math.cos((angle * Math.PI) / 180) - 1) * Math.min(half, 200);
        return {
          transform: `perspective(${perspective}px) translateZ(${depth.toFixed(1)}px) rotateY(${angle.toFixed(1)}deg)`,
        };
      });
      return item.animate(frames, { duration, iterations: Infinity });
    });
    if (first && startInMiddle) {
      seek((forwards * (centers[0]! - half) * duration) / setWidth);
    }
    sync();
  };

  const step = (by: 1 | -1) => {
    // An arrow can be pressed before the row was seen and built.
    if (!loop) build();
    if (!loop) {
      // Reduced motion: the row is a plain scroller.
      const item = track.querySelector<HTMLElement>(".marquee-set > *");
      mask.scrollBy({ left: by * (item?.offsetWidth ?? mask.clientWidth) });
      return;
    }
    const from = position();
    const base = goal ?? from;
    const stops = centers
      .slice(0, centers.length / copies)
      .flatMap((center) => [-2, -1, 0, 1, 2, 3].map((k) => center - width / 2 + k * setWidth));
    goal =
      by > 0
        ? Math.min(...stops.filter((stop) => stop > base + 8))
        : Math.max(...stops.filter((stop) => stop < base - 8));

    const distance = goal - from;
    const startTime = Number(loop.currentTime);
    const startedAt = performance.now();
    window.clearTimeout(reading);
    cancelAnimationFrame(glide);
    sync();
    const frame = (now: number) => {
      const t = Math.min(1, Math.max(0, now - startedAt) / GLIDE_MS);
      const eased = 1 - (1 - t) ** 3;
      seek(startTime + (forwards * distance * eased * duration) / setWidth);
      if (t < 1) {
        glide = requestAnimationFrame(frame);
        return;
      }
      goal = null;
      // Leave the visitor time to read before the row moves on.
      reading = window.setTimeout(() => {
        reading = 0;
        sync();
      }, READ_MS);
    };
    glide = requestAnimationFrame(frame);
  };

  // Nothing is built or kept moving while the row is off screen.
  const seen = new IntersectionObserver(
    (entries) => {
      visible = Boolean(entries.at(-1)?.isIntersecting);
      if (visible && bends.length === 0) build();
      else sync();
    },
    { rootMargin: "150px 0px" },
  );
  const resized = new ResizeObserver(() => {
    if (width > 0 && mask.clientWidth !== width) build();
  });
  const listeners = new AbortController();
  const { signal } = listeners;
  const setHovered = (value: boolean) => () => {
    hovered = value;
    sync();
  };
  mask.addEventListener("pointerenter", setHovered(true), { signal });
  mask.addEventListener("pointerleave", setHovered(false), { signal });
  mask.addEventListener("focusin", setHovered(true), { signal });
  mask.addEventListener("focusout", setHovered(false), { signal });
  seen.observe(mask);
  resized.observe(mask);

  return {
    step,
    setHeld: (value) => {
      held = value;
      sync();
    },
    stop: () => {
      seen.disconnect();
      resized.disconnect();
      listeners.abort();
      window.clearTimeout(reading);
      cancelAnimationFrame(glide);
      bends.forEach((animation) => animation.cancel());
    },
  };
}

export function InfiniteMarquee({
  children,
  direction = "left",
  speedSeconds = 40,
  bend = 42,
  arrows,
  held = false,
  className = "",
}: InfiniteMarqueeProps) {
  const { dir } = useContent().language;
  const maskRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const beltRef = useRef<Belt | null>(null);
  const swipeStart = useRef<number | null>(null);
  // Short rows need more copies, or a wide screen shows an empty end.
  const [copies, setCopies] = useState(2);
  const hasArrows = Boolean(arrows);

  useEffect(() => {
    if (!maskRef.current || !trackRef.current) return;
    const belt = runBelt(maskRef.current, trackRef.current, {
      copies,
      addCopies: setCopies,
      direction,
      bend,
      startInMiddle: hasArrows,
    });
    beltRef.current = belt;
    return belt.stop;
  }, [copies, direction, bend, hasArrows]);

  useEffect(() => beltRef.current?.setHeld(held), [held]);

  const style = {
    "--marquee-duration": `${speedSeconds}s`,
    "--marquee-copies": copies,
  } as CSSProperties;

  const row = (
    <div
      ref={maskRef}
      className={`marquee-mask ${arrows ? "marquee-cards" : ""} ${className}`.trim()}
      style={style}
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse") swipeStart.current = event.clientX;
      }}
      onPointerUp={(event) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (!arrows || start === null || reducedMotion()) return;
        const moved = event.clientX - start;
        if (Math.abs(moved) >= SWIPE_PX) beltRef.current?.step(moved < 0 ? 1 : -1);
      }}
    >
      <div ref={trackRef} className="marquee-track" data-dir={direction}>
        {Array.from({ length: copies }, (_, copy) => (
          <div key={copy} className="marquee-set" aria-hidden={copy > 0 || undefined}>
            {typeof children === "function" ? children(copy) : children}
          </div>
        ))}
      </div>
    </div>
  );

  if (!arrows) return row;

  const arrow =
    "absolute top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-accent-pink)]/50 bg-[var(--color-card)]/90 text-[var(--color-accent-pink)] shadow-lg transition hover:border-[var(--color-accent-pink)] hover:shadow-[0_0_24px_-2px_var(--color-accent-pink)] active:scale-90";
  const left = { by: -1, Icon: ChevronLeft, side: "-left-3 md:-left-5" } as const;
  const right = { by: 1, Icon: ChevronRight, side: "-right-3 md:-right-5" } as const;
  // Read from right to left, the next item is the one on the left.
  const [previous, next] = dir === "rtl" ? [right, left] : [left, right];
  return (
    <div className="relative">
      {row}
      {[
        { ...previous, label: arrows.previous },
        { ...next, label: arrows.next },
      ].map(({ by, Icon, side, label }) => (
        <button
          key={side}
          type="button"
          aria-label={label}
          onClick={() => beltRef.current?.step(by)}
          className={`${arrow} ${side}`}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </button>
      ))}
    </div>
  );
}
