import { expect, test } from "@playwright/test";

test("generates exactly three menu cards", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Number of eaters").fill("4");
  await page.getByRole("button", { name: "Generate menus" }).click();
  await expect(page.locator(".menu-card")).toHaveCount(3);
  await expect(page.locator(".menu-card").first()).toContainText("min");
});

test("shows positive-number validation", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Number of eaters").fill("0");
  await page.getByRole("button", { name: "Generate menus" }).click();
  await expect(page.getByRole("alert")).toContainText("positive whole number");
});
