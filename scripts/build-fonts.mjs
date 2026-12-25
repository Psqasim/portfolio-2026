#!/usr/bin/env node
// Rebuilds the Japanese and Chinese fonts with only the characters the
// translations use. Run `npm run build:fonts` after changing a translation;
// a unit test fails when a character is missing.
//
// Needs Python with fontTools and brotli: pip install fonttools brotli

import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { cjkCharacters, listTexts } from "./site-text.mjs";

const { ja } = await import("../src/data/locales/ja.ts");
const { zh } = await import("../src/data/locales/zh.ts");

const SOURCE = "https://raw.githubusercontent.com/google/fonts/main/ofl";
const FONTS = [
  {
    messages: ja,
    name: "NotoSansJP-subset",
    url: `${SOURCE}/notosansjp/NotoSansJP%5Bwght%5D.ttf`,
  },
  {
    messages: zh,
    name: "NotoSansSC-subset",
    url: `${SOURCE}/notosanssc/NotoSansSC%5Bwght%5D.ttf`,
  },
];

const outDir = resolve(fileURLToPath(import.meta.url), "../../src/fonts");
mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "site-fonts-"));
const python = (module, ...args) =>
  execFileSync("python3", ["-m", module, ...args], { stdio: "pipe" });

try {
  for (const { messages, name, url } of FONTS) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    const source = join(work, `${name}.ttf`);
    writeFileSync(source, Buffer.from(await response.arrayBuffer()));

    // The language names are drawn with the device's font, see LanguageMenu.
    const chars = cjkCharacters(
      listTexts({ ...messages, language: undefined }),
    );
    const list = join(outDir, `${name}.txt`);
    writeFileSync(list, chars + "\n");

    const small = join(work, `${name}-small.ttf`);
    const out = join(outDir, `${name}.woff2`);
    python("fontTools.subset", source, `--text-file=${list}`, "--layout-features=kern,locl,palt", `--output-file=${small}`);
    python("fontTools.varLib.instancer", small, "wght=400:700", "-o", join(work, "final.ttf"));
    python("fontTools.ttLib.woff2", "compress", "-o", out, join(work, "final.ttf"));
    console.log(`[fonts] ${name}: ${[...chars].length} characters, ${(statSync(out).size / 1024).toFixed(0)} KB`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
