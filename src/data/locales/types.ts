/** Facts about a language. `code` is also its URL: `/ja`. */
export interface Language {
  code: string;
  /** Value of `<html lang>`, which also picks the right character shapes. */
  htmlLang: string;
  ogLocale: string;
  /** Its own name, as shown in the language menu. */
  label: string;
  /** Picture beside it, from public/flags. Arabic has a letter, not a flag. */
  flag: string;
  dir: "ltr" | "rtl";
  /** Language of the decorative accents, when it is another one. */
  accentLang?: string;
}

export interface SystemText {
  tagline: string;
  description?: string;
  roleBadge?: string;
  liveLabel?: string;
  metrics: { label: string; value: string }[];
}

export interface EarlierWorkText {
  description: string;
  category: string;
}

export interface AchievementText {
  date: string;
  highlight?: string;
  description?: string;
  links?: string[];
}

/** Interface text. `{name}` marks a value filled in by `fill()`. */
export interface UiText {
  meta: {
    title: string;
    description: string;
    ogDescription: string;
    twitterDescription: string;
    siteName: string;
    imageAlt: string;
  };
  nav: {
    home: string;
    systems: string;
    skills: string;
    about: string;
    achievements: string;
    faq: string;
    contact: string;
    more: string;
    closeMenu: string;
    primaryLabel: string;
    sectionsLabel: string;
    footerLabel: string;
    homeLink: string;
    language: string;
  };
  theme: { toggle: string; toLight: string; toDark: string };
  preloader: { accent: string; headline: string; status: string };
  hero: { viewWork: string; askAgent: string; downloadCv: string };
  systems: {
    title: string;
    accent: string;
    showEarlier: string;
    hideEarlier: string;
    preview: string;
    live: string;
    private: string;
    privateRepository: string;
  };
  status: { LIVE: string; SHIPPED: string; ACTIVE: string; APPLIED: string };
  skills: { title: string; accent: string };
  about: { title: string; accent: string; portrait: string; current: string; program: string };
  achievements: {
    title: string;
    accent: string;
    view: string;
    certificate: string;
    preview: string;
    close: string;
    /** The same four for the picture of an exam result. */
    viewResult: string;
    result: string;
    previewResult: string;
    closeResult: string;
    previous: string;
    next: string;
  };
  faq: { title: string; accent: string };
  contact: {
    title: string;
    intro: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
    sent: string;
    failed: string;
    offline: string;
    comingSoon: string;
    copyEmail: string;
    emailCopied: string;
    dismiss: string;
  };
  chat: {
    ask: string;
    hint: string;
    open: string;
    close: string;
    windowLabel: string;
    online: string;
    newChat: string;
    newChatShort: string;
    minimize: string;
    footer: string;
    welcome: string;
    tryAsking: string;
    suggestions: string[];
    placeholder: string;
    inputLabel: string;
    send: string;
    thinking: string;
    failed: string;
    retry: string;
    contactDirectly: string;
    errors: {
      invalidInput: string;
      tooLong: string;
      rateLimited: string;
      unavailable: string;
      internal: string;
      network: string;
      empty: string;
      interrupted: string;
    };
  };
  footer: { note: string };
  errorPage: {
    heading: string;
    title: string;
    text: string;
    retry: string;
    home: string;
  };
  notFound: { title: string; text: string; home: string };
}

/** Everything a visitor can read in one language. */
export interface Messages {
  language: Language;
  ui: UiText;
  personal: {
    tagline: string;
    location: string;
    heroDescription: string;
    heroMetrics: string;
    aboutBio: string;
    quote: { text: string; attribution: string };
    educationDates: string[];
  };
  /** By slug. */
  systems: Record<string, SystemText>;
  /** By project name. */
  earlierWork: Record<string, EarlierWorkText>;
  /** By certificate title. */
  achievements: Record<string, AchievementText>;
  faqs: { question: string; answer: string }[];
  /** By category slug. */
  skills: Record<string, { label: string; kanji: string }>;
}
