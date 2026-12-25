import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AgentCoreStatic } from "@/components/hero/AgentCoreStatic";
import {
  VIEW_H,
  VIEW_W,
  nodePosition,
  project,
} from "@/components/hero/agentCoreLayout";
import { getForcedMode, isWeakDevice } from "@/components/hero/agentCoreMode";
import { systems } from "@/data/systems";

describe("agent core layout", () => {
  it("draws one static node per system", () => {
    render(<AgentCoreStatic count={systems.length} />);
    expect(screen.getAllByTestId("agent-core-static-node")).toHaveLength(
      systems.length,
    );
  });

  it.each([1, 5, 8, 12])(
    "keeps %i nodes separate and inside the view for a full orbit",
    (count) => {
      for (let time = 0; time < 70; time += 0.5) {
        const seen = new Set<string>();
        for (let i = 0; i < count; i++) {
          const position = nodePosition(i, count, time);
          const { x, y } = project(position);
          expect(Math.abs(x)).toBeLessThan(VIEW_W / 2);
          expect(Math.abs(y)).toBeLessThan(VIEW_H / 2);
          seen.add(position.map((v) => v.toFixed(3)).join());
        }
        expect(seen.size).toBe(count);
      }
    },
  );
});

describe("agent core mode", () => {
  it("accepts forced modes on localhost only", () => {
    const at = (hostname: string, search: string) =>
      getForcedMode({ hostname, search });
    expect(at("localhost", "?core=3d")).toBe("3d");
    expect(at("127.0.0.1", "?core=static")).toBe("static");
    expect(at("localhost", "?core=reduced")).toBe("reduced");
    expect(at("localhost", "?core=other")).toBeNull();
    expect(at("localhost", "")).toBeNull();
    expect(at("psqasim-dev.vercel.app", "?core=3d")).toBeNull();
    expect(at("localhost.example.com", "?core=3d")).toBeNull();
  });

  it("treats data saver and small hardware as weak", () => {
    expect(isWeakDevice({})).toBe(false);
    expect(isWeakDevice({ deviceMemory: 8, hardwareConcurrency: 8 })).toBe(false);
    expect(isWeakDevice({ connection: { saveData: true } })).toBe(true);
    expect(isWeakDevice({ deviceMemory: 2 })).toBe(true);
    expect(isWeakDevice({ hardwareConcurrency: 2 })).toBe(true);
  });
});
