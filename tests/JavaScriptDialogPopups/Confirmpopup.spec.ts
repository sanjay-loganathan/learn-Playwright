import { test, expect } from '@playwright/test';
// 2. Confirm Popup - Accept
test('Confirm Popup Accept', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.once('dialog', async dialog => {
        console.log('Dialog Type:', dialog.type());
        console.log('Dialog Message:', dialog.message());

        await dialog.accept();  // Click OK
    });

    await page.getByText('Click for JS Confirm').click();

    await expect(page.locator('#result'))
        .toHaveText('You clicked: Ok');
        await page.waitForTimeout(3000);

});

// 3. Confirm Popup - Dismiss
test('Confirm Popup Dismiss', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.once('dialog', async dialog => {
        await dialog.dismiss();  // Click Cancel
    });

    await page.getByText('Click for JS Confirm').click();

    await expect(page.locator('#result'))
        .toHaveText('You clicked: Cancel');

    await page.waitForTimeout(3000);
});