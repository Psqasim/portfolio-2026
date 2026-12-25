"use client";

import { Component, useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { systems } from "@/data/systems";
import { cn } from "@/lib/cn";
import { smoothScrollTo } from "@/lib/scroll";
import { AgentCoreStatic } from "@/components/hero/AgentCoreStatic";
import { BLEED_PX } from "@/components/hero/agentCoreLayout";
import {
  getForcedMode,
  hasFastWebGL,
  isWeakDevice,
} from "@/components/hero/agentCoreMode";

// The only path to three.js (ADR-0003): a separate chunk, browser only.
const AgentCoreScene = dynamic(
  () => import("@/components/hero/AgentCoreScene"),
  { ssr: false, loading: () => null },
);

const NODES = systems.map(({ slug, name }) => ({ slug, name }));
const NAVBAR_OFFSET = 88;
const PRELOADER_KEY = "portfolio:preloader:shown";
const PRELOADER_MAX_WAIT_MS = 5000;

type SceneConfig = { still: boolean; compact: boolean; forced: boolean };

class SceneBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch() {
    this.props.onError();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

function preloaderDone(): boolean {
  try {
    return window.sessionStorage.getItem(PRELOADER_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Hero visual: the agent core with one orbiting node per shipped system.
 * Decorative only; the project cards are the accessible way to each system.
 */
export function AgentCore({ className }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<SceneConfig | null>(null);
  /** Key of the scene that has drawn its first frame. */
  const [readyKey, setReadyKey] = useState<string | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const forced = getForcedMode(window.location);
    if (forced === "static") return;
    if (!forced && isWeakDevice(navigator)) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia(
      "(max-width: 767px), (pointer: coarse)",
    );
    const configure = () =>
      setScene({
        still:
          forced === "reduced" || (forced !== "3d" && reducedQuery.matches),
        compact: compactQuery.matches,
        forced: forced !== null,
      });

    let timer = 0;
    let idle = 0;
    let started = false;
    const waitingSince = performance.now();

    const start = () => {
      if (!forced && !hasFastWebGL()) return;
      started = true;
      configure();
    };
    const waitForPreloader = () => {
      const waited = performance.now() - waitingSince;
      if (!preloaderDone() && waited < PRELOADER_MAX_WAIT_MS) {
        timer = window.setTimeout(waitForPreloader, 200);
      } else if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(start, { timeout: 2000 });
      } else {
        timer = window.setTimeout(start, 300);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        waitForPreloader();
      },
      { rootMargin: "100px" },
    );
    observer.observe(box);

    const reconfigure = () => {
      if (started) configure();
    };
    reducedQuery.addEventListener("change", reconfigure);
    compactQuery.addEventListener("change", reconfigure);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
      reducedQuery.removeEventListener("change", reconfigure);
      compactQuery.removeEventListener("change", reconfigure);
    };
  }, []);

  // A new mode gets a fresh scene instead of patching a live one.
  const sceneKey = scene ? `${scene.still}-${scene.compact}` : null;
  const handleReady = useCallback(() => setReadyKey(sceneKey), [sceneKey]);
  const handleFail = useCallback(() => {
    setReadyKey(null);
    setScene(null);
  }, []);
  const handleSelect = useCallback((slug: string) => {
    smoothScrollTo(`#system-${slug}`, NAVBAR_OFFSET);
  }, []);

  const live = scene !== null && readyKey === sceneKey;

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      data-testid="agent-core"
      data-mode={live ? (scene.still ? "still" : "3d") : "static"}
      className={cn("relative", className)}
    >
      <div
        className={cn(
          "absolute inset-0 transition-[opacity,visibility] duration-700 motion-reduce:transition-none",
          live && "invisible opacity-0",
        )}
      >
        <AgentCoreStatic count={NODES.length} />
      </div>
      {scene ? (
        <div
          style={{ top: -BLEED_PX, bottom: -BLEED_PX }}
          className={cn(
            "absolute inset-x-0 transition-opacity duration-700 motion-reduce:transition-none",
            live ? "opacity-100" : "opacity-0",
          )}
        >
          <SceneBoundary onError={handleFail}>
            <AgentCoreScene
              key={sceneKey}
              nodes={NODES}
              still={scene.still}
              compact={scene.compact}
              forced={scene.forced}
              onReady={handleReady}
              onFail={handleFail}
              onSelect={handleSelect}
            />
          </SceneBoundary>
        </div>
      ) : null}
    </div>
  );
}
