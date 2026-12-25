#!/usr/bin/env node
// Emit public/llms.txt from the typed data modules. Run via `tsx scripts/build-llms-txt.mjs`.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "..");

const personalMod = await import(
  pathToFileURL(resolve(repoRoot, "src/data/personal.ts")).href
);
const systemsMod = await import(
  pathToFileURL(resolve(repoRoot, "src/data/systems.ts")).href
);
const achievementsMod = await import(
  pathToFileURL(resolve(repoRoot, "src/data/achievements.ts")).href
);
const faqMod = await import(
  pathToFileURL(resolve(repoRoot, "src/data/faq.ts")).href
);
const { languages, languagePath } = await import(
  pathToFileURL(resolve(repoRoot, "src/data/locales/index.ts")).href
);
const { CV_PATH, SITE_URL } = await import(
  pathToFileURL(resolve(repoRoot, "src/lib/site.ts")).href
);
const { personal } = personalMod;
const { isShipped, systems } = systemsMod;
const { achievements } = achievementsMod;
const { faqs } = faqMod;

const header = [
  `# ${personal.fullName} — ${personal.title}`,
  "",
  `${personal.location}. ${personal.heroDescription}`,
  "",
  "## Languages",
  "",
  ...languages.map(
    (language) =>
      `- ${language.label}: ${SITE_URL}${languagePath(language).replace(/^\/$/, "")}`,
  ),
  "",
  "## About",
  "",
  personal.aboutBio,
  "",
];

const describe = (s) => {
  const head = `- ${s.name}${s.roleBadge ? ` (${s.roleBadge})` : ""} — ${s.tagline}`;
  const full = s.description ? `${head}\n  ${s.description}` : head;
  if (s.githubUrl) return `${full}\n  ${s.githubUrl}`;
  return s.liveUrl ? `${full}\n  ${s.liveLabel ?? "Live"}: ${s.liveUrl}` : full;
};
const shipped = systems.filter(isShipped);
const others = systems.filter((s) => !isShipped(s));
const systemLines = [
  `${systems.length} AI projects, ${shipped.length} shipped.`,
  "",
  "## Shipped AI systems",
  "",
  ...shipped.map(describe),
  "",
  "## Not shipped: team project and proposal",
  "",
  ...others.map(describe),
];

const achievementLines = [
  "",
  "## Achievements & certifications",
  "",
  ...achievements.map((a) => {
    const extra = [a.isResult && "exam result", a.score && `score ${a.score}`, a.highlight].filter(Boolean);
    return [
      `- ${a.title} — ${a.issuer}, ${a.date}${extra.length ? ` (${extra.join("; ")})` : ""}`,
      ...(a.description ? [`  ${a.description}`] : []),
      ...(a.links ?? []).map((l) => `  ${l.label}: ${l.href}`),
    ].join("\n");
  }),
  "",
  "## FAQ",
  "",
  ...faqs.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}`, ""]),
];

const contact = [
  "",
  "## Contact",
  "",
  `Email: ${personal.email}`,
  `CV (PDF): ${SITE_URL}${CV_PATH}`,
  ...personal.socials
    .filter((s) => s.href !== "#" && s.platform !== "email")
    .map((s) => `${s.label}: ${s.href}`),
  "",
];

const body = [...header, ...systemLines, ...achievementLines, ...contact].join("\n");

const outPath = resolve(repoRoot, "public/llms.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, body, "utf8");

console.log(`[build-llms-txt] wrote ${outPath} (${body.length} bytes)`);
