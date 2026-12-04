import { test } from "@playwright/test";

test("check function", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/checkboxes");

    await page.locator('input[type="checkbox"]').nth(1).check();

    await page.locator('input[type="checkbox"]').nth(0).check();

    await page.waitForTimeout(5000);

    await page.locator('input[type="checkbox"]').nth(0).uncheck();

    // await page.locator('input[type="checkbox"]').nth(0).uncheck();

    await page.waitForTimeout(5000);

}); 