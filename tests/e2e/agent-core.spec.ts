import { test, expect, type Page } from "@playwright/test";
import { systems } from "../../src/data/systems";

const core = (page: Page) => page.getByTestId("agent-core");
const running = (page: Page) => page.locator("[data-running]");

/** Skip the first-visit preloader so the scene can start straight away. */
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    window.sessionStorage.setItem("portfolio:preloader:shown", "1"),
  );
});

/** Sweep the mouse over the scene until a node reports its name. */
async function hoverAnyNode(page: Page): Promise<string> {
  const label = page.getByTestId("agent-core-label");
  const box = await core(page).boundingBox();
  if (!box) throw new Error("agent core has no box");
  for (let y = 15; y < box.height; y += 24) {
    for (let x = 15; x < box.width; x += 24) {
      await page.mouse.move(box.x + x, box.y + y);
      if ((await label.evaluate((el) => el.style.opacity)) === "1") {
        return (await label.textContent()) ?? "";
      }
    }
  }
  throw new Error("no node found");
}

test("static mode shows one node per system and no canvas", async ({ page }) => {
  await page.goto("/?core=static");
  await expect(core(page)).toHaveAttribute("data-mode", "static");
  await expect(page.getByTestId("agent-core-static-node")).toHaveCount(
    systems.length,
  );
  await page.waitForTimeout(1500);
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("3D mode is decorative, causes no shift, and pauses off screen", async ({
  page,
}) => {
  test.slow();
  await page.goto("/?core=3d");
  const before = await core(page).boundingBox();
  await expect(core(page)).toHaveAttribute("data-mode", "3d", { timeout: 30_000 });
  expect(await core(page).boundingBox()).toEqual(before);
  await expect(page.locator("canvas")).toHaveCount(1);
  await expect(core(page)).toHaveAttribute("aria-hidden", "true");

  await expect(running(page)).toHaveAttribute("data-running", "true");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(running(page)).toHaveAttribute("data-running", "false");
});

test("reduced motion: still frame, hover names a node, click opens its card", async ({
  page,
}) => {
  test.slow();
  // Also stops the page background, which shows through the canvas.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?core=reduced");
  await expect(core(page)).toHaveAttribute("data-mode", "still", {
    timeout: 30_000,
  });
  const canvas = page.locator("canvas");
  const first = await canvas.screenshot();
  await page.waitForTimeout(700);
  expect((await canvas.screenshot()).equals(first)).toBe(true);

  const name = await hoverAnyNode(page);
  const system = systems.find((s) => s.name === name);
  expect(system, `label "${name}" is a system`).toBeTruthy();
  await page.mouse.down();
  await page.mouse.up();
  await expect(page.locator(`#system-${system?.slug}`)).toBeInViewport();
});

test("without WebGL the static version stays", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/?core=3d");
  await page.waitForTimeout(4000);
  await expect(core(page)).toHaveAttribute("data-mode", "static");
  await expect(page.getByTestId("agent-core-static")).toBeVisible();
});

test("reduced motion hydrates cleanly, without rebuilding the page", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?core=static");
  await expect(page.getByText(/Resolution time/)).toBeVisible();
  expect(errors).toEqual([]);
});

const orbitTransform = (page: Page) =>
  page
    .getByTestId("agent-core-static-node")
    .first()
    .evaluate((el) => getComputedStyle(el).transform);

test("static version keeps a slow orbit, but not with reduced motion", async ({
  page,
}) => {
  await page.goto("/?core=static");
  await expect(core(page)).toHaveAttribute("data-reason", "forced-static");
  const first = await orbitTransform(page);
  await expect.poll(() => orbitTransform(page)).not.toBe(first);

  await page.emulateMedia({ reducedMotion: "reduce" });
  const still = await orbitTransform(page);
  await page.waitForTimeout(700);
  expect(await orbitTransform(page)).toBe(still);
});

test("reduced motion is reported as the reason for a still scene", async ({
  page,
}) => {
  test.slow();
  await page.goto("/?core=reduced");
  await expect(core(page)).toHaveAttribute("data-reason", "reduced-motion", {
    timeout: 30_000,
  });
});

test("3D comes back after the phone takes the graphics context away", async ({
  page,
}) => {
  test.slow();
  await page.goto("/?core=3d");
  await expect(core(page)).toHaveAttribute("data-mode", "3d", { timeout: 30_000 });
  await page.evaluate(() =>
    document
      .querySelector("canvas")
      ?.getContext("webgl2")
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext(),
  );
  await expect(core(page)).toHaveAttribute("data-reason", "context-lost");
  await expect(core(page)).toHaveAttribute("data-mode", "3d", { timeout: 30_000 });
});
