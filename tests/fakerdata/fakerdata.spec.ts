import { fakerEN_IN } from "@faker-js/faker";
import { test, expect } from "@playwright/test";

test("Faker data", async ({ page }) => {

    await page.goto("https://www.facebook.com/login/");

    const email = fakerEN_IN.internet.email();
    const password = fakerEN_IN.internet.password();

    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="pass"]').fill(password);

    await expect(page.locator('input[name="email"]')).toHaveValue(email);
});