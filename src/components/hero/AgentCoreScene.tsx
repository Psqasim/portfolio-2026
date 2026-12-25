"use client";

import { Component, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import {
  createRoot,
  extend,
  useFrame,
  useThree,
} from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineLoop,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  SRGBColorSpace,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  Vector3,
} from "three";
import {
  BLEED_PX,
  CAMERA_Z,
  RINGS,
  VIEW_H,
  VIEW_W,
  nodePosition,
  ringPoint,
} from "@/components/hero/agentCoreLayout";
import {
  placeLabel,
  type Circle,
  type LabelSpot,
} from "@/components/hero/agentCoreLabel";

// Register only what the scene uses, so the rest of three.js is dropped.
extend({
  BufferAttribute,
  BufferGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineLoop,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  Points,
  PointsMaterial,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
});

type SceneNode = { slug: string; name: string };

export type AgentCoreSceneProps = {
  nodes: SceneNode[];
  /** Reduced motion: draw a still frame, no pulses, no lean. */
  still: boolean;
  /** Phones and touch devices: fewer particles, no mouse effect. */
  compact: boolean;
  /** Local testing: lower the quality if needed, but never give up. */
  forced: boolean;
  onReady: () => void;
  onFail: () => void;
  onSelect: (slug: string) => void;
};

/** Pointer and picking state shared by the DOM handlers and the frame loop. */
type Interaction = {
  /** Mouse position across the window, -1 to 1. */
  lean: { x: number; y: number };
  /** Mouse position inside the canvas in px, or null when outside. */
  pointer: { x: number; y: number } | null;
  /** Nodes on screen in px, refreshed every frame. */
  screen: Circle[];
};

const HIT_RADIUS_PX = 26;
const NODE_RADIUS = 0.12;
const HOVER_SCALE = 1.5;
const SHELL_RADIUS = 0.8;
const PULSE_SECONDS = 3.4;
const MAX_LEAN = { x: 0.14, y: 0.24 };
/** Sampling window and limits for the automatic quality steps. */
const SAMPLE_FRAMES = 45;
const LOW_FPS = 42;
const UNUSABLE_FPS = 22;

type Palette = {
  pink: string;
  purple: string;
  cyan: string;
  dark: boolean;
};

function readPalette(): Palette {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const token = (name: string) =>
    styles.getPropertyValue(`--color-accent-${name}`).trim();
  return {
    pink: token("pink"),
    purple: token("purple"),
    cyan: token("cyan"),
    dark: root.classList.contains("dark"),
  };
}

function usePalette(): Palette {
  const [palette, setPalette] = useState(readPalette);
  useEffect(() => {
    const observer = new MutationObserver(() => setPalette(readPalette()));
    observer.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return palette;
}

/** Soft round glow, tinted by each material's colour. */
function createGlowTexture(): CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const half = size / 2;
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0, "rgba(255,255,255,0.75)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.25)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  return new CanvasTexture(canvas);
}

/** Pink-to-purple shading for the core, matching the static version. */
function createCoreTexture({ pink, purple }: Palette): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 64);
    gradient.addColorStop(0.15, pink);
    gradient.addColorStop(1, purple);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 2, 64);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** Particles in a flattened shell around the core, inside the visible area. */
function createParticles(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const up = Math.random() * 2 - 1;
    const flat = Math.sqrt(1 - up * up);
    const radius = 1.2 + Math.random() * 1.5;
    positions[i * 3] = Math.cos(angle) * flat * radius * 1.2;
    positions[i * 3 + 1] = up * radius * 0.72;
    positions[i * 3 + 2] = Math.sin(angle) * flat * radius * 1.2;
  }
  return positions;
}

function nearestNode(
  screen: Interaction["screen"],
  x: number,
  y: number,
): number {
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

type CoreProps = Pick<
  AgentCoreSceneProps,
  "nodes" | "still" | "compact" | "forced" | "onReady" | "onFail"
> & {
  host: HTMLDivElement;
  interaction: RefObject<Interaction>;
  label: HTMLSpanElement;
};

function Core({
  nodes,
  still,
  compact,
  forced,
  onReady,
  onFail,
  host,
  interaction,
  label,
}: CoreProps) {
  const palette = usePalette();
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);
  const setDpr = useThree((state) => state.setDpr);

  const world = useRef<Group>(null);
  const shell = useRef<Mesh>(null);
  const halo = useRef<Sprite>(null);
  const particles = useRef<Points>(null);
  const lines = useRef<LineSegments>(null);
  const activeLine = useRef<LineSegments>(null);
  const nodeGroups = useRef<(Group | null)[]>([]);
  const pulses = useRef<(Sprite | null)[]>([]);

  const [showParticles, setShowParticles] = useState(true);

  const glow = useMemo(createGlowTexture, []);
  const particlePositions = useMemo(
    () => createParticles(compact ? 40 : 130),
    [compact],
  );
  const linePositions = useMemo(
    () => new Float32Array(nodes.length * 6),
    [nodes.length],
  );
  const activePositions = useMemo(() => new Float32Array(6), []);
  const ringPositions = useMemo(
    () =>
      RINGS.map((_, ring) =>
        Float32Array.from(
          Array.from({ length: 96 }, (_, step) =>
            ringPoint(ring, (step / 96) * Math.PI * 2),
          ).flat(),
        ),
      ),
    [],
  );
  const coreShade = useMemo(() => createCoreTexture(palette), [palette]);
  useEffect(() => () => glow.dispose(), [glow]);
  useEffect(() => () => coreShade.dispose(), [coreShade]);

  // Frame-loop state. Kept in a ref: none of it should re-render React.
  const live = useRef({
    orbit: 0,
    orbitSpeed: 1,
    clock: 0,
    hovered: -1,
    pxPerUnit: 1,
    labelSpot: null as LabelSpot | null,
    drawn: false,
    frames: 0,
    sampled: 0,
    quality: 0,
    projected: new Vector3(),
  });

  // Same framing rule as the SVG viewBox, so both versions line up.
  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return;
    const pxPerUnit = Math.min(
      size.width / VIEW_W,
      Math.max(1, size.height - BLEED_PX * 2) / VIEW_H,
    );
    live.current.pxPerUnit = pxPerUnit;
    const halfHeight = size.height / 2 / pxPerUnit;
    camera.aspect = size.width / size.height;
    camera.fov = (Math.atan(halfHeight / CAMERA_Z) * 360) / Math.PI;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, invalidate]);

  useEffect(() => {
    invalidate();
  }, [palette, invalidate]);

  function lowerQuality(fps: number) {
    const state = live.current;
    state.quality += 1;
    if (state.quality === 1) setDpr(1);
    else if (state.quality === 2) setShowParticles(false);
    else if (state.quality === 3) setDpr(0.75);
    else if (fps < UNUSABLE_FPS && !forced) onFail();
  }

  function sampleFrameRate(rawDelta: number) {
    const state = live.current;
    // A long gap means the scene was paused, not that it was slow.
    if (rawDelta > 1) {
      state.frames = 0;
      state.sampled = 0;
      return;
    }
    state.frames += 1;
    if (state.frames <= 10) return; // warm-up: shaders compile here
    state.sampled += rawDelta;
    if (state.frames < 10 + SAMPLE_FRAMES) return;
    const fps = SAMPLE_FRAMES / state.sampled;
    state.frames = 0;
    state.sampled = 0;
    if (fps < LOW_FPS) lowerQuality(fps);
  }

  function drawFrame(rawDelta: number) {
    const state = live.current;
    const group = world.current;
    const input = interaction.current;
    if (!group || !lines.current || !activeLine.current) return;
    const delta = Math.min(rawDelta, 0.05);

    if (!still) {
      sampleFrameRate(rawDelta);
      // Orbits ease to a stop while a node is hovered, so it can be clicked.
      state.orbitSpeed = damp(
        state.orbitSpeed,
        state.hovered >= 0 ? 0 : 1,
        6,
        delta,
      );
      state.orbit += delta * state.orbitSpeed;
      state.clock += delta;
      group.rotation.y = damp(group.rotation.y, input.lean.x * MAX_LEAN.y, 4, delta);
      group.rotation.x = damp(group.rotation.x, input.lean.y * MAX_LEAN.x, 4, delta);
      if (shell.current) {
        shell.current.rotation.y = state.clock * 0.25;
        shell.current.rotation.x = state.clock * 0.12;
      }
      if (particles.current) particles.current.rotation.y = state.clock * 0.03;
      halo.current?.scale.setScalar(3 + Math.sin(state.clock * 1.6) * 0.18);
    }
    group.updateMatrixWorld();

    nodes.forEach((_, i) => {
      const [x, y, z] = nodePosition(i, nodes.length, state.orbit);
      linePositions.set([0, 0, 0, x, y, z], i * 6);

      const projected = state.projected
        .set(x, y, z)
        .applyMatrix4(group.matrixWorld);
      const nearness = CAMERA_Z / (CAMERA_Z - projected.z);
      projected.project(camera);
      input.screen[i] = {
        x: ((projected.x + 1) / 2) * size.width,
        y: ((1 - projected.y) / 2) * size.height,
        r: NODE_RADIUS * HOVER_SCALE * nearness * state.pxPerUnit,
      };

      // One tool call: cyan request out, short flare, pink result back.
      const phase = still
        ? 1
        : (state.clock / PULSE_SECONDS + i * 0.618) % 1;
      const pulse = pulses.current[i];
      if (pulse) {
        const outbound = phase < 0.4;
        const travel = outbound ? phase / 0.4 : 1 - (phase - 0.5) / 0.4;
        pulse.visible = outbound || (phase > 0.5 && phase < 0.9);
        pulse.position.set(x * travel, y * travel, z * travel);
        pulse.material.color.set(outbound ? palette.cyan : palette.pink);
      }

      const node = nodeGroups.current[i];
      if (node) {
        const flare = phase > 0.38 && phase < 0.55 ? 1.3 : 1;
        const target = i === state.hovered ? HOVER_SCALE : flare;
        node.position.set(x, y, z);
        node.scale.setScalar(
          still ? target : damp(node.scale.x, target, 9, delta),
        );
      }
    });

    const previous = state.hovered;
    state.hovered = input.pointer
      ? nearestNode(input.screen, input.pointer.x, input.pointer.y)
      : -1;
    const active = nodes[state.hovered];
    const spot = input.screen[state.hovered];
    if (state.hovered !== previous) {
      host.style.cursor = active ? "pointer" : "";
      label.style.opacity = active ? "1" : "0";
      if (active) label.textContent = active.name;
      state.labelSpot = null;
      if (still) invalidate(); // on-demand mode: draw the new highlight
    }
    if (active && spot) {
      const box = { width: label.offsetWidth, height: label.offsetHeight };
      const at = placeLabel(
        spot,
        box,
        {
          x: size.width / 2,
          y: size.height / 2,
          r: SHELL_RADIUS * state.pxPerUnit,
        },
        input.screen,
        size,
        state.labelSpot,
      );
      state.labelSpot = at.spot;
      label.style.transform = `translate(${at.x - box.width / 2}px, ${at.y - box.height / 2}px)`;
      activePositions.set(
        linePositions.subarray(state.hovered * 6, state.hovered * 6 + 6),
      );
    }
    activeLine.current.visible = Boolean(active);
    for (const line of [lines.current, activeLine.current]) {
      const position = line.geometry.getAttribute("position");
      if (position) position.needsUpdate = true;
    }

    if (!state.drawn) {
      state.drawn = true;
      // The frame is on screen after this callback returns.
      requestAnimationFrame(onReady);
    }
  }

  useFrame((_, delta) => {
    try {
      drawFrame(delta);
    } catch {
      onFail();
    }
  });

  const blending = palette.dark ? AdditiveBlending : NormalBlending;
  const tone = (i: number) => (i % 2 === 0 ? palette.cyan : palette.pink);

  return (
    <group ref={world}>
      <mesh>
        <sphereGeometry args={[0.42, 32, 24]} />
        <meshBasicMaterial map={coreShade} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[SHELL_RADIUS, 1]} />
        <meshBasicMaterial
          color={palette.purple}
          wireframe
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </mesh>
      <sprite ref={halo} scale={3}>
        <spriteMaterial
          map={glow}
          color={palette.purple}
          blending={blending}
          depthWrite={false}
        />
      </sprite>

      <sprite scale={1.9}>
        <spriteMaterial
          map={glow}
          color={palette.pink}
          blending={blending}
          depthWrite={false}
        />
      </sprite>

      {ringPositions.map((positions, ring) => (
        <lineLoop key={ring}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color={palette.purple}
            transparent
            opacity={0.22}
            depthWrite={false}
          />
        </lineLoop>
      ))}

      <lineSegments ref={lines} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={palette.purple}
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </lineSegments>
      <lineSegments ref={activeLine} frustumCulled={false} visible={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[activePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={palette.cyan} />
      </lineSegments>

      {nodes.map((node, i) => (
        <group
          key={node.slug}
          ref={(object: Group | null) => {
            nodeGroups.current[i] = object;
          }}
        >
          <mesh>
            <sphereGeometry args={[NODE_RADIUS, 20, 14]} />
            <meshBasicMaterial color={tone(i)} />
          </mesh>
          <sprite scale={0.84}>
            <spriteMaterial
              map={glow}
              color={tone(i)}
              blending={blending}
              depthWrite={false}
            />
          </sprite>
        </group>
      ))}

      {still
        ? null
        : nodes.map((node, i) => (
            <sprite
              key={node.slug}
              ref={(object: Sprite | null) => {
                pulses.current[i] = object;
              }}
              scale={0.42}
              visible={false}
            >
              <spriteMaterial map={glow} blending={blending} depthWrite={false} />
            </sprite>
          ))}

      {showParticles ? (
        <points ref={particles}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color={palette.purple}
            size={compact ? 1.5 : 2}
            sizeAttenuation={false}
            transparent
            opacity={0.55}
            depthWrite={false}
          />
        </points>
      ) : null}
    </group>
  );
}

/** Fiber renders in its own React root, so it needs its own error boundary. */
class RootBoundary extends Component<
  { onFail: () => void; children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch() {
    this.props.onFail();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function AgentCoreScene({
  nodes,
  still,
  compact,
  forced,
  onReady,
  onFail,
  onSelect,
}: AgentCoreSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const interaction = useRef<Interaction>({
    lean: { x: 0, y: 0 },
    pointer: null,
    screen: [],
  });

  useEffect(() => {
    const host = hostRef.current;
    const label = labelRef.current;
    if (!host || !label) return;
    const input = interaction.current;

    let disposed = false;
    const fail = () => {
      if (!disposed) onFail();
    };
    const ready = () => {
      if (!disposed) onReady();
    };

    // A fresh canvas per mount: a released WebGL context cannot be reused.
    const canvas = document.createElement("canvas");
    canvas.className = "block h-full w-full";
    canvas.addEventListener("webglcontextlost", fail);
    host.prepend(canvas);

    const activeLoop = still ? "demand" : "always";
    const measure = () => ({
      width: Math.max(1, host.clientWidth),
      height: Math.max(1, host.clientHeight),
      top: 0,
      left: 0,
    });

    const root = createRoot(canvas);
    let store: ReturnType<typeof root.render> | null = null;
    try {
      Promise.resolve(
        root.configure({
          size: measure(),
          dpr: Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.5),
          frameloop: activeLoop,
          flat: true, // keep token colours exact
          gl: { alpha: true, antialias: true, powerPreference: "default" },
          camera: { position: [0, 0, CAMERA_Z], near: 0.1, far: 50 },
        }),
      ).catch(fail);
      store = root.render(
        <RootBoundary onFail={fail}>
          <Core
            nodes={nodes}
            still={still}
            compact={compact}
            forced={forced}
            onReady={ready}
            onFail={fail}
            host={host}
            interaction={interaction}
            label={label}
          />
        </RootBoundary>,
      );
    } catch {
      fail();
    }

    // Draw only while the hero is on screen and the tab is visible.
    let onScreen = true;
    const updateLoop = () => {
      const running = onScreen && document.visibilityState === "visible";
      const state = store?.getState();
      const next = running ? activeLoop : "never";
      host.dataset.running = String(running);
      if (!state || state.frameloop === next) return;
      state.setFrameloop(next);
      if (running) state.invalidate();
    };
    const visibility = new IntersectionObserver((entries) => {
      onScreen = entries.at(-1)?.isIntersecting ?? true;
      updateLoop();
    });
    visibility.observe(host);
    document.addEventListener("visibilitychange", updateLoop);
    updateLoop();

    const resize = new ResizeObserver(() => {
      const { width, height } = measure();
      store?.getState().setSize(width, height);
    });
    resize.observe(host);

    const toLocal = (event: MouseEvent) => {
      const box = host.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const redrawStill = () => {
      if (still) store?.getState().invalidate();
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      input.pointer = toLocal(event);
      redrawStill();
    };
    const onLeave = () => {
      input.pointer = null;
      redrawStill();
    };
    const onClick = (event: MouseEvent) => {
      const { x, y } = toLocal(event);
      const node = nodes[nearestNode(input.screen, x, y)];
      if (node) onSelect(node.slug);
    };
    const onLean = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      input.lean.x = (event.clientX / window.innerWidth) * 2 - 1;
      input.lean.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);
    const leans = !still && !compact;
    if (leans) window.addEventListener("pointermove", onLean, { passive: true });

    return () => {
      disposed = true;
      canvas.removeEventListener("webglcontextlost", fail);
      visibility.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", updateLoop);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("click", onClick);
      window.removeEventListener("pointermove", onLean);
      root.unmount();
      canvas.remove();
    };
  }, [nodes, still, compact, forced, onReady, onFail, onSelect]);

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
