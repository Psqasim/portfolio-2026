import { expect, it } from "vitest";
import { replyLanguage, scriptLanguage, textDirection } from "@/lib/chat/scriptLanguage";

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

it.each([
  ["肩書きは？", "Japanese"],
  ["他是谁？", "Chinese"],
  ["اس کا عہدہ کیا ہے؟", "Urdu, written in Urdu script"],
  ["ما هو لقبه الوظيفي؟", "Arabic"],
  ["Uska title kya hai?", "Roman Urdu"],
  ["¿Cuál es su puesto actual?", "the language the message is written in"],
  ["What is his title?", "the language the message is written in"],
  ["MCP?", "Page language"],
  ["¿Quién es?", "the language the message is written in"],
  ["Кто он?", "the language the message is written in"],
  ["👍 123", "Page language"],
])("%s is answered in %s", (text, language) => {
  expect(replyLanguage(text, "Page language")).toContain(language);
});

it("answers a very short message in the script of the page", () => {
  expect(replyLanguage("ok", "Japanese")).toContain("kana");
  expect(replyLanguage("MCP?", "Simplified Chinese")).toContain("never in pinyin");
});

it.each([
  ["MCP هو بروتوكول مفتوح", "rtl"],
  ["Qasim نے یہ بنایا ہے", "rtl"],
  ["What does مرحبا mean in English?", "auto"],
  ["Hola", "auto"],
])("%s reads %s", (text, direction) => {
  expect(textDirection(text)).toBe(direction);
});
