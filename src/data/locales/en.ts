import { achievements } from "@/data/achievements";
import { faqs } from "@/data/faq";
import { personal } from "@/data/personal";
import { skillCategories } from "@/data/skills";
import { earlierWork, systems } from "@/data/systems";
import type { Messages } from "@/data/locales/types";

/**
 * English, the reference every other language must match. Project text is read
 * from the data modules, which the chatbot and llms.txt use as well.
 */
export const en: Messages = {
  language: {
    code: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    label: "English",
    flag: "us",
    dir: "ltr",
    accentLang: "ja",
  },

  ui: {
    meta: {
      title: "Muhammad Qasim — Agentic AI Engineer | MCP Apps & AI Agents",
      description:
        "Agentic AI Engineer in Karachi, Pakistan building MCP apps, multi-agent systems and autonomous AI agents. 8 AI projects · 6 shipped. 965/1000 in MCP Apps.",
      ogDescription:
        "Autonomous AI systems that run 24/7. 8 AI projects · 6 shipped, 200+ tests passing, deployed on cloud.",
      twitterDescription:
        "Autonomous AI systems that run 24/7. 8 AI projects · 6 shipped, 200+ tests, deployed on cloud.",
      siteName: "Muhammad Qasim — Portfolio",
      imageAlt:
        "Muhammad Qasim — Agentic AI Engineer. MCP apps, multi-agent systems, 8 AI projects · 6 shipped.",
    },
    nav: {
      home: "Home",
      systems: "Systems",
      skills: "Skills",
      about: "About",
      achievements: "Achievements",
      faq: "FAQ",
      contact: "Contact",
      more: "More",
      closeMenu: "Close menu",
      primaryLabel: "Primary",
      sectionsLabel: "Sections",
      footerLabel: "Footer",
      homeLink: "Muhammad Qasim — home",
      language: "Language",
    },
    theme: {
      toggle: "Toggle theme",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    preloader: {
      accent: "起動",
      headline: "Building Autonomous Systems",
      status: "ポートフォリオ起動中",
    },
    hero: {
      viewWork: "View My Work ↓",
      askAgent: "Ask My AI Agent",
      downloadCv: "Download CV",
    },
    systems: {
      title: "My AI Systems",
      accent: "実績",
      showEarlier: "View Earlier Work",
      hideEarlier: "Hide Earlier Work",
      preview: "{name} preview",
      live: "Live",
      private: "Private",
      privateRepository: "Private repository",
    },
    status: {
      LIVE: "LIVE",
      SHIPPED: "SHIPPED",
      ACTIVE: "ACTIVE",
      APPLIED: "APPLIED",
    },
    skills: { title: "Tech Stack", accent: "技術" },
    about: {
      title: "About",
      accent: "自己紹介",
      portrait: "Portrait of Muhammad Qasim",
      current: "Current",
      program: "Program:",
    },
    achievements: {
      title: "Achievements",
      accent: "実力",
      view: "View {title} certificate",
      certificate: "{title} certificate",
      preview: "{title} certificate preview",
      close: "Close certificate",
      viewResult: "View {title} result",
      result: "{title} result",
      previewResult: "{title} result preview",
      closeResult: "Close result",
      previous: "Previous achievement",
      next: "Next achievement",
    },
    faq: { title: "FAQ", accent: "質問" },
    contact: {
      title: "Let's Build Something",
      intro:
        "Looking for an AI engineer? Want to collaborate on an agent project? Just want to say salam? Drop a message.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send",
      sending: "Sending…",
      nameRequired: "Name is required",
      emailRequired: "Email is required",
      emailInvalid: "Please enter a valid email",
      messageRequired: "Message is required",
      sent: "Thanks — your message is on its way.",
      failed: "Something went wrong. Please try again.",
      offline: "Network trouble — please retry.",
      comingSoon: "Coming soon",
      copyEmail: "Copy email address",
      emailCopied: "Email address copied",
      dismiss: "Dismiss",
    },
    chat: {
      ask: "Ask Qasim’s AI",
      hint: "Need help? Ask AI 🤖",
      open: "Open chat",
      close: "Close chat",
      windowLabel: "Chat with Qasim's AI",
      online: "Online",
      newChat: "Start a new chat",
      newChatShort: "New",
      minimize: "Minimize chat",
      footer: "AI assistant · session-only memory",
      welcome:
        "I’m Qasim’s AI assistant. Ask me anything about his projects, tech stack, or availability.",
      tryAsking: "Try asking",
      suggestions: [
        "What systems has he built?",
        "What's his tech stack?",
        "Is he available for hire?",
        "Tell me about MCP servers",
      ],
      placeholder: "Ask about Qasim's work…",
      inputLabel: "Type your message",
      send: "Send message",
      thinking: "Thinking",
      failed: "(failed)",
      retry: "Retry",
      contactDirectly: "Or contact Qasim directly",
      errors: {
        invalidInput: "Please enter a message.",
        tooLong: "Messages are limited to 500 characters.",
        rateLimited: "You've hit the per-hour limit. Please try again later.",
        unavailable: "AI is temporarily unavailable. Please try again later.",
        internal: "Something went wrong. Please try again.",
        network: "Network error. Please try again.",
        empty: "Empty response.",
        interrupted: "Stream interrupted.",
      },
    },
    footer: {
      note: "This portfolio has an embedded AI agent. Try asking it about my work.",
    },
    errorPage: {
      heading: "Oops",
      title: "Something went wrong",
      text: "An unexpected error occurred. You can try again, or head back to the homepage.",
      retry: "Try Again",
      home: "Back to Home",
    },
    notFound: {
      title: "Page not found",
      text: "This page doesn't exist or has moved. Head back to the homepage.",
      home: "Back to Home",
    },
  },

  personal: {
    tagline: personal.tagline,
    location: personal.location,
    heroDescription: personal.heroDescription,
    heroMetrics: personal.heroMetrics,
    aboutBio: personal.aboutBio,
    quote: personal.quote,
    educationDates: personal.education.map((entry) => entry.dateRange),
  },
  systems: Object.fromEntries(
    systems.map(
      ({ slug, tagline, description, roleBadge, liveLabel, metrics }) => [
        slug,
        { tagline, description, roleBadge, liveLabel, metrics },
      ],
    ),
  ),
  earlierWork: Object.fromEntries(
    earlierWork.map(({ name, description, category }) => [
      name,
      { description, category },
    ]),
  ),
  achievements: Object.fromEntries(
    achievements.map(({ title, date, highlight, description, links }) => [
      title,
      {
        date,
        highlight,
        description,
        links: links?.map((link) => link.label),
      },
    ]),
  ),
  faqs,
  skills: Object.fromEntries(
    skillCategories.map(({ slug, label, kanji }) => [slug, { label, kanji }]),
  ),
};
