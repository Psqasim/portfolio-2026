import { statSync } from "node:fs";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { locales } from "../../src/data/locales";

const URLS: Record<string, string> = {
  en: "/",
  es: "/es",
  ar: "/ar",
  ja: "/ja",
  zh: "/zh",
};
/** Size in bytes of the font each language adds to Inter. */
const FONTS: Record<string, number> = Object.fromEntries(
  Object.entries({ ar: "Arabic", ja: "JP", zh: "SC" }).map(([code, name]) => [
    code,
    statSync(`src/fonts/NotoSans${name}-subset.woff2`).size,
  ]),
);
const PHONE = { width: 360, height: 740 };

const menuButton = (page: Page) =>
  page.getByRole("banner").getByRole("button", { name: /English|Español|العربية|日本語|简体中文/ });
const menuLink = (page: Page, name: string) =>
  page.getByRole("banner").getByRole("link", { name, exact: true });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    window.sessionStorage.setItem("portfolio:preloader:shown", "1"),
  );
});

for (const { language, ui, personal } of locales) {
  const { code, htmlLang } = language;
  const url = URLS[code] ?? "/";

  test.describe(code, () => {
    test("sets the language, metadata and alternates", async ({ page }) => {
      await page.goto(url);
      await expect(page.locator("html")).toHaveAttribute("lang", htmlLang);
      await expect(page).toHaveTitle(ui.meta.title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        ui.meta.description,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`psqasim-dev\\.vercel\\.app${url === "/" ? "/?" : url}$`),
      );
      const alternates = await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((links) => links.map((l) => l.getAttribute("hreflang")));
      expect(alternates.sort()).toEqual([
        "ar",
        "en",
        "es",
        "ja",
        "x-default",
        "zh-Hans",
      ]);
      await expect(page.locator("#home")).toContainText(personal.heroDescription);
      await expect(page.locator("#home")).toContainText("Agentic AI Engineer");
    });

    test("loads only its own font", async ({ page }) => {
      const loaded: number[] = [];
      page.on("response", async (response) => {
        if (!response.url().endsWith(".woff2")) return;
        const size = (await response.body().catch(() => null))?.length ?? 0;
        if (Object.values(FONTS).includes(size)) loaded.push(size);
      });
      await page.goto(url, { waitUntil: "networkidle" });
      expect(loaded).toEqual(FONTS[code] ? [FONTS[code]] : []);
    });

    test("fits a small phone and keeps the bar on one line", async ({ page }) => {
      await page.setViewportSize(PHONE);
      await page.goto(`${url}?core=static`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);

      const labels = page.getByTestId("mobile-tab-bar").locator("a, button");
      const { nav } = ui;
      await expect(labels).toHaveText([
        nav.home, nav.systems, nav.about, nav.contact, nav.more,
      ]);
      for (const label of await labels.all()) {
        const fits = await label.evaluate((el) => {
          const text = el.querySelector("span:last-of-type") ?? el;
          return (
            el.scrollWidth <= el.clientWidth + 1 &&
            text.getBoundingClientRect().height < 24
          );
        });
        expect(fits).toBe(true);
      }
    });

    for (const width of [768, 900, 1024]) {
      test(`navbar stays on one line at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(`${url}?core=static`);
        const bar = page.getByRole("banner");
        const fits = await bar.evaluate(
          (el) => el.scrollWidth <= el.clientWidth && el.clientHeight < 90,
        );
        expect(fits).toBe(true);
        const box = await menuButton(page).boundingBox();
        expect(box && box.x + box.width).toBeLessThan(width);
        const tops = await bar
          .locator("nav a[href^='#'], a[href^='#']")
          .evaluateAll((links) =>
            links
              .filter((l) => l.getClientRects().length > 0)
              .map((l) => l.getBoundingClientRect())
              .map(({ left, right }) => [left, right])
              // Arabic starts at the right.
              .sort((a, b) => a[0]! - b[0]!),
          );
        for (let i = 1; i < tops.length; i++) {
          expect(tops[i]![0]!).toBeGreaterThanOrEqual(tops[i - 1]![1]!);
        }
      });
    }

    test("shows form errors in its language", async ({ page }) => {
      await page.goto(`${url}?core=static`);
      const contact = page.locator("#contact");
      await contact.getByRole("button", { name: ui.contact.send }).click();
      for (const error of [
        ui.contact.nameRequired,
        ui.contact.emailRequired,
        ui.contact.messageRequired,
      ]) {
        await expect(contact.getByText(error)).toBeVisible();
      }
    });

    test("shows the chat window and its errors in its language", async ({
      page,
    }) => {
      await page.route("**/api/chat", (route) =>
        route.fulfill({
          status: 429,
          contentType: "application/json",
          body: JSON.stringify({
            error: { code: "rate_limited", message: "x", retryable: false },
          }),
        }),
      );
      await page.goto(`${url}?core=static`);
      await page.getByRole("button", { name: ui.chat.open }).click();
      const chat = page.getByRole("dialog", { name: ui.chat.windowLabel });
      await expect(chat).toContainText(ui.chat.welcome);
      await chat.getByRole("button", { name: ui.chat.suggestions[0] }).click();
      await expect(chat.getByRole("alert")).toContainText(
        ui.chat.errors.rateLimited,
      );
    });

    test("has no accessibility violations", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(`${url}?core=static`);
      // Colours measured while a section still fades in are not the real ones.
      await expect(page.locator("#systems")).toHaveCSS("opacity", "1");
      await menuButton(page).click();
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
    });
  });
}

for (const [name, viewport] of [
  ["phone", PHONE],
  ["desktop", { width: 1280, height: 800 }],
] as const) {
  test(`switching on a ${name} keeps the section and is remembered`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/?core=static");

    const theme = await page.getByRole("button", { name: /toggle theme/i }).boundingBox();
    const globe = await menuButton(page).boundingBox();
    expect(globe!.x).toBeLessThan(theme!.x);
    expect(Math.abs(globe!.y - theme!.y)).toBeLessThan(2);

    await page.locator("#about").evaluate((el) =>
      el.scrollIntoView({ behavior: "instant" }),
    );
    // The button knows the section once its link would lead there.
    await expect(
      page.getByRole("banner").locator('a[href="/ja#about"]'),
    ).toHaveCount(1);
    await menuButton(page).click();
    await menuLink(page, "日本語").click();
    await expect(page).toHaveURL(/\/ja#about$/);
    await expect(page.locator("#about")).toBeInViewport();

    // Coming back to the plain address opens the chosen language.
    await page.goto("/");
    await expect(page).toHaveURL(/\/ja$/);

    await menuButton(page).click();
    await menuLink(page, "English").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
}

test("the menu works by keyboard and closes with Escape", async ({ page }) => {
  await page.goto("/?core=static");
  await menuButton(page).focus();
  await page.keyboard.press("Enter");
  await expect(menuLink(page, "English")).toHaveAttribute("aria-current", "true");
  for (const { label } of locales.map(({ language }) => language)) {
    const flag = menuLink(page, label).locator("img");
    await expect
      .poll(() => flag.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  await page.keyboard.press("Tab");
  await expect(menuLink(page, "English")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menuLink(page, "日本語")).toBeHidden();
  await expect(menuButton(page)).toBeFocused();
});

test("a first visit is never redirected", async ({ browser }) => {
  const context = await browser.newContext({ locale: "ja-JP" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await context.close();
});

test("unknown addresses get a 404 with a way home in every language", async ({
  page,
}) => {
  for (const address of ["/nope", "/ja/nope", "/fr"]) {
    const response = await page.goto(address);
    expect(response?.status()).toBe(404);
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  for (const { language, ui } of locales) {
    await expect(
      page.getByRole("link", { name: ui.notFound.home, exact: true }),
    ).toHaveAttribute("href", URLS[language.code] ?? "/");
  }
});

test("/en leads to the plain address and the sitemap lists every language", async ({
  request,
}) => {
  const redirect = await request.get("/en", { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(locales.length);
  expect(sitemap).toContain('hreflang="zh-Hans"');
});
