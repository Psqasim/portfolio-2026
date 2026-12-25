import { test, expect } from "@playwright/test";

test("the name stays in place after the pointer leaves it", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("portfolio:preloader:shown", "1"));
  await page.goto("/?core=static");
  const name = page.locator("#home h1");
  await page.waitForTimeout(3000);
  const before = (await name.boundingBox())!;
  await page.mouse.move(before.x + 60, before.y + 20);
  await expect
    .poll(() => name.evaluate((el) => el.getAnimations().map((a) => a.playState).join()))
    .toContain("running");
  await page.mouse.move(2, 2);
  for (let i = 0; i < 6; i++) {
    expect((await name.boundingBox())!.y).toBeCloseTo(before.y, 0);
    await page.waitForTimeout(100);
  }
});
