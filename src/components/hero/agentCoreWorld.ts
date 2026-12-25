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
  Points,
  PointsMaterial,
  SRGBColorSpace,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
} from "three";
import type { Material, Object3D, Texture } from "three";
import { RINGS, ringPoint } from "@/components/hero/agentCoreLayout";

export const NODE_RADIUS = 0.12;
export const SHELL_RADIUS = 0.8;

export type Palette = {
  pink: string;
  purple: string;
  cyan: string;
  dark: boolean;
};

export function readPalette(): Palette {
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
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** Pink-to-purple shading for the core, matching the static version. */
function paintCore(canvas: HTMLCanvasElement, { pink, purple }: Palette) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const gradient = ctx.createLinearGradient(0, 0, 0, 64);
  gradient.addColorStop(0.15, pink);
  gradient.addColorStop(1, purple);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 2, 64);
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

function lineGeometry(positions: Float32Array): BufferGeometry {
  return new BufferGeometry().setAttribute(
    "position",
    new BufferAttribute(positions, 3),
  );
}

type WorldOptions = { count: number; still: boolean; compact: boolean };

export type World = ReturnType<typeof createWorld>;

/** Every object in the scene. Colours come from the theme via `paint`. */
export function createWorld({ count, still, compact }: WorldOptions) {
  const scene = new Scene();
  const group = new Group();
  scene.add(group);

  const glow = createGlowTexture();
  const coreCanvas = document.createElement("canvas");
  coreCanvas.width = 2;
  coreCanvas.height = 64;
  const coreShade = new CanvasTexture(coreCanvas);
  coreShade.colorSpace = SRGBColorSpace;

  const glowMaterial = () =>
    new SpriteMaterial({ map: glow, transparent: true, depthWrite: false });
  const glowSprite = (scale: number) => {
    const sprite = new Sprite(glowMaterial());
    sprite.scale.setScalar(scale);
    return sprite;
  };
  const faint = { transparent: true, depthWrite: false };

  const core = new Mesh(
    new SphereGeometry(0.42, 32, 24),
    new MeshBasicMaterial({ map: coreShade }),
  );
  const shell = new Mesh(
    new IcosahedronGeometry(SHELL_RADIUS, 1),
    new MeshBasicMaterial({ ...faint, wireframe: true, opacity: 0.45 }),
  );
  const halo = glowSprite(3);
  const innerGlow = glowSprite(1.9);

  const rings = RINGS.map((_, ring) => {
    const points = Array.from({ length: 96 }, (_, step) =>
      ringPoint(ring, (step / 96) * Math.PI * 2),
    ).flat();
    return new LineLoop(
      lineGeometry(Float32Array.from(points)),
      new LineBasicMaterial({ ...faint, opacity: 0.22 }),
    );
  });

  const linePositions = new Float32Array(count * 6);
  const lines = new LineSegments(
    lineGeometry(linePositions),
    new LineBasicMaterial({ ...faint, opacity: 0.45 }),
  );
  const activePositions = new Float32Array(6);
  const activeLine = new LineSegments(
    lineGeometry(activePositions),
    new LineBasicMaterial(),
  );
  activeLine.visible = false;
  // Their points move every frame, so a cached size would be wrong.
  lines.frustumCulled = activeLine.frustumCulled = false;

  const nodeShape = new SphereGeometry(NODE_RADIUS, 20, 14);
  const nodes = Array.from({ length: count }, () => {
    const dot = new Mesh(nodeShape, new MeshBasicMaterial());
    const aura = glowSprite(0.84);
    const node = new Group();
    node.add(dot, aura);
    return { node, dot, aura };
  });
  const pulses = still
    ? []
    : Array.from({ length: count }, () => {
        const pulse = glowSprite(0.42);
        pulse.visible = false;
        return pulse;
      });

  const particles = new Points(
    lineGeometry(createParticles(compact ? 40 : 130)),
    new PointsMaterial({
      ...faint,
      size: compact ? 1.5 : 2,
      sizeAttenuation: false,
      opacity: 0.55,
    }),
  );

  group.add(core, shell, halo, innerGlow, ...rings, lines, activeLine);
  group.add(...nodes.map(({ node }) => node), ...pulses, particles);

  function paint(palette: Palette) {
    paintCore(coreCanvas, palette);
    coreShade.needsUpdate = true;
    for (const { material } of [shell, halo, lines, particles, ...rings]) {
      material.color.set(palette.purple);
    }
    innerGlow.material.color.set(palette.pink);
    activeLine.material.color.set(palette.cyan);
    nodes.forEach(({ dot, aura }, i) => {
      const tone = i % 2 === 0 ? palette.cyan : palette.pink;
      dot.material.color.set(tone);
      aura.material.color.set(tone);
    });
    const blending = palette.dark ? AdditiveBlending : NormalBlending;
    const auras = nodes.map(({ aura }) => aura);
    for (const { material } of [halo, innerGlow, ...auras, ...pulses]) {
      material.blending = blending;
    }
  }

  function dispose() {
    scene.traverse((object: Object3D) => {
      const { geometry, material } = object as Partial<{
        geometry: BufferGeometry;
        material: Material;
      }>;
      geometry?.dispose();
      material?.dispose();
    });
    glow.dispose();
    coreShade.dispose();
  }

  const textures: Texture[] = [glow, coreShade];
  return {
    scene,
    group,
    shell,
    halo,
    lines,
    linePositions,
    activeLine,
    activePositions,
    nodes: nodes.map(({ node }) => node),
    pulses,
    particles,
    textures,
    paint,
    dispose,
  };
}
