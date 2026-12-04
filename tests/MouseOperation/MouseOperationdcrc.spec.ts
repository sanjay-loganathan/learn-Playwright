import { test, expect } from '@playwright/test';

test('Double Click', async ({ page }) => {

    await page.goto('https://demoqa.com/buttons');

    // Double click the button
    await page.locator('#doubleClickBtn').dblclick();

    // Validate the message
    await expect(page.locator('#doubleClickMessage'))
        .toHaveText('You have done a double click');
        await page.waitForTimeout(3000);

});

test('Right Click', async ({ page }) => {

    await page.goto('https://demoqa.com/buttons');

    // Right click the button
    await page.locator('#rightClickBtn').click({ button: 'right' });

    // Validate the message
    await expect(page.locator('#rightClickMessage'))
        .toHaveText('You have done a right click');
        await page.waitForTimeout(3000);

});