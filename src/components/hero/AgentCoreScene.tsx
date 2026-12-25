"use client";

import { useEffect, useRef } from "react";
import { PerspectiveCamera, Vector3, WebGLRenderer } from "three";
import {
  BLEED_PX,
  CAMERA_Z,
  VIEW_H,
  VIEW_W,
  nodePosition,
} from "@/components/hero/agentCoreLayout";
import type { FailReason } from "@/components/hero/agentCoreMode";
import { createQualityMonitor } from "@/components/hero/agentCoreQuality";
import {
  placeLabel,
  type Circle,
  type LabelSpot,
} from "@/components/hero/agentCoreLabel";
import {
  NODE_RADIUS,
  SHELL_RADIUS,
  createWorld,
  readPalette,
  type World,
} from "@/components/hero/agentCoreWorld";
import { yieldToMain } from "@/lib/yieldToMain";

type SceneNode = { slug: string; name: string };

export type AgentCoreSceneProps = {
  nodes: SceneNode[];
  /** Reduced motion: draw a still frame, no pulses, no lean. */
  still: boolean;
  /** Phones and touch devices: fewer particles, no mouse effect. */
  compact: boolean;
  /** Local testing: lower the quality if needed, but never give up. */
  forced: boolean;
  /** Seconds into the orbit, so the scene starts where the static one is. */
  getOrbitTime: () => number;
  onReady: () => void;
  onFail: (reason: FailReason) => void;
  onSelect: (slug: string) => void;
};

const HIT_RADIUS_PX = 26;
const HOVER_SCALE = 1.5;
const PULSE_SECONDS = 3.4;
const MAX_LEAN = { x: 0.14, y: 0.24 };

function nearestNode(screen: Circle[], x: number, y: number): number {
  let best = -1;
  let bestDistance = HIT_RADIUS_PX;
  screen.forEach((node, i) => {
    const distance = Math.hypot(node.x - x, node.y - y);
    if (distance < bestDistance) {
      best = i;
      bestDistance = distance;
    }
  });
  return best;
}

/** Frame-rate independent easing towards a target. */
function damp(current: number, target: number, speed: number, delta: number) {
  return current + (target - current) * (1 - Math.exp(-speed * delta));
}

type SceneOptions = AgentCoreSceneProps & {
  host: HTMLDivElement;
  label: HTMLSpanElement;
};

/**
 * Runs the scene inside `host` and returns its clean-up.
 *
 * Starting up is split into short tasks, with a pause after each, so the page
 * keeps responding to scrolling and taps while the 3D gets ready.
 */
function runScene({
  nodes,
  still,
  compact,
  forced,
  getOrbitTime,
  onReady,
  onFail,
  onSelect,
  host,
  label,
}: SceneOptions): () => void {
  let disposed = false;
  let renderer: WebGLRenderer | null = null;
  let world: World | null = null;

  const fail = (reason: FailReason) => {
    if (!disposed) onFail(reason);
  };
  const handleLost = () => fail("context-lost");

  // A fresh canvas per mount: a released WebGL context cannot be reused.
  const canvas = document.createElement("canvas");
  canvas.className = "block h-full w-full";
  canvas.addEventListener("webglcontextlost", handleLost);
  host.prepend(canvas);

  const camera = new PerspectiveCamera(50, 1, 0.1, 50);
  camera.position.z = CAMERA_Z;
  const size = { width: 1, height: 1 };
  let pxPerUnit = 1;
  const screenRatio = window.devicePixelRatio || 1;
  let pixelRatio = Math.min(screenRatio, compact ? 1.25 : 1.5);

  // Same framing rule as the SVG viewBox, so both versions line up.
  function resize() {
    size.width = Math.max(1, host.clientWidth);
    size.height = Math.max(1, host.clientHeight);
    pxPerUnit = Math.min(
      size.width / VIEW_W,
      Math.max(1, size.height - BLEED_PX * 2) / VIEW_H,
    );
    const halfHeight = size.height / 2 / pxPerUnit;
    camera.aspect = size.width / size.height;
    camera.fov = (Math.atan(halfHeight / CAMERA_Z) * 360) / Math.PI;
    camera.updateProjectionMatrix();
    renderer?.setDrawingBufferSize(size.width, size.height, pixelRatio);
    requestDraw();
  }

  /** Mouse position across the window, -1 to 1. */
  const lean = { x: 0, y: 0 };
  /** Mouse position inside the canvas in px, or null when outside. */
  let pointer: { x: number; y: number } | null = null;
  /** Nodes on screen in px, refreshed every frame. */
  const screen: Circle[] = [];
  const monitor = createQualityMonitor();
  const projected = new Vector3();
  let palette = readPalette();
  let orbit = 0;
  let orbitSpeed = 1;
  let clock = 0;
  let hovered = -1;
  let labelSpot: LabelSpot | null = null;
  let drawn = false;

  function checkFrameRate(delta: number) {
    const change = monitor.sample(delta);
    if (change === "give-up" && !forced) fail("low-fps");
    if (change !== "lower" || !renderer || !world) return;
    if (monitor.quality === 2) {
      world.particles.visible = false;
    } else {
      pixelRatio = monitor.quality === 1 ? 1 : 0.75;
      renderer.setPixelRatio(pixelRatio);
    }
  }

  function moveNode(world: World, i: number, delta: number) {
    const [x, y, z] = nodePosition(i, nodes.length, orbit);
    world.linePositions.set([0, 0, 0, x, y, z], i * 6);

    projected.set(x, y, z).applyMatrix4(world.group.matrixWorld);
    const nearness = CAMERA_Z / (CAMERA_Z - projected.z);
    projected.project(camera);
    screen[i] = {
      x: ((projected.x + 1) / 2) * size.width,
      y: ((1 - projected.y) / 2) * size.height,
      r: NODE_RADIUS * HOVER_SCALE * nearness * pxPerUnit,
    };

    // One tool call: cyan request out, short flare, pink result back.
    const phase = still ? 1 : (clock / PULSE_SECONDS + i * 0.618) % 1;
    const pulse = world.pulses[i];
    if (pulse) {
      const outbound = phase < 0.4;
      const travel = outbound ? phase / 0.4 : 1 - (phase - 0.5) / 0.4;
      pulse.visible = outbound || (phase > 0.5 && phase < 0.9);
      pulse.position.set(x * travel, y * travel, z * travel);
      pulse.material.color.set(outbound ? palette.cyan : palette.pink);
    }

    const node = world.nodes[i];
    if (node) {
      const flare = phase > 0.38 && phase < 0.55 ? 1.3 : 1;
      const target = i === hovered ? HOVER_SCALE : flare;
      node.position.set(x, y, z);
      node.scale.setScalar(
        still ? target : damp(node.scale.x, target, 9, delta),
      );
    }
  }

  function updateHover(world: World) {
    const previous = hovered;
    hovered = pointer ? nearestNode(screen, pointer.x, pointer.y) : -1;
    const active = nodes[hovered];
    const spot = screen[hovered];
    if (hovered !== previous) {
      host.style.cursor = active ? "pointer" : "";
      label.style.opacity = active ? "1" : "0";
      if (active) label.textContent = active.name;
      labelSpot = null;
      if (still) requestDraw(); // draw the new highlight
    }
    world.activeLine.visible = Boolean(active);
    if (!active || !spot) return;

    const box = { width: label.offsetWidth, height: label.offsetHeight };
    const at = placeLabel(
      spot,
      box,
      { x: size.width / 2, y: size.height / 2, r: SHELL_RADIUS * pxPerUnit },
      screen,
      size,
      labelSpot,
    );
    labelSpot = at.spot;
    label.style.transform = `translate(${at.x - box.width / 2}px, ${at.y - box.height / 2}px)`;
    world.activePositions.set(
      world.linePositions.subarray(hovered * 6, hovered * 6 + 6),
    );
  }

  function draw(rawDelta: number) {
    if (!renderer || !world) return;
    const { group, shell, particles, halo } = world;
    const delta = Math.min(rawDelta, 0.05);
    if (!drawn && !still) orbit = getOrbitTime();

    if (!still) {
      checkFrameRate(rawDelta);
      // Orbits ease to a stop while a node is hovered, so it can be clicked.
      orbitSpeed = damp(orbitSpeed, hovered >= 0 ? 0 : 1, 6, delta);
      orbit += delta * orbitSpeed;
      clock += delta;
      group.rotation.y = damp(group.rotation.y, lean.x * MAX_LEAN.y, 4, delta);
      group.rotation.x = damp(group.rotation.x, lean.y * MAX_LEAN.x, 4, delta);
      shell.rotation.set(clock * 0.12, clock * 0.25, 0);
      particles.rotation.y = clock * 0.03;
      halo.scale.setScalar(3 + Math.sin(clock * 1.6) * 0.18);
    }
    group.updateMatrixWorld();
    for (let i = 0; i < nodes.length; i++) moveNode(world, i, delta);
    updateHover(world);
    for (const line of [world.lines, world.activeLine]) {
      const position = line.geometry.getAttribute("position");
      if (position) position.needsUpdate = true;
    }
    renderer.render(world.scene, camera);

    if (!drawn) {
      drawn = true;
      // The frame is on screen after this callback returns.
      requestAnimationFrame(() => {
        if (!disposed) onReady();
      });
    }
  }

  // Draw only while the hero is on screen and the tab is visible: every frame,
  // or, for a still scene, only when something changed.
  let frame = 0;
  let lastTime = 0;
  let prepared = false;
  let onScreen = true;
  const isRunning = () => onScreen && document.visibilityState === "visible";

  function requestDraw() {
    if (prepared && !frame && isRunning()) {
      frame = requestAnimationFrame(tick);
    }
  }
  function tick(now: number) {
    frame = 0;
    const delta = lastTime ? Math.max(0, now - lastTime) / 1000 : 0;
    lastTime = now;
    try {
      draw(delta);
    } catch {
      fail("error");
      return;
    }
    if (!still && !disposed) requestDraw();
  }
  function updateLoop() {
    const running = isRunning();
    host.dataset.running = String(running);
    if (running) {
      requestDraw();
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  async function prepare() {
    await yieldToMain();
    if (disposed) return;
    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
    });
    if (!context) throw new Error("WebGL2 is not available");

    await yieldToMain();
    if (disposed) return;
    const gl = new WebGLRenderer({ canvas, context });
    // Reading the result of every shader would block the page.
    gl.debug.checkShaderErrors = false;
    gl.setClearColor(0, 0);
    renderer = gl;

    await yieldToMain();
    if (disposed) return;
    resize();

    await yieldToMain();
    if (disposed) return;
    const built = createWorld({ count: nodes.length, still, compact });
    world = built;
    palette = readPalette();
    built.paint(palette);

    // The browser compiles the shaders in the background meanwhile.
    await yieldToMain();
    if (disposed) return;
    await gl.compileAsync(built.scene, camera);

    await yieldToMain();
    if (disposed) return;
    built.textures.forEach((texture) => gl.initTexture(texture));

    await yieldToMain();
    if (disposed) return;
    prepared = true;
    requestDraw();
  }

  const visibility = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? true;
    updateLoop();
  });
  visibility.observe(host);
  document.addEventListener("visibilitychange", updateLoop);
  updateLoop();

  const resizing = new ResizeObserver(resize);
  resizing.observe(host);

  const theme = new MutationObserver(() => {
    palette = readPalette();
    world?.paint(palette);
    requestDraw();
  });
  theme.observe(document.documentElement, { attributeFilter: ["class"] });

  const toLocal = (event: MouseEvent) => {
    const box = host.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer = toLocal(event);
    requestDraw();
  };
  const onLeave = () => {
    pointer = null;
    requestDraw();
  };
  const onClick = (event: MouseEvent) => {
    const { x, y } = toLocal(event);
    const node = nodes[nearestNode(screen, x, y)];
    if (node) onSelect(node.slug);
  };
  const onLean = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    lean.x = (event.clientX / window.innerWidth) * 2 - 1;
    lean.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerleave", onLeave);
  host.addEventListener("click", onClick);
  if (!still && !compact) {
    window.addEventListener("pointermove", onLean, { passive: true });
  }

  prepare().catch(() => fail("error"));

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    canvas.removeEventListener("webglcontextlost", handleLost);
    visibility.disconnect();
    resizing.disconnect();
    theme.disconnect();
    document.removeEventListener("visibilitychange", updateLoop);
    host.removeEventListener("pointermove", onMove);
    host.removeEventListener("pointerleave", onLeave);
    host.removeEventListener("click", onClick);
    window.removeEventListener("pointermove", onLean);
    world?.dispose();
    renderer?.dispose();
    renderer?.forceContextLoss();
    canvas.remove();
  };
}

export default function AgentCoreScene(props: AgentCoreSceneProps) {
  const {
    nodes,
    still,
    compact,
    forced,
    getOrbitTime,
    onReady,
    onFail,
    onSelect,
  } = props;
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const label = labelRef.current;
    if (!host || !label) return;
    return runScene({
      nodes,
      still,
      compact,
      forced,
      getOrbitTime,
      onReady,
      onFail,
      onSelect,
      host,
      label,
    });
  }, [nodes, still, compact, forced, getOrbitTime, onReady, onFail, onSelect]);

  return (
    <div ref={hostRef} className="relative h-full w-full">
      <span
        ref={labelRef}
        data-testid="agent-core-label"
        className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-card)] px-2.5 py-1 text-xs font-medium text-[var(--color-text)] opacity-0 shadow-lg"
      />
    </div>
  );
}
