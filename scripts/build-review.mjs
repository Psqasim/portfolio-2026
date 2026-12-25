#!/usr/bin/env node
// Writes review/translations.html: every text of the site in all languages side
// by side, for a fluent reader to check. Run with `npm run build:review`, or
// with only some languages beside English: `npm run build:review -- es ar`.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { listTexts } from "./site-text.mjs";

const { locales: allLocales } = await import("../src/data/locales/index.ts");
const wanted = process.argv.slice(2);
const locales = allLocales.filter(
  ({ language }, i) =>
    i === 0 || wanted.length === 0 || wanted.includes(language.code),
);

const GROUPS = [
  ["ui.meta", "Search results and link previews"],
  ["ui.nav", "Menus and bottom bar"],
  ["ui.hero", "Hero buttons"],
  ["personal", "Hero, About and footer text"],
  ["ui.systems", "Systems section"],
  ["ui.status", "Project status badges"],
  ["systems", "Projects"],
  ["earlierWork", "Earlier work"],
  ["skills", "Skill groups"],
  ["ui.skills", "Skills section"],
  ["ui.about", "About section"],
  ["ui.achievements", "Achievements section"],
  ["achievements", "Achievements"],
  ["ui.faq", "FAQ section"],
  ["faqs", "FAQ"],
  ["ui.contact", "Contact form"],
  ["ui.chat", "Chat window"],
  ["ui", "Other small texts"],
];

// Claims about results, roles and payments: a wrong word here matters most.
const CLAIMS =
  /965|16,000|300|finalist|first|test mode|co-built|co-developer|advisor|reviewed|graded|applied|proposed|production|independently|verif/i;

const escape = (text) =>
  text.replace(
    /[&<>"]/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char],
  );

const columns = locales.map((locale) => ({
  language: locale.language,
  texts: new Map(listTexts({ ...locale, language: undefined })),
}));
const [english, ...others] = columns;
const groupOf = (path) =>
  GROUPS.find(([prefix]) => path === prefix || path.startsWith(`${prefix}.`));

let checkFirst = 0;
const sections = GROUPS.map(([prefix, title]) => {
  const rows = [...english.texts]
    .filter(([path]) => groupOf(path)?.[0] === prefix)
    .map(([path, text]) => {
      const marks = [];
      if (CLAIMS.test(text)) marks.push(["claim", "Check first: claim"]);
      else if (/\d/.test(text)) marks.push(["number", "Has a number"]);
      if (others.every(({ texts }) => texts.get(path) === text)) {
        marks.push(["same", "Kept in English"]);
      }
      if (marks[0]?.[0] === "claim") checkFirst += 1;
      const cells = columns
        .map(
          ({ language, texts }) =>
            `<td lang="${language.htmlLang}" dir="${language.dir}">${escape(texts.get(path) ?? "MISSING")}</td>`,
        )
        .join("");
      const tags = marks
        .map(([kind, label]) => `<span class="${kind}">${label}</span>`)
        .join("");
      return `<tr><th scope="row"><code>${escape(path.slice(prefix.length + 1))}</code>${tags}</th>${cells}</tr>`;
    });
  if (rows.length === 0) return "";
  return `<h2>${title}</h2><table><thead><tr><th>Where</th>${columns
    .map(({ language }) => `<th lang="${language.htmlLang}">${language.label}</th>`)
    .join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>`;
}).join("\n");

const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Translation review</title>
<style>
  body { margin: 0 auto; max-width: 1400px; padding: 24px; font: 15px/1.6 system-ui, sans-serif; color: #1a2233; background: #fff; }
  h1 { margin: 0 0 8px; font-size: 24px; } h2 { margin: 36px 0 8px; font-size: 18px; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  th, td { padding: 8px 10px; border: 1px solid #d5dbe6; text-align: left; vertical-align: top; overflow-wrap: anywhere; }
  thead th { position: sticky; top: 0; background: #eef1f7; } th:first-child { width: 16%; }
  tbody th { font-weight: 400; } code { font-size: 12px; color: #55607a; }
  [lang="ja"] { font-family: "Hiragino Sans", "Yu Gothic", "Noto Sans JP", sans-serif; }
  [lang="zh-Hans"] { font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif; }
  span { display: table; margin-top: 4px; padding: 1px 6px; border-radius: 4px; font-size: 12px; }
  .claim { background: #ffe0e0; color: #8a1111; } .number { background: #fff1cc; color: #6b4a00; } .same { background: #e4e8f0; color: #3f4a61; }
</style>
<h1>Translation review: ${locales.map(({ language }) => language.label).join(" / ")}</h1>
<p>${english.texts.size} texts. ${checkFirst} are marked “Check first: claim”: results, roles or payments, where a wrong word matters most.
The translations were written by an AI and have not been checked by a native speaker.</p>
<p>Always in English on purpose: the title Agentic AI Engineer, your name, project, company and technology names, certificate titles, schools, scores, the agent.log lines and the CV.</p>
${sections}
</html>
`;

const outDir = resolve(fileURLToPath(import.meta.url), "../../review");
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "translations.html"), html);
console.log(
  `[review] review/translations.html: ${english.texts.size} texts, ${checkFirst} to check first`,
);
