import { expect, test } from "@playwright/test";

test("switches from English to German and keeps menu photos", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Generate menus" }).click();
  await expect(page.locator(".menu-card")).toHaveCount(3);
  await expect(page.locator(".menu-photo")).toHaveCount(3);

  await page.getByRole("button", { name: "DE" }).click();
  await expect(page.getByText("Finden Sie das Abendessen für alle")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tomaten-Pasta aus einer Pfanne" })).toBeVisible();
  await expect(page.locator(".menu-photo")).toHaveCount(3);
});
