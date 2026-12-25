import type { ReactNode } from "react";
import "./globals.css";

/**
 * Passes the page through: `<html>` depends on the language, so SiteDocument
 * draws it, for the pages in [lang] and for the 404 page alike.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
