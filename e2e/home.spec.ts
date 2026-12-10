import { expect, test } from "@playwright/test";

test("renders the heading", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("h1")).toHaveText("Hello, World!");
});
