import { test, expect, type Page } from "@playwright/test";
import { ar } from "../../src/data/locales/ar";
import { achievements } from "../../src/data/achievements";
import { systems } from "../../src/data/systems";

const { ui } = ar;

test.beforeEach(({ page }) =>
  page.addInitScript(() => sessionStorage.setItem("portfolio:preloader:shown", "1")),
);

const row = (page: Page) => page.locator("#achievements .marquee-mask");

async function openAchievements(page: Page, width: number) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto("/ar?core=static");
  await row(page).evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" }),
  );
}

/** Place in the list of the card in the middle, once it has settled. */
async function middleCard(page: Page): Promise<number> {
  await page.waitForTimeout(400);
  const read = () =>
    row(page).evaluate((el) => {
      const box = el.getBoundingClientRect();
      return Array.from(el.querySelectorAll("[data-testid=achievement-card]"), (card) => {
        const b = card.getBoundingClientRect();
        return {
          title: card.querySelector("h3")!.textContent,
          off: Math.abs(b.left + b.width / 2 - box.left - box.width / 2),
        };
      }).sort((a, b) => a.off - b.off)[0]!;
    });
  await expect.poll(async () => (await read()).off).toBeLessThan(6);
  const { title } = await read();
  return achievements.findIndex((item) => item.title === title);
}

test("the page is mirrored, while names and code are not", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/ar?core=static");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

  const x = async (selector: string) =>
    (await page.locator(selector).first().boundingBox())!.x;
  expect(await x('header a[href="#home"]')).toBeGreaterThan(await x("header button"));
  expect(await x("h1")).toBeGreaterThan(await x('[data-testid="agent-core"]'));
  expect(await x('[data-testid="system-card"]')).toBeGreaterThan(
    await x('[data-testid="system-card"] >> nth=1'),
  );
  const chat = await page.getByRole("button", { name: ui.chat.open }).boundingBox();
  expect(chat!.x).toBeLessThan(100);

  for (const text of ["agent.log", "muhammadqasim0326@gmail.com", "<Muhammad Qasim />"]) {
    await expect(page.getByText(text, { exact: true }).first()).toHaveCSS(
      "direction",
      "ltr",
    );
  }
});

test("Arabic letters stay joined: no spacing between them", async ({ page }) => {
  await page.goto("/ar?core=static");
  const spaced = await page.locator("body *").evaluateAll((all) =>
    all
      .filter((el) =>
        [...el.childNodes].some(
          (node) => node.nodeType === 3 && /[\u0620-\u064a]/.test(node.textContent!),
        ),
      )
      .filter((el) => getComputedStyle(el).letterSpacing !== "normal")
      .map((el) => el.textContent),
  );
  expect(spaced).toEqual([]);
});

for (const width of [360, 1280]) {
  test(`next is on the left and follows the list at ${width}px`, async ({ page }) => {
    await openAchievements(page, width);
    const next = page.getByRole("button", { name: ui.achievements.next });
    const previous = page.getByRole("button", { name: ui.achievements.previous });
    expect((await next.boundingBox())!.x).toBeLessThan((await previous.boundingBox())!.x);

    await next.click();
    const first = await middleCard(page);
    await next.click();
    expect(await middleCard(page)).toBe((first + 1) % achievements.length);
    await previous.click();
    expect(await middleCard(page)).toBe(first);
  });
}

test("a swipe to the right brings the next achievement", async ({ page }) => {
  await openAchievements(page, 360);
  const swipe = (from: number, to: number) =>
    row(page).evaluate(
      (el, [start, end]) => {
        const fire = (type: string, clientX: number) =>
          el.dispatchEvent(
            new PointerEvent(type, { pointerType: "touch", clientX, bubbles: true }),
          );
        fire("pointerdown", start!);
        fire("pointerup", end!);
      },
      [from, to],
    );
  await swipe(100, 250);
  const first = await middleCard(page);
  await swipe(100, 250);
  expect(await middleCard(page)).toBe((first + 1) % achievements.length);
  await swipe(250, 100);
  expect(await middleCard(page)).toBe(first);
});

test("with reduced motion the row starts at the right and scrolls left", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openAchievements(page, 360);
  const card = row(page).getByTestId("achievement-card").first();
  const before = (await card.boundingBox())!;
  expect(before.x).toBeGreaterThan(0);
  expect(before.x + before.width).toBeLessThanOrEqual(360);
  await page.getByRole("button", { name: ui.achievements.next }).click();
  await expect.poll(async () => (await card.boundingBox())!.x).toBeGreaterThan(before.x + 100);
});

test("the 3D labels name a system and a click opens its card", async ({ page }) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ar?core=reduced");
  const core = page.getByTestId("agent-core");
  await expect(core).toHaveAttribute("data-mode", "still", { timeout: 30_000 });
  const label = page.getByTestId("agent-core-label");
  const box = (await core.boundingBox())!;
  const visible = () => label.evaluate((el) => el.style.opacity === "1");
  search: for (let y = 15; y < box.height; y += 24) {
    for (let x = 15; x < box.width; x += 24) {
      await page.mouse.move(box.x + x, box.y + y);
      if (!(await visible())) continue;
      const place = (await label.boundingBox())!;
      // The label is beside the pointer, not at the other side of the scene.
      expect(Math.abs(place.x + place.width / 2 - box.x - x)).toBeLessThan(160);
      break search;
    }
  }
  const name = await label.textContent();
  const system = systems.find((s) => s.name === name);
  expect(system, `label "${name}" is a system`).toBeTruthy();
  await page.mouse.down();
  await page.mouse.up();
  await expect(page.locator(`#system-${system?.slug}`)).toBeInViewport();
});

test("a chat answer that starts with a Latin name still reads right to left", async ({
  page,
}) => {
  await page.route("**/api/chat", (route) =>
    route.fulfill({
      status: 429,
      contentType: "application/json",
      body: JSON.stringify({ error: { code: "rate_limited", message: "x", retryable: false } }),
    }),
  );
  await page.goto("/ar?core=static");
  await page.getByRole("button", { name: ui.chat.open }).click();
  const chat = page.getByRole("dialog", { name: ui.chat.windowLabel });
  await chat.getByRole("textbox").fill("MCP ما هو؟ أخبرني المزيد عنه");
  await page.keyboard.press("Enter");
  await expect(chat.getByText("MCP ما هو؟ أخبرني المزيد عنه")).toHaveCSS("direction", "rtl");
});
