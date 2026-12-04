1. What is Storage State?
Storage State is used to save login session in a JSON file.
2. What does it store?
- Cookies
- Local Storage
- Authentication Tokens
3. Why use Storage State?
1. Avoid repeating login steps.
2. Speed up test execution.
3. Reuse login session across tests.
4. How it works?
1. First, login in a separate test.
2. Save the session using storageState().
3. Store session in auth.json.
4. Reuse the saved session in Playwright config.
5. Important Methods
Method	Purpose
storageState()	Login session save panna
use.storageState	Saved session reuse panna

6. Important Points
- auth.json – Login session store pannum.
- Cookies – Website session information store pannum.
- Local Storage – Browser-la data store pannum.
- Storage State – Again login panna thevai illama test run panna help pannum.
Remember:

Storage State = Login session save and reuse.