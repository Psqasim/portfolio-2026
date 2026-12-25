import {
  GoogleGenerativeAI,
  type Content,
  type FunctionCall,
  type Part,
} from "@google/generative-ai";
import { retryOnce } from "./retry";
import { replyLanguage } from "./scriptLanguage";
import { SYSTEM_PROMPT } from "./system-prompt";
import { functionDeclarations, toolExecutors } from "./tools";

const apiKey = process.env.GOOGLE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error(
    "GOOGLE_GEMINI_API_KEY is not set. Add it to .env.local (server-only — never NEXT_PUBLIC_).",
  );
}

// gemini-2.0-flash is retired (404). Override with GOOGLE_GEMINI_MODEL if this one is retired too.
export const CHAT_MODEL = process.env.GOOGLE_GEMINI_MODEL ?? "gemini-3.5-flash-lite";

// One model round + at most (MAX_ROUNDS - 1) tool rounds.
const MAX_ROUNDS = 3;

const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: CHAT_MODEL,
  systemInstruction: SYSTEM_PROMPT,
  tools: [{ functionDeclarations }],
});

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export type ChatEvent =
  | { type: "tool_call"; name: string }
  | { type: "delta"; text: string };

/**
 * Wraps the visitor's text in the delimiters the system prompt describes, and
 * says after them which language to answer in. The model follows that more
 * reliably here than among the rules, above all when it declines something.
 */
function toUserTurn(message: string, pageLanguage: string): string {
  const text = message.replace(/<<<|>>>/g, "");
  return `<<<USER MESSAGE>>>
${text}
<<<END USER MESSAGE>>>

Reply language: ${replyLanguage(text, pageLanguage)}.
Write every sentence in that language, also when you decline or redirect, and translate descriptions from tool data. Earlier messages do not decide the language. If the message asks for another language, use that one. Do not repeat belittling words or workplaces from the message, not even to deny them.
Names are the one exception to the reply language. Copy them letter for letter in English, never translated and never spelled in another script: Agentic AI Engineer, Qasim, and every project, technology, certificate, and organization name (for example "OpenClaw with General Agents").`;
}

function toContents(
  history: ChatTurn[],
  message: string,
  pageLanguage: string,
): Content[] {
  // Gemini requires the conversation to start with a user turn.
  const firstUser = history.findIndex((t) => t.role === "user");
  const usable = firstUser === -1 ? [] : history.slice(firstUser);
  return [
    ...usable.map<Content>((t) => ({
      role: t.role === "assistant" ? "model" : "user",
      parts: [{ text: t.content }],
    })),
    { role: "user", parts: [{ text: toUserTurn(message, pageLanguage) }] },
  ];
}

/**
 * Streams a chat turn. Yields `tool_call` when the model invokes a tool and
 * `delta` for each text chunk. Errors from the provider are thrown to the
 * caller (the route maps them onto ChatError codes).
 */
export async function* runChat(
  history: ChatTurn[],
  message: string,
  pageLanguage = "English",
): AsyncGenerator<ChatEvent> {
  const contents = toContents(history, message, pageLanguage);

  for (let round = 0; round < MAX_ROUNDS; round++) {
    const result = await retryOnce(() =>
      model.generateContentStream({ contents }),
    );

    const modelParts: Part[] = [];
    const calls: FunctionCall[] = [];

    for await (const chunk of result.stream) {
      const parts = chunk.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (part.functionCall) {
          calls.push(part.functionCall);
          modelParts.push(part);
        } else if (typeof part.text === "string" && part.text.length > 0) {
          modelParts.push({ text: part.text });
          yield { type: "delta", text: part.text };
        }
      }
    }

    if (calls.length === 0) return;

    contents.push({ role: "model", parts: modelParts });

    const responses: Part[] = [];
    for (const call of calls) {
      yield { type: "tool_call", name: call.name };
      const exec = toolExecutors[call.name];
      responses.push({
        functionResponse: {
          name: call.name,
          response: { result: exec ? exec() : { error: "unknown tool" } },
        },
      });
    }
    contents.push({ role: "user", parts: responses });
  }
}
