import test from "@playwright/test";

test("open the application", async ({ page }) => {
    await page.goto("https://vinothqaacademy.com/multiple-windows/");

    await page.getByText("New Browser Window").click();

    await page.evaluate(() => {
        document.documentElement.requestFullscreen();
    });
});