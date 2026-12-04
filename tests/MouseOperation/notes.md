
Code Explanation
page.goto()	Website open pannum
locator('.figure')	Image container-ah locate pannum
.first()	First image-ah select pannum
hover()	Element mela mouse move pannum
toBeVisible()	Hover pannadhukku apram content visible-ah irukka check pannum
getByText('View profile')	View Profile text-ah locate pannum
click()	Profile link-ah click pannum
toHaveURL()	Correct page open aagudha validate pannum

4. Notes – Mouse Hover
Definition: Mouse pointer-ah oru web element mela move panna hover() method use pannuvom.
Syntax
await locator.hover();


Purpose
- Dropdown menu open panna
- Submenu display panna
- Hover content show panna
- Hidden elements visible panna
- Mouse-over actions test panna
Execution flow

Mouse move → Hover → Submenu visible → Click


Remember
- click() → Element click pannum.
- hover() → Mouse-ah element mela move pannum.
- dblclick() → Double click pannum.
- dragTo() → Oru element-ah innoru element-ku drag pannum.
CLI run:
npx playwright test MouseOperation.spec.ts --headed


Thunglish explanation
Code	Explanation
page.goto()	Website open pannum
locator('#doubleClickBtn')	Double click button-ah locate pannum
dblclick()	Rendu times click pannum
locator('#rightClickBtn')	Right click button-ah locate pannum
click({ button: 'right' })	Mouse right button click pannum
toHaveText()	Expected message display aagudha validate pannum

3. Notes – Double Click
Definition: Oru element-ah mouse use panni two times click pannuradhu Double Click.
Syntax
await locator.dblclick();


Example
await page.locator('#doubleClickBtn').dblclick();



4. Notes – Right Click
Definition: Mouse-oda right button use panni element-ah click pannuradhu Right Click.
Syntax
await locator.click({ button: 'right' });


Example
await page.locator('#rightClickBtn').click({ button: 'right' });



5. Easy memory trick 
Mouse operation	Playwright method
Normal click	click()
Double click	dblclick()
Right click	click({ button: 'right' })
Mouse hover	hover()