Notes – Handling JavaScript Dialog Popups in Playwright
1. Definition
JavaScript Dialog popups are browser popup windows created using JavaScript. These dialogs display messages, ask for confirmation, or receive user input.
2. Types of JavaScript Dialog Popups
1. Alert Popup
- Alert message and OK button.
- User-kku information/message display pannum.
2. Confirm Popup
- Alert message, OK and Cancel buttons.
- User confirmation vaanga use pannuvom.
3. Prompt Popup
- Alert message, user input textbox, OK and Cancel buttons.
- User kitta input value collect panna use pannuvom.

3. Two Approaches
Approach 1 – Event Listener
page.on('dialog', dialog => {
    // Event listener
});


Thunglish: Dialog popup trigger aagumbodhu event listener automatically execute aagum. Dialog event-ah listen pannum.
Approach 2 – Promise-based Method
page.waitForEvent('dialog');


Thunglish: Dialog event occur aagura varaikkum Playwright wait pannum. Dialog event-ah promise-based method use panni handle pannuvom.

4. Important Dialog Methods
Method	Purpose
dialog.accept()	Popup-la OK click pannum
dialog.dismiss()	Popup-la Cancel close pannum
dialog.message()	Popup message-ah retrieve pannum
dialog.type()	Dialog type identify pannum
dialog.accept('text')	Prompt popup-la input enter panni OK click pannum


5. Demo Application
JavaScript Alerts Demo WebsiteIndha website-la Alert, Confirm, Prompt popup ellame practice pannalaam.
Easy memory trick 🧠
- Alert → Message
- Confirm → Yes / No decision
- Prompt → User input