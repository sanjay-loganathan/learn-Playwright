import { test,chromium, expect } from "@playwright/test";

test("Setting Viewport", async ({ page }) =>    
{
    await page.goto('https://chatgpt.com/')

    const browser_width = page.viewportSize()?.width
    const browser_height = page.viewportSize()?.height

    console.log(browser_width, browser_height);

    
// - Playwright-la browser window-ah maximize panna direct-ah built-in maximize() function கிடையாது.
// - Playwright-oda default browser size 1280 × 720 pixels.
// - viewport size-ah change pannuradhunaala, maximize pannina browser madhiri simulate pannalam.



//idhula setViewportSize use pannum idhu vandhu width and height set pannum

       await page.setViewportSize({ width: 1536, height: 912 });
      await page.waitForTimeout(5000);

});