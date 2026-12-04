Playwright Assertion 
1. Assertion na enna?
Assertion use panni, actual result and expected result correct-ah match aagudha nu verify pannuvom.

Purpose: Application expected-ah work aagudha nu validate panna use pannuvom.

2. Types of Assertions
A. Hard Assertion
- Assertion fail aana, test execution immediately stop aagum.
- Adhukku apram irukkura statements execute aagadhu.
- Test fail aagum.
await expect(page).toHaveTitle("Swag Labs");


B. Soft Assertion
- Assertion fail aana kooda test immediately stop aagadhu.
- Next statements execute aagum.
- Test end-la soft assertion failure report pannum.
await expect.soft(page).toHaveTitle("Swag Labs");


C. Auto-retrying Assertion
- Expected condition satisfy aagura vara Playwright wait panni retry pannum.
- Condition satisfy aana PASS.
- Timeout varaikum satisfy aagala na FAIL.
await expect(page.locator("#login-button")).toBeVisible();


D. Non-retrying Assertion
- Current value-ah retrieve panni immediate-ah verify pannum.
- Retry or wait pannaadhu.
const titleValue = await page.title();

expect(titleValue).toBe("Swag Labs");



3. Hard vs Soft Assertion
Hard Assertion	Soft Assertion
Fail aana execution stop	Fail aana execution continue
Remaining code execute aagadhu	Remaining code execute aagum
Failure immediate-ah affect pannum	Failure test end-la report aagum


4. Auto-retrying vs Non-retrying
Auto-retrying	Non-retrying
Condition satisfy aagura vara wait & retry	Current value immediate-ah check
Playwright retry mechanism use pannum	Retry mechanism illa
toHaveTitle()	page.title() + toBe()


5. Demo Application
SauceDemo – Swag Labs

Website: https://www.saucedemo.com/

Demo credentials:
Username: standard_user
Password: secret_sauce



Easy Memory Trick 🧠
- Hard → Fail = Stop
- Soft → Fail = Continue
- Auto-retrying → Wait & Retry
- Non-retrying → Check Immediately