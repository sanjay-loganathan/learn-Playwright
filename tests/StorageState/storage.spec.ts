
import { test, expect } from "@playwright/test";

test("Creating the StorageState", async ({ page }) => {

    // Login to application
    await page.goto("https://www.saucedemo.com/");

    // Enter username
    await page.getByPlaceholder("Username").fill("standard_user");

    // Enter password
    await page.getByPlaceholder("Password").fill("secret_sauce");

    // Click Login
    await page.getByText("Login", { exact: true }).click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Save Storage State
    await page.context().storageState({
        path: "testdata/authentication.json"
    });

});
