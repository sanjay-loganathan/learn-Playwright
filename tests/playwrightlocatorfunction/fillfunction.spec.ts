
import { test } from "@playwright/test";

test("Locate address multiline textbox and enter the values", async ({ page }) => {

    await page.goto("https://qaautomationlabs.com/testing/form.php");

    // await page.locator("#address").fill('chennai
    //     tamilnadu
    //      000000');
     await page.locator("#address").fill("chennai\nTamilnadu\n600069");
      await page.locator("#city").fill("xxxx");
   //wait page.locator("#city").clear()

     await page.waitForTimeout(5000);

});