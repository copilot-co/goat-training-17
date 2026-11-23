import { expect, test } from "@playwright/test";

test("storefront lists phones and places an order", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("GOAT Store");
  await expect(page.getByRole("heading", { name: "Phones" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "GOAT Fold" })).toBeVisible();

  await page.getByLabel("Phone", { exact: true }).selectOption("GOAT-LITE-64");
  await page.getByLabel("Plan", { exact: true }).selectOption("goat-basic");
  await page.getByRole("button", { name: "Place order" }).click();

  await expect(page.getByRole("status")).toHaveText(/^Order GOAT-\d+ placed\. Total \$376\.92\.$/);
});
