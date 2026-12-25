import { test, expect } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the preloader is in the HTML over the hero and fades by itself", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "commit" });
    const preloader = page.getByTestId("preloader");
    await expect(preloader).toBeAttached();
    await expect(page.locator("#home h1")).toHaveText("Muhammad Qasim");
    await expect(preloader).toBeHidden({ timeout: 3000 });
  });
});

test("the largest paint does not wait for JavaScript", async ({ page }) => {
  // Hold the scripts back: whatever is painted now came with the HTML.
  await page.route("**/_next/static/chunks/**", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });
  await page.addInitScript(() => {
    const paints: number[] = [];
    Object.assign(window, { paints });
    new PerformanceObserver((list) =>
      list.getEntries().forEach((entry) => paints.push(entry.startTime)),
    ).observe({ type: "largest-contentful-paint", buffered: true });
  });
  await page.goto("/");
  await page.waitForTimeout(3000);
  const [first, last] = await page.evaluate(() => {
    const { paints } = window as unknown as { paints: number[] };
    return [paints[0]!, paints.at(-1)!];
  });
  expect(last - first).toBeLessThan(600);
});

for (const path of ["/", "/ja", "/zh"]) {
  test(`typing in agent.log moves nothing on a small phone: ${path}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.addInitScript(() => {
      window.sessionStorage.setItem("portfolio:preloader:shown", "1");
      const shift = { total: 0 };
      Object.assign(window, { shift });
      new PerformanceObserver((list) =>
        list.getEntries().forEach((entry) => {
          shift.total += (entry as PerformanceEntry & { value: number }).value;
        }),
      ).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(`${path}?core=static`);
    await page.evaluate(() => window.scrollTo({ top: 500, behavior: "instant" }));
    await page.waitForTimeout(7500);
    const total = await page.evaluate(
      () => (window as unknown as { shift: { total: number } }).shift.total,
    );
    expect(total).toBeLessThan(0.02);
  });
}
