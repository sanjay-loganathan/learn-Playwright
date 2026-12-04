import {chromium,expect,test}from"@playwright/test"


test ("playwright test",async({page})=>{

 // page.getbyrlole idhu vandhu click pannu modu use pannuradhu (exact eduku use pannuradhu na api mari nariya irukum so adhula extact ha irudkadha use pannuradhu)

    // await page.goto("https://www.google.com/")

    // const gmail_link = page.getByRole("link", { name: "Gmail" });
    // await gmail_link.click();
    // await page.waitForTimeout(10000)
    //  await page.goto("https://playwright.dev/")


    // const API_Link = page.getByText("API", { exact: true })

    // await API_Link.click()

    // await page.waitForTimeout(10000)

    //page.getBYLabel label mudirapa id vandha use pannum then input la arialabel irudha use pannum

    // await page.goto("https://www.wikipedia.org");

    // const search_textbox = page.getByLabel("Search Wikipedia");

    // await search_textbox.fill("Playwright");

    // await page.waitForTimeout(10000)

//  await page.goto("https://www.wikipedia.org")

//     const search_textbox = page.getByLabel("Search Wikipedia");

//     await search_textbox.fill("Playwright");

//     await page.waitForTimeout(10000)

// page.getByPlaceholder idhu vandhu palceholder irudha use pannum



    // await page.goto("https://www.amazon.in/")

    // const Search_Textbox = page.getByPlaceholder("Search Amazon");

    // await Search_Textbox.fill("mouse for laptop")

    // await page.waitForTimeout(10000)

    //idhu vandhu text irudha use pannum

// await page.goto("https://www.zepto.com/");

//     const fruits = page.getByText("Fruits & Vegetables", { exact: true });

//     console.log("Matching elements:", await fruits.count());

//     await fruits.first().click({ timeout: 15000 });

//getByTitle() use panni, HTML element-oda title attribute base panni element-ah locate pannalam.

//   await page.goto("https://www.mail.com");

//     const Search_Textbox = page.getByTitle("Enter searchterm here");

//     await Search_Textbox.fill("jobs");

//     await page.waitForTimeout(10000);

//getByTestId() use panni, HTML element-la irukkura data-testid attribute base panni element-ah locate pannalam.

 await page.goto("https://open.spotify.com/search");

    const Signup_Button = await page.getByTestId("signup-button");

    await Signup_Button.click();

    await page.waitForTimeout(10000);

//getByRole() use panni, element-oda role (button, textbox, link, heading, checkbox etc.)getByRole() = webpage element-oda role + name use panni locate pannuradhu.

//   await page.goto("https://www.google.com");

//     const Gmail_Link = page.getByRole("link", { name: "Gmail", exact: true });

//     await Gmail_Link.click();

//     await page.waitForTimeout(10000);


    
})