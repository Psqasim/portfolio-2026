export type ScriptLanguage = "ja" | "zh-Hans";

/** Kana means Japanese, and Chinese characters without kana mean Chinese. */
export function scriptLanguage(text: string): ScriptLanguage | undefined {
  if (/[\u3040-\u30ff]/.test(text)) return "ja";
  if (/[\u4e00-\u9fff]/.test(text)) return "zh-Hans";
  return undefined;
}
