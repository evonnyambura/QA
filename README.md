How cypress searches for elements in a webpage
Global search
‘cy.get()’- uses code styles to find elements
‘cy.contains()’- it finds items with the visible text.
Movement
‘find()’ ‘parent()’, ‘children()’, ‘closest()’- navigate up and down or look inside boxes.
Clean context
‘within()’- groups commands together in a card
Lists
‘first()’, ‘eq()’, ‘last()’- selects items by index.
Best selectors are:
Unique IDs like ‘#id’ and custom tags such as ‘data-cy’
Avoid long paths such as ‘body>div >form>input’
Assertions checks
‘.should()’- ensures elements are working correctly.
‘be.visible’ and ‘exists’ check if items exist
‘contain’, ‘have.value’, ‘have.attr’, ‘have.text’- confirms field labels and text inputs
‘.have.length’, ‘be.disabled’, ‘be.enabled’, ‘be.checked’- verifies choices, lists and buttons
Handling waiting time, new tabs, keyboard and files
Avoid hardcoding pauses such as ‘cy.wait(5000)’. Use ‘cy.intercept()’ to only wait for exact milliseconds a task takes to load. 
I learnt how to open a new tab inside the current window since cypress only follows one tab.
‘{esc}’, ‘{enter}’ ‘selectFile()’- uploads files into input fields..
