import type { ReactNode } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { ContentProvider } from "@/components/i18n/ContentProvider";
import { returnToChoiceScript } from "@/components/i18n/languageChoice";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { buildContent, defaultLanguage, type Messages } from "@/data/locales";
import { cn } from "@/lib/cn";
import { inter, jetbrains, languageFonts } from "@/lib/fonts";
import { faqSchema, personSchema } from "@/lib/jsonld";

/** The whole HTML document in one language, with everything around the page. */
export function SiteDocument({
  messages,
  children,
}: {
  messages: Messages;
  children: ReactNode;
}) {
  const content = buildContent(messages);
  const { language, languages, personal, faqs } = content;
  const otherCodes = languages
    .map(({ code }) => code)
    .filter((code) => code !== defaultLanguage.code);

  return (
    <html
      lang={language.htmlLang}
      dir={language.dir}
      suppressHydrationWarning
      className={cn(
        inter.variable,
        jetbrains.variable,
        languageFonts[language.code],
      )}
    >
      <body className="side-safe antialiased">
        {language.code === defaultLanguage.code ? (
          <script
            dangerouslySetInnerHTML={{
              __html: returnToChoiceScript(otherCodes),
            }}
          />
        ) : null}
        <ContentProvider content={content}>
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
        </ContentProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema(personal)),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
        />
      </body>
    </html>
  );
}
