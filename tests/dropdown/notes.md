 Dropdown select panna 3 methods
Method 1 – Index
await dropdownList.selectOption({ index: 1 });


Index use panni option position-ah select pannuvom.
- index: 1 → Option 1
- index: 2 → Option 2
Index starts from 0. Disabled placeholder option irukkuradhunaala inga Option 1 index 1-la varudhu.
Method 2 – Value
await dropdownList.selectOption('1');


HTML option-oda value attribute use panni select pannuvom.
Method 3 – Label
await dropdownList.selectOption({ label: 'Option 1' });


Dropdown-la user-ku visible-ah theriyura option text (Option 1) use panni select pannuvom.
4. Code explanation
Code	Explanation
page.goto()	Website open pannum
page.locator('#dropdown')	Dropdown element-ah locate pannum
selectOption()	Dropdown-la option select pannum
{ index: 1 }	Position base panni select pannum
'1'	Value base panni select pannum
{ label: 'Option 1' }	Visible text base panni select pannum
inputValue()	Selected dropdown value-ah retrieve pannum
expect().toBe()	Actual value and expected value compare pannum

5. Expected Output
Selected value: 2

1 passed


6. Notes – Dropdown Handling
Definition: Dropdown-la irukkura available options-la namakku required option-ah select panna selectOption() method use pannuvom.
Syntax
locator.selectOption('value');


3 ways to select
Method	Example
Index	selectOption({ index: 1 })
Value	selectOption('1')
Label	selectOption({ label: 'Option 1' })

Easy memory trick 
- Index → Position base panni select
- Value → HTML value base panni select
- Label → Visible text base panni select
Important: selectOption() native HTML <select> dropdown-ku use pannuvom. Custom dropdown (div/button based) irundha normal click() + locator methods use panni handle pannanum