// Helper function to add a message to our event log
const log = document.getElementById("eventLog");
function logEvent(eventName) {
  const p = document.createElement("p");
  p.textContent = `Event Fired: ${eventName}`;
  // Add the new log to the top
  log.insertBefore(p, log.firstChild);
}

//    1. onClick
//   an element is clicked with the primary mouse button.
const clicker = document.getElementById("clicker");
clicker.addEventListener("click", function () {
  logEvent("onClick");
});

//    2. onDblClick
//   an element is double-clicked.
clicker.addEventListener("dblclick", function () {
  logEvent("onDblClick");
});

//    3. onMouseOver
//   the mouse pointer moves onto an element.
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", function () {
  logEvent("onMouseOver");
});

//    4. onMouseOut
//   the mouse pointer moves off an element.
hoverBox.addEventListener("mouseout", function () {
  logEvent("onMouseOut");
});

//    5. onKeyDown
//   any key on the keyboard is pressed down.
const keyInput = document.getElementById("keyInput");
keyInput.addEventListener("keydown", function (event) {
  // We can access which key was pressed via the event object
  logEvent(`onKeyDown (Key: ${event.key})`);
});

//    6. onFocus
//   an element (like an input field) receives focus.
keyInput.addEventListener("focus", function () {
  logEvent("onFocus");
});

//    7. onBlur
//   an element loses focus.
keyInput.addEventListener("blur", function () {
  logEvent("onBlur");
});

//    8. onChange
//   the value of an element (like a select dropdown or input) has been changed.
const colorSelect = document.getElementById("colorSelect");
colorSelect.addEventListener("change", function (event) {
  logEvent(`onChange (New Value: ${event.target.value})`);
});

const eventForm = document.getElementById("eventForm");
eventForm.addEventListener("submit", function (event) {
  // preventDefault stops the form from actually submitting and reloading the page.
  event.preventDefault();
  logEvent("onSubmit");
});
