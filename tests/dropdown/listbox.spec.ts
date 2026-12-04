import { test, expect } from '@playwright/test';

test('Dropdown', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const dropdownList = page.locator('#dropdown');

    // 1. Select using index
    await dropdownList.selectOption({ index: 1 });

    // 2. Select using value
    await dropdownList.selectOption('1');

    // 3. Select using label
    await dropdownList.selectOption({ label: 'Option 1' });

    // 4. Select using index (Option 2)
    await dropdownList.selectOption({ index: 2 });

    // 5. Select using value
    await dropdownList.selectOption('2');

    // 6. Select using label
    await dropdownList.selectOption({ label: 'Option 2' });

    // Verify selected value
    const selectedValue = await dropdownList.inputValue();

    console.log('Selected value:', selectedValue);

    expect(selectedValue).toBe('2');

    await page.waitForTimeout(3000);
});