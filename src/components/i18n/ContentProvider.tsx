"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Content } from "@/data/locales";

const ContentContext = createContext<Content | null>(null);

/**
 * Hands the page's language to the components. The layout builds the content on
 * the server, so visitors download only the language they are reading.
 */
export function ContentProvider({
  content,
  children,
}: {
  content: Content;
  children: ReactNode;
}) {
  return <ContentContext value={content}>{children}</ContentContext>;
}

export function useContent(): Content {
  const content = useContext(ContentContext);
  if (!content) {
    throw new Error("useContent must be used within <ContentProvider>");
  }
  return content;
}
