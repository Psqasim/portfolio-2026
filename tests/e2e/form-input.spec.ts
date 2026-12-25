import { expect, test } from "@playwright/test";
import { languagePath, locales } from "../../src/data/locales";

const MESSAGES: Record<string, string> = {
  en: "Hello Qasim, let's build something.",
  es: "Hola Qasim, ¿construimos algo juntos?",
  ar: "مرحبًا Qasim، لنبنِ شيئًا معًا.",
  zh: "你好 Qasim，我们一起做点什么吧。",
  ja: "こんにちは、Qasimさん。一緒に開発しましょう。",
};

for (const { language, ui } of locales) {
  test(`${language.code}: contact form checks its input and sends the text unchanged`, async ({
    page,
  }) => {
    const sent: string[] = [];
    await page.route("**/api.web3forms.com/submit", async (route) => {
      sent.push(route.request().postDataBuffer()!.toString("utf8"));
      await route.fulfill({ json: { success: true } });
    });
    await page.goto(`${languagePath(language)}?core=static`);
    const { contact: text } = ui;
    const form = page.locator("#contact form");
    const name = form.locator("input[autocomplete=name]");
    const email = form.locator("input[autocomplete=email]");
    const message = form.locator("textarea");
    const send = form.locator("button[type=submit]");

    await send.click();
    for (const error of [text.nameRequired, text.emailRequired, text.messageRequired]) {
      await expect(form.getByText(error, { exact: true })).toBeVisible();
    }

    await name.fill("Visitor");
    await email.fill("not an email");
    await message.fill("   ");
    await send.click();
    await expect(form.getByText(text.emailInvalid, { exact: true })).toBeVisible();
    await expect(form.getByText(text.messageRequired, { exact: true })).toBeVisible();
    expect(sent).toEqual([]);

    // Longer than the chatbot allows: the form takes up to 4,000 characters.
    const long = `${MESSAGES[language.code]} ${"x".repeat(600)}`;
    await email.fill("visitor@example.com");
    await message.fill(long);
    await send.click();
    await expect.poll(() => sent.length).toBe(1);
    expect(sent[0]).toContain(long);
  });
}
