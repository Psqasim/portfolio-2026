import {
  RINGS,
  VIEW_H,
  VIEW_W,
  nodePosition,
  project,
  ringPoint,
  type Vec3,
} from "@/components/hero/agentCoreLayout";

const RING_STEPS = 72;

// Rounded so server and browser always print the same markup.
const n = (value: number) => value.toFixed(2);

const RING_PATHS = RINGS.map((_, ring) => {
  const points = Array.from({ length: RING_STEPS }, (_, step) => {
    const p = project(ringPoint(ring, (step / RING_STEPS) * Math.PI * 2));
    return `${n(p.x)},${n(p.y)}`;
  });
  return points.join(" ");
});

const ORBIT_STEPS = 36;
const TURN = Math.PI * 2;

/** Where a node and its line are, as transforms both SVG and CSS understand. */
function place(point: Vec3) {
  const { x, y, scale } = project(point);
  return { x, y, scale, length: Math.hypot(x, y), angle: Math.atan2(y, x) };
}

/**
 * One lap of each ring as CSS keyframes, from the same maths as the 3D scene.
 * Nodes on a ring share them, each with its own (negative) delay.
 */
const ORBIT_CSS = RINGS.map(({ speed }, ring) => {
  const node: string[] = [];
  const line: string[] = [];
  let angle: number | null = null;
  for (let step = 0; step <= ORBIT_STEPS; step++) {
    const lap = step / ORBIT_STEPS;
    const at = place(ringPoint(ring, Math.sign(speed) * lap * TURN));
    // Keep turning the same way instead of jumping back at 180 degrees.
    angle =
      angle === null
        ? at.angle
        : at.angle + Math.round((angle - at.angle) / TURN) * TURN;
    const key = `${n(lap * 100)}%`;
    node.push(
      `${key}{transform:translate(${n(at.x)}px,${n(at.y)}px) scale(${n(at.scale)})}`,
    );
    line.push(`${key}{transform:rotate(${angle.toFixed(3)}rad) scale(${n(at.length)},1)}`);
  }
  return (
    `@keyframes agent-node-${ring}{${node.join("")}}` +
    `@keyframes agent-line-${ring}{${line.join("")}}`
  );
}).join("");

/** Duration of a lap, and how far into it node `index` starts. */
function orbitTiming(index: number, count: number) {
  const ring = index % RINGS.length;
  const { speed, offset } = RINGS[ring] ?? RINGS[0];
  const slots = Math.ceil((count - ring) / RINGS.length);
  const start = (Math.floor(index / RINGS.length) / slots) * TURN + offset;
  const lap = ((((Math.sign(speed) * start) / TURN) % 1) + 1) % 1;
  const seconds = TURN / Math.abs(speed);
  const timing = `${n(seconds)}s linear ${n(-lap * seconds)}s infinite`;
  return {
    node: { animation: `agent-node-${ring} ${timing}` },
    line: { animation: `agent-line-${ring} ${timing}` },
  };
}

/**
 * Same picture as the 3D scene, as server-rendered SVG with a slow CSS orbit.
 * globals.css stops the orbit for reduced motion and while the 3D is showing.
 */
export function AgentCoreStatic({ count }: { count: number }) {
  const nodes = Array.from({ length: count }, (_, i) => ({
    ...place(nodePosition(i, count, 0)),
    orbit: orbitTiming(i, count),
    tone: i % 2 === 0 ? "cyan" : "pink",
  }));

  return (
    <svg
      viewBox={`${-VIEW_W / 2} ${-VIEW_H / 2} ${VIEW_W} ${VIEW_H}`}
      className="h-full w-full overflow-visible"
      data-testid="agent-core-static"
    >
      <style>{ORBIT_CSS}</style>
      <defs>
        {(["cyan", "pink", "purple"] as const).map((tone) => (
          <radialGradient key={tone} id={`agent-core-${tone}`}>
            <stop offset="0" stopColor={`var(--color-accent-${tone})`} stopOpacity="0.75" />
            <stop offset="0.35" stopColor={`var(--color-accent-${tone})`} stopOpacity="0.25" />
            <stop offset="1" stopColor={`var(--color-accent-${tone})`} stopOpacity="0" />
          </radialGradient>
        ))}
        <linearGradient id="agent-core-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.15" stopColor="var(--color-accent-pink)" />
          <stop offset="1" stopColor="var(--color-accent-purple)" />
        </linearGradient>
      </defs>

      {RING_PATHS.map((points) => (
        <polygon
          key={points}
          points={points}
          fill="none"
          stroke="var(--color-accent-purple)"
          strokeOpacity="0.22"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      {nodes.map((node, i) => (
        <line
          key={i}
          x2="1"
          className="agent-orbit"
          transform={`rotate(${n((node.angle * 360) / TURN)}) scale(${n(node.length)} 1)`}
          style={node.orbit.line}
          stroke="var(--color-accent-purple)"
          strokeOpacity="0.45"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      <circle r="1.5" fill="url(#agent-core-purple)" />
      <circle
        r="0.8"
        fill="none"
        stroke="var(--color-accent-purple)"
        strokeOpacity="0.45"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <circle r="0.95" fill="url(#agent-core-pink)" />
      <circle r="0.42" fill="url(#agent-core-body)" />

      {nodes.map((node, i) => (
        <g
          key={i}
          data-testid="agent-core-static-node"
          className="agent-orbit"
          transform={`translate(${n(node.x)} ${n(node.y)}) scale(${n(node.scale)})`}
          style={node.orbit.node}
        >
          <circle r="0.42" fill={`url(#agent-core-${node.tone})`} />
          <circle r="0.12" fill={`var(--color-accent-${node.tone})`} />
        </g>
      ))}
    </svg>
  );
}
