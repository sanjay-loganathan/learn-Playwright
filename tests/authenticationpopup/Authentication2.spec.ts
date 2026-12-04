import { test, expect } from '@playwright/test';

// username: password@123
// username - admin@123

test('HTTP Basic Authentication popup', async ({ page }) => {

    const username = 'admin';
    const password = 'admin';

    const auth = 'basic ' + btoa(username + ':' + password); // Base64 encoding

    page.context().setExtraHTTPHeaders({ Authorization: auth });

    await page.goto('https://the-internet.herokuapp.com/basic_auth');

    const element = await page.locator('.example p');

    await expect(element).toHaveText('Congratulations! You must have the proper credentials.');

    await page.waitForTimeout(5000);

});