import { expect, test } from "@playwright/test";

test("open the application", async ({ page }) => {
    await page.goto("https://example.com/");

    await expect(page).toHaveTitle("Example Domain");
});
