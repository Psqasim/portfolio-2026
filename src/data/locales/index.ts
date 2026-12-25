import {
  achievements as achievementFacts,
  type Achievement,
} from "@/data/achievements";
import type { FAQ } from "@/data/faq";
import { personal as personalFacts } from "@/data/personal";
import { skillCategories as skillFacts } from "@/data/skills";
import {
  earlierWork as earlierWorkFacts,
  systems as systemFacts,
  type EarlierProject,
} from "@/data/systems";
import { ar } from "@/data/locales/ar";
import { en } from "@/data/locales/en";
import { es } from "@/data/locales/es";
import { ja } from "@/data/locales/ja";
import type { Language, Messages, UiText } from "@/data/locales/types";
import { zh } from "@/data/locales/zh";
import type { PersonalProfile, SkillCategory, System } from "@/types";

/**
 * Every language of the site, in menu order; the first one is the default.
 * To add one, write its translation file and list it here.
 */
export const locales: Messages[] = [en, es, ar, zh, ja];

export const defaultLanguage: Language = en.language;
export const languages: Language[] = locales.map((locale) => locale.language);

export type { Messages };

/** What a page needs to show the whole site in one language. */
export interface Content {
  language: Language;
  /** Only what the language menu needs to know about the others. */
  languages: Language[];
  ui: UiText;
  personal: PersonalProfile;
  systems: System[];
  earlierWork: EarlierProject[];
  achievements: Achievement[];
  faqs: FAQ[];
  skillCategories: SkillCategory[];
}

/** URL of a language: `/` for the default one, `/ja` for Japanese. */
export function languagePath({ code }: Language): string {
  return code === defaultLanguage.code ? "/" : `/${code}`;
}

export function findMessages(code: string): Messages | undefined {
  return locales.find((locale) => locale.language.code === code);
}

/** Combines the shared facts (links, names, images) with one language's text. */
export function buildContent(messages: Messages): Content {
  const { language, ui, personal, faqs } = messages;
  return {
    language,
    languages,
    ui,
    faqs,
    personal: {
      ...personalFacts,
      tagline: personal.tagline,
      location: personal.location,
      heroDescription: personal.heroDescription,
      heroMetrics: personal.heroMetrics,
      aboutBio: personal.aboutBio,
      quote: personal.quote,
      education: personalFacts.education.map((entry, i) => ({
        ...entry,
        dateRange: personal.educationDates[i] ?? entry.dateRange,
      })),
    },
    systems: systemFacts.map((system) => ({
      ...system,
      ...messages.systems[system.slug],
    })),
    earlierWork: earlierWorkFacts.map((project) => ({
      ...project,
      ...messages.earlierWork[project.name],
    })),
    achievements: achievementFacts.map((item) => {
      const text = messages.achievements[item.title];
      return {
        ...item,
        ...text,
        links: item.links?.map((link, i) => ({
          ...link,
          label: text?.links?.[i] ?? link.label,
        })),
      };
    }),
    skillCategories: skillFacts.map((category) => ({
      ...category,
      ...messages.skills[category.slug],
    })),
  };
}
