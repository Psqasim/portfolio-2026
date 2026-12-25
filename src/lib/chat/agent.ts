import {
  GoogleGenerativeAI,
  type Content,
  type FunctionCall,
  type Part,
} from "@google/generative-ai";
import { scriptLanguage } from "./scriptLanguage";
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
  tools: [{ functionDeclarations }],
});

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export type ChatEvent =
  | { type: "tool_call"; name: string }
  | { type: "delta"; text: string };

const LANGUAGE_NAMES = { ja: "Japanese", "zh-Hans": "Simplified Chinese" };

/**
 * The model sometimes answers Japanese and Chinese in English, mostly when it
 * declines something, so those messages get a reminder of their own.
 */
function instructionsFor(message: string): string {
  const language = scriptLanguage(message);
  if (!language) return SYSTEM_PROMPT;
  const name = LANGUAGE_NAMES[language];
  return `${SYSTEM_PROMPT}

# This reply
The visitor's latest message is in ${name}. Write the whole reply in ${name}, also when declining or redirecting, and translate every description taken from tool data. Keep only Agentic AI Engineer, Qasim's name, project and technology names, and scores in English. If the visitor explicitly asks for another supported language, use that one.`;
}

function toContents(history: ChatTurn[], message: string): Content[] {
  // Gemini requires the conversation to start with a user turn.
  const firstUser = history.findIndex((t) => t.role === "user");
  const usable = firstUser === -1 ? [] : history.slice(firstUser);
  return [
    ...usable.map<Content>((t) => ({
      role: t.role === "assistant" ? "model" : "user",
      parts: [{ text: t.content }],
    })),
    { role: "user", parts: [{ text: message }] },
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
): AsyncGenerator<ChatEvent> {
  const contents = toContents(history, message);
  const systemInstruction = instructionsFor(message);

  for (let round = 0; round < MAX_ROUNDS; round++) {
    const result = await model.generateContentStream({
      contents,
      systemInstruction,
    });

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
