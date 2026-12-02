import type { MetadataRoute } from "next";

const SITE_URL = "https://psqasim-dev.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    // sitemap added in Sprint 2 when /systems/[slug] lands.
    host: SITE_URL,
  };
}
