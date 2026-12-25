export type ScriptLanguage = "ja" | "zh-Hans";

/** Kana means Japanese, and Chinese characters without kana mean Chinese. */
export function scriptLanguage(text: string): ScriptLanguage | undefined {
  if (/[\u3040-\u30ff]/.test(text)) return "ja";
  if (/[\u4e00-\u9fff]/.test(text)) return "zh-Hans";
  return undefined;
}

/**
 * Arabic and Urdu read from right to left, also when a message starts with a
 * Latin name such as "MCP", where `auto` alone would choose wrongly.
 */
export function textDirection(text: string): "rtl" | "auto" {
  const arabic = text.match(/[\u0620-\u06d3]/g)?.length ?? 0;
  const latin = text.match(/[a-z]/gi)?.length ?? 0;
  return arabic > 0 && arabic * 2 >= latin ? "rtl" : "auto";
}

// Letters that Urdu has and Arabic does not.
const URDU_LETTERS = /[\u0679\u067e\u0686\u0688\u0691\u06a9\u06af\u06ba\u06be\u06c1\u06cc\u06d2]/;

const JAPANESE = "Japanese, written in kana and kanji";
const CHINESE =
  "Chinese, written in Chinese characters and never in pinyin (Simplified, unless the message uses Traditional ones)";
// Translated word for word, "shipped" is cargo and "bootcamp" a military camp.
const ARABIC =
  "Arabic. For \"shipped\" write أنجز or منجز and never شحن; for \"bootcamp\" write برنامج تدريبي مكثف and never معسكر; for \"Architecture Reviewer & MCP Advisor\" write مراجع البنية البرمجية ومستشار MCP; write each status in Arabic; leave \"Agentic AI Engineer\" in English without a translation";
const PAGE_LANGUAGES: Record<string, string> = {
  Japanese: JAPANESE,
  "Simplified Chinese": CHINESE,
  Arabic: ARABIC,
};

// Everyday Urdu words in Latin letters that English and Spanish do not have.
const ROMAN_URDU =
  /\b(hai|hain|kya|kyun|kyu|kaise|kahan|kaun|kitne|kitna|nahi|nahin|aur|uska|uski|uske|iska|iski|unka|batao|bataye|bataiye|karta|karte|karti|kaam|mujhe|wo|woh|tha|thi|aap|bhi|liye|sakta|sakte|chahiye)\b/i;

/**
 * Tells the model which language to answer in. Letters settle it for most
 * scripts; for the others the model reads the words itself. `pageLanguage` is
 * for messages that are too short to tell.
 */
export function replyLanguage(text: string, pageLanguage: string): string {
  const language = scriptLanguage(text);
  if (language === "ja") return JAPANESE;
  if (language === "zh-Hans") return CHINESE;
  if (URDU_LETTERS.test(text)) return "Urdu, written in Urdu script (اردو) and never in Latin letters";
  if (/[\u0600-\u06ff]/.test(text)) {
    return `the language of the message, most likely ${ARABIC}`;
  }
  if (ROMAN_URDU.test(text)) {
    return "Roman Urdu: Urdu words in Latin letters, not English and not Hindi script";
  }
  const words = text.match(/\p{L}[\p{L}\p{M}'’-]*/gu) ?? [];
  const accented = /[¿¡]/.test(text) || /[^\x00-\x7f]/.test(words.join(""));
  if (words.length <= 2 && !accented) {
    return PAGE_LANGUAGES[pageLanguage] ?? pageLanguage;
  }
  return "the language the message is written in. Use English only if the message is in English";
}
