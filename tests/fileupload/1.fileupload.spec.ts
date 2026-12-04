import { test, expect } from '@playwright/test';

test('File Upload', async ({ page }) =>    
{
    // Open application
    await page.goto('https://demoqa.com/upload-download');

    // Upload single file
    await page.locator('#uploadFile').setInputFiles('download/error-context.md');

    //upload multiple files
//    await page.locator("#uploadFile").setInputFiles([
//   "download/error-context.md",
//   "download/ATS_Format_Checker_Guide.pdf"
// ]);
//     // Verify uploaded file name
//     await expect(page.locator('#uploadedFileName'))
//         .toHaveText('resume.txt');

//     await page.waitForTimeout(5000);

//     // Clear uploaded file
//     await page.locator('#uploadFile').setInputFiles([]);

 await page.waitForTimeout(3000);
 });