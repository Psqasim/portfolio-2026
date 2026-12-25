import { test, expect } from "@playwright/test";

test.beforeEach(({ page }) =>
  page.addInitScript(() => sessionStorage.setItem("portfolio:preloader:shown", "1")),
);

const angles = (els: Element[]) =>
  els.map((el) => {
    const box = el.getBoundingClientRect();
    return {
      x: box.left + box.width / 2,
      bend: Math.abs(new DOMMatrix(getComputedStyle(el).transform).m13),
    };
  });

for (const width of [360, 1440]) {
  test(`tech rows are filled and bend towards the edges at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/?core=static");
    const rows = page.locator("#skills .marquee-mask");
    for (let i = 0; i < 5; i++) {
      const row = rows.nth(i);
      await row.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      const items = row.getByTestId("skill-item");
      await expect
        .poll(() => items.first().evaluate((el) => getComputedStyle(el).transform))
        .toContain("matrix3d");
      // One copy more than the row can show, so the end is never empty.
      const [track, set, mask] = await row.evaluate((el) => [
        (el.querySelector(".marquee-track") as HTMLElement).offsetWidth,
        (el.querySelector(".marquee-set") as HTMLElement).offsetWidth,
        el.clientWidth,
      ]);
      expect(track! - set!).toBeGreaterThanOrEqual(mask!);
      const all = await items.evaluateAll(angles);
      const byDistance = all.sort((a, b) => Math.abs(a.x - width / 2) - Math.abs(b.x - width / 2));
      expect(byDistance[0]!.bend).toBeLessThan(byDistance.at(-1)!.bend);
    }
  });
}

test("a tech row stops under the mouse and goes on afterwards", async ({ page }) => {
  await page.goto("/?core=static");
  const row = page.locator("#skills .marquee-mask").first();
  await row.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(500);
  const position = () =>
    row.locator(".marquee-track").evaluate((el) => getComputedStyle(el).transform);
  const box = (await row.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 3 });
  await page.waitForTimeout(200);
  const stopped = await position();
  await page.waitForTimeout(300);
  expect(await position()).toBe(stopped);
  await page.mouse.move(2, 2);
  await expect.poll(position).not.toBe(stopped);
});

test("tech rows stay flat and still with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?core=static");
  const row = page.locator("#skills .marquee-mask").first();
  await row.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  expect(
    await row.getByTestId("skill-item").first().evaluate((el) => getComputedStyle(el).transform),
  ).toBe("none");
});
