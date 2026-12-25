// POST /api/chat — streamed agent route. Server-side only.
// Contract: specs/002-chatbot-widget/contracts/chat-api.md

import { z } from "zod";
import { languages } from "@/data/locales";
import { runChat, type ChatEvent } from "@/lib/chat/agent";
import { sanitize } from "@/lib/chat/sanitizer";
import { check as checkRateLimit } from "@/lib/chat/rate-limiter";
import {
  classifyProviderError,
  errorResponseBody,
  httpStatusFor,
  logProviderError,
  makeChatError,
} from "@/lib/chat/errors";
import { SSE_HEADERS, makeSseStream } from "@/lib/chat/sse";
import type { ChatErrorCode } from "@/types/chat";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RequestSchema = z.object({
  message: z.string().min(1).max(500),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(8000),
      }),
    )
    .max(40)
    .default([]),
  /** Language of the page the visitor is on; unknown values mean English. */
  language: z.string().max(20).optional(),
});

/** "zh" -> "Simplified Chinese" */
function languageName(code?: string): string {
  const match = languages.find((language) => language.code === code);
  const name = new Intl.DisplayNames(["en"], { type: "language" });
  return name.of(match?.htmlLang ?? "en") ?? "English";
}

function jsonError(
  code: ChatErrorCode,
  options: { resetAt?: string } = {},
): Response {
  const error = makeChatError(code, options);
  return Response.json(errorResponseBody(error), {
    status: httpStatusFor(code),
  });
}

function resolveIp(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const real = headers.get("x-real-ip");
  if (real && real.trim()) return real.trim();
  return "unknown";
}

function isMessageTooBig(error: z.ZodError): boolean {
  return error.issues.some(
    (issue) =>
      issue.path[0] === "message" &&
      issue.code === "too_big",
  );
}

export async function POST(request: Request): Promise<Response> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return jsonError("invalid_input");
  }

  const parsed = RequestSchema.safeParse(raw);
  if (!parsed.success) {
    if (isMessageTooBig(parsed.error)) {
      return jsonError("input_too_long");
    }
    return jsonError("invalid_input");
  }

  const ip = resolveIp(request.headers);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return jsonError("rate_limited", {
      resetAt: new Date(limit.resetAt).toISOString(),
    });
  }

  const sanitized = sanitize(parsed.data.message);
  if (!sanitized.ok) {
    return jsonError(
      sanitized.reason === "too_long" ? "input_too_long" : "invalid_input",
    );
  }

  // Pull the first event before committing to a 200 SSE response, so provider
  // failures that happen before any token (bad key, quota, outage) still map
  // to a proper HTTP error status.
  const iterator = runChat(
    parsed.data.history,
    sanitized.text,
    languageName(parsed.data.language),
  )[Symbol.asyncIterator]();
  let first: IteratorResult<ChatEvent>;
  try {
    first = await iterator.next();
  } catch (err) {
    const code = classifyProviderError(err);
    logProviderError(code, err);
    return jsonError(code);
  }

  const { stream, emit, close } = makeSseStream();

  function forward(ev: ChatEvent): void {
    if (ev.type === "tool_call") emit("tool_call", { name: ev.name });
    else emit("delta", { text: ev.text });
  }

  void (async () => {
    try {
      let current = first;
      while (!current.done) {
        forward(current.value);
        current = await iterator.next();
      }
      emit("done", { finishReason: "stop" });
    } catch (err) {
      const code = classifyProviderError(err);
      logProviderError(code, err);
      emit("error", makeChatError(code));
    } finally {
      close();
    }
  })();

  return new Response(stream, { status: 200, headers: SSE_HEADERS });
}

export function GET(): Response {
  return new Response(null, {
    status: 405,
    headers: { Allow: "POST" },
  });
}

export const PUT = GET;
export const DELETE = GET;
export const PATCH = GET;
