import { test, expect } from '@playwright/test';

// 4. Prompt Popup - Enter Value
test('Prompt Popup', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.once('dialog', async dialog => {
        console.log('Dialog Message:', dialog.message());

        await dialog.accept('Playwright Testing'); // Enter text + OK
    });

    await page.getByText('Click for JS Prompt').click();

    await expect(page.locator('#result'))
        .toHaveText('You entered: Playwright Testing');
    await page.waitForTimeout(3000);
});

// 5. Prompt Popup - Cancel
test('Prompt Popup Cancel', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.once('dialog', async dialog => {
        await dialog.dismiss();  // Click Cancel
    });

    await page.getByText('Click for JS Prompt').click();

    await expect(page.locator('#result'))
        .toHaveText('You entered: null');
    await page.waitForTimeout(3000);
});