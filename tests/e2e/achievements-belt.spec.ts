import { test, expect, type Page } from "@playwright/test";
import { achievements } from "../../src/data/achievements";

const count = achievements.length;

test.beforeEach(({ page }) =>
  page.addInitScript(() => sessionStorage.setItem("portfolio:preloader:shown", "1")),
);

async function open(page: Page, width = 1280) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto("/?core=static");
  const row = page.locator("#achievements .marquee-mask");
  await row.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  return row;
}

/** Title of the card nearest to the middle, and how far off it is in px. */
const middle = (el: Element) => {
  const box = el.getBoundingClientRect();
  return Array.from(el.querySelectorAll("[data-testid=achievement-card]"), (card) => {
    const b = card.getBoundingClientRect();
    return {
      title: card.querySelector("h3")!.textContent,
      off: Math.abs(b.left + b.width / 2 - box.left - box.width / 2),
    };
  }).sort((a, b) => a.off - b.off)[0]!;
};

for (const width of [360, 1280]) {
  test(`arrows bring the next and previous achievement to the middle at ${width}px`, async ({
    page,
  }) => {
    const row = await open(page, width);
    const seen: (string | null)[] = [];
    for (let i = 0; i <= count; i++) {
      await page.getByRole("button", { name: "Next achievement" }).click();
      // Give the glide time to start, then wait until a card has settled.
      await page.waitForTimeout(400);
      await expect.poll(async () => (await row.evaluate(middle)).off).toBeLessThan(6);
      const card = await row.evaluate(middle);
      seen.push(card.title);
    }
    // Each one once, then the first again.
    expect(new Set(seen.slice(0, count)).size).toBe(count);
    expect(seen[count]).toBe(seen[0]);
    await page.getByRole("button", { name: "Previous achievement" }).click();
    await page.waitForTimeout(700);
    expect((await row.evaluate(middle)).title).toBe(seen[count - 1]);
  });
}

test("achievements move by themselves and any copy opens", async ({ page }) => {
  const row = await open(page);
  const position = () =>
    row.locator(".marquee-track").evaluate((el) => getComputedStyle(el).transform);
  await expect.poll(position).toContain("matrix");
  const before = await position();
  await expect.poll(position).not.toBe(before);
  const box = (await row.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + 80);
  await expect(page.getByTestId("certificate-lightbox")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("certificate-lightbox")).toHaveCount(0);
});

test("hidden copies of the cards are skipped by the keyboard", async ({ page }) => {
  const row = await open(page);
  const focusable = await row
    .locator(".marquee-set[aria-hidden]")
    .evaluateAll((sets) =>
      sets.flatMap((set) => Array.from(set.querySelectorAll<HTMLElement>("a, button")))
        .filter((el) => el.tabIndex >= 0).length,
    );
  expect(focusable).toBe(0);
});

test("with reduced motion the achievements are a plain scroller", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const row = await open(page, 360);
  await expect(row.locator(".marquee-set:visible")).toHaveCount(1);
  await page.getByRole("button", { name: "Next achievement" }).click();
  await expect.poll(() => row.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100);
});
