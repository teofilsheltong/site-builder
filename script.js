const textInput = document.querySelector('#text-input');
const bgColor = document.querySelector('#bg-colour');
const heading = document.querySelector('#preview-heading');
const canvas = document.querySelector('#canvas');

textInput.addEventListener('input', (e) => {
  heading.textContent = e.target.value;
});

bgColor.addEventListener('input', (e) => {
  canvas.style.backgroundColor = e.target.value;
});


const box = document.getElementById("myBox");
let isDragging = false;
let offsetX = 0;
let offsetY = 0;

// 1. When you press the mouse button down on the box
box.addEventListener("mousedown", (event) => {
  isDragging = true;
  // Remember where inside the box you clicked
  offsetX = event.clientX - box.offsetLeft;
  offsetY = event.clientY - box.offsetTop;
});

// 2. When you move the mouse anywhere on the screen
document.addEventListener("mousemove", (event) => {
  if (!isDragging) return; // Do nothing if mouse isn't held down

  // Update the CSS left & top values in real time
  box.style.left = (event.clientX - offsetX) + "px";
  box.style.top = (event.clientY - offsetY) + "px";
});

// 3. When you let go of the mouse button
document.addEventListener("mouseup", () => {
  isDragging = false;
});

