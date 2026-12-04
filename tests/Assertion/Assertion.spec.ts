import { test, expect } from '@playwright/test';

// 1. Hard Assertion
test('Hard Assertion', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');

    console.log('Hard Assertion passed');
});

// // 2. Soft Assertion
// test('Soft Assertion', async ({ page }) => {
//     await page.goto('https://www.saucedemo.com/');

//     await expect.soft(page).toHaveTitle('Swag Labs');

//     console.log('Soft Assertion - script continues');
// });

// // 3. Auto-retrying Assertion
// test('Auto Retrying Assertion', async ({ page }) => {
//     await page.goto('https://www.saucedemo.com/');

//     await expect(page.locator('#login-button')).toBeVisible();

//     console.log('Element visible');
// });

// // 4. Non-retrying Assertion
// test('Non Retrying Assertion', async ({ page }) => {
//     await page.goto('https://www.saucedemo.com/');

//     const titleValue = await page.title();

//     expect(titleValue).toBe('Swag Labs');

//     console.log('Non retry assertion passed');
// });