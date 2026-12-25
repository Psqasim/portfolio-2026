import { describe, it, expect } from "vitest";
import { isShipped, systems } from "@/data/systems";

describe("systems data module", () => {
  it("exports exactly 8 entries", () => {
    expect(systems).toHaveLength(8);
  });

  it("each entry has 2–4 metrics inclusive", () => {
    for (const s of systems) {
      expect(s.metrics.length).toBeGreaterThanOrEqual(2);
      expect(s.metrics.length).toBeLessThanOrEqual(4);
    }
  });

  it("each githubUrl (when present) starts with https://github.com/", () => {
    for (const s of systems) {
      if (s.githubUrl) {
        expect(s.githubUrl).toMatch(/^https:\/\/github\.com\//);
      }
    }
  });

  it("Factory-de-Odoo entry has roleBadge 'Architecture Reviewer & MCP Advisor'", () => {
    const entry = systems.find((s) => /factory-de-odoo/i.test(s.slug));
    expect(entry).toBeDefined();
    expect(entry?.roleBadge).toBe("Architecture Reviewer & MCP Advisor");
  });

  it("counts 6 projects as shipped, without the team project and the proposal", () => {
    expect(systems.filter(isShipped)).toHaveLength(6);
    expect(systems.filter((s) => !isShipped(s)).map((s) => s.slug)).toEqual([
      "factory-de-odoo",
      "mcp-native-developer-tool",
    ]);
  });

  it("every entry has at least one tech tag", () => {
    for (const s of systems) {
      expect(s.tech.length).toBeGreaterThan(0);
    }
  });
});
