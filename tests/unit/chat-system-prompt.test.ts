import { describe, it, expect } from "vitest";
import { SYSTEM_PROMPT } from "@/lib/chat/system-prompt";

describe("SYSTEM_PROMPT", () => {
  it("is a non-empty string", () => {
    expect(typeof SYSTEM_PROMPT).toBe("string");
    expect(SYSTEM_PROMPT.length).toBeGreaterThan(0);
  });

  it("contains the approved title 'Agentic AI Engineer'", () => {
    expect(SYSTEM_PROMPT).toContain("Agentic AI Engineer");
  });

  it("contains the user-message delimiter token", () => {
    expect(SYSTEM_PROMPT).toContain("<<<USER MESSAGE>>>");
  });

  it.each([
    "junior",
    "aspiring",
    "learning",
    "exploring",
    "Frontend Developer",
    "navy",
    "military",
    "government",
  ])("does not contain forbidden term '%s' (case-insensitive)", (term) => {
    expect(SYSTEM_PROMPT.toLowerCase()).not.toContain(term.toLowerCase());
  });

  it("has the current facts", () => {
    expect(SYSTEM_PROMPT).toContain("8 AI projects, 6 shipped");
    expect(SYSTEM_PROMPT).toContain("PCAO-F");
    expect(SYSTEM_PROMPT).toContain("the repository is private");
    expect(SYSTEM_PROMPT).toContain("https://www.instagram.com/xyron_ai");
    expect(SYSTEM_PROMPT).toContain("816/1000, passed (passing score 720)");
    expect(SYSTEM_PROMPT).toContain("/Muhammad_Qasim_CV.pdf");
    expect(SYSTEM_PROMPT).not.toMatch(/\+\d{2}|\d{9}/);
  });

  it("instructs the model to mirror the visitor's language", () => {
    expect(SYSTEM_PROMPT).toContain("SAME language");
    expect(SYSTEM_PROMPT).toContain("whatever language that is");
    expect(SYSTEM_PROMPT).toContain("language of the page");
    expect(SYSTEM_PROMPT).toContain("Never translate them or spell them in another script");
    expect(SYSTEM_PROMPT).toContain("applies in every language");
    expect(SYSTEM_PROMPT).toContain("must also be fully in the visitor's language");
    expect(SYSTEM_PROMPT).toContain("Urdu");
    expect(SYSTEM_PROMPT).toContain("Roman Urdu");
  });
});
