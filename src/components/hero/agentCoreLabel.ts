type Point = { x: number; y: number };
export type Circle = Point & { r: number };
export type Size = { width: number; height: number };

const GAP_PX = 8;
const STEP = Math.PI / 12;
/** Where a label sits: turned away from "straight out", and moved outwards. */
export type LabelSpot = { turn: number; extra: number };

/** Straight outwards first, then further round the node on either side. */
const TURNS = Array.from({ length: 25 }, (_, i) =>
  i % 2 === 0 ? (-i / 2) * STEP : ((i + 1) / 2) * STEP,
);
/** Beside the node first; further out only when that would cover something. */
const SPOTS: LabelSpot[] = [0, 14, 28, 44, 62, 84].flatMap((extra) =>
  TURNS.map((turn) => ({ turn, extra })),
);

/** How far a circle reaches into a rectangle centred on `at`, in px. */
export function overlap(at: Point, label: Size, circle: Circle): number {
  const dx = Math.max(Math.abs(circle.x - at.x) - label.width / 2, 0);
  const dy = Math.max(Math.abs(circle.y - at.y) - label.height / 2, 0);
  return Math.max(0, circle.r - Math.hypot(dx, dy));
}

/**
 * Centre for a node's label: on the side facing away from the core, inside the
 * scene, and clear of the core and every node. `preferred` is the spot used in
 * the last frame; it is kept while it still fits, so the label does not jump.
 */
export function placeLabel(
  node: Circle,
  label: Size,
  core: Circle,
  nodes: Circle[],
  scene: Size,
  preferred: LabelSpot | null,
): Point & { spot: LabelSpot } {
  const outward = Math.atan2(node.y - core.y, node.x - core.x);
  let best = { x: node.x, y: node.y, spot: SPOTS[0] ?? { turn: 0, extra: 0 } };
  let bestOverlap = Infinity;

  for (const spot of preferred ? [preferred, ...SPOTS] : SPOTS) {
    const cos = Math.cos(outward + spot.turn);
    const sin = Math.sin(outward + spot.turn);
    // Distance at which the label's edge just clears the node.
    const beside = Math.min(
      (label.width / 2 + node.r + GAP_PX) / Math.max(Math.abs(cos), 1e-6),
      (label.height / 2 + node.r + GAP_PX) / Math.max(Math.abs(sin), 1e-6),
    );
    const reach = beside + spot.extra;
    const clamp = (value: number, half: number, max: number) =>
      Math.min(Math.max(value, half), max - half);
    const at = {
      x: clamp(node.x + cos * reach, label.width / 2, scene.width),
      y: clamp(node.y + sin * reach, label.height / 2, scene.height),
      spot,
    };
    const hidden = [core, ...nodes].reduce(
      (sum, circle) => sum + overlap(at, label, circle),
      0,
    );
    if (hidden === 0) return at;
    if (hidden < bestOverlap) {
      best = at;
      bestOverlap = hidden;
    }
  }
  return best;
}
