import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { languages } from "@/data/locales";

beforeAll(() => {
  process.env.GOOGLE_GEMINI_API_KEY = "test-key-for-input-tests";
});

const { runChat } = vi.hoisted(() => ({
  runChat: vi.fn(async function* () {
    yield { type: "delta", text: "ok" };
  }),
}));
vi.mock("@/lib/chat/agent", () => ({ runChat }));

async function post(body: unknown): Promise<Response> {
  const { POST } = await import("@/app/api/chat/route");
  return POST(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
}

async function errorCode(response: Response): Promise<string> {
  const body = (await response.json()) as { error: { code: string } };
  return body.error.code;
}

const turn = { role: "user", content: "hi" };

describe("POST /api/chat — what visitors can send", () => {
  beforeEach(async () => {
    const { __resetForTests } = await import("@/lib/chat/rate-limiter");
    __resetForTests();
    runChat.mockClear();
  });

  it.each([
    ["en", "What has Qasim built?"],
    ["es", "¿Qué sistemas ha creado Qasim?"],
    ["ar", "ما الأنظمة التي بناها Qasim؟"],
    ["zh", "Qasim 开发了哪些系统？"],
    ["ja", "Qasimはどんなシステムを開発しましたか？"],
  ])("passes a message in %s on unchanged", async (language, message) => {
    expect(languages.map(({ code }) => code)).toContain(language);
    const response = await post({ message, history: [turn], language });
    expect(response.status).toBe(200);
    expect(await response.text()).toContain('"ok"');
    expect(runChat).toHaveBeenCalledWith([turn], message, expect.any(String));
  });

  it("accepts exactly 500 characters, and a message without history", async () => {
    expect((await post({ message: "ي".repeat(500) })).status).toBe(200);
  });

  it.each(["x", "語"])("refuses 501 times %s as too long", async (char) => {
    const response = await post({ message: char.repeat(501) });
    expect(response.status).toBe(413);
    expect(await errorCode(response)).toBe("input_too_long");
    expect(runChat).not.toHaveBeenCalled();
  });

  it.each<[string, unknown]>([
    ["an empty message", { message: "" }],
    ["only spaces", { message: "   " }],
    ["a number as message", { message: 42 }],
    ["null as message", { message: null }],
    ["a list as message", { message: ["hi"] }],
    ["an object as message", { message: { text: "hi" } }],
    ["no object at all", "hi"],
    ["null", null],
    ["history that is not a list", { message: "hi", history: "hi" }],
    ["an unknown role", { message: "hi", history: [{ role: "system", content: "x" }] }],
    ["a turn without text", { message: "hi", history: [{ role: "user" }] }],
    ["more than 40 turns", { message: "hi", history: Array(41).fill(turn) }],
    ["a language that is not text", { message: "hi", language: 5 }],
  ])("refuses %s", async (_, body) => {
    const response = await post(body);
    expect(response.status).toBe(400);
    expect(await errorCode(response)).toBe("invalid_input");
    expect(runChat).not.toHaveBeenCalled();
  });

  it("refuses a huge list of wrong turns quickly", async () => {
    const started = performance.now();
    const response = await post({ message: "hi", history: Array(500_000).fill(0) });
    expect(response.status).toBe(400);
    expect(performance.now() - started).toBeLessThan(2000);
  });
});
