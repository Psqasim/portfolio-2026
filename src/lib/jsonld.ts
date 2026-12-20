import type { PersonalProfile } from "@/types";
import type { FAQ } from "@/data/faq";

const SITE_URL = "https://psqasim-dev.vercel.app";

export function personSchema(profile: PersonalProfile): Record<string, unknown> {
  const github = profile.socials.find((s) => s.platform === "github")?.href;
  const linkedin = profile.socials.find((s) => s.platform === "linkedin")?.href;
  const sameAs = [github, linkedin].filter(
    (s): s is string => typeof s === "string" && s.length > 0,
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: profile.japaneseName,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.png`,
    jobTitle: profile.title,
    description: profile.heroDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    email: `mailto:${profile.email}`,
    knowsAbout: [
      "Agentic AI",
      "Model Context Protocol (MCP)",
      "Multi-agent orchestration",
      "Autonomous AI agents",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Python",
    ],
    award: [
      "Rank 6 (965/1000), Official All Pakistan FDE and AI-Native Startup Founders Ranking, December 2026",
      "National Finalist, Alibaba Cloud AI Hackathon Pakistan 2026",
    ],
    sameAs,
    alumniOf: profile.education.map((e) => ({
      "@type": "EducationalOrganization",
      name: e.institution,
    })),
  };
}

export function faqSchema(items: FAQ[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
