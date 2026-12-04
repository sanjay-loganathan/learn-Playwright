import { test, expect } from "@playwright/test";

test("Get text content", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/challenging_dom");

    const text = await page.locator("a.button").first().textContent();

    console.log(" text is:", text);

});