import { test, expect } from '@playwright/test';

test('Validating Login Error Message', async ({ page }) =>    
{
    await page.goto('https://www.saucedemo.com/');

    // Click Login without entering username and password
    await page.locator('#login-button').click();

    // Get error message
    const errorMsg = await page.locator('[data-test="error"]').textContent();

    // Print error message
    console.log("Error message is:", errorMsg);

    // Validate error message
    expect(errorMsg).toContain('Username is required');

});