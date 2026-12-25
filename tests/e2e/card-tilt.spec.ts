import { test, expect, type Page } from "@playwright/test";

async function hoverFirstCard(page: Page) {
  await page.addInitScript(() =>
    window.sessionStorage.setItem("portfolio:preloader:shown", "1"),
  );
  await page.goto("/?core=static");
  const card = page.getByTestId("tilt-card").first();
  // Centre it instantly, clear of the sticky navbar, then use the real mouse.
  await card.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await page.waitForTimeout(500);
  const box = await card.boundingBox();
  const view = page.viewportSize();
  if (!box || !view) throw new Error("card has no box");
  await page.mouse.move(box.x + 40, view.height / 2);
  await page.mouse.move(box.x + 60, view.height / 2);
  return card;
}

const transformOf = (el: Element) => getComputedStyle(el).transform;

test("project cards tilt under the mouse and settle flat afterwards", async ({
  page,
}) => {
  const card = await hoverFirstCard(page);
  await expect.poll(() => card.evaluate(transformOf)).toContain("matrix3d");
  await page.mouse.move(2, 2);
  await expect.poll(() => card.evaluate(transformOf)).toBe("none");
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("only the project cards and the portrait tilt", async ({ page }) => {
  await page.goto("/?core=static");
  await expect(page.getByTestId("tilt-card")).toHaveCount(
    (await page.getByTestId("system-card").count()) + 1,
  );
});

test("earlier work cards appear and tilt like the project cards", async ({ page }) => {
  await page.goto("/?core=static");
  await page.getByRole("button", { name: /earlier work/i }).click();
  const card = page.locator("#earlier-work-panel").getByTestId("tilt-card").first();
  await card.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect
    .poll(() => card.evaluate((el) => getComputedStyle(el.parentElement!.parentElement!).opacity))
    .toBe("1");
  await card.hover();
  await expect.poll(() => card.evaluate(transformOf)).toContain("matrix3d");
});

test("no tilt or light with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const card = await hoverFirstCard(page);
  await page.waitForTimeout(400);
  expect(await card.evaluate(transformOf)).toBe("none");
  expect(
    await card.locator(".tilt-light").evaluate((el) => getComputedStyle(el).opacity),
  ).toBe("0");
});

test.describe("touch", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  test("no tilt on touch devices", async ({ page }) => {
    const card = await hoverFirstCard(page);
    await page.waitForTimeout(400);
    expect(await card.evaluate(transformOf)).toBe("none");
  });
});
