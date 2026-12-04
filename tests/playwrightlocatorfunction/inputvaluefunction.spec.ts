import { test, expect } from "@playwright/test";

test("Getting textbox current value", async ({ page }) =>    
{
    await page.goto("https://the-internet.herokuapp.com/inputs");

    await page.locator("input").fill("12345");

    const inputvalue = await page.locator("input").inputValue();

    console.log("Input value is", inputvalue);

    expect(inputvalue).toBe("12345");

    await page.locator("input").fill("67890");

    const updatedvalue = await page.locator("input").inputValue();

    console.log("Updated input value is", updatedvalue);

    expect(updatedvalue).toBe("67890");

    await page.waitForTimeout(5000);
});