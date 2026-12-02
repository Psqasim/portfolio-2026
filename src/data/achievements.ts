export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  image: string;
  highlight?: string;
  link?: string;
}

export const achievements: Achievement[] = [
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
