import { test, expect } from "@playwright/test";

// username:password@url

// username - admin
// password - admin123

test("HTTP Basic Authentication popup", async ({ page }) => {

    await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");

    const element = await page.locator(".example p");

    await expect(element).toHaveText(
        "Congratulations! You must have the proper credentials."
    );

    await page.waitForTimeout(5000);

});