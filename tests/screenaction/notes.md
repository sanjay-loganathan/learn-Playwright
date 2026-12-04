Notes – Scroll Operation in Playwright
1. Definition
Scroll operation is used to move the webpage to a particular element when that element is not visible in the current viewport.
2. Method
scrollIntoViewIfNeeded()

Automatically scrolls the page until the target element becomes visible, if scrolling is needed.
3. Syntax
await locator.scrollIntoViewIfNeeded();

5. Thunglish Explanation
Code	Explanation
page.goto()	Website open pannum
page.locator('#submit')	Submit button-ah locate pannum
scrollIntoViewIfNeeded()	Submit button visible aagura vara page scroll pannum
waitForTimeout(5000)	5 seconds wait pannum

6. How it works
1. Website open aagum.
2. Submit button page bottom-la irukkum.
3. Playwright button-ah locate pannum.
4. Button visible illa na automatic-ah scroll pannum.
5. Submit button screen-la visible aagum.
7. Important points
- scrollIntoViewIfNeeded() scroll mattum pannum; click pannaadhu.
- Element already visible-ah irundha unnecessary scroll pannaadhu.
- Locator correct-ah irukkanum.
- Headed mode-la run pannina scrolling movement browser-la observe panna mudiyum.