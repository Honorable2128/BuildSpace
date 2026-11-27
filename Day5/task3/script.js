const heading = document.getElementById("heading");
const headingBtn = document.getElementById("heading-btn");
const originalText = "Working on Event & User Interaction on webpage";
const newText = "We just update our webpage";
headingBtn.addEventListener("click", () => {
  if (heading.textContent === originalText) {
    heading.textContent = newText;
  } else {
    heading.textContent = originalText;
  }
});

const countDisplay = document.getElementById("count");
const increment = document.getElementById("increment");
const decrement = document.getElementById("decrement");
const reset = document.getElementById("reset");
let count = 0;
increment.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

decrement.addEventListener("click", () => {
  if (count > 0) {
    count--;
    countDisplay.textContent = count;
  }
});

reset.addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count;
});

const toggleBtn = document.getElementById("toggle-btn");
const toggleBox = document.getElementById("toggle-box");
toggleBtn.addEventListener("click", () => {
  toggleBox.classList.toggle("hidden");
});

const liveText = document.getElementById("live-input");
const output = document.getElementById("live-output");
liveText.addEventListener("input", (event) => {
  output.textContent = event.target.value;
});
