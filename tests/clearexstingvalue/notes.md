 Clear Existing Value & Enter New Value
Definition
Input field-la already value irundha, adha clear pannitu new value enter panna clear() and fill() methods use pannuvom.
Methods
- clear() → Input field-la irukkura existing value-ah remove pannum.
- fill() → Input field-la value enter pannum. Already value irundha replace pannidum.
- inputValue() → Input field-la currently irukkura value-ah retrieve pannum.
Syntax
locator.clear();
locator.fill("new value");
locator.inputValue();

Execution Flow
1. Website open pannum.
2. Name input field locate pannum.
3. Old Name enter pannum.
4. clear() use panni existing value clear pannum.
5. Sanjay new value enter pannum.
6. inputValue() current value-ah retrieve pannum.
7. expect() expected value-oda compare pannum.
Expected Output
Current value: Sanjay

1 passed


Remember 
Method	Use
fill()	Value enter / replace panna
clear()	Existing value clear panna
inputValue()	Current input value retrieve panna

Easy memory: Fill → Clear → Fill New → Verify 