import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildContent, locales } from "@/data/locales";
import { ar } from "@/data/locales/ar";
import { en } from "@/data/locales/en";
import type { Messages } from "@/data/locales/types";
import { listTexts, scriptCharacters } from "../../scripts/site-text.mjs";

const textsOf = (messages: Messages) =>
  new Map(listTexts({ ...messages, language: undefined }));

const english = textsOf(en);
const translations = locales
  .filter((locale) => locale !== en)
  .map((locale) => [locale.language.code, locale] as const);

/** Texts that are meant to read the same in every language. */
const SAME_ON_PURPOSE = /^(\d[\d,+%/]*|K8s|Docusaurus|[\d– ]+|Yami Sukehiro|commits)$/;

/** Decorative Japanese words, on the English page as well. */
const ACCENTS = /\.(kanji|accent)$|^ui\.preloader\.status$/;

// "24/7" as it is written in the other languages. Thousands may be separated
// in another way: "16,000" is "16 000" in Spanish.
const numbersIn = (text: string): string[] =>
  text
    .replace(/24時間365日|7×24|على مدار الساعة طوال أيام الأسبوع/g, "24/7")
    .replace(/(?<=\d)[,\u00a0](?=\d{3})/g, "")
    .match(/\d+/g) ?? [];
const FONT_NAMES: Record<string, string> = {
  ja: "NotoSansJP-subset",
  zh: "NotoSansSC-subset",
  ar: "NotoSansArabic-subset",
};

it("lists the languages in menu order", () => {
  expect(locales.map(({ language }) => language.label)).toEqual([
    "English",
    "Español",
    "العربية",
    "简体中文",
    "日本語",
  ]);
});

describe.each(translations)("%s translation", (code, messages) => {
  const texts = textsOf(messages);

  it("has every text of the English version, and nothing extra", () => {
    expect([...texts.keys()].sort()).toEqual([...english.keys()].sort());
  });

  it("has no empty text", () => {
    expect([...texts].filter(([, text]) => !text.trim())).toEqual([]);
  });

  it("leaves nothing in English by accident", () => {
    const untranslated = [...texts].filter(
      ([path, text]) =>
        text === english.get(path) &&
          !SAME_ON_PURPOSE.test(text) &&
          !ACCENTS.test(path),
    );
    expect(untranslated).toEqual([]);
  });

  it("keeps every number of the English text", () => {
    const lost = [...english].flatMap(([path, text]) => {
      const kept = numbersIn(texts.get(path) ?? "");
      return numbersIn(text)
        .filter((number) => !kept.includes(number))
        .map((number) => `${path}: ${number}`);
    });
    expect(lost).toEqual([]);
  });

  it("adds no number of its own, except months in dates", () => {
    const added = [...texts].flatMap(([path, text]) => {
      if (path.endsWith(".date")) return [];
      const source = numbersIn(english.get(path) ?? "");
      // "Bilingual" and "per hour" are written with digits in Japanese.
      return numbersIn(text.replace(/2言語|1時間/g, ""))
        .filter((number) => !source.includes(number))
        .map((number) => `${path}: ${number}`);
    });
    expect(added).toEqual([]);
  });

  it("makes no \"first in the country\" claim", () => {
    for (const text of [...english.values(), ...texts.values()]) {
      expect(text).not.toMatch(/Pakistan[’']s first|パキスタン初|巴基斯坦首|primer[oa]? .*Pakist|أول .*باكستان/);
    }
  });

  it("keeps the placeholders", () => {
    const placeholders = (text = "") => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const [path, text] of english) {
      expect(placeholders(texts.get(path)), path).toEqual(placeholders(text));
    }
  });

  it("keeps the title and the names in English", () => {
    const { personal, systems, earlierWork, achievements } =
      buildContent(messages);
    const reference = buildContent(en);
    expect(personal.title).toBe("Agentic AI Engineer");
    expect(personal.fullName).toBe("Muhammad Qasim");
    expect(messages.ui.meta.title).toContain(
      "Muhammad Qasim — Agentic AI Engineer",
    );
    const names = (items: { name: string }[]) => items.map(({ name }) => name);
    expect(names(systems)).toEqual(names(reference.systems));
    expect(names(earlierWork)).toEqual(names(reference.earlierWork));
    expect(achievements.map(({ title, score }) => [title, score])).toEqual(
      reference.achievements.map(({ title, score }) => [title, score]),
    );
  });

  it("has every character in its font (else run npm run build:fonts)", () => {
    const name = FONT_NAMES[code];
    if (!name) {
      // Latin letters: the ranges Inter was cut down to, see build-fonts.mjs.
      const missing = [...new Set([...texts.values()].join(""))].filter(
        (char) =>
          !/[\u0020-\u017f\u2000-\u206f\u2190-\u2193🤖]/u.test(char),
      );
      const accents = [...texts].filter(([path]) => ACCENTS.test(path));
      expect(missing.filter((c) => !accents.some(([, t]) => t.includes(c)))).toEqual([]);
      return;
    }
    const list = readFileSync(
      resolve(__dirname, `../../src/fonts/${name}.txt`),
      "utf8",
    ).trim();
    expect(list).toBe(scriptCharacters([...texts]));
  });
});

it("keeps lists of Latin names in Arabic order", () => {
  // Without a right-to-left mark, "Python، TypeScript" runs from left to right.
  const { personal, faqs, systems, ui } = ar;
  const texts = listTexts({ personal, faqs, systems, ui });
  const wrong = [...texts].filter(([, text]) => /[A-Za-z0-9)][،.:] [A-Za-z0-9]/.test(text));
  expect(wrong).toEqual([]);
});
