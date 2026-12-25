import { test, expect, type Page } from "@playwright/test";

async function sendMessage(page: Page) {
  await page.route("**/api.web3forms.com/submit", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    }),
  );
  await page.goto("/");
  const contact = page.locator("#contact");
  await contact.getByLabel(/^name/i).fill("Test Visitor");
  await contact.getByLabel(/^email/i).fill("visitor@example.com");
  await contact.getByLabel(/^message/i).fill("Hello");
  await contact.getByRole("button", { name: "Send", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: /thanks/i })).toBeVisible();
}

test("a sent message plays the envelope once and gives the form back", async ({ page }) => {
  await sendMessage(page);
  const animation = page.getByTestId("sent-animation");
  await expect(animation).toBeVisible();
  await expect(animation).toHaveCount(0, { timeout: 6000 });
});

test("with reduced motion a sent message only shows the confirmation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await sendMessage(page);
  await expect(page.getByTestId("sent-animation")).toHaveCount(0);
});

test("the email icon keeps its size on a phone and the address can be copied", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  const contact = page.locator("#contact");
  await contact.scrollIntoViewIfNeeded();
  const icon = await contact.locator(".mail-tile").boundingBox();
  expect(icon?.width).toBeCloseTo(36, 0);
  // The address stays on one line.
  const address = await contact.getByRole("link", { name: /@gmail/ }).boundingBox();
  expect(address?.height).toBeLessThan(24);
  await contact.getByRole("button", { name: "Copy email address" }).click();
  await expect(contact.getByRole("button", { name: "Email address copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "muhammadqasim0326@gmail.com",
  );
});
