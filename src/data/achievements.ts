export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  image: string;
  /** The picture is an exam result, not a certificate. */
  isResult?: boolean;
  highlight?: string;
  score?: string;
  description?: string;
  links?: { label: string; href: string }[];
}

export const achievements: Achievement[] = [
  {
    title: "Build and Sell MCP Apps (CCDV-F Bootcamp Part I)",
    issuer: "Graded by The AI Examination Board · Panaversity · 2026",
    date: "December 2026",
    image: "/certificates/fde-mcp-apps-score.jpg",
    score: "965/1000",
    description:
      "Completed all 21 build steps of Panaversity's MCP Apps bootcamp. Built and deployed a production multi-tenant MCP application graded by The AI Examination Board. Score is independently verified on the public ranking.",
    links: [
      {
        label: "View Submitted Work",
        href: "https://github.com/Psqasim/learn-mcp",
      },
      {
        label: "View Official Ranking",
        href: "https://github.com/panaversity/learn-mcp/blob/main/RANKING.md",
      },
    ],
  },
  {
    title: "Panaversity Certified Associate Foundations (PCAO-F)",
    issuer: "Panaversity",
    date: "October 2026",
    image: "/certificates/pcao-f-result.webp",
    isResult: true,
    highlight: "816/1000, passed (passing score 720)",
  },
  {
    title: "AI Hackathon National Finalist",
    issuer: "Alibaba Cloud × Cognix × Bano Qabil Pakistan",
    date: "October 2026",
    image: "/certificates/ai-hackathon-finalist-certificate.jpg",
    highlight: "Top 300 from 16,000 registrations",
  },
  {
    title: "OpenClaw with General Agents",
    issuer: "Panaversity — Academic Council",
    date: "July 2026",
    image: "/certificates/muhammad-qasim-certificate.jpg",
  },
  {
    title: "Prompt & Context Engineering: Level 1 Developer",
    issuer: "The Presidential Initiative for Artificial Intelligence & Computing",
    date: "January 2026",
    image: "/certificates/prompt-certificate.jpg",
  },
];
