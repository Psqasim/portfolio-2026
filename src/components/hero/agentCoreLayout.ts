/**
 * Geometry shared by the static SVG and the 3D scene, so the 3D version fades
 * in exactly over the static one. No three.js here: this file is in the
 * initial bundle.
 */
export type Vec3 = [x: number, y: number, z: number];

export const CAMERA_Z = 10;
/** World-space area (at z = 0) that is always fully visible. */
export const VIEW_W = 7.2;
export const VIEW_H = 4.6;
/** Extra canvas above and below the box in px, so glows are never cut off. */
export const BLEED_PX = 24;

// Offsets keep the nodes well apart at time zero, the frame the static shows.
export const RINGS = [
  { radius: 2.95, incline: 0.5, roll: 0.16, speed: 0.1, offset: 0.05 },
  { radius: 2.0, incline: 0.72, roll: -0.42, speed: -0.14, offset: 1.3 },
] as const;

export function ringPoint(ring: number, angle: number): Vec3 {
  const { radius, incline, roll } = RINGS[ring % RINGS.length] ?? RINGS[0];
  const x = radius * Math.cos(angle);
  const depth = radius * Math.sin(angle);
  const y = depth * Math.sin(incline);
  return [
    x * Math.cos(roll) - y * Math.sin(roll),
    x * Math.sin(roll) + y * Math.cos(roll),
    depth * Math.cos(incline),
  ];
}

/** Position of node `index` of `count`, `time` seconds into the orbit. */
export function nodePosition(index: number, count: number, time: number): Vec3 {
  const ring = index % RINGS.length;
  const { speed, offset } = RINGS[ring] ?? RINGS[0];
  const slots = Math.ceil((count - ring) / RINGS.length);
  const slot = Math.floor(index / RINGS.length);
  return ringPoint(ring, (slot / slots) * Math.PI * 2 + offset + speed * time);
}

/** Perspective projection onto the z = 0 plane, in SVG orientation (y down). */
export function project([x, y, z]: Vec3): { x: number; y: number; scale: number } {
  const scale = CAMERA_Z / (CAMERA_Z - z);
  return { x: x * scale, y: -y * scale, scale };
}
