"use client";

import { useEffect } from "react";

/** Smaller shrinks are the browser's own toolbar sliding in and out. */
const MIN_KEYBOARD_PX = 150;
const EDITABLE =
  "textarea, select, [contenteditable='true'], input:not([type='button'], [type='submit'], [type='checkbox'], [type='radio'])";

/**
 * Sets `data-keyboard-open` on <html> while the on-screen keyboard is up.
 * Browsers have no direct signal for it, so this looks for a focused text
 * field together with a visible area that is much shorter than usual.
 */
export function useKeyboardOpen(): void {
  useEffect(() => {
    const visual = window.visualViewport;
    if (!visual) return;
    const root = document.documentElement;
    let width = window.innerWidth;
    let tallest = window.innerHeight;

    const update = () => {
      if (window.innerWidth !== width) {
        width = window.innerWidth; // rotated or resized: measure again
        tallest = window.innerHeight;
      }
      tallest = Math.max(tallest, window.innerHeight);
      // Undo pinch zoom, which also makes the visible area smaller.
      const visible = visual.height * visual.scale;
      const typing = document.activeElement?.matches(EDITABLE) ?? false;
      root.toggleAttribute(
        "data-keyboard-open",
        typing && tallest - visible > MIN_KEYBOARD_PX,
      );
    };

    visual.addEventListener("resize", update);
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", update);
    return () => {
      visual.removeEventListener("resize", update);
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", update);
      root.removeAttribute("data-keyboard-open");
    };
  }, []);
}
