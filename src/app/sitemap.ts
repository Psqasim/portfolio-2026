import type { MetadataRoute } from "next";
import { languagePath, languages } from "@/data/locales";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => (path === "/" ? SITE_URL : SITE_URL + path);
  const alternates = Object.fromEntries(
    languages.map((language) => [
      language.htmlLang,
      url(languagePath(language)),
    ]),
  );

  return languages.map((language) => ({
    url: url(languagePath(language)),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: languagePath(language) === "/" ? 1 : 0.8,
    alternates: { languages: alternates },
  }));
}
