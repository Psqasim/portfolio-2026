"use client";

import { useRef } from "react";
import type { PointerEvent, ReactNode } from "react";

// Less on x: the cards are tall, so the same angle moves their ends further.
const MAX_TILT_DEG = { x: 1.5, y: 4 };

/**
 * Subtle 3D tilt with a soft light under the cursor, mouse only. The styles
 * live in globals.css (.tilt-card), which also turns them off for touch
 * devices and prefers-reduced-motion.
 */
export function TiltCard({
  children,
  max = MAX_TILT_DEG,
}: {
  children: ReactNode;
  max?: { x: number; y: number };
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card || event.pointerType !== "mouse") return;
    // Measure the outer element: it never tilts, so the values stay steady.
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    card.style.setProperty("--tilt-x", `${(0.5 - y) * 2 * max.x}deg`);
    card.style.setProperty("--tilt-y", `${(x - 0.5) * 2 * max.y}deg`);
    card.style.setProperty("--light-x", `${x * 100}%`);
    card.style.setProperty("--light-y", `${y * 100}%`);
    card.dataset.tilting = "true";
  }

  function handleLeave() {
    delete cardRef.current?.dataset.tilting;
  }

  return (
    <div
      className="h-full min-w-0"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div ref={cardRef} data-testid="tilt-card" className="tilt-card relative h-full">
        {children}
        <div
          aria-hidden="true"
          className="tilt-light pointer-events-none absolute inset-0 rounded-xl"
        />
      </div>
    </div>
  );
}
