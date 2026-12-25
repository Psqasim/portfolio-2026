import { test, expect } from "@playwright/test";
import { languagePath, locales } from "../../src/data/locales";
import { fill } from "../../src/lib/fill";
import { CV_PATH } from "../../src/lib/site";

const PCAO = "Panaversity Certified Associate Foundations (PCAO-F)";

test.beforeEach(({ page }) =>
  page.addInitScript(() => sessionStorage.setItem("portfolio:preloader:shown", "1")),
);

test("the CV opens, also from its old addresses", async ({ request }) => {
  for (const path of [
    CV_PATH,
    "/Muhammad_Qasim_CV_Technical.pdf",
    "/muhammad-qasim-cv-2026.pdf",
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.url()).toContain(CV_PATH);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  }
});

for (const { language, ui, achievements } of locales) {
  test(`${language.code}: CV buttons, Spec-Kit Plus link and the exam result`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${languagePath(language)}?core=static`);
    const buttons = page.getByRole("link", { name: ui.hero.downloadCv });
    await expect(buttons).toHaveCount(2);
    for (const button of await buttons.all()) {
      await expect(button).toHaveAttribute("href", CV_PATH);
    }

    await expect(
      page.locator("#about").getByRole("link", { name: "Spec-Kit Plus" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/panaversity/spec-kit-plus/tree/4eea6aeca52814cd2f08a89e6351f9a6b4223ebb",
    );

    const { viewResult, result, previewResult } = ui.achievements;
    const open = page
      .getByRole("button", { name: fill(viewResult, { title: PCAO }) })
      .first();
    await expect(open).toContainText(achievements[PCAO]!.highlight!);
    await expect(open.locator("img")).toHaveAttribute(
      "alt",
      fill(previewResult, { title: PCAO }),
    );
    await open.click();
    await expect(
      page.getByRole("dialog", { name: fill(result, { title: PCAO }) }),
    ).toBeVisible();
  });
}

for (const { language, systems } of locales) {
  test(`${language.code}: Xyron has a demo link and no code link`, async ({ page }) => {
    await page.goto(`${languagePath(language)}?core=static`);
    const links = page.locator("#system-xyron a");
    await expect(links).toHaveCount(1);
    await expect(links).toHaveText(systems.xyron!.liveLabel!);
    await expect(links).toHaveAttribute("href", "https://www.instagram.com/xyron_ai");
  });
}
