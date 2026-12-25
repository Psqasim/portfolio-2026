#!/usr/bin/env node
// Rebuilds the Japanese, Chinese and Arabic fonts with only the characters the
// translations use, and Inter with only Latin letters. Run `npm run
// build:fonts` after changing a translation; a unit test fails when a
// character is missing. src/fonts/InterVariable.woff2 is the full Inter; the
// site ships the small one.
//
// Needs Python with fontTools and brotli: pip install fonttools brotli

import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { scriptCharacters, listTexts } from "./site-text.mjs";

const { ja } = await import("../src/data/locales/ja.ts");
const { zh } = await import("../src/data/locales/zh.ts");
const { ar } = await import("../src/data/locales/ar.ts");

const SOURCE = "https://raw.githubusercontent.com/google/fonts/main/ofl";
const CJK_FEATURES = "kern,locl,palt";
// Arabic letters change shape and join: that is all done by these features.
const ARABIC_FEATURES =
  "ccmp,isol,init,medi,fina,rlig,liga,calt,kern,mark,mkmk";
const FONTS = [
  {
    messages: ja,
    name: "NotoSansJP-subset",
    url: `${SOURCE}/notosansjp/NotoSansJP%5Bwght%5D.ttf`,
    features: CJK_FEATURES,
    axes: [],
  },
  {
    messages: zh,
    name: "NotoSansSC-subset",
    url: `${SOURCE}/notosanssc/NotoSansSC%5Bwght%5D.ttf`,
    features: CJK_FEATURES,
    axes: [],
  },
  {
    messages: ar,
    name: "NotoSansArabic-subset",
    url: `${SOURCE}/notosansarabic/NotoSansArabic%5Bwdth,wght%5D.ttf`,
    features: ARABIC_FEATURES,
    axes: ["wdth=100"],
  },
];

/** Latin letters with accents, punctuation, arrows and the shapes we draw. */
const LATIN =
  "U+0020-017F,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+25A0-25FF";

const outDir = resolve(fileURLToPath(import.meta.url), "../../src/fonts");
mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "site-fonts-"));
const python = (module, ...args) =>
  execFileSync("python3", ["-m", module, ...args], { stdio: "pipe" });

try {
  const inter = join(work, "inter.ttf");
  const interOut = join(outDir, "InterLatin.woff2");
  python("fontTools.subset", join(outDir, "InterVariable.woff2"), `--unicodes=${LATIN}`, `--output-file=${inter}`);
  python("fontTools.varLib.instancer", inter, "wght=400:900", "-o", join(work, "inter-final.ttf"));
  python("fontTools.ttLib.woff2", "compress", "-o", interOut, join(work, "inter-final.ttf"));
  console.log(`[fonts] InterLatin: ${(statSync(interOut).size / 1024).toFixed(0)} KB`);

  for (const { messages, name, url, features, axes } of FONTS) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    const source = join(work, `${name}.ttf`);
    writeFileSync(source, Buffer.from(await response.arrayBuffer()));

    // The language names are drawn with the device's font, see LanguageMenu.
    const chars = scriptCharacters(
      listTexts({ ...messages, language: undefined }),
    );
    const list = join(outDir, `${name}.txt`);
    writeFileSync(list, chars + "\n");

    const small = join(work, `${name}-small.ttf`);
    const out = join(outDir, `${name}.woff2`);
    python("fontTools.subset", source, `--text-file=${list}`, `--layout-features=${features}`, `--output-file=${small}`);
    python("fontTools.varLib.instancer", small, "wght=400:700", ...axes, "-o", join(work, "final.ttf"));
    python("fontTools.ttLib.woff2", "compress", "-o", out, join(work, "final.ttf"));
    console.log(`[fonts] ${name}: ${[...chars].length} characters, ${(statSync(out).size / 1024).toFixed(0)} KB`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
