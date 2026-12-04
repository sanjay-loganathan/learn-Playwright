import { test } from '@playwright/test';

test('Scroll operation', async ({ page }) =>{

    await page.goto('https://demoqa.com/automation-practice-form');

    // Submit button locate pannum
    const target = page.locator('#submit');

    // Submit button visible aagura vara scroll pannum
    await target.scrollIntoViewIfNeeded();

    await page.waitForTimeout(5000);

});