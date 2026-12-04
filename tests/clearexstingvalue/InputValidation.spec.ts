import { test, expect } from '@playwright/test';

test('Validating input value from textbox', async ({ page }) => {

    await page.goto('https://automationexercise.com/product_details/1');

    const quantity = await page.locator('#quantity').inputValue();

    console.log('Quantity is:', quantity);

    expect(quantity).toBe('1');

});