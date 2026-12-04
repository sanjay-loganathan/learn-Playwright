import { test, expect } from '@playwright/test';

test('Clear existing value and enter new value', async ({ page }) =>{

    await page.goto('https://hiraanachwani.com/practice/forms');

    const nameField = page.getByLabel('Full name');

    await nameField.fill('Old Name');

    await nameField.clear();

    await nameField.fill('Sanjay');

    const value = await nameField.inputValue();

    console.log('Current value:', value);

    expect(value).toBe('Sanjay');
    await page.waitForTimeout(5000);
});