import { test, expect, type Locator, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PHONE = { width: 375, height: 812 };
test.use({ viewport: PHONE });

const bar = (page: Page) => page.getByTestId("mobile-tab-bar");
const more = (page: Page) => bar(page).getByRole("button", { name: "More" });
const sheet = (page: Page) => page.getByRole("dialog", { name: "More" });

async function boxOf(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error("element has no box");
  return box;
}

/** Jump without smooth scrolling. */
const scrollTo = (page: Page, top: number) =>
  page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    window.sessionStorage.setItem("portfolio:preloader:shown", "1"),
  );
  await page.goto("/?core=static");
});

test("replaces the hamburger with five labelled tabs of at least 44px", async ({
  page,
}) => {
  await expect(page.getByRole("button", { name: /open menu/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /toggle theme/i })).toBeVisible();

  const tabs = bar(page).locator("a, button");
  await expect(tabs).toHaveText(["Home", "Systems", "About", "Contact", "More"]);
  for (const tab of await tabs.all()) {
    const box = await boxOf(tab);
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
});

test("a tab scrolls to its section and becomes the active one", async ({ page }) => {
  for (const name of ["Systems", "About", "Contact", "Home"]) {
    await bar(page).getByRole("link", { name }).click();
    await expect(page.locator(`#${name.toLowerCase()}`)).toBeFocused();
    await expect(bar(page).locator("[aria-current]")).toHaveText(name);
  }
});

test("More opens a sheet that works by keyboard and highlights More", async ({
  page,
}) => {
  await more(page).focus();
  await page.keyboard.press("Enter");
  await expect(sheet(page)).toBeVisible();
  await expect(more(page)).toHaveAttribute("aria-expanded", "true");
  await expect(sheet(page).getByRole("link")).toHaveText([
    "Skills",
    "Achievements",
    "FAQ",
  ]);

  // The page behind stays out of reach of the Tab key.
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    const outside = await page.evaluate(() => {
      const focused = document.activeElement;
      return focused !== document.body && !focused?.closest("dialog");
    });
    expect(outside).toBe(false);
  }

  await page.keyboard.press("Escape");
  await expect(sheet(page)).toBeHidden();
  await expect(more(page)).toBeFocused();
  await expect(more(page)).toHaveAttribute("aria-expanded", "false");

  for (const name of ["Skills", "Achievements", "FAQ"]) {
    await more(page).click();
    await sheet(page).getByRole("link", { name }).click();
    await expect(sheet(page)).toBeHidden();
    await expect(page.locator(`#${name.toLowerCase()}`)).toBeInViewport();
    await expect(bar(page).locator("[aria-current]")).toHaveText("More");
  }
});

test("tapping outside closes the sheet", async ({ page }) => {
  await more(page).click();
  await expect(sheet(page)).toBeVisible();
  await page.mouse.click(180, 100);
  await expect(sheet(page)).toBeHidden();
});

test("chat button sits above the bar, and the bar hides while chat is open", async ({
  page,
}) => {
  const chatButton = page.getByRole("button", { name: "Open chat" });
  const button = await boxOf(chatButton);
  expect(button.y + button.height).toBeLessThan((await boxOf(bar(page))).y);

  await chatButton.click();
  await expect(bar(page)).toBeHidden();
  await page.getByRole("button", { name: "Minimize chat" }).click();
  await expect(bar(page)).toBeVisible();
});

test("the bar hides while the on-screen keyboard is open", async ({ page }) => {
  // Desktop Chromium has no on-screen keyboard: shrink the visible area by hand.
  const resizeVisible = (height: number | null) =>
    page.evaluate((value) => {
      const visual = window.visualViewport;
      if (!visual) throw new Error("no visualViewport");
      if (value === null) Reflect.deleteProperty(visual, "height");
      else Object.defineProperty(visual, "height", { value, configurable: true });
      visual.dispatchEvent(new Event("resize"));
    }, height);

  await page.locator("#contact-name").focus();
  await expect(bar(page)).toBeVisible();
  await resizeVisible(PHONE.height - 90); // browser toolbar, not a keyboard
  await expect(bar(page)).toBeVisible();
  await resizeVisible(PHONE.height - 320);
  await expect(bar(page)).toBeHidden();
  await resizeVisible(null);
  await expect(bar(page)).toBeVisible();
});

test("the bar never covers the footer or the form button", async ({ page }) => {
  const top = (await boxOf(bar(page))).y;

  await page.locator("#contact-message").focus();
  await page.keyboard.press("Tab");
  const submit = page.locator("#contact button[type=submit]");
  await expect(submit).toBeFocused();
  await expect
    .poll(async () => {
      const box = await boxOf(submit);
      return box.y + box.height;
    })
    .toBeLessThanOrEqual(top);

  await scrollTo(page, 1e6);
  const lastLine = await boxOf(page.getByRole("contentinfo").getByText(/embedded AI agent/i));
  expect(lastLine.y + lastLine.height).toBeLessThanOrEqual(top);
});

for (const theme of ["dark", "light"]) {
  test(`axe: bar and sheet are clean in ${theme} theme`, async ({ page }) => {
    await page.evaluate((value) => localStorage.setItem("theme", value), theme);
    await page.reload();
    const inBar = await new AxeBuilder({ page })
      .include('[data-testid="mobile-tab-bar"]')
      .analyze();
    expect(inBar.violations).toEqual([]);
    await more(page).click();
    await page.waitForTimeout(400);
    const inSheet = await new AxeBuilder({ page }).include("dialog[open]").analyze();
    expect(inSheet.violations).toEqual([]);
  });
}

test("wide screens keep the top navigation and have no bar", async ({ page }) => {
  await more(page).click();
  await page.setViewportSize({ width: 1024, height: 800 });
  await expect(sheet(page)).toBeHidden();
  await expect(bar(page)).toBeHidden();
  await expect(
    page.getByRole("navigation", { name: "Primary" }).locator("ul a"),
  ).toHaveCount(7);
});
