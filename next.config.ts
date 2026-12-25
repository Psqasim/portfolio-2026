import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";
import { CV_PATH } from "./src/lib/site";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Each language is a page under app/[lang]; English keeps the plain address.
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      // Earlier addresses of the CV, which are in links already shared.
      ...["/Muhammad_Qasim_CV_Technical.pdf", "/muhammad-qasim-cv-2026.pdf"].map(
        (source) => ({ source, destination: CV_PATH, permanent: true }),
      ),
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
