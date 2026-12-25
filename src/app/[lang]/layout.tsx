import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteDocument } from "@/components/layout/SiteDocument";
import {
  defaultLanguage,
  findMessages,
  languagePath,
  languages,
} from "@/data/locales";
import { SITE_URL } from "@/lib/site";

type LayoutProps = { params: Promise<{ lang: string }> };

// One static page per language; any other address is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return languages.map(({ code }) => ({ lang: code }));
}

// Lets the page reach the screen edges, so env(safe-area-inset-*) has values.
export const viewport: Viewport = { viewportFit: "cover" };

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const messages = findMessages((await params).lang);
  if (!messages) return {};
  const { language, ui } = messages;
  const { meta } = ui;
  const path = languagePath(language);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: "%s · Muhammad Qasim" },
    description: meta.description,
    applicationName: meta.siteName,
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
      locale: language.ogLocale,
      alternateLocale: languages
        .filter(({ code }) => code !== language.code)
        .map(({ ogLocale }) => ogLocale),
      url: path === "/" ? SITE_URL : SITE_URL + path,
      title: meta.title,
      description: meta.ogDescription,
      siteName: meta.siteName,
      images: [
        { url: "/og-image.png", width: 1200, height: 630, alt: meta.imageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.twitterDescription,
      images: ["/og-image.png"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "32x32" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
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
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(
          languages.map((other) => [other.htmlLang, languagePath(other)]),
        ),
        "x-default": languagePath(defaultLanguage),
      },
    },
  };
}

export default async function LanguageLayout({
  children,
  params,
}: LayoutProps & { children: ReactNode }) {
  const messages = findMessages((await params).lang);
  if (!messages) notFound();
  return <SiteDocument messages={messages}>{children}</SiteDocument>;
}
