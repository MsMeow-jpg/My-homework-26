console.log('#26. JavaScript homework example file')

/*
 * #1
 * Tracking a button click and displaying a message
 */
function handleButtonClick(buttonId, message) {
  const button = document.getElementById(buttonId);

  if (!button) {
    console.error(`Button with id "${buttonId}" not found`);
    return;
  }

  button.addEventListener('click', () => {
    console.log(message);
  });
}

// Demonstration of use
// handleButtonClick('myButton', 'Button clicked!');

/*
 * #2
 * Tracking mouse position
 */
function trackMousePosition() {
  document.addEventListener('mousemove', (event) => {
    const x = event.clientX;
    const y = event.clientY;
    console.log(`Mouse X: ${x}, Mouse Y: ${y}`);
  });
}

// Demonstration of use
// trackMousePosition();

/*
 * #3
 * Event delegation for list items
 */

// function createTestList() {
//   document.body.innerHTML = `
//     <ul id="testList">
//       <li>Item 1</li>
//       <li>Item 2</li>
//       <li>Item 3</li>
//     </ul>
//   `;
// }
// createTestList();

function setupEventDelegation(selector) {
  const list = document.querySelector(selector);

  if (!list) {
    console.error(`List with selector "${selector}" not found`);
    return;
  }

  list.addEventListener('click', (event) => {
    if (event.target.tagName === 'LI') {
      const text = event.target.textContent.trim();
      console.log(`Item clicked: ${text}`);
    }
  });
}

// Demonstration of use
// setupEventDelegation('#testList');

// Export functions
export { handleButtonClick, trackMousePosition, setupEventDelegation }