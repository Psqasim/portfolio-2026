import { describe, expect, it, vi } from "vitest";
import { retryOnce } from "@/lib/chat/retry";

const failure = (status: number, message = "") =>
  Object.assign(new Error(message), { status });
const noWait = () => vi.fn(async () => {});

describe("retryOnce", () => {
  it("does not repeat a request that works", async () => {
    const request = vi.fn(async () => "ok");
    expect(await retryOnce(request, noWait())).toBe("ok");
    expect(request).toHaveBeenCalledTimes(1);
  });

  it("tries again after 503 high demand", async () => {
    const wait = noWait();
    const request = vi.fn(async () => "ok").mockRejectedValueOnce(failure(503));
    expect(await retryOnce(request, wait)).toBe("ok");
    expect(wait).toHaveBeenCalledWith(1000);
  });

  it("waits as long as a 429 asks for", async () => {
    const wait = noWait();
    const request = vi
      .fn(async () => "ok")
      .mockRejectedValueOnce(failure(429, "Please retry in 2.5s."));
    expect(await retryOnce(request, wait)).toBe("ok");
    expect(wait).toHaveBeenCalledWith(2750);
  });

  it("tries only once more", async () => {
    const request = vi.fn().mockRejectedValue(failure(503));
    await expect(retryOnce(request, noWait())).rejects.toThrow();
    expect(request).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["a bad key", failure(403)],
    ["a bad request", failure(400)],
    ["a long wait", failure(429, "Please retry in 45s.")],
  ])("does not repeat after %s", async (_, error) => {
    const request = vi.fn().mockRejectedValue(error);
    await expect(retryOnce(request, noWait())).rejects.toBe(error);
    expect(request).toHaveBeenCalledTimes(1);
  });
});
