
import { test } from "@playwright/test";
import dotenv from "dotenv";

// Load the .env file
dotenv.config({ path: "testdata/.env" });

test("Reading Data From DotEnv", async ({ page }) => {

    const applicationURL = process.env.url;

    console.log(applicationURL);

});


// import { test } from "@playwright/test";
// import dotenv from "dotenv";
// import path from "path";

// dotenv.config({
//     path: path.resolve(process.cwd(), "testdata/.env.dev")
// });

// test("Reading Data From DotEnv", async ({ page }) => {

//     const applicationURL = process.env.url;

//     console.log("URL:", applicationURL);

//     await page.goto(applicationURL!);
//     await page.waitForTimeout(5000);

// });
