"use client";

import { Component, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { useContent } from "@/components/i18n/ContentProvider";
import { cn } from "@/lib/cn";
import { smoothScrollTo } from "@/lib/scroll";
import { AgentCoreStatic } from "@/components/hero/AgentCoreStatic";
import { BLEED_PX } from "@/components/hero/agentCoreLayout";
import {
  getForcedMode,
  getWeakReason,
  hasFastWebGL,
  type CoreReason,
  type FailReason,
} from "@/components/hero/agentCoreMode";

// The only path to three.js (ADR-0003): a separate chunk, browser only.
const AgentCoreScene = dynamic(
  () =>
    import("@/components/hero/agentCoreLoader").then((loader) =>
      loader.loadAgentCoreScene(),
    ),
  { ssr: false, loading: () => null },
);

const NAVBAR_OFFSET = 88;
const PRELOADER_KEY = "portfolio:preloader:shown";
const PRELOADER_MAX_WAIT_MS = 5000;
const MAX_CONTEXT_RETRIES = 3;
const CONTEXT_RETRY_MS = 800;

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

/** Current position of the static version's CSS orbit, in seconds. */
function readOrbitTime(box: HTMLElement | null): number {
  const [orbit] =
    box?.querySelector(".agent-orbit")?.getAnimations?.() ?? [];
  const time = orbit?.currentTime;
  return typeof time === "number" ? time / 1000 : 0;
}

/**
 * Hero visual: the agent core with one orbiting node per shipped system.
 * Decorative only; the project cards are the accessible way to each system.
 */
export function AgentCore({ className }: { className?: string }) {
  const { systems } = useContent();
  const nodes = useMemo(
    () => systems.map(({ slug, name }) => ({ slug, name })),
    [systems],
  );
  const boxRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<() => void>(() => {});
  const retriesRef = useRef(0);
  const [scene, setScene] = useState<SceneConfig | null>(null);
  /** Key of the scene that has drawn its first frame. */
  const [readyKey, setReadyKey] = useState<string | null>(null);
  /** Why the static version shows; a running scene speaks for itself. */
  const [staticReason, setStaticReason] = useState<CoreReason>("waiting");
  const [forcedStill, setForcedStill] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const forced = getForcedMode(window.location);
    setForcedStill(forced === "reduced");
    if (forced === "static") {
      setStaticReason("forced-static");
      return;
    }
    const weak = forced ? null : getWeakReason(navigator);
    if (weak) {
      setStaticReason(weak);
      return;
    }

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
      if (!forced && !hasFastWebGL()) {
        setStaticReason("no-webgl");
        return;
      }
      started = true;
      setStaticReason("loading");
      configure();
    };
    startRef.current = start;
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

  // Phones may take the graphics context away, for example when the visitor
  // switches apps. That is not a broken device: try again once the tab is back.
  useEffect(() => {
    if (staticReason !== "context-lost") return;
    if (retriesRef.current >= MAX_CONTEXT_RETRIES) return;
    let timer = 0;
    const retry = () => {
      window.clearTimeout(timer);
      if (document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        retriesRef.current += 1;
        startRef.current();
      }, CONTEXT_RETRY_MS);
    };
    retry();
    document.addEventListener("visibilitychange", retry);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", retry);
    };
  }, [staticReason]);

  // A new mode gets a fresh scene instead of patching a live one.
  const sceneKey = scene ? `${scene.still}-${scene.compact}` : null;
  const handleReady = useCallback(() => setReadyKey(sceneKey), [sceneKey]);
  const handleFail = useCallback((reason: FailReason) => {
    setReadyKey(null);
    setScene(null);
    setStaticReason(reason);
  }, []);
  const handleError = useCallback(() => handleFail("error"), [handleFail]);
  const handleSelect = useCallback((slug: string) => {
    smoothScrollTo(`#system-${slug}`, NAVBAR_OFFSET);
  }, []);
  const getOrbitTime = useCallback(() => readOrbitTime(boxRef.current), []);

  const live = scene !== null && readyKey === sceneKey;
  const mode = live ? (scene.still ? "still" : "3d") : "static";
  const reason: CoreReason = !live
    ? staticReason
    : scene.still
      ? "reduced-motion"
      : "animating";

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      data-testid="agent-core"
      data-mode={mode}
      data-reason={reason}
      className={cn("relative", className)}
    >
      <div
        className={cn(
          "absolute inset-0 transition-[opacity,visibility] duration-700 motion-reduce:transition-none",
          live && "agent-orbit-paused invisible opacity-0",
          forcedStill && "agent-orbit-still",
        )}
      >
        <AgentCoreStatic count={nodes.length} />
      </div>
      {scene ? (
        <div
          style={{ top: -BLEED_PX, bottom: -BLEED_PX }}
          className={cn(
            "absolute inset-x-0 transition-opacity duration-700 motion-reduce:transition-none",
            live ? "opacity-100" : "opacity-0",
          )}
        >
          <SceneBoundary onError={handleError}>
            <AgentCoreScene
              key={sceneKey}
              nodes={nodes}
              still={scene.still}
              compact={scene.compact}
              forced={scene.forced}
              getOrbitTime={getOrbitTime}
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
