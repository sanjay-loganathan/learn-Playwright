Playwright Locator Functions – Notes
1. click()
Used to perform operation on the elements.
- Click on an element such as button, link, checkbox, radio button, menu items, image.
- Automatically waits for the element to be visible and enabled.


await page.locator("#login").click();


Thunglish: Oru element mela click action perform pannuradhukku click() use panrom. Element visible-ah and enabled-ah irukka Playwright automatic-ah wait pannum.

2. fill()
- Used to enter text into input fields or multiline (textarea) elements.
- Can handle multiple text using template literals or \n (new line).
- Automatically waits for the element to be visible and editable.
- Existing value-ah override panni new value enter pannum.
await page.locator("#username").fill("Sanjay");


Multiline example
await page.locator("#address").fill("Chennai\nTamil Nadu\n600069");


Note: locator.type() deprecated. fill() existing text-ah replace pannum; type() text-ah append pannum.

3. clear()
- Used to clear the existing value present in textbox and multiline textbox.
await page.locator("#username").clear();


Thunglish: Textbox-la already irukkura text-ah full-ah remove / clear pannuradhukku clear() use panrom.

4. check()
- Used to check the checkbox or radio button.

Supported elements:
<input type="checkbox">
<input type="radio">


await page.locator("#agreeCheck").check();


Thunglish: Checkbox or radio button-ah select / tick pannuradhukku check() use panrom.

5. uncheck()
- Used to uncheck the checkbox.

Supported element:
<input type="checkbox">


await page.locator("#agreeCheck").uncheck();


Thunglish: Already tick pannirukkura checkbox-la tick-ah remove pannuradhukku uncheck() use panrom.

6. inputValue()
- Used to get the current value from textbox or multiline textbox.
const value = await page.locator("#username").inputValue();

console.log(value);


Thunglish: Textbox-la current-ah enna value irukku nu retrieve panni, adha variable-la store panni use pannalam.

7. getAttribute()
- Used to get the value of a specific attribute from an element.
- Element-oda particular attribute value-ah retrieve pannurathukku getAttribute() use panrom.
Common attributes
- href
- src
- value
- type
- placeholder
- id
- class
- disabled
<input id="username" type="text" placeholder="Enter username">
getAttribute("attributeName") → Oru element-la irukkura specified attribute-oda value-ah retrieve panna use pannuvom.

8. Text Functions
1. textContent()
- Visible + hidden text ellathayum retrieve panna use pannuvom.
- Element-kulla irukkura total text content-ah get pannum.

2. innerText()

- Screen-la visible-ah irukkura text mattum retrieve panna use pannuvom.

3. innerHTML

- Element-kulla irukkura text + HTML tags/code-ah retrieve panna use pannuvom.

<div id="demo">
  Hello
  <b>Playwright</b>
</div>
Function	    Output
textContent()	Hello Playwright
innerText()	   Hello Playwright
innerHTML	   Hello <b>Playwright</b>