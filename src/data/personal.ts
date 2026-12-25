import type { PersonalProfile } from "@/types";

export const personal: PersonalProfile = {
  // TODO: US1 — hero fields populated in T031.
  fullName: "Muhammad Qasim",
  japaneseName: "ムハンマド・カシム",
  title: "Agentic AI Engineer",
  tagline: "Building autonomous systems, one agent at a time",
  location: "Karachi, Pakistan",
  heroDescription:
    "I build autonomous AI systems that run 24/7 — MCP servers, multi-agent orchestration, SaaS automation, and production-grade agent workflows.",
  heroMetrics: "8 AI projects · 6 shipped · 200+ tests passing · Deployed on cloud",

  aboutBio:
    "Agentic AI Engineer based in Karachi, Pakistan. Working professional by day, agentic AI systems builder around the clock. Currently enrolled in GIAIC, where I've shipped 6 production-grade AI systems — autonomous agents, MCP servers, SaaS automation, and cloud-native orchestration — using Spec-Kit Plus (Spec-Driven Development). I don't explore technologies. I ship them.",

  quote: {
    text: "Surpass your limits. Right here, right now.",
    attribution: "Yami Sukehiro",
  },

  socials: [
    { platform: "github", href: "https://github.com/Psqasim", label: "GitHub" },
    {
      platform: "linkedin",
      href: "https://linkedin.com/in/muhammadqasim-dev",
      label: "LinkedIn",
    },
    { platform: "x", href: "https://x.com/psqasim0", label: "X" },
    { platform: "email", href: "mailto:muhammadqasim0326@gmail.com", label: "Email" },
  ],

  education: [
    {
      institution: "GIAIC",
      credential:
        "Certified AI, Metaverse & Web 3.0 Developer & Solopreneur (WMD)",
      dateRange: "2024 – Present",
      isProgram: true,
      current: true,
    },
    {
      institution: "D.A.E Construction",
      credential: "Diploma of Associate Engineer",
      dateRange: "2020 – 2023",
    },
    {
      institution: "Bahria Model School",
      credential: "Matriculation",
      dateRange: "2015 – 2017",
    },
  ],

  email: "muhammadqasim0326@gmail.com",
  copyright: "© 2026 Muhammad Qasim",
};
