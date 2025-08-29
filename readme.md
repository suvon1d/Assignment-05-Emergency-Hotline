

### . Answer the following questions clearly:

1. What is the difference between **getElementById, getElementsByClassName, and querySelector / querySelectorAll**?
2. How do you **create and insert a new element into the DOM**?
3. What is **Event Bubbling** and how does it work?
4. What is **Event Delegation** in JavaScript? Why is it useful?
5. What is the difference between **preventDefault() and stopPropagation()** methods?

---
### ANSWER:

 ### 1 No: QUESTION ANSWER:  
 The difference between of getElementById,getElementByClassName and querySelector/querySelectorAll.   
1.**getElementById :** getElementById is use for capture a unique element or a single element.also select element base on it's id attribute. <br>
2.**gtElementsByClassName :** By gtElementsByClassName we can select so many  element. By gtElementsByClassName select element base there class attribute.<br>
3.**querySelector/querySelectorAll :** By use querySelector select first element base css selector. And by use querySelectorAll select all element base on css selector.

### 2 No: QUESTION ANSWER: 
**Create and insert a new element into the DOM.**
Create a element first by use  document.createElement('tag name').Set attribute for modify the element by use element.setAttribute.('attribute name', 'vale').Then append child to DOM. By use parentNode.appendChild(the new element).  

### 3 No: QUESTION ANSWER:
**Event Bubbling.** Event Bubbling is a proses in javascript where a event occurs on a element.its propagates parent element. Event Bubbling is the default behavior in javascript.All DOM event are worked this system.But some spacial event are naver Bubbling. 
### 4 No: QUESTION ANSWER:
**Event Delegation.** Event Delegation is a javascript technique where instead of attribute even listeners to multiple child element attach a single event listener to their parent element.
### 5 No: QUESTION ANSWER:
Difference between preventDefault() and stopPropagation(). <br>
**preventDefault() :** preventDefault() stops default browser behavior.It prevents default action of a event from happening.
**preventDefault()** stopPropagation() stops event bubbling.It prevents the event from bubbling up to parent element.
