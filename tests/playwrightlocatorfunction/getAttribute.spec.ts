import { test, expect } from "@playwright/test";

test("Get image src attribute", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/hovers");

    const srcValue = await page.locator(".figure img").first().getAttribute("src");

    console.log("Image src is:", srcValue);

    expect(srcValue).toBeTruthy();
});