
import { fakerEN_IN } from "@faker-js/faker";
import { test } from "@playwright/test";

test("Faker data", async ({ page }) => {

    await page.goto("https://www.facebook.com/login/");

    // Generate random email
    const email = fakerEN_IN.internet.email();

    // Generate random password
    const password = fakerEN_IN.internet.password();

    await page.getByRole("textbox", { name: "Email address or mobile number" })
        .fill(email);

    await page.getByRole("textbox", { name: "Password" })
        .fill(password);

    await page.waitForTimeout(5000);

});
