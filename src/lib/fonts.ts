import localFont from "next/font/local";

export const inter = localFont({
  src: "../fonts/InterLatin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 900",
});

export const jetbrains = localFont({
  src: "../fonts/JetBrainsMono-400.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  weight: "400",
  // Few texts use it, so it must not delay the first paint of every page.
  preload: false,
});

// Only the characters each translation uses, see scripts/build-fonts.mjs. Not
// preloaded: every language shares one layout, so every page would load all.
const notoJapanese = localFont({
  src: "../fonts/NotoSansJP-subset.woff2",
  variable: "--font-script",
  display: "swap",
  weight: "400 700",
  preload: false,
  adjustFontFallback: false,
});

const notoChinese = localFont({
  src: "../fonts/NotoSansSC-subset.woff2",
  variable: "--font-script",
  display: "swap",
  weight: "400 700",
  preload: false,
  adjustFontFallback: false,
});

const notoArabic = localFont({
  src: "../fonts/NotoSansArabic-subset.woff2",
  variable: "--font-script",
  display: "swap",
  weight: "400 700",
  preload: false,
  adjustFontFallback: false,
});

/** Extra font per language. Languages in Latin letters need none. */
export const languageFonts: Partial<Record<string, string>> = {
  ja: notoJapanese.variable,
  zh: notoChinese.variable,
  ar: notoArabic.variable,
};
