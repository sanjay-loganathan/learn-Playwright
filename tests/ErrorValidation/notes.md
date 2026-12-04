1. Error Message Validation
Definition: Application-la invalid input or required field fill pannama action perform pannumbodhu, correct error message display aagudha nu verify pannradhu dhaan Error Message Validation.

Purpose:
- Error message correct-ah display aagudha nu check panna.
- Invalid input kudukkumbodhu application proper-ah respond pannudha nu verify panna.
- Negative testing perform panna.
2. Example – SauceDemo Login
Application: https://www.saucedemo.com/

Username & Password enter pannama Login click pannumbodhu error message display aagum.

Expected Error Message:
Epic sadface: Username is required
 
4. Code Explanation
Code	Explanation
page.goto()	Application URL-ah open pannum
locator('#login-button')	Login button-ah locate pannum
click()	Login button click pannum
locator('[data-test="error"]')	Error message element-ah locate pannum
textContent()	Element-kulla irukkura text-ah retrieve pannum
console.log()	Terminal-la message print pannum
toContain()	Expected text actual message-la irukka nu validate pannum

5. Expected Output
Error message is: Epic sadface: Username is required

1 passed


6. Testing Result
Actual Result	Expected Result	Status
Username is required	Username is required	PASS ✅

Remember
Error Message Validation → Invalid input kudukkumbodhu, application correct error message display pannudha nu verify pannradhu.

Negative Testing → Incorrect input / invalid condition use panni application behavior-ah test pannradhu. ❤️