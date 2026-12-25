import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AgentCoreStatic } from "@/components/hero/AgentCoreStatic";
import {
  VIEW_H,
  VIEW_W,
  nodePosition,
  project,
} from "@/components/hero/agentCoreLayout";
import {
  getForcedMode,
  getWeakReason,
  isLocalHost,
} from "@/components/hero/agentCoreMode";
import {
  LOWEST_QUALITY,
  createQualityMonitor,
} from "@/components/hero/agentCoreQuality";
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
  it("accepts forced modes on this machine and its network only", () => {
    const at = (hostname: string, search: string) =>
      getForcedMode({ hostname, search });
    expect(at("localhost", "?core=3d")).toBe("3d");
    expect(at("127.0.0.1", "?core=static")).toBe("static");
    expect(at("192.168.100.65", "?core=reduced")).toBe("reduced");
    expect(at("localhost", "?core=other")).toBeNull();
    expect(at("localhost", "")).toBeNull();
    expect(at("psqasim-dev.vercel.app", "?core=3d")).toBeNull();
  });

  it.each(["localhost", "127.0.0.1", "10.0.0.5", "172.16.0.1", "172.31.9.9", "192.168.1.20"])(
    "treats %s as local",
    (host) => expect(isLocalHost(host)).toBe(true),
  );

  it.each([
    "psqasim-dev.vercel.app",
    "localhost.example.com",
    "192.168.1.20.example.com",
    "10.example.com",
    "172.32.0.1",
    "8.8.8.8",
  ])("treats %s as deployed", (host) => expect(isLocalHost(host)).toBe(false));

  it("never counts missing hardware details as weak (Safari)", () => {
    expect(getWeakReason({})).toBeNull();
    expect(getWeakReason({ hardwareConcurrency: 4 })).toBeNull();
    expect(getWeakReason({ deviceMemory: undefined, connection: undefined })).toBeNull();
  });

  it("names the reason when a device really is weak", () => {
    expect(getWeakReason({ connection: { saveData: true } })).toBe("data-saver");
    expect(getWeakReason({ deviceMemory: 2 })).toBe("low-memory");
    expect(getWeakReason({ hardwareConcurrency: 2 })).toBe("few-cores");
  });
});

describe("agent core quality", () => {
  const run = (deltas: number[]) => {
    const monitor = createQualityMonitor();
    const gaveUp = deltas.some((delta) => monitor.sample(delta) === "give-up");
    return { gaveUp, quality: monitor.quality };
  };
  const at = (fps: number, seconds: number) =>
    Array<number>(Math.round(fps * seconds)).fill(1 / fps);

  it("leaves a steady 30 fps alone (iPhone Low Power Mode)", () => {
    expect(run(at(30, 120))).toEqual({ gaveUp: false, quality: 0 });
  });

  it("does not switch to static because of hitches at 30 fps", () => {
    const hitches = Array.from({ length: 10 }, () => [...at(30, 6), 0.7]).flat();
    expect(run(hitches)).toEqual({ gaveUp: false, quality: 0 });
  });

  it("lowers the quality at 20 fps but keeps moving", () => {
    expect(run(at(20, 120))).toEqual({ gaveUp: false, quality: LOWEST_QUALITY });
  });

  it("gives up when the device cannot cope at all", () => {
    expect(run(at(8, 120)).gaveUp).toBe(true);
  });
});
