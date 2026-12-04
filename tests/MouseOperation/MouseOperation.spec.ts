import { test, expect } from '@playwright/test';

test('Mouse Hover', async ({ page }) => {

    // Open application
    await page.goto('https://the-internet.herokuapp.com/hovers');

    // Find first image and hover
    const firstUser = page.locator('.figure').first();

    await firstUser.hover();

    // Verify hover content
    await expect(firstUser.locator('h5')).toBeVisible();

    console.log('Mouse hover successfully performed');

    // Click View Profile
    await firstUser.getByText('View profile').click();

    // Verify navigation
    await expect(page).toHaveURL(/users\/1/);
    await page.waitForTimeout(3000);

});