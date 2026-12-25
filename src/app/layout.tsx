import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { personSchema, faqSchema } from "@/lib/jsonld";
import { personal } from "@/data/personal";
import { faqs } from "@/data/faq";
import "./globals.css";

const SITE_URL = "https://psqasim-dev.vercel.app";

const inter = localFont({
  src: "../fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const notoJP = localFont({
  src: "../fonts/NotoSansJP-400.woff2",
  variable: "--font-noto-jp",
  display: "swap",
  weight: "400",
});

const jetbrains = localFont({
  src: "../fonts/JetBrainsMono-400.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  weight: "400",
});

// Lets the page reach the screen edges, so env(safe-area-inset-*) has values.
export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muhammad Qasim — Agentic AI Engineer | MCP Apps & AI Agents",
    template: "%s · Muhammad Qasim",
  },
  description:
    "Agentic AI Engineer in Karachi, Pakistan building MCP apps, multi-agent systems and autonomous AI agents. 8 shipped systems. 965/1000 in MCP Apps.",
  applicationName: "Muhammad Qasim — Portfolio",
  authors: [{ name: "Muhammad Qasim" }],
  creator: "Muhammad Qasim",
  category: "technology",
  keywords: [
    "Agentic AI Engineer",
    "Agentic AI Engineer Pakistan",
    "AI engineer Karachi",
    "FDE",
    "FDE Pakistan",
    "MCP apps",
    "MCP server developer",
    "multi-agent orchestration",
    "autonomous AI agents",
    "Claude and ChatGPT apps",
    "OpenAI Agents SDK",
    "Muhammad Qasim",
    "Karachi",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Muhammad Qasim — Agentic AI Engineer | MCP Apps & AI Agents",
    description:
      "Autonomous AI systems that run 24/7. 8 shipped systems, 200+ tests passing, deployed on cloud.",
    siteName: "Muhammad Qasim — Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Qasim — Agentic AI Engineer. MCP apps, multi-agent systems, 8 shipped systems.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Qasim — Agentic AI Engineer | MCP Apps & AI Agents",
    description:
      "Autonomous AI systems that run 24/7. 8 shipped, 200+ tests, deployed on cloud.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = JSON.stringify(personSchema(personal));
  const faqJsonLd = JSON.stringify(faqSchema(faqs));
  const fontClass = `${inter.variable} ${notoJP.variable} ${jetbrains.variable}`;

  return (
    <html lang="en" suppressHydrationWarning className={fontClass}>
      <body className="side-safe antialiased">
        <ThemeProvider>
          <MotionProvider>
            <Preloader />
            <Navbar />
            <ToastProvider>
              {children}
              <Footer />
            </ToastProvider>
            <ChatWidget />
          </MotionProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: faqJsonLd }}
        />
      </body>
    </html>
  );
}
