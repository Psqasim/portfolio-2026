import { classifyProviderError } from "./errors";

const DEFAULT_WAIT_MS = 1000;
const LONGEST_WAIT_MS = 8000;

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * How long to wait before trying again, or undefined when it is no use.
 * Gemini fails for a moment in two ways: 503 "high demand", and 429 when the
 * free plan's requests per minute are used up. A 429 says when to come back.
 */
function waitFor(error: unknown): number | undefined {
  const code = classifyProviderError(error);
  if (code === "provider_unavailable") return DEFAULT_WAIT_MS;
  if (code !== "rate_limit_exceeded") return undefined;
  const { message = "" } = error as { message?: string };
  const seconds = /retry in ([\d.]+)s/i.exec(message)?.[1];
  if (!seconds) return DEFAULT_WAIT_MS;
  const wait = Math.ceil(Number(seconds) * 1000) + 250;
  return wait <= LONGEST_WAIT_MS ? wait : undefined;
}

/** Runs a Gemini request, and once more if the error is a temporary one. */
export async function retryOnce<T>(
  request: () => Promise<T>,
  wait: (ms: number) => Promise<void> = sleep,
): Promise<T> {
  try {
    return await request();
  } catch (error) {
    const ms = waitFor(error);
    if (ms === undefined) throw error;
    console.warn(`[chat] temporary provider error, trying again in ${ms} ms`);
    await wait(ms);
    return request();
  }
}
