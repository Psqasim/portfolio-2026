import {
  RINGS,
  VIEW_H,
  VIEW_W,
  nodePosition,
  project,
  ringPoint,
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

/** Same picture as the 3D scene at time zero, as plain server-rendered SVG. */
export function AgentCoreStatic({ count }: { count: number }) {
  const nodes = Array.from({ length: count }, (_, i) => ({
    ...project(nodePosition(i, count, 0)),
    tone: i % 2 === 0 ? "cyan" : "pink",
  }));

  return (
    <svg
      viewBox={`${-VIEW_W / 2} ${-VIEW_H / 2} ${VIEW_W} ${VIEW_H}`}
      className="h-full w-full overflow-visible"
      data-testid="agent-core-static"
    >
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
          x1="0"
          y1="0"
          x2={n(node.x)}
          y2={n(node.y)}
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
        <g key={i} data-testid="agent-core-static-node">
          <circle
            cx={n(node.x)}
            cy={n(node.y)}
            r={n(0.42 * node.scale)}
            fill={`url(#agent-core-${node.tone})`}
          />
          <circle
            cx={n(node.x)}
            cy={n(node.y)}
            r={n(0.12 * node.scale)}
            fill={`var(--color-accent-${node.tone})`}
          />
        </g>
      ))}
    </svg>
  );
}
