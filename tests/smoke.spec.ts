import { expect, test } from "@playwright/test";

test("home page renders core navigation and hero", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Global Advertising/i);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("robots and sitemap endpoints respond", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
});
