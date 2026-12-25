import { describe, it, expect } from "vitest";
import {
  BLEED_PX,
  VIEW_H,
  VIEW_W,
  nodePosition,
  project,
} from "@/components/hero/agentCoreLayout";
import { overlap, placeLabel } from "@/components/hero/agentCoreLabel";
import { systems } from "@/data/systems";

describe("hover label", () => {
  // Desktop, small laptop and the narrowest two-column layout.
  it.each([
    [512, 390],
    [512, 340],
    [320, 390],
  ])("stays in a %ix%i scene and covers nothing", (width, height) => {
    const unit = Math.min(width / VIEW_W, (height - BLEED_PX * 2) / VIEW_H);
    const core = { x: width / 2, y: height / 2, r: 0.8 * unit };
    let worst = 0;
    for (let time = 0; time < 130; time += 0.5) {
      const nodes = systems.map((_, i) => {
        const p = project(nodePosition(i, systems.length, time));
        return {
          x: core.x + p.x * unit,
          y: core.y + p.y * unit,
          r: 0.18 * p.scale * unit,
        };
      });
      systems.forEach((system, i) => {
        const node = nodes[i];
        if (!node) return;
        const label = { width: system.name.length * 6.6 + 22, height: 26 };
        const at = placeLabel(node, label, core, nodes, { width, height }, null);
        expect(at.x - label.width / 2).toBeGreaterThanOrEqual(0);
        expect(at.x + label.width / 2).toBeLessThanOrEqual(width);
        expect(at.y - label.height / 2).toBeGreaterThanOrEqual(0);
        expect(at.y + label.height / 2).toBeLessThanOrEqual(height);
        for (const circle of [core, ...nodes]) {
          worst = Math.max(worst, overlap(at, label, circle));
        }
      });
    }
    expect(worst).toBeLessThan(1);
  });
});
