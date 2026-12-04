import { test, expect } from '@playwright/test';

// 1. Alert Popup
test('Alert Popup', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.once('dialog', async dialog => {
        console.log('Dialog Type:', dialog.type());
        console.log('Dialog Message:', dialog.message());

        await dialog.accept();  // Click OK
    });

    await page.getByText('Click for JS Alert').click();

    await expect(page.locator('#result'))
        .toHaveText('You successfully clicked an alert');
        await page.waitForTimeout(3000);
});