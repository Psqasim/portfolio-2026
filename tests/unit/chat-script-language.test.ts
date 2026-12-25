import { expect, it } from "vitest";
import { scriptLanguage } from "@/lib/chat/scriptLanguage";

it.each([
  ["肩書きを教えてください。", "ja"],
  ["Qasimはどんな人？", "ja"],
  ["他的职位是什么？", "zh-Hans"],
  ["What is his title?", undefined],
  ["Uska tech stack kya hai?", undefined],
  ["اس کا ٹیک سٹیک کیا ہے؟", undefined],
])("%s -> %s", (text, language) => {
  expect(scriptLanguage(text)).toBe(language);
});
