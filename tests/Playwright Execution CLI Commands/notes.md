Notes – Playwright Execution CLI Commands
1. Run All Tests
Project-la irukkura all test files execute panna use pannuvom.
npx playwright test


Use: Ella test cases-um run aagum.

2. Run Specific Test File
Particular test file mattum execute panna use pannuvom.

npx playwright test tests/example.spec.ts


Folder-la irukkura tests run panna:
npx playwright test tests/


Specific file name use panniyum run pannalaam:
npx playwright test example.spec.ts



3. Run Specific Test Case by Title
Test name / title base panni specific test execute panna use pannuvom.

npx playwright test -g "test case name"


Example:
test('Login validation', async ({ page }) => {


Run:
npx playwright test -g "Login validation"



4. Run Tests in Headed Mode
Browser UI visible-ah open aagi test execute aagum.

npx playwright test --headed


Use: Browser-la automation actions-ah direct-ah observe panna.

5. Run Tests in Debug Mode
Test-ah step-by-step debug panna use pannuvom.

npx playwright test --debug


Use:
- Test execution pause panni inspect panna.
- Locator check panna.
- Step-by-step execution panna.
- Debugging errors.

6. Run Tests for Specific Browser
Specific browser-la mattum tests execute panna use pannuvom.
Chromium

npx playwright test --project=chromium


Firefox
npx playwright test --project=firefox


WebKit
npx playwright test --project=webkit


Note: playwright.config.ts-la respective browser project configure pannirukkanum.

7. Run with Trace Viewer Enabled
Test execution-ku trace capture panna use pannuvom.
npx playwright test --trace=on


Trace use:
- Test execution details inspect panna.
- Failed steps analyse panna.
- Screenshots and DOM snapshots check panna.
- Actions and network details analyse panna.

8. Open HTML Report
Test run mudinja apram HTML report open panna:

npx playwright show-report


Report-la:
- Passed tests
- Failed tests
- Execution time
- Error details
- Test steps
view pannalaam.

Quick Revision Table
Command	Purpose
npx playwright test	All tests run
npx playwright test tests/example.spec.ts	Specific file run
npx playwright test -g "test name"	Specific test by title
npx playwright test --headed	Browser visible mode
npx playwright test --debug	Debug mode
npx playwright test --project=chromium	Chromium-la run
npx playwright test --project=firefox	Firefox-la run
npx playwright test --project=webkit	WebKit-la run
npx playwright test --trace=on	Trace record
npx playwright show-report	HTML report open

Easy memory trick
- test         → Run
- -g           → Test name
- --headed     → Browser visible
- --debug      → Debug
- --project    → Browser select
- --trace      → Execution trace
- show-report  → Test report
